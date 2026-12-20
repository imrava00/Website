import type { ChemChapterGroup } from '../../types/chemistryLectures';

const chapter: ChemChapterGroup = {
  number: 11,
  title: 'Chemical Bonding II: Valence Bond and Molecular Orbital Theories',
  subtitle:
    'Valence bond spin pairing, orthonormal sp/sp2/sp3 hybridization, Coulson’s theorem and Bent’s rule, sigma/pi/delta multiple bonding and rotational barriers, LCAO-MO secular equations, Period 1 and Period 2 homonuclear diatomics with 2s-2p mixing, heteronuclear MO polarity, polyatomic SALCs and 3c-2e/3c-4e delocalized bonding, and Hückel pi molecular orbitals extending to solid-state energy bands.',
  sections: [
    {
      id: 'chem-11-1',
      chapterNumber: 11,
      sectionCode: '11.1',
      title: 'Valence Bond Theory, Heitler-London Spin Pairing, and Hybridization of Atomic Orbitals',
      status: 'published',
      estimatedMinutes: 40,
      prerequisites: ['chem-8-5', 'chem-10-5'],
      toolConnections: [
        {
          pageId: 'molecular-geometry',
          label: 'Molecular Geometry & Dipole Explorer',
          context: String.raw`Relate VSEPR steric electron domains directly to $sp$, $sp^2$, and $sp^3$ hybridization angles and Bent's rule distortions.`,
        },
      ],
      mathConnections: [
        {
          sectionId: '3-3',
          sectionCode: '3.3',
          label: 'Determinants, Vector Spaces, and Inner Products',
          context: String.raw`Construct orthonormal $sp^{\lambda}$ hybrid orbitals as orthogonal linear combinations of $s$ and $p$ basis functions.`,
        },
      ],
      learningObjectives: [
        String.raw`Explain covalent bond formation in **Valence Bond (VB) theory** using the **Heitler-London** antisymmetric spin-singlet wavefunction, orbital overlap integral $S$, and exchange stabilization.`,
        String.raw`Construct normalized, mutually orthogonal $sp$, $sp^2$, and $sp^3$ hybrid orbitals from valence $s$ and $p$ atomic orbitals and verify $\langle \psi_i \mid \psi_j \rangle = \delta_{ij}$.`,
        String.raw`Apply **Coulson's theorem** ($1 + \sqrt{\lambda_i \lambda_j}\cos\theta_{ij} = 0$), conservation of $s$-character ($\sum_i f_{s,i} = 1$), and **Bent's rule** to analyze non-equivalent hybrids in $\ce{H2O}$, $\ce{NH3}$, $\ce{CH2F2}$, and cyclopropane.`,
        String.raw`Contrast classical hypercoordinate $sp^3 d$ and $sp^3 d^2$ labels with modern quantum-chemical evidence showing minimal $3d$-orbital participation and ionic-covalent resonance.`,
      ],
      overviewTex: String.raw`Lewis structures and VSEPR predict molecular connectivity and three-dimensional angles, yet neither explains *why* covalent bonds form or how atomic wavefunctions generate observed geometries. **Valence Bond (VB) theory**, pioneered by Walter Heitler, Fritz London, and Linus Pauling, describes each localized two-center two-electron covalent bond as the pairing of opposite-spin electrons in overlapping atomic or **hybridized** orbitals. By combining valence $s$ and $p$ orbitals into directional orthonormal hybrids, VB theory quantitatively reproduces tetrahedral, trigonal planar, linear, and Bent-distorted bond angles while linking fractional $s$-character directly to bond strength, bond length, and acidity.`,
      lectureBlocks: [
        {
          id: 'chem-11-1-b1',
          heading: '1. Quantum Mechanics of Valence Bond Spin Pairing (Heitler-London Model)',
          bodyTex: String.raw`In $1927$, **Heitler and London** formulated the first quantum-mechanical theory of the chemical bond for $\ce{H2}$. Consider two hydrogen atoms $A$ and $B$ with ground-state $1s$ orbitals $\phi_A$ and $\phi_B$ and two electrons labeled $1$ and $2$. Because electrons are indistinguishable fermions, the total two-electron wavefunction $\Psi(1,2) = \Psi_{\mathrm{space}}(1,2)\,\chi_{\mathrm{spin}}(1,2)$ must be **antisymmetric** under particle exchange ($1 \leftrightarrow 2$).

There are two symmetry-allowed combinations:
$$\Psi_{\mathrm{singlet}}(1,2) = \dfrac{\phi_A(1)\phi_B(2) + \phi_B(1)\phi_A(2)}{\sqrt{2(1 + S^2)}}\;\cdot\;\dfrac{1}{\sqrt{2}}\big[\alpha(1)\beta(2) - \beta(1)\alpha(2)\big]$$
$$\Psi_{\mathrm{triplet}}(1,2) = \dfrac{\phi_A(1)\phi_B(2) - \phi_B(1)\phi_A(2)}{\sqrt{2(1 - S^2)}}\;\cdot\;\chi_{\mathrm{sym}}(1,2)$$
where $S = \int \phi_A^*(\mathbf{r})\,\phi_B(\mathbf{r})\,d\tau$ is the **overlap integral** ($0 \le S \le 1$) and $\chi_{\mathrm{sym}}$ denotes any of the three symmetric parallel-spin triplet states ($\alpha\alpha$, $\beta\beta$, or $\dfrac{1}{\sqrt{2}}(\alpha\beta + \beta\alpha)$).

Computing the expectation value of the electronic Hamiltonian yields the bonding singlet energy $E_+$ and antibonding triplet energy $E_-$:
$$E_{\pm} = 2 E_{1s} + \dfrac{J \pm K}{1 \pm S^2}$$
Here $J$ is the classical **Coulomb integral** (electrostatic attraction and repulsion of undistorted charge clouds) and $K < 0$ is the purely quantum-mechanical **exchange integral**, which arises from electron indistinguishability. In the singlet state ($+$ sign), constructive interference piles electron probability density between the two nuclei, lowering both potential energy (at equilibrium) and total energy to produce a stable bond ($r_e \approx 87\;\mathrm{pm}$ and $D_e \approx 303\;\mathrm{kJ\cdot mol^{-1}}$ even in the simplest unoptimized Heitler-London calculation, and $r_e = 74.1\;\mathrm{pm}$, $D_e = 458\;\mathrm{kJ\cdot mol^{-1}}$ once orbital contraction and ionic terms $\phi_A(1)\phi_A(2) + \phi_B(1)\phi_B(2)$ are added). In the triplet state ($-$ sign), destructive interference creates a nodal plane midway between the nuclei, yielding purely repulsive behavior at every internuclear distance.

**Core VB Principle:** A covalent bond forms when two singly occupied orbitals on adjacent atoms overlap with **constructive phase** ($S > 0$) and **antiparallel spins** (singlet pairing). Maximizing orbital overlap $S$ produces the strongest bond.`,
        },
        {
          id: 'chem-11-1-b2',
          heading: '2. Orbital Hybridization and Explicit Orthonormal Basis Construction',
          bodyTex: String.raw`Applying pure atomic orbitals directly to methane ($\ce{CH4}$) fails immediately: ground-state carbon has valence configuration $2s^2 2p_x^1 2p_y^1 2p_z^0$, which has only *two* unpaired electrons (predicting $\ce{CH2}$ with a $90^\circ$ bond angle). Even after promoting one $2s$ electron to $2p_z$ ($2s^1 2p_x^1 2p_y^1 2p_z^1$, costing $\approx 406\;\mathrm{kJ\cdot mol^{-1}}$), the pure $2s$ and three $2p$ orbitals would yield three orthogonal $90^\circ$ $\ce{C-H}$ bonds and one distinct spherically symmetric $\ce{C-H}$ bond, contradicting the experimental observation that all four $\ce{C-H}$ bonds in $\ce{CH4}$ are identical ($109.47^\circ$, $109\;\mathrm{pm}$, $439\;\mathrm{kJ\cdot mol^{-1}}$).

**Linus Pauling** ($1931$) resolved this by forming **orthonormal linear combinations** (**hybrid orbitals**) of the central atom's valence $s$ and $p$ orbitals prior to bonding. Because constructive interference amplifies one lobe while destructive interference suppresses the opposite lobe, hybrid orbitals project strongly along the internuclear axes, substantially increasing overlap $S$ and more than repaying the promotion energy:

- **Linear $sp$ hybrids ($\mathrm{SN} = 2$, $\theta = 180^\circ$, $50\%\;s$, $50\%\;p$):** Mixing $s$ with $p_z$ leaves $p_x$ and $p_y$ unhybridized for $\pi$ bonding:
$$\psi_1 = \dfrac{1}{\sqrt{2}}(s + p_z), \qquad \psi_2 = \dfrac{1}{\sqrt{2}}(s - p_z)$$
- **Trigonal planar $sp^2$ hybrids ($\mathrm{SN} = 3$, $\theta = 120^\circ$, $33.3\%\;s$, $66.7\%\;p$):** Mixing $s$, $p_x$, and $p_y$ in the $xy$-plane leaves $p_z$ perpendicular to the molecular plane:
$$\psi_1 = \dfrac{1}{\sqrt{3}}s + \sqrt{\dfrac{2}{3}}p_x, \qquad \psi_{2,3} = \dfrac{1}{\sqrt{3}}s - \dfrac{1}{\sqrt{6}}p_x \pm \dfrac{1}{\sqrt{2}}p_y$$
- **Tetrahedral $sp^3$ hybrids ($\mathrm{SN} = 4$, $\theta = 109.47^\circ$, $25\%\;s$, $75\%\;p$):** Mixing $s$, $p_x$, $p_y$, and $p_z$ points toward alternating vertices of a cube:
$$\psi_1 = \dfrac{1}{2}(s + p_x + p_y + p_z), \qquad \psi_2 = \dfrac{1}{2}(s + p_x - p_y - p_z)$$
$$\psi_3 = \dfrac{1}{2}(s - p_x + p_y - p_z), \qquad \psi_4 = \dfrac{1}{2}(s - p_x - p_y + p_z)$$

Because any unitary (orthogonal) transformation of an orthonormal atomic basis preserves both normalization and orthogonality, every canonical hybrid set satisfies $\langle \psi_i \mid \psi_j \rangle = \delta_{ij}$ and conserves total orbital character:
$$\sum_{i} f_{s,i} = 1, \qquad \sum_{i} f_{p,i} = N_p$$
where $N_p$ is the number of $p$ orbitals included in the hybridization ($N_p = 1, 2, 3$ for $sp, sp^2, sp^3$).`,
        },
        {
          id: 'chem-11-1-b3',
          heading: '3. Coulson’s Theorem, Bent’s Rule, and Hybridization Electronegativity',
          bodyTex: String.raw`Real molecules with lone pairs or dissimilar substituents rarely use exact integer hybridizations. Writing any general hybrid orbital $i$ as
$$\psi_i = \dfrac{1}{\sqrt{1 + \lambda_i}}\left(s + \sqrt{\lambda_i}\,p_i\right)$$
defines its **hybridization index** $\lambda_i$ (denoted $sp^{\lambda_i}$), where $p_i$ is a unit $p$ orbital pointing along unit vector $\hat{\mathbf{u}}_i$. Its fractional $s$-character and $p$-character are:
$$f_{s,i} = \dfrac{1}{1 + \lambda_i}, \qquad f_{p,i} = \dfrac{\lambda_i}{1 + \lambda_i}, \qquad \lambda_i = \dfrac{f_{p,i}}{f_{s,i}}$$
Enforcing orthogonality between any two hybrids $\psi_i$ and $\psi_j$ separated by inter-orbital angle $\theta_{ij}$ (so $\langle p_i \mid p_j \rangle = \hat{\mathbf{u}}_i \cdot \hat{\mathbf{u}}_j = \cos\theta_{ij}$) gives **Coulson's theorem**:
$$\langle \psi_i \mid \psi_j \rangle = \dfrac{1 + \sqrt{\lambda_i \lambda_j}\cos\theta_{ij}}{\sqrt{(1+\lambda_i)(1+\lambda_j)}} = 0 \implies 1 + \sqrt{\lambda_i \lambda_j}\cos\theta_{ij} = 0$$
For two equivalent hybrids ($\lambda_i = \lambda_j = \lambda$), Coulson's theorem simplifies immediately to:
$$\cos\theta = -\dfrac{1}{\lambda} \implies \lambda = -\dfrac{1}{\cos\theta}$$
Check all three canonical limits: $\lambda = 1 \implies \theta = 180^\circ$; $\lambda = 2 \implies \theta = 120^\circ$; $\lambda = 3 \implies \theta = \arccos\!\left(-\dfrac{1}{3}\right) = 109.47^\circ$. Furthermore, because $\lambda \ge 0$, any pair of orthogonal $sp^{\lambda}$ hybrids *must* satisfy $\cos\theta \le 0$, meaning $\theta \ge 90^\circ$. This proves why small rings such as cyclopropane ($60^\circ$ internuclear geometry) cannot point straight along the $\ce{C-C}$ axes and must instead form outwardly curved **bent ("banana") bonds**.

Because a valence $ns$ orbital penetrates closer to the nucleus and sits lower in energy than $np$, **Henry Bent's rule** ($1961$) states: *atomic $s$-character concentrates in orbitals directed toward electropositive substituents and lone pairs, whereas $p$-character concentrates in orbitals directed toward electronegative substituents.* Consequently:
1. **Bond angles shrink** around electronegative substituents (e.g., $\angle(\ce{F-C-F}) = 108.3^\circ < 109.5^\circ$ in $\ce{CH2F2}$) and **widen** toward lone pairs ($\ce{H2O}$ has $104.5^\circ$ $\ce{H-O-H}$ bonds with $\approx 20\%\;s$-character and $\approx 30\%\;s$-character in each lone pair).
2. **Orbital electronegativity increases sharply with $f_s$:** $\chi(\ce{C}_{sp}) \approx 3.29 > \chi(\ce{C}_{sp^2}) \approx 2.75 > \chi(\ce{C}_{sp^3}) \approx 2.48$. This explains why $\ce{C-H}$ bonds shorten and strengthen from ethane ($sp^3$, $109\;\mathrm{pm}$) to ethene ($sp^2$, $108\;\mathrm{pm}$) to ethyne ($sp$, $106\;\mathrm{pm}$), and why terminal alkynes ($\mathrm{p}K_a \approx 25$) are roughly $10^{25}$ times more acidic than alkanes ($\mathrm{p}K_a \approx 50$).`,
        },
        {
          id: 'chem-11-1-b4',
          heading: '4. Expanded-Octet Hybridization ($sp^3 d$, $sp^3 d^2$) vs. Modern Quantum Reality',
          bodyTex: String.raw`In traditional introductory Valence Bond courses, hypercoordinate geometries with steric numbers $\mathrm{SN} = 5$ (trigonal bipyramidal $\ce{PCl5}$, $\ce{SF4}$) and $\mathrm{SN} = 6$ (octahedral $\ce{SF6}$, $\ce{XeF4}$) are assigned **$sp^3 d$** (mixing $d_{z^2}$) and **$sp^3 d^2$** (mixing $d_{z^2}$ and $d_{x^2-y^2}$) hybridizations:
- In $\mathrm{SN} = 5$, three equatorial hybrids ($sp^2$ in the $xy$-plane, $120^\circ$) are symmetry-distinct from two axial hybrids ($p_z d_{z^2}$ along $\pm z$, $180^\circ$), consistent with equatorial bonds being shorter and richer in $s$-character than axial bonds.
- In $\mathrm{SN} = 6$, six equivalent octahedral hybrids point along $\pm x, \pm y, \pm z$ ($90^\circ$).

However, modern *ab initio* quantum calculations reveal a crucial physical correction for main-group Period $3$ to $6$ elements: the valence $3d$ orbitals of $\ce{P}$, $\ce{S}$, and $\ce{Cl}$ lie far too high in energy ($> 10\;\mathrm{eV}$ above $3p$) and are far too radially diffuse to form strong covalent hybrids. Actual $d$-orbital occupancy in $\ce{SF6}$ and $\ce{PCl5}$ is less than $0.2$ electrons total ($< 5\%$), serving chiefly as **polarization functions** that slightly contract and distort the $s$/$p$ charge density.

Instead, hypercoordinate main-group bonding is accurately described in two equivalent modern languages:
1. **Modern Valence Bond Resonance:** A superposition of octet-obeying ionic-covalent resonance contributors (for $\ce{SF6}$, six equivalent $\ce{[F5S^+ \; F^-]}$ structures plus doubly ionic forms $\ce{[F4S^{2+} \; (F^-)2]}$, driven by highly electronegative $\ce{F}$ ligands).
2. **Molecular Orbital 3-Center 4-Electron (3c-4e) Bonding:** Covered quantitatively in Section 11.5, which achieves octahedral $\ce{SF6}$ and linear $\ce{XeF2}$ using strictly valence $s$ and $p$ orbitals.

By contrast, in **transition-metal coordination complexes** (Chapter 24), $(n-1)d$, $ns$, and $np$ orbitals genuinely lie close in energy, so $d$-orbital covalent bonding is physically dominant.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-11-1-ex1',
          number: '11.1.1',
          title: String.raw`Orthonormal Construction and Angle Proof for Planar $sp^2$ Hybrid Orbitals`,
          promptTex: String.raw`Given the trigonal planar $sp^2$ hybrid wavefunctions
$$\psi_1 = \dfrac{1}{\sqrt{3}}s + \sqrt{\dfrac{2}{3}}p_x, \qquad \psi_2 = \dfrac{1}{\sqrt{3}}s - \dfrac{1}{\sqrt{6}}p_x + \dfrac{1}{\sqrt{2}}p_y, \qquad \psi_3 = \dfrac{1}{\sqrt{3}}s - \dfrac{1}{\sqrt{6}}p_x - \dfrac{1}{\sqrt{2}}p_y$$
assuming $\{s, p_x, p_y\}$ is an orthonormal basis ($\langle \phi_a \mid \phi_b \rangle = \delta_{ab}$): (a) verify that $\psi_1$ and $\psi_2$ are normalized and mutually orthogonal; (b) confirm total $s$- and $p$-character conservation; and (c) prove directly from the $p$-component direction vectors that the angle between $\psi_1$ and $\psi_2$ is exactly $120^\circ$.`,
          stepsNote: String.raw`Use inner-product bilinearity $\langle \sum a_k \phi_k \mid \sum b_k \phi_k \rangle = \sum a_k b_k$ and extract the $p$-orbital direction vectors $\mathbf{p}_i = (c_{x,i}, c_{y,i})$.`,
          solutionTex: String.raw`**(a) Normalization and Orthogonality:**
$$\langle \psi_1 \mid \psi_1 \rangle = \left(\dfrac{1}{\sqrt{3}}\right)^2 + \left(\sqrt{\dfrac{2}{3}}\right)^2 = \dfrac{1}{3} + \dfrac{2}{3} = 1$$
$$\langle \psi_2 \mid \psi_2 \rangle = \left(\dfrac{1}{\sqrt{3}}\right)^2 + \left(-\dfrac{1}{\sqrt{6}}\right)^2 + \left(\dfrac{1}{\sqrt{2}}\right)^2 = \dfrac{1}{3} + \dfrac{1}{6} + \dfrac{1}{2} = \dfrac{2 + 1 + 3}{6} = 1$$
$$\langle \psi_1 \mid \psi_2 \rangle = \left(\dfrac{1}{\sqrt{3}}\right)\left(\dfrac{1}{\sqrt{3}}\right) + \left(\sqrt{\dfrac{2}{3}}\right)\left(-\dfrac{1}{\sqrt{6}}\right) + (0)\left(\dfrac{1}{\sqrt{2}}\right) = \dfrac{1}{3} - \sqrt{\dfrac{2}{18}} = \dfrac{1}{3} - \dfrac{1}{3} = 0$$
By symmetry, $\langle \psi_3 \mid \psi_3 \rangle = 1$ and $\langle \psi_2 \mid \psi_3 \rangle = \dfrac{1}{3} + \dfrac{1}{6} - \dfrac{1}{2} = 0$.

**(b) Conservation of Orbital Character:**
- Total $s$-character: $\sum_{i=1}^3 f_{s,i} = \dfrac{1}{3} + \dfrac{1}{3} + \dfrac{1}{3} = 1$ (one $s$ orbital).
- Total $p_x$-character: $\dfrac{2}{3} + \dfrac{1}{6} + \dfrac{1}{6} = 1$; total $p_y$-character: $0 + \dfrac{1}{2} + \dfrac{1}{2} = 1$; total $p$-character $= 2$ (two $p$ orbitals, leaving $p_z$ intact).

**(c) Inter-Orbital Angle:**
The directional $p$-vectors of $\psi_1$ and $\psi_2$ are $\mathbf{p}_1 = \left(\sqrt{\dfrac{2}{3}},\,0\right)$ and $\mathbf{p}_2 = \left(-\dfrac{1}{\sqrt{6}},\,\dfrac{1}{\sqrt{2}}\right)$, each with magnitude $|\mathbf{p}_1| = |\mathbf{p}_2| = \sqrt{\dfrac{2}{3}}$. Taking their dot product:
$$\cos\theta_{12} = \dfrac{\mathbf{p}_1 \cdot \mathbf{p}_2}{|\mathbf{p}_1|\,|\mathbf{p}_2|} = \dfrac{-\sqrt{\dfrac{2}{18}}}{\dfrac{2}{3}} = \dfrac{-\dfrac{1}{3}}{\dfrac{2}{3}} = -\dfrac{1}{2} \implies \theta_{12} = 120^\circ$$`,
        },
        {
          id: 'chem-11-1-ex2',
          number: '11.1.2',
          title: String.raw`Bent's Rule and Non-Equivalent Hybrid Indices in $\ce{H2O}$ and $\ce{CH2F2}$`,
          promptTex: String.raw`(a) The experimental bond angle in water ($\ce{H2O}$) is $\angle(\ce{H-O-H}) = 104.5^\circ$. Using Coulson's theorem and conservation of $s$-character, compute the hybridization index $\lambda$, fractional $s$-character $f_s$ of both the $\ce{O-H}$ bonding hybrids and the two equivalent lone-pair hybrids, and predict the angle between the two lone pairs. (b) Repeat the analysis for $\ce{CH2F2}$, where $\angle(\ce{F-C-F}) = 108.3^\circ$, to predict $\angle(\ce{H-C-H})$.`,
          stepsNote: String.raw`First extract $\lambda_{\mathrm{bond}} = -\dfrac{1}{\cos\theta}$ and $f_{s,\mathrm{bond}} = \dfrac{1}{1+\lambda_{\mathrm{bond}}}$; then use $2 f_{s,1} + 2 f_{s,2} = 1$ to obtain the complementary pair of hybrids.`,
          solutionTex: String.raw`**(a) Water ($\ce{H2O}$):**
For the two equivalent $\ce{O-H}$ bonding hybrids ($\theta_{\mathrm{OH}} = 104.5^\circ$, $\cos 104.5^\circ = -0.2504$):
$$\lambda_{\mathrm{OH}} = -\dfrac{1}{\cos 104.5^\circ} = -\dfrac{1}{-0.2504} = 3.994 \approx 3.99 \quad (sp^{3.99})$$
$$f_s(\ce{O-H}) = \dfrac{1}{1 + 3.994} = 0.2002 \quad (20.0\%\;s,\;80.0\%\;p)$$
Since oxygen's single $2s$ orbital is shared across two $\ce{O-H}$ hybrids and two equivalent lone-pair hybrids:
$$2 f_s(\ce{O-H}) + 2 f_s(\mathrm{LP}) = 1 \implies f_s(\mathrm{LP}) = \dfrac{1 - 2(0.2002)}{2} = 0.2998 \quad (30.0\%\;s,\;70.0\%\;p)$$
Converting $f_s(\mathrm{LP})$ to its hybridization index and inter-lone-pair angle:
$$\lambda_{\mathrm{LP}} = \dfrac{1 - 0.2998}{0.2998} = 2.336 \quad (sp^{2.34})$$
$$\cos\theta_{\mathrm{LP-LP}} = -\dfrac{1}{2.336} = -0.4281 \implies \theta_{\mathrm{LP-LP}} = 115.3^\circ$$
In exact agreement with Bent's rule, oxygen packs extra low-energy $s$-character ($30.0\%$) into its unshared lone pairs and shifts extra $p$-character ($80.0\%$) into its $\ce{O-H}$ bonds.

**(b) Difluoromethane ($\ce{CH2F2}$):**
From $\angle(\ce{F-C-F}) = 108.3^\circ$ ($\cos 108.3^\circ = -0.3140$):
$$\lambda_{\mathrm{CF}} = -\dfrac{1}{-0.3140} = 3.185 \implies f_s(\ce{C-F}) = \dfrac{1}{1 + 3.185} = 0.2390 \quad (23.9\%\;s)$$
Applying $s$-character conservation to the two $\ce{C-H}$ hybrids:
$$f_s(\ce{C-H}) = \dfrac{1 - 2(0.2390)}{2} = 0.2610 \quad (26.1\%\;s) \implies \lambda_{\mathrm{CH}} = \dfrac{1 - 0.2610}{0.2610} = 2.831 \quad (sp^{2.83})$$
$$\angle(\ce{H-C-H}) = \arccos\!\left(-\dfrac{1}{2.831}\right) = \arccos(-0.3532) = 110.7^\circ$$
The predicted widening matches the experimental value $\angle(\ce{H-C-H})_{\mathrm{exp}} = 111.9^\circ$ closely.`,
        },
        {
          id: 'chem-11-1-ex3',
          number: '11.1.3',
          title: String.raw`Conservation of $s$-Character in Cyclopropane Bent Bonds`,
          promptTex: String.raw`In cyclopropane ($\ce{C3H6}$), the three carbon nuclei form an equilateral triangle with internuclear angles of $60^\circ$, yet the external $\angle(\ce{H-C-H})$ angle is measured experimentally at $115.1^\circ$ (significantly wider than $109.5^\circ$). Using Coulson's theorem, determine: (a) the hybridization and $s$-character of the external $\ce{C-H}$ bonds; (b) the hybridization and inter-orbital angle $\theta_{\mathrm{CC}}$ of the internal ring $\ce{C-C}$ hybrids; and (c) the outward bend angle of each $\ce{C-C}$ hybrid relative to the internuclear axis.`,
          stepsNote: String.raw`Remember that orthogonal $sp^{\lambda}$ hybrids cannot form a $60^\circ$ inter-orbital angle; start from the measurable external $\angle(\ce{H-C-H})$ angle.`,
          solutionTex: String.raw`**(a) External $\ce{C-H}$ Hybrids:**
With $\angle(\ce{H-C-H}) = 115.1^\circ$ ($\cos 115.1^\circ = -0.4242$):
$$\lambda_{\mathrm{CH}} = -\dfrac{1}{-0.4242} = 2.357 \quad (sp^{2.36}), \qquad f_s(\ce{C-H}) = \dfrac{1}{1 + 2.357} = 0.2979 \quad (29.8\%\;s)$$
The external $\ce{C-H}$ bonds are nearly $sp^2$-like ($30\%\;s$), explaining why cyclopropane's $\ce{C-H}$ bonds are unusually short ($108.3\;\mathrm{pm}$), strong ($445\;\mathrm{kJ\cdot mol^{-1}}$), and moderately more acidic than open-chain alkanes.

**(b) Internal Ring $\ce{C-C}$ Hybrids:**
By $s$-character conservation across carbon's four valence hybrids:
$$f_s(\ce{C-C}) = \dfrac{1 - 2(0.2979)}{2} = 0.2021 \quad (20.2\%\;s)$$
$$\lambda_{\mathrm{CC}} = \dfrac{1 - 0.2021}{0.2021} = 3.948 \approx 3.95 \quad (\text{nearly }sp^4)$$
$$\theta_{\mathrm{CC}} = \arccos\!\left(-\dfrac{1}{3.948}\right) = \arccos(-0.2533) = 104.7^\circ$$

**(c) Outward Bend Angle (Banana Bonds):**
Because the two ring hybrids at each carbon diverge by $104.7^\circ$ while the nuclear triangle spans only $60^\circ$, each hybrid points symmetrically outward from the straight $\ce{C-C}$ internuclear line by:
$$\delta = \dfrac{104.7^\circ - 60.0^\circ}{2} = 22.4^\circ$$
This off-axis overlap reduces $\ce{C-C}$ bond strength and accounts for cyclopropane's high ring strain ($115\;\mathrm{kJ\cdot mol^{-1}}$) and alkene-like reactivity toward $\ce{Br2}$ and $\ce{H2}$.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-11-1-pp1',
          number: '11.1.1',
          title: String.raw`Steric Number, Hybridization, and $\ce{C-H}$ Acidity Ranking`,
          difficulty: 'Foundational',
          promptTex: String.raw`(a) Assign the VSEPR steric number, hybridization, and approximate bond angles around the underlined central atoms in $\ce{\underline{B}F3}$, $\ce{\underline{N}H4^+}$, $\ce{H-\underline{C}#N}$, and $\ce{\underline{C}H3-\underline{O}-H}$. (b) Rank ethane ($\ce{CH3CH3}$), ethene ($\ce{CH2=CH2}$), and ethyne ($\ce{HC#CH}$) in order of increasing $\ce{C-H}$ acidity and explain the trend using fractional $s$-character.`,
          hintTex: String.raw`Count $\sigma$ bonds plus lone pairs for steric number; higher $s$-character stabilizes the negative charge of the conjugate carbanion closer to the carbon nucleus.`,
          solutionTex: String.raw`**(a) Assignments:**
- $\ce{BF3}$: $\mathrm{SN} = 3$ ($3$ bonds, $0$ LP) $\implies sp^2$, $120^\circ$.
- $\ce{NH4^+}$: $\mathrm{SN} = 4$ ($4$ bonds, $0$ LP) $\implies sp^3$, $109.5^\circ$.
- $\ce{HCN}$: $\mathrm{SN} = 2$ ($2\;\sigma$ bonds, $0$ LP) $\implies sp$, $180^\circ$.
- $\ce{CH3OH}$: carbon has $\mathrm{SN} = 4 \implies sp^3$ ($\approx 109.5^\circ$); oxygen has $\mathrm{SN} = 4$ ($2$ bonds, $2$ LP) $\implies sp^3$ ($\approx 108.5^\circ$).

**(b) Acidity Ranking:**
$$\ce{CH3CH3}\;(sp^3,\;25\%\;s,\;\mathrm{p}K_a \approx 50) < \ce{CH2=CH2}\;(sp^2,\;33.3\%\;s,\;\mathrm{p}K_a \approx 44) < \ce{HC#CH}\;(sp,\;50\%\;s,\;\mathrm{p}K_a \approx 25)$$
Deprotonating $\ce{HC#CH}$ leaves a lone pair in an $sp$ orbital ($50\%\;s$-character), holding the negative charge much closer to the carbon nucleus and stabilizing $\ce{HC#C^-}$ far more effectively than an $sp^2$ or $sp^3$ carbanion.`,
        },
        {
          id: 'chem-11-1-pp2',
          number: '11.1.2',
          title: String.raw`Ammonia ($\ce{NH3}$) Hybridization Analysis via Coulson's Theorem`,
          difficulty: 'Standard',
          promptTex: String.raw`Ammonia ($\ce{NH3}$) has three equivalent $\ce{N-H}$ bonds with experimental bond angle $\angle(\ce{H-N-H}) = 107.0^\circ$. Calculate: (a) the hybridization index $\lambda_{\mathrm{NH}}$ and percent $s$-character of each $\ce{N-H}$ bonding hybrid; (b) the percent $s$-character and hybridization index $\lambda_{\mathrm{LP}}$ of nitrogen's lone-pair hybrid; and (c) the angle $\theta_{\mathrm{LP-NH}}$ between the lone pair and any $\ce{N-H}$ bond.`,
          hintTex: String.raw`Apply $3 f_s(\ce{N-H}) + f_s(\mathrm{LP}) = 1$, then use the general form $1 + \sqrt{\lambda_{\mathrm{NH}}\lambda_{\mathrm{LP}}}\cos\theta_{\mathrm{LP-NH}} = 0$.`,
          solutionTex: String.raw`**(a) $\ce{N-H}$ Bonding Hybrids:**
$$\lambda_{\mathrm{NH}} = -\dfrac{1}{\cos 107.0^\circ} = -\dfrac{1}{-0.2924} = 3.420 \quad (sp^{3.42})$$
$$f_s(\ce{N-H}) = \dfrac{1}{1 + 3.420} = 0.2262 \quad (22.6\%\;s)$$

**(b) Lone-Pair Hybrid:**
$$f_s(\mathrm{LP}) = 1 - 3(0.2262) = 0.3213 \quad (32.1\%\;s)$$
$$\lambda_{\mathrm{LP}} = \dfrac{1 - 0.3213}{0.3213} = 2.112 \quad (sp^{2.11})$$

**(c) Angle Between Lone Pair and $\ce{N-H}$ Bond:**
$$\cos\theta_{\mathrm{LP-NH}} = -\dfrac{1}{\sqrt{\lambda_{\mathrm{NH}}\lambda_{\mathrm{LP}}}} = -\dfrac{1}{\sqrt{(3.420)(2.112)}} = -\dfrac{1}{2.688} = -0.3721 \implies \theta_{\mathrm{LP-NH}} = 111.8^\circ$$
Notice that the lone pair bends away from the three $\ce{N-H}$ bonds ($111.8^\circ > 109.5^\circ > 107.0^\circ$), matching VSEPR repulsion exactly.`,
        },
        {
          id: 'chem-11-1-pp3',
          number: '11.1.3',
          title: String.raw`Proof of Orthonormality and Tetrahedral Angle for $sp^3$ Hybrids`,
          difficulty: 'Derivation',
          promptTex: String.raw`Consider the general normalized hybrid $\psi_i = c_{s,i}\,s + c_{p,i}(\hat{\mathbf{u}}_i \cdot \mathbf{p})$, where $\mathbf{p} = (p_x, p_y, p_z)$ and $\hat{\mathbf{u}}_i$ is a unit vector pointing along hybrid $i$. (a) Starting from $\langle \psi_i \mid \psi_i \rangle = 1$ and $\langle \psi_i \mid \psi_j \rangle = 0$ ($i \neq j$), derive **Coulson's theorem** $1 + \sqrt{\lambda_i \lambda_j}\cos\theta_{ij} = 0$, where $\lambda_i = \dfrac{c_{p,i}^2}{c_{s,i}^2}$. (b) Apply your result to four equivalent $sp^3$ orbitals to verify $\theta = \arccos\!\left(-\dfrac{1}{3}\right) = 109.47^\circ$ and confirm orthogonality of $\psi_1 = \dfrac{1}{2}(s + p_x + p_y + p_z)$ and $\psi_2 = \dfrac{1}{2}(s + p_x - p_y - p_z)$.`,
          hintTex: String.raw`Write $c_{s,i} = \dfrac{1}{\sqrt{1+\lambda_i}}$ and $c_{p,i} = \sqrt{\dfrac{\lambda_i}{1+\lambda_i}}$, and note that $\langle \hat{\mathbf{u}}_i \cdot \mathbf{p} \mid \hat{\mathbf{u}}_j \cdot \mathbf{p} \rangle = \hat{\mathbf{u}}_i \cdot \hat{\mathbf{u}}_j = \cos\theta_{ij}$.`,
          solutionTex: String.raw`**(a) Derivation of Coulson's Theorem:**
Normalization requires $c_{s,i}^2 + c_{p,i}^2 = 1$. Defining $\lambda_i = \dfrac{c_{p,i}^2}{c_{s,i}^2}$ gives $c_{s,i}^2(1 + \lambda_i) = 1$, hence:
$$c_{s,i} = \dfrac{1}{\sqrt{1 + \lambda_i}}, \qquad c_{p,i} = \sqrt{\dfrac{\lambda_i}{1 + \lambda_i}}$$
Evaluating the inner product between distinct hybrids $\psi_i$ and $\psi_j$ using $\langle s \mid p_k \rangle = 0$ and $\langle p_k \mid p_m \rangle = \delta_{km}$:
$$\langle \psi_i \mid \psi_j \rangle = c_{s,i} c_{s,j} + c_{p,i} c_{p,j}\,(\hat{\mathbf{u}}_i \cdot \hat{\mathbf{u}}_j) = \dfrac{1 + \sqrt{\lambda_i \lambda_j}\cos\theta_{ij}}{\sqrt{(1 + \lambda_i)(1 + \lambda_j)}} = 0$$
Since the denominator is strictly positive, the numerator must vanish:
$$1 + \sqrt{\lambda_i \lambda_j}\cos\theta_{ij} = 0$$

**(b) Tetrahedral Verification:**
For four equivalent hybrids, $\sum_{i=1}^4 f_{s,i} = 4 f_s = 1 \implies f_s = \dfrac{1}{4}$, so $\lambda = \dfrac{3/4}{1/4} = 3$ and $\cos\theta = -\dfrac{1}{3} \implies \theta = 109.47^\circ$. Checking $\psi_1$ and $\psi_2$:
$$\langle \psi_1 \mid \psi_2 \rangle = \dfrac{1}{4}(1\cdot 1 + 1\cdot 1 + 1\cdot(-1) + 1\cdot(-1)) = \dfrac{1}{4}(2 - 2) = 0$$`,
        },
      ],
      formulaSheet: [
        {
          name: 'Heitler-London Energy',
          formulaTex: String.raw`E_{\pm} = 2E_{1s} + \dfrac{J \pm K}{1 \pm S^2} \qquad (+:\;\text{singlet bonding},\;-:\;\text{triplet antibonding})`,
          conditionNote: String.raw`Requires $K < 0$; overlap integral $S = \int \phi_A^* \phi_B\,d\tau$.`,
        },
        {
          name: 'Coulson Hybridization Theorem',
          formulaTex: String.raw`1 + \sqrt{\lambda_i \lambda_j}\cos\theta_{ij} = 0, \qquad f_{s,i} = \dfrac{1}{1 + \lambda_i}, \qquad \sum_i f_{s,i} = 1`,
          conditionNote: String.raw`Exact for orthonormal $s$/$p$ hybrids; reduces to $\cos\theta = -\dfrac{1}{\lambda}$ for equivalent orbitals.`,
        },
      ],
      commonMistakes: [
        String.raw`Treating hybridization as a physical "force" that causes geometry rather than a mathematical basis transformation that optimizes directional overlap for an observed geometry.`,
        String.raw`Forgetting to include lone pairs in the steric number (e.g., classifying $\ce{N}$ in $\ce{H-C#N}$ as unhybridized instead of $sp$, or $\ce{O}$ in $\ce{H2O}$ as $sp$ instead of $\approx sp^3$).`,
        String.raw`Assuming main-group hypercoordinate species like $\ce{SF6}$ rely heavily on $3d$ orbital covalent bonding when modern calculations show $< 5\%$ $3d$ participation.`,
      ],
    },
    {
      id: 'chem-11-2',
      chapterNumber: 11,
      sectionCode: '11.2',
      title: String.raw`Multiple Covalent Bonds: Sigma ($\sigma$), Pi ($\pi$), and Delta ($\delta$) Frameworks, Conjugation, and Rotational Barriers`,
      status: 'published',
      estimatedMinutes: 35,
      prerequisites: ['chem-11-1'],
      toolConnections: [
        {
          pageId: 'molecular-geometry',
          label: 'Molecular Geometry & Dipole Explorer',
          context: String.raw`Visualize planar alkene $sp^2$ frameworks, linear alkyne $sp$ geometry, and restricted cis/trans arrangements.`,
        },
      ],
      learningObjectives: [
        String.raw`Classify covalent overlaps by internuclear nodal symmetry into cylindrical **$\sigma$** ($0$ nodal planes), **$\pi$** ($1$ nodal plane), and **$\delta$** ($2$ orthogonal nodal planes, as in quadruple metal-metal bonds).`,
        String.raw`Count $\sigma$ and $\pi$ bonds across complex organic and inorganic molecules and explain why second-row $\pi$ bonds are far stronger than third-row $\pi$ bonds (**double-bond rule**).`,
        String.raw`Relate $\pi$-bond overlap geometry to **restricted rotation** around double bonds, **cis/trans ($E/Z$) isomerism**, and perpendicular vs. coplanar terminal planes in **cumulenes** (allene vs. butatriene).`,
        String.raw`Identify **resonance-enforced rehybridization** in amides, enolates, and heterocycles (pyrrole vs. pyridine) where a heteroatom adopts $sp^2$ geometry to delocalize a lone pair into an adjacent $\pi$ system.`,
      ],
      overviewTex: String.raw`Single covalent bonds rely exclusively on head-on **$\sigma$ overlap** along the internuclear axis, whereas double, triple, and quadruple bonds layer additional side-by-side **$\pi$** and face-to-face **$\delta$** interactions onto the $\sigma$ skeleton. Because $\pi$ overlap demands strict parallel alignment of unhybridized $p$ orbitals, multiple bonds directly govern molecular planarity, cis/trans isomerism, peptide backbone rigidity, and the stark structural divide between Period $2$ molecular gases ($\ce{CO2}$, $\ce{N2}$) and Period $3$ extended networks ($\ce{SiO2}$, $\ce{P4}$).`,
      lectureBlocks: [
        {
          id: 'chem-11-2-b1',
          heading: String.raw`1. Axial Symmetry Classification: $\sigma$, $\pi$, and $\delta$ Bonds and the Double-Bond Rule`,
          bodyTex: String.raw`Covalent overlaps are classified rigorously by the number of nodal planes containing the internuclear axis ($z$-axis):
- **Sigma ($\sigma$) bond ($0$ axial nodal planes):** Formed by head-on overlap ($s\text{-}s$, $s\text{-}p_z$, $p_z\text{-}p_z$, $sp^n\text{-}sp^m$, or $d_{z^2}\text{-}d_{z^2}$). Electron density is concentrated directly between the nuclei and is cylindrically symmetric ($C_\infty$) around the bond axis. Every covalent connection contains **exactly one $\sigma$ bond**.
- **Pi ($\pi$) bond ($1$ axial nodal plane):** Formed by lateral side-by-side overlap of parallel unhybridized $p_x\text{-}p_x$ or $p_y\text{-}p_y$ (or $p\text{-}d_\pi$, $d_\pi\text{-}d_\pi$) orbitals. Electron density sits in two lobes above and below the internuclear nodal plane. A double bond consists of $1\;\sigma + 1\;\pi$; a triple bond consists of $1\;\sigma + 2\;\pi$ (mutually perpendicular).
- **Delta ($\delta$) bond ($2$ orthogonal axial nodal planes):** Formed by face-to-face overlap of four-lobed $d_{xy}\text{-}d_{xy}$ (or $d_{x^2-y^2}$) orbitals in transition-metal dimers such as $\ce{[Re2Cl8]^{2-}}$, which forms a **quadruple bond** ($1\;\sigma + 2\;\pi + 1\;\delta$) locking the two $\ce{ReCl4}$ squares into an **eclipsed** conformation.

Because lateral $\pi$ overlap places electron density farther from the internuclear line than head-on $\sigma$ overlap, a $\pi$ bond is generally weaker than a $\sigma$ bond between the same atoms:
$$D(\ce{C-C}) \approx 347\;\mathrm{kJ\cdot mol^{-1}}, \qquad D(\ce{C=C}) \approx 614\;\mathrm{kJ\cdot mol^{-1}} \implies D_\pi(\ce{C=C}) \approx 267\;\mathrm{kJ\cdot mol^{-1}}$$
$$D(\ce{C#C}) \approx 839\;\mathrm{kJ\cdot mol^{-1}} \implies D_{\pi,2}(\ce{C#C}) \approx 225\;\mathrm{kJ\cdot mol^{-1}}$$
For **Period $2$** elements ($\ce{C, N, O}$), compact $2p$ orbitals overlap tightly at short internuclear distances, making $\pi$ bonds robust. For **Period $3$** and heavier main-group elements ($\ce{Si, P, S}$), larger atomic cores lengthen the $\sigma$ bond so severely that diffuse $3p\text{-}3p$ lateral overlap becomes very weak (the **double-bond rule**). Comparing thermodynamic budgets proves the structural consequence:
- **Carbon vs. Silicon oxides:** Breaking one $\ce{C=O}$ $\pi$ bond ($799 - 358 = 441\;\mathrm{kJ\cdot mol^{-1}}$) to form two extra $\ce{C-O}$ single bonds is unfavorable ($2 \times 358 = 716 < 799\;\mathrm{kJ\cdot mol^{-1}}$), so $\ce{CO2}$ stays a discrete linear gas. For silicon, $2 D(\ce{Si-O}) = 2(452) = 904\;\mathrm{kJ\cdot mol^{-1}} \gg D(\ce{Si=O}) \approx 640\;\mathrm{kJ\cdot mol^{-1}}$, so $\ce{SiO2}$ (quartz) polymerizes into a rigid 3D $\sigma$-bonded network solid.
- **Nitrogen vs. Phosphorus:** $D(\ce{N#N}) = 945 \gg 3 D(\ce{N-N}) = 3(160) = 480\;\mathrm{kJ\cdot mol^{-1}}$ (favoring diatomic $\ce{N2}$), whereas $D(\ce{P#P}) = 485 < 3 D(\ce{P-P}) = 3(200) = 600\;\mathrm{kJ\cdot mol^{-1}}$ (favoring tetrahedral single-bonded white phosphorus $\ce{P4}$).`,
        },
        {
          id: 'chem-11-2-b2',
          heading: '2. Rotational Barriers, Cis/Trans Isomerism, and Cumulene Stereochemistry',
          bodyTex: String.raw`Because a $\sigma$ bond is cylindrically symmetric around the internuclear axis, rotating one $\ce{-CH3}$ group relative to the other in ethane ($\ce{H3C-CH3}$) leaves $\sigma$ overlap intact. The modest barrier ($V_0 \approx 12\;\mathrm{kJ\cdot mol^{-1}}$) comes solely from torsional eclipsing interactions, allowing rotation $> 10^{10}$ times per second at $298\;\mathrm{K}$.

By contrast, twisting a $\ce{C=C}$ double bond by dihedral angle $\phi$ scales the lateral $p_z\text{-}p_z$ overlap as $S_\pi(\phi) = S_\pi(0)\cos\phi$, giving a torsional potential energy barrier:
$$V(\phi) \approx \dfrac{V_\pi}{2}\big(1 - \cos 2\phi\big) = V_\pi\sin^2\phi$$
At $\phi = 90^\circ$, $\pi$ overlap drops to **zero** ($V(90^\circ) = V_\pi \approx 260\;\mathrm{kJ\cdot mol^{-1}}$ for simple alkenes). Because $\dfrac{V_\pi}{RT} \approx \dfrac{260\,000}{2479} \approx 105$ at $298\;\mathrm{K}$, thermal isomerization is completely frozen ($e^{-105} \approx 10^{-46}$), locking **\textit{cis}/\textit{trans} ($Z/E$) geometric isomers** (such as *cis*- and *trans*-$2$-butene, or $11$-*cis*-retinal in human vision) as isolable distinct compounds.

In **cumulenes** containing $m$ consecutive $\ce{C=C}$ double bonds ($\ce{H2C=(C=)_{m-1}CH2}$), every internal carbon is $sp$-hybridized and uses **two mutually orthogonal $p$ orbitals** ($p_x$ and $p_y$) to form its left and right $\pi$ bonds:
- **Even $m$ ($m = 2$, allene $\ce{H2C=C=CH2}$):** If the left $\pi$ bond uses $p_x$, the right $\pi$ bond *must* use $p_y$. Consequently, the two terminal $\ce{CH2}$ planes are forced to be **perpendicular ($90^\circ$)**. Substituting both ends ($\ce{abC=C=Cab}$, $a \neq b$) creates a non-superimposable mirror image (**axial chirality**) even with zero tetrahedral stereocenters.
- **Odd $m$ ($m = 3$, $1,2,3$-butatriene $\ce{H2C=C=C=CH2}$):** The $\pi$ planes alternate $p_x \to p_y \to p_x$, forcing the two terminal $\ce{CH2}$ groups back into **coplanarity ($0^\circ$)** and restoring classical *cis*/*trans* ($E/Z$) isomerism.`,
        },
        {
          id: 'chem-11-2-b3',
          heading: '3. Resonance-Enforced Rehybridization: Amides, Enolates, and Heterocycles',
          bodyTex: String.raw`A subtle trap in naive steric-number counting occurs whenever an atom bearing a lone pair sits **directly adjacent to a $\pi$ bond or empty $p$ orbital**. Consider formamide ($\ce{H-C(=O)-NH2}$) or any protein **peptide bond** ($\ce{-C(=O)-NH-}$):
- Naive counting on nitrogen ($3\;\sigma$ bonds + $1$ lone pair $\implies \mathrm{SN} = 4$) predicts a pyramidal $sp^3$ nitrogen and free $\ce{C-N}$ rotation.
- In reality, rehybridizing nitrogen from $sp^3$ to **planar $sp^2$** places its lone pair into an unhybridized $2p_z$ orbital parallel to the $\ce{C=O}$ $\pi$ bond. Delocalizing that lone pair across the $3$-atom $\ce{O=C-N}$ framework ($\ce{O=C-NH2 <-> ^-O-C=N^+H2}$) releases $\approx 80\;\mathrm{kJ\cdot mol^{-1}}$ of resonance stabilization.
- As a result, every peptide linkage is **strictly planar** with partial $\ce{C-N}$ double-bond character ($133\;\mathrm{pm}$ vs. $147\;\mathrm{pm}$ for an ordinary $\ce{C-N}$ single bond) and a substantial rotational barrier of $75\text{ to }85\;\mathrm{kJ\cdot mol^{-1}}$, which serves as the structural scaffold for protein $\alpha$-helices and $\beta$-sheets.

**General Lone-Pair Hybridization Rule:**
1. If a heteroatom already participates in a double bond inside a ring (e.g., **pyridine**, $\ce{C5H5N}$), its $2p_z$ orbital is already committed to the ring $\pi$ bond; therefore its lone pair *must* sit in an in-plane **$sp^2$ hybrid orbital** perpendicular to the $\pi$ cloud (making pyridine a good base, $\mathrm{p}K_a(\ce{pyH^+}) = 5.2$).
2. If a heteroatom has only single bonds next to a conjugated ring or $\pi$ bond (e.g., **pyrrole**, $\ce{C4H4NH}$, or **furan**, $\ce{C4H4O}$), it rehybridizes to **$sp^2$** and places *one* lone pair into the unhybridized $2p_z$ orbital to participate in the conjugated $\pi$ sextet (making pyrrole nearly non-basic, $\mathrm{p}K_a(\ce{pyrH^+}) = -3.8$, because protonation destroys aromaticity). In furan, oxygen's *second* lone pair remains localized in an in-plane $sp^2$ hybrid.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-11-2-ex1',
          number: '11.2.1',
          title: String.raw`Complete $\sigma$/$\pi$ Accounting and Resonance Rehybridization in Acrylonitrile and Formamide`,
          promptTex: String.raw`Determine the total number of $\sigma$ and $\pi$ bonds, assign the true hybridization of every non-hydrogen atom, and identify the orbital holding every lone pair in: (a) acrylonitrile, $\ce{H2C=CH-C#N}$; and (b) formamide, $\ce{H-C(=O)-NH2}$.`,
          stepsNote: String.raw`Count $1\;\sigma$ bond for every single, double, or triple linkage, add $1\;\pi$ per double bond and $2\;\pi$ per triple bond, and check whether any lone pair can conjugate with an adjacent $\pi$ bond.`,
          solutionTex: String.raw`**(a) Acrylonitrile ($\ce{H2C_{(1)}=C_{(2)}H-C_{(3)}}\equiv\ce{N}$):**
- **$\sigma$ bonds:** $3\;(\ce{C-H}) + 2\;(\ce{C-C}) + 1\;(\ce{C-N}) = 6\;\sigma$ bonds.
- **$\pi$ bonds:** $1\;(\text{in }\ce{C=C}) + 2\;(\text{in }\ce{C#N}) = 3\;\pi$ bonds.
- **Hybridizations & lone pair:**
  - $\mathrm{C}_{(1)}$ ($\mathrm{SN} = 3$): $sp^2$ (uses $p_z$ for $\ce{C=C}$ $\pi$ bond).
  - $\mathrm{C}_{(2)}$ ($\mathrm{SN} = 3$): $sp^2$ (uses $p_z$ for $\ce{C=C}$ $\pi$ bond).
  - $\mathrm{C}_{(3)}$ ($\mathrm{SN} = 2$): $sp$ (uses $p_z$ and $p_y$ for the two $\ce{C#N}$ $\pi$ bonds; its $p_z$ conjugates continuously with the $\ce{C=C}$ $\pi$ bond).
  - $\mathrm{N}$ ($\mathrm{SN} = 1\;\sigma + 1\;\text{LP} = 2$): $sp$; its lone pair sits in an **$sp$ hybrid orbital** pointing outward along the linear axis.

**(b) Formamide ($\ce{H-C(=O)-NH2}$):**
- **$\sigma$ bonds:** $1\;(\ce{C-H}) + 1\;(\ce{C-O}) + 1\;(\ce{C-N}) + 2\;(\ce{N-H}) = 5\;\sigma$ bonds.
- **$\pi$ bonds:** $1$ localized in the major Lewis contributor (delocalized across the $3$-center $\ce{O-C-N}$ $\pi$ network).
- **Hybridizations & lone pairs:**
  - $\mathrm{C}$ ($\mathrm{SN} = 3$): $sp^2$ (trigonal planar).
  - $\mathrm{O}$ ($\mathrm{SN} = 1\;\sigma + 2\;\text{LP} = 3$): $sp^2$; both lone pairs occupy in-plane **$sp^2$ orbitals** while $2p_z$ forms the $\ce{C=O}$ $\pi$ bond.
  - $\mathrm{N}$: **Rehybridizes from $sp^3$ to $sp^2$** so its lone pair occupies the unhybridized **$2p_z$ orbital** parallel to the carbonyl $\pi$ system, making all $6$ atoms of formamide strictly coplanar.`,
        },
        {
          id: 'chem-11-2-ex2',
          number: '11.2.2',
          title: String.raw`Thermochemical Origin of the Double-Bond Rule: $\ce{N2}$ vs. $\ce{P4}$ and $\ce{CO2}$ vs. $\ce{SiO2}$`,
          promptTex: String.raw`Using average bond enthalpies ($D$ in $\mathrm{kJ\cdot mol^{-1}}$): $D(\ce{N-N}) = 160$, $D(\ce{N#N}) = 945$, $D(\ce{P-P}) = 200$, $D(\ce{P#P}) = 485$, $D(\ce{C-O}) = 358$, $D(\ce{C=O}) = 799$, $D(\ce{Si-O}) = 452$, and $D(\ce{Si=O}) = 640$: (a) calculate $\Delta H^\circ$ per mole of $\ce{E4}$ for the tetramerization $2\;\ce{E2(g) -> E4(s)}$ ($\ce{E = N, P}$, where tetrahedral $\ce{E4}$ contains $6$ single $\ce{E-E}$ bonds); and (b) calculate $\Delta H^\circ$ per mole of $\ce{EO2}$ for polymerizing monomeric $\ce{O=E=O(g)}$ into a $4$-coordinate $\sigma$-bonded network $\ce{EO2(s)}$ ($\ce{E = C, Si}$).`,
          stepsNote: String.raw`Apply $\Delta H^\circ \approx \sum D(\text{broken}) - \sum D(\text{formed})$. In a $4$-coordinate $\ce{EO2}$ network, every $\ce{E}$ atom forms $4$ single $\ce{E-O}$ bonds (each $\ce{O}$ bridges $2$ $\ce{E}$ atoms), so $1\;\mathrm{mol}\;\ce{EO2}$ contains $4\;\mathrm{mol}$ of $\ce{E-O}$ single bonds.`,
          solutionTex: String.raw`**(a) Tetramerization $2\;\ce{E#E -> E4}$ (breaks $2$ triple bonds, forms $6$ single bonds):**
- For **nitrogen** ($\ce{2 N2 -> N4}$):
$$\Delta H^\circ = 2 D(\ce{N#N}) - 6 D(\ce{N-N}) = 2(945) - 6(160) = 1890 - 960 = +930\;\mathrm{kJ\cdot mol^{-1}}$$
This large endothermicity explains why $\ce{N2}$ never polymerizes at ambient pressure and why polynitrogen solids are high-energy explosives.
- For **phosphorus** ($\ce{2 P2 -> P4}$):
$$\Delta H^\circ = 2 D(\ce{P#P}) - 6 D(\ce{P-P}) = 2(485) - 6(200) = 970 - 1200 = -230\;\mathrm{kJ\cdot mol^{-1}}$$
Even after subtracting $\approx 95\;\mathrm{kJ\cdot mol^{-1}}$ of $60^\circ$ tetrahedral ring strain in $\ce{P4}$, oligomerization remains strongly exothermic because $3p\text{-}3p$ $\pi$ overlap in $\ce{P2}$ is weak.

**(b) Polymerization $\ce{O=E=O -> (EO2)_n}$ (breaks $2$ double bonds, forms $4$ single bonds per $\ce{E}$):**
- For **carbon** ($\ce{CO2}$):
$$\Delta H^\circ = 2 D(\ce{C=O}) - 4 D(\ce{C-O}) = 2(799) - 4(358) = 1598 - 1432 = +166\;\mathrm{kJ\cdot mol^{-1}}$$
Monomeric $\ce{CO2}$ is thermodynamically favored (polymeric $\ce{CO2}$ requires $> 40\;\mathrm{GPa}$ pressure).
- For **silicon** ($\ce{SiO2}$):
$$\Delta H^\circ = 2 D(\ce{Si=O}) - 4 D(\ce{Si-O}) = 2(640) - 4(452) = 1280 - 1808 = -528\;\mathrm{kJ\cdot mol^{-1}}$$
Network silica (quartz) is overwhelmingly stabilized over monomeric $\ce{O=Si=O}$.`,
        },
        {
          id: 'chem-11-2-ex3',
          number: '11.2.3',
          title: String.raw`Peptide Bond Rotational Rate and Half-Life at $298.15\;\mathrm{K}$`,
          promptTex: String.raw`Using Eyring transition-state kinetics $k = \dfrac{k_B T}{h}\exp\!\left(-\dfrac{\Delta G^\ddagger}{RT}\right)$ at $T = 298.15\;\mathrm{K}$ (where $\dfrac{k_B T}{h} = 6.21 \times 10^{12}\;\mathrm{s^{-1}}$ and $RT = 2.479\;\mathrm{kJ\cdot mol^{-1}}$): (a) compute the ratio of rotational rates $\dfrac{k_{\mathrm{ethane}}}{k_{\mathrm{amide}}}$ between an ethane $\ce{C-C}$ single bond ($\Delta G^\ddagger = 12.0\;\mathrm{kJ\cdot mol^{-1}}$) and a resonance-stabilized amide $\ce{C-N}$ bond ($\Delta G^\ddagger = 80.0\;\mathrm{kJ\cdot mol^{-1}}$); and (b) compute the rotational half-life $t_{1/2} = \dfrac{\ln 2}{k_{\mathrm{amide}}}$ of the amide bond at room temperature.`,
          stepsNote: String.raw`The prefactor $\dfrac{k_B T}{h}$ cancels cleanly in the ratio, leaving $\exp\!\left(\dfrac{\Delta G^\ddagger_{\mathrm{amide}} - \Delta G^\ddagger_{\mathrm{ethane}}}{RT}\right)$.`,
          solutionTex: String.raw`**(a) Rate Ratio:**
$$\dfrac{k_{\mathrm{ethane}}}{k_{\mathrm{amide}}} = \exp\!\left(\dfrac{80.0 - 12.0}{2.479}\right) = \exp\!\left(\dfrac{68.0}{2.479}\right) = \exp(27.43) = 8.19 \times 10^{11}$$
Amide bond rotation is nearly a **trillion times slower** than rotation around a saturated $\ce{C-C}$ single bond.

**(b) Room-Temperature Amide Rotation Rate and Half-Life:**
$$k_{\mathrm{amide}} = (6.21 \times 10^{12}\;\mathrm{s^{-1}})\exp\!\left(-\dfrac{80.0}{2.479}\right) = (6.21 \times 10^{12})\exp(-32.27) = (6.21 \times 10^{12})(9.66 \times 10^{-15}) = 0.0600\;\mathrm{s^{-1}}$$
$$t_{1/2} = \dfrac{\ln 2}{k_{\mathrm{amide}}} = \dfrac{0.6931}{0.0600\;\mathrm{s^{-1}}} = 11.6\;\mathrm{s}$$
Because $t_{1/2}$ is on the order of seconds, the two methyl groups of $N,N$-dimethylformamide ($\ce{HCON(CH3)2}$) appear as two distinct peaks in room-temperature $^1\mathrm{H}$ NMR spectroscopy and coalesce only when heated above $\approx 390\;\mathrm{K}$.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-11-2-pp1',
          number: '11.2.1',
          title: String.raw`Allene vs. Butatriene Cumulene Geometry`,
          difficulty: 'Foundational',
          promptTex: String.raw`(a) Assign the hybridization of every carbon atom in allene ($\ce{H2C=C=CH2}$) and $1,2,3$-butatriene ($\ce{H2C=C=C=CH2}$). (b) Predict whether the two terminal $\ce{CH2}$ groups are coplanar or perpendicular in each molecule, and state which substituted derivative ($\ce{ClHC=C=CHCl}$ vs. $\ce{ClHC=C=C=CHCl}$) exhibits cis/trans isomerism vs. optical chirality.`,
          hintTex: String.raw`Track the alternating $p_x$ and $p_y$ $\pi$ planes step by step across consecutive $sp$ carbons.`,
          solutionTex: String.raw`**(a) Hybridizations:**
- Allene: $sp^2\text{-}sp\text{-}sp^2$.
- $1,2,3$-Butatriene: $sp^2\text{-}sp\text{-}sp\text{-}sp^2$.

**(b) Terminal Planes & Isomerism:**
- In allene ($2$ double bonds), the two $\pi$ bonds use orthogonal $p_x$ and $p_y$ orbitals, forcing the terminal $\ce{CH2}$ planes to be **perpendicular ($90^\circ$)**. Therefore $\ce{ClHC=C=CHCl}$ exists as a pair of non-superimposable enantiomers (**chiral**, no cis/trans isomers).
- In butatriene ($3$ double bonds), the $\pi$ planes alternate $p_x \to p_y \to p_x$, so both terminal $\ce{CH2}$ groups lie in the **same plane ($0^\circ$)**. Therefore $\ce{ClHC=C=C=CHCl}$ exists as achiral **cis ($Z$) and trans ($E$) geometric isomers**.`,
        },
        {
          id: 'chem-11-2-pp2',
          number: '11.2.2',
          title: String.raw`Lone-Pair Orbitals and Basicity in Pyridine, Pyrrole, and Aniline`,
          difficulty: 'Standard',
          promptTex: String.raw`Specify the nitrogen hybridization and the exact orbital housing the nitrogen lone pair in (a) pyridine ($\ce{C5H5N}$), (b) pyrrole ($\ce{C4H4NH}$), and (c) aniline ($\ce{C6H5NH2}$). Explain why pyridine is roughly $10^9$ times more basic than pyrrole in water.`,
          hintTex: String.raw`Ask whether nitrogen's $2p_z$ orbital is already used in a ring $\ce{C=N}$ $\pi$ bond or is free to accept the lone pair into the conjugated ring.`,
          solutionTex: String.raw`- **Pyridine ($\ce{C5H5N}$):** Nitrogen is $sp^2$; its $2p_z$ orbital already forms a ring $\pi$ bond, so its lone pair sits in an outward-pointing **$sp^2$ hybrid orbital** orthogonal to the aromatic sextet. Protonation forms $\ce{C5H5NH^+}$ without disturbing aromaticity ($\mathrm{p}K_a = 5.2$).
- **Pyrrole ($\ce{C4H4NH}$):** Nitrogen rehybridizes to $sp^2$ so its lone pair occupies the **$2p_z$ orbital** to complete the $6\;\pi$-electron aromatic sextet. Protonating nitrogen removes that pair from conjugation and destroys aromaticity ($\mathrm{p}K_a = -3.8$, roughly $10^9$ times weaker base than pyridine).
- **Aniline ($\ce{C6H5NH2}$):** Nitrogen approaches $sp^2$ planarity (partially pyramidalized) to delocalize its lone pair into the benzene $\pi$ system, making aniline weaker as a base ($\mathrm{p}K_a = 4.6$) than aliphatic cyclohexylamine ($\mathrm{p}K_a = 10.6$).`,
        },
        {
          id: 'chem-11-2-pp3',
          number: '11.2.3',
          title: String.raw`Angular Dependence of $\pi$ and $\delta$ Overlap Integrals`,
          difficulty: 'Derivation',
          promptTex: String.raw`(a) Two $p_x$ orbitals on centers $A$ and $B$ along the $z$-axis are twisted relative to each other by dihedral angle $\phi$ so that $\phi_B(\phi) = \cos\phi\,p_{x,B} + \sin\phi\,p_{y,B}$. Prove that the overlap integral varies as $S_\pi(\phi) = S_\pi(0)\cos\phi$, and if stabilization scales as $S_\pi(\phi)^2$, show that the torsional energy is $V(\phi) = \dfrac{V_\pi}{2}(1 - \cos 2\phi)$. (b) Repeat for a $\delta$ bond formed by $d_{xy}$ orbitals, where rotating by $\phi$ transforms $d_{xy,B}(\phi) = \cos(2\phi)\,d_{xy,B} - \sin(2\phi)\,d_{x^2-y^2,B}$, and identify the twist angle $\phi$ at which $\delta$ overlap vanishes (explaining why $\ce{[Re2Cl8]^{2-}}$ is eclipsed).`,
          hintTex: String.raw`Use orthogonality $\langle p_{x,A} \mid p_{y,B} \rangle = 0$ and $\langle d_{xy,A} \mid d_{x^2-y^2,B} \rangle = 0$, together with the double-angle identity $\sin^2\phi = \dfrac{1 - \cos 2\phi}{2}$.`,
          solutionTex: String.raw`**(a) $\pi$-Bond Torsional Potential:**
$$S_\pi(\phi) = \langle p_{x,A} \mid \cos\phi\,p_{x,B} + \sin\phi\,p_{y,B} \rangle = \cos\phi\,\langle p_{x,A} \mid p_{x,B} \rangle + 0 = S_\pi(0)\cos\phi$$
If the $\pi$ stabilization energy is $E_\pi(\phi) = -V_\pi \cos^2\phi$, then the energy cost relative to $\phi = 0$ is:
$$V(\phi) = E_\pi(\phi) - E_\pi(0) = V_\pi(1 - \cos^2\phi) = V_\pi\sin^2\phi = \dfrac{V_\pi}{2}(1 - \cos 2\phi)$$
which peaks at $\phi = 90^\circ$ where $S_\pi(90^\circ) = 0$.

**(b) $\delta$-Bond Torsional Potential:**
$$S_\delta(\phi) = \langle d_{xy,A} \mid \cos(2\phi)\,d_{xy,B} - \sin(2\phi)\,d_{x^2-y^2,B} \rangle = S_\delta(0)\cos(2\phi)$$
Overlap vanishes completely at $2\phi = 90^\circ \implies \phi = 45^\circ$ (the staggered $D_{4d}$ conformation of $\ce{[Re2Cl8]^{2-}}$). Thus, despite steric $\ce{Cl\cdots Cl}$ repulsion, $\ce{[Re2Cl8]^{2-}}$ adopts the **eclipsed** ($D_{4h}$, $\phi = 0^\circ$) geometry to preserve its fourth ($\delta$) bond.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Sigma/Pi Multiplicity Count',
          formulaTex: String.raw`\text{Single} = 1\,\sigma, \qquad \text{Double} = 1\,\sigma + 1\,\pi, \qquad \text{Triple} = 1\,\sigma + 2\,\pi, \qquad \text{Quadruple} = 1\,\sigma + 2\,\pi + 1\,\delta`,
          conditionNote: String.raw`Nodal planes containing the internuclear axis: $0$ ($\sigma$), $1$ ($\pi$), $2$ ($\delta$).`,
        },
        {
          name: 'Pi Torsional Barrier',
          formulaTex: String.raw`S_\pi(\phi) = S_\pi(0)\cos\phi, \qquad V(\phi) = V_\pi\sin^2\phi = \dfrac{V_\pi}{2}(1 - \cos 2\phi)`,
          conditionNote: String.raw`Zero $\pi$ overlap at $\phi = 90^\circ$; zero $\delta$ overlap at $\phi = 45^\circ$.`,
        },
      ],
      commonMistakes: [
        String.raw`Counting a double bond as $2\;\pi$ bonds instead of $1\;\sigma + 1\;\pi$, or including $\pi$ bonds in VSEPR steric numbers.`,
        String.raw`Assigning pyramidal $sp^3$ hybridization to amide or pyrrole nitrogens without recognizing resonance-driven rehybridization to planar $sp^2$.`,
        String.raw`Assuming allene ($\ce{H2C=C=CH2}$) is planar like ethene; the central $sp$ carbon enforces a $90^\circ$ twist between the two terminal $\ce{CH2}$ planes.`,
      ],
    },
    {
      id: 'chem-11-3',
      chapterNumber: 11,
      sectionCode: '11.3',
      title: 'Molecular Orbital Theory Foundations: LCAO Secular Equations, Overlap, and First-Period Diatomics',
      status: 'published',
      estimatedMinutes: 40,
      prerequisites: ['chem-8-4', 'chem-8-5', 'chem-11-1'],
      toolConnections: [
        {
          pageId: 'molecular-orbitals',
          label: 'Diatomic Molecular Orbitals',
          context: String.raw`Explore bonding and antibonding LCAO splitting, overlap $S$, and Period $1$ to $2$ diatomic configurations.`,
        },
      ],
      mathConnections: [
        {
          sectionId: '3-4',
          sectionCode: '3.4',
          label: 'Eigenvalues, Eigenvectors, and Similarity Diagonalization',
          context: String.raw`Solve the generalized $2 \times 2$ secular determinant $\det(\mathbf{H} - E\mathbf{S}) = 0$ for MO energies and coefficients.`,
        },
      ],
      learningObjectives: [
        String.raw`Identify experimental phenomena that localized Valence Bond theory fails to predict (such as $\ce{O2}$ and $\ce{B2}$ paramagnetism, fractional bond orders in $\ce{H2^+}$ and $\ce{He2^+}$, and delocalized photoelectron bands).`,
        String.raw`Derive the $2 \times 2$ **LCAO-MO secular determinant** via the Rayleigh-Ritz variational principle and solve for homonuclear bonding ($E_+$) and antibonding ($E_-$) eigenvalues with non-zero overlap $S$.`,
        String.raw`Prove why antibonding destabilization exceeds bonding stabilization ($\dfrac{|\Delta E_-|}{|\Delta E_+|} = \dfrac{1+S}{1-S} > 1$) and why closed-shell $\ce{He2}$ is net repulsive.`,
        String.raw`Assign **gerade ($g$)** and **ungerade ($u$)** inversion parities to homonuclear $\sigma$ and $\pi$ MOs, compute bond orders $\mathrm{BO} = \dfrac{N_{\mathrm{b}} - N_{\mathrm{a}}}{2}$, and calculate spin-only magnetic moments $\mu_{\mathrm{so}} = \sqrt{n(n+2)}\;\mu_B$.`,
      ],
      overviewTex: String.raw`Despite its intuitive geometric power, localized Valence Bond theory breaks down when electrons delocalize over an entire molecule: simple Lewis/VB diagrams predict that $\ce{O2}$ is diamagnetic (whereas liquid oxygen is vividly pulled between the poles of a magnet) and struggle to explain one-electron bonds ($\ce{H2^+}$) or three-electron bonds ($\ce{He2^+}$). **Molecular Orbital (MO) theory**, developed by Friedrich Hund, Robert Mulliken, and John Lennard-Jones, abandons localized two-atom electron pairs and constructs true **delocalized molecular eigenstates** spanning every nucleus as linear combinations of atomic orbitals (**LCAO**).`,
      lectureBlocks: [
        {
          id: 'chem-11-3-b1',
          heading: String.raw`1. The LCAO Variational Principle and the $2 \times 2$ Secular Determinant`,
          bodyTex: String.raw`Consider the simplest molecule in nature, the dihydrogen cation $\ce{H2^+}$, with one electron moving in the field of two protons $A$ and $B$ separated by distance $R$. We construct a trial **Linear Combination of Atomic Orbitals (LCAO)** from normalized $1s$ atomic orbitals $\phi_A$ and $\phi_B$:
$$\psi = c_A \phi_A + c_B \phi_B$$
By the **Rayleigh-Ritz variational theorem**, the best approximation to the ground-state energy minimizes the expectation value:
$$E(c_A, c_B) = \dfrac{\langle \psi \mid \hat{H} \mid \psi \rangle}{\langle \psi \mid \psi \rangle} = \dfrac{c_A^2 H_{AA} + 2 c_A c_B H_{AB} + c_B^2 H_{BB}}{c_A^2 + 2 c_A c_B S + c_B^2}$$
where we define three fundamental real matrix elements:
- **Coulomb integral** $\alpha = H_{AA} = H_{BB} = \int \phi_A^* \hat{H} \phi_A\,d\tau$ (energy of an electron in $\phi_A$ perturbed by the neighboring nucleus; $\alpha < 0$).
- **Resonance (exchange) integral** $\beta = H_{AB} = \int \phi_A^* \hat{H} \phi_B\,d\tau$ (interaction energy coupling the two centers; $\beta < 0$ for in-phase overlap).
- **Overlap integral** $S = S_{AB} = \int \phi_A^* \phi_B\,d\tau$ ($0 < S < 1$ for constructive overlap).

Setting $\dfrac{\partial E}{\partial c_A} = 0$ and $\dfrac{\partial E}{\partial c_B} = 0$ yields the homogeneous linear **secular equations**:
$$\begin{pmatrix} \alpha - E & \beta - E S \\ \beta - E S & \alpha - E \end{pmatrix} \begin{pmatrix} c_A \\ c_B \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \end{pmatrix}$$
Nontrivial solutions require the **secular determinant** to vanish:
$$(\alpha - E)^2 - (\beta - E S)^2 = 0 \implies \alpha - E = \pm(\beta - E S)$$
Solving each sign directly yields the two exact LCAO eigenvalues and normalized eigenfunctions:
$$E_+ = \dfrac{\alpha + \beta}{1 + S}, \qquad \psi_+ = \dfrac{\phi_A + \phi_B}{\sqrt{2(1 + S)}} \quad (\text{bonding } \sigma_g)$$
$$E_- = \dfrac{\alpha - \beta}{1 - S}, \qquad \psi_- = \dfrac{\phi_A - \phi_B}{\sqrt{2(1 - S)}} \quad (\text{antibonding } \sigma_u^*)$$
Notice the fundamental conservation rule of MO theory: **combining $N$ atomic orbitals always generates exactly $N$ molecular orbitals.**`,
        },
        {
          id: 'chem-11-3-b2',
          heading: String.raw`2. Bonding-Antibonding Asymmetry, Electron Density, and Why $\ce{He2}$ Is Repulsive`,
          bodyTex: String.raw`Measuring each MO energy relative to the atomic reference $\alpha$ reveals a crucial physical asymmetry whenever overlap $S > 0$:
$$\Delta E_+ = E_+ - \alpha = \dfrac{\alpha + \beta}{1 + S} - \alpha = \dfrac{\beta - \alpha S}{1 + S} = \dfrac{\beta'}{1 + S} < 0$$
$$\Delta E_- = E_- - \alpha = \dfrac{\alpha - \beta}{1 - S} - \alpha = -\dfrac{\beta - \alpha S}{1 - S} = -\dfrac{\beta'}{1 - S} > 0$$
where $\beta' \equiv \beta - \alpha S < 0$ is the reduced resonance integral. Taking the ratio of the antibonding destabilization to the bonding stabilization gives an exact, parameter-free result:
$$\dfrac{|\Delta E_-|}{|\Delta E_+|} = \dfrac{1 + S}{1 - S} > 1$$
Because $1 - S < 1 + S$, **an antibonding orbital is always destabilized *more* than its partner bonding orbital is stabilized.** Placing two electrons into $\sigma_g$ and two electrons into $\sigma_u^*$ (as in $\ce{He2}$) produces net electronic repulsion:
$$\Delta E_{\mathrm{total}}(\ce{He2}) = 2\Delta E_+ + 2\Delta E_- = 2\beta'\left(\dfrac{1}{1 + S} - \dfrac{1}{1 - S}\right) = -\dfrac{4 S \beta'}{1 - S^2} > 0$$
This is the MO origin of **Pauli closed-shell steric repulsion**: filled orbitals on adjacent atoms cannot overlap without paying a net energy penalty.

Inspecting the probability density $|\psi_{\pm}|^2$ illuminates the physical mechanism of covalent bonding:
$$|\psi_+|^2 = \dfrac{\phi_A^2 + \phi_B^2 + 2\phi_A\phi_B}{2(1 + S)}, \qquad |\psi_-|^2 = \dfrac{\phi_A^2 + \phi_B^2 - 2\phi_A\phi_B}{2(1 - S)}$$
In $\psi_+$, the positive interference term $+2\phi_A\phi_B$ piles up electron charge directly between the two nuclei, shielding nuclear-nuclear repulsion and binding both nuclei simultaneously. In $\psi_-$, the negative term $-2\phi_A\phi_B$ creates a **nodal plane** bisecting the internuclear axis ($|\psi_-|^2 = 0$ at the midpoint), pushing electron density *behind* the nuclei so they pull apart.`,
        },
        {
          id: 'chem-11-3-b3',
          heading: '3. Inversion Symmetry ($g$/$u$), Bond Order, Magnetism, and Period 1 Diatomics',
          bodyTex: String.raw`Every homonuclear diatomic molecule possesses a **center of inversion** ($i$) at the midpoint of the bond ($\mathbf{r} \to -\mathbf{r}$). Every homonuclear MO therefore carries an exact inversion parity label:
- **Gerade ($g$, even):** $\psi(-\mathbf{r}) = +\psi(\mathbf{r})$ (sign unchanged upon inversion through the bond midpoint).
- **Ungerade ($u$, odd):** $\psi(-\mathbf{r}) = -\psi(\mathbf{r})$ (sign reverses upon inversion through the bond midpoint).

Check carefully how parity maps onto bonding vs. antibonding orbitals for $s$ and $p$ overlaps:
- **$s\text{-}s$ and head-on $p_z\text{-}p_z$ ($\sigma$ orbitals):** In-phase bonding $\sigma$ is **gerade ($\sigma_g$)**; out-of-phase antibonding $\sigma^*$ is **ungerade ($\sigma_u^*$)**.
- **Side-by-side $p_x\text{-}p_x$ and $p_y\text{-}p_y$ ($\pi$ orbitals):** Because inversion sends the $+x$ lobe on atom $A$ to the $-x$ lobe on atom $B$ (reversing sign), in-phase bonding $\pi$ is **ungerade ($\pi_u$)**, whereas out-of-phase antibonding $\pi^*$ is **gerade ($\pi_g^*$)**.

Populating MOs via the **Aufbau principle**, **Pauli exclusion principle** ($2$ electrons per orbital), and **Hund's rule** yields the **MO bond order** and **spin-only magnetic moment** (for $n$ unpaired electrons, in Bohr magnetons $\mu_B = \dfrac{e\hbar}{2m_e}$):
$$\mathrm{BO} = \dfrac{N_{\mathrm{bonding}} - N_{\mathrm{antibonding}}}{2}, \qquad \mu_{\mathrm{so}} = \sqrt{n(n + 2)}\;\mu_B$$
Applying these rules across the four Period $1$ diatomics matches spectroscopic measurements seamlessly:
- **$\ce{H2^+}$ ($1\;e^-$):** $(\sigma_{1s})^1$, $\mathrm{BO} = 0.5$, paramagnetic ($n = 1$, $\mu_{\mathrm{so}} = 1.73\;\mu_B$), $r_e = 106\;\mathrm{pm}$, $D_0 = 255\;\mathrm{kJ\cdot mol^{-1}}$.
- **$\ce{H2}$ ($2\;e^-$):** $(\sigma_{1s})^2$, $\mathrm{BO} = 1.0$, diamagnetic ($n = 0$), $r_e = 74\;\mathrm{pm}$, $D_0 = 432\;\mathrm{kJ\cdot mol^{-1}}$.
- **$\ce{He2^+}$ ($3\;e^-$):** $(\sigma_{1s})^2(\sigma^*_{1s})^1$, $\mathrm{BO} = 0.5$, paramagnetic ($n = 1$, $\mu_{\mathrm{so}} = 1.73\;\mu_B$), $r_e = 108\;\mathrm{pm}$, $D_0 = 238\;\mathrm{kJ\cdot mol^{-1}}$ (a real, spectroscopically observed ion).
- **$\ce{He2}$ ($4\;e^-$):** $(\sigma_{1s})^2(\sigma^*_{1s})^2$, $\mathrm{BO} = 0$, covalently unbound (only a tenuous $0.09\;\mathrm{kJ\cdot mol^{-1}}$ dispersion dimer exists below $1\;\mathrm{mK}$).`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-11-3-ex1',
          number: '11.3.1',
          title: String.raw`Exact Secular Eigenvalues, Normalization, and Closed-Shell Repulsion for $S = 0.50$`,
          promptTex: String.raw`For a symmetric homonuclear $1s\text{-}1s$ interaction with $\alpha = -13.60\;\mathrm{eV}$, $\beta = -11.30\;\mathrm{eV}$, and overlap integral $S = 0.50$: (a) calculate the reduced resonance integral $\beta' = \beta - \alpha S$, the bonding energy $E_+$, and the antibonding energy $E_-$; (b) compute the normalization constants $N_+$ and $N_-$ of $\psi_{\pm} = N_{\pm}(\phi_A \pm \phi_B)$; and (c) evaluate the net energy change $\Delta E_{\mathrm{total}}$ for placing $2$ electrons in $\psi_+$ ($1$ bond) vs. $4$ electrons across $\psi_+$ and $\psi_-$ (closed-shell $\ce{He2}$-like contact).`,
          stepsNote: String.raw`Always subtract $\alpha$ carefully to find $\Delta E_{\pm} = \pm\dfrac{\beta - \alpha S}{1 \pm S}$ (with negative sign on $\Delta E_-$).`,
          solutionTex: String.raw`**(a) Eigenvalues and Splitting:**
First evaluate the reduced resonance integral:
$$\beta' = \beta - \alpha S = -11.30 - (-13.60)(0.50) = -11.30 + 6.80 = -4.50\;\mathrm{eV}$$
Now compute both energies and shifts relative to $\alpha = -13.60\;\mathrm{eV}$:
$$\Delta E_+ = \dfrac{\beta'}{1 + S} = \dfrac{-4.50}{1.50} = -3.00\;\mathrm{eV} \implies E_+ = -13.60 - 3.00 = -16.60\;\mathrm{eV}$$
$$\Delta E_- = -\dfrac{\beta'}{1 - S} = -\dfrac{-4.50}{0.50} = +9.00\;\mathrm{eV} \implies E_- = -13.60 + 9.00 = -4.60\;\mathrm{eV}$$
Notice that $\dfrac{|\Delta E_-|}{|\Delta E_+|} = \dfrac{9.00}{3.00} = 3.00$, matching $\dfrac{1 + S}{1 - S} = \dfrac{1.50}{0.50} = 3.00$ identically.

**(b) Normalization Constants:**
$$N_+ = \dfrac{1}{\sqrt{2(1 + S)}} = \dfrac{1}{\sqrt{2(1.50)}} = \dfrac{1}{\sqrt{3}} = 0.5774$$
$$N_- = \dfrac{1}{\sqrt{2(1 - S)}} = \dfrac{1}{\sqrt{2(0.50)}} = 1.000$$

**(c) Net Stabilization vs. Closed-Shell Repulsion:**
- For $2$ electrons in $\psi_+$ ($\mathrm{BO} = 1$): $\Delta E(2\;e^-) = 2(-3.00\;\mathrm{eV}) = -6.00\;\mathrm{eV}$ (strongly bound).
- For $4$ electrons in $(\psi_+)^2(\psi_-)^2$ ($\mathrm{BO} = 0$):
$$\Delta E(4\;e^-) = 2(-3.00) + 2(+9.00) = +12.00\;\mathrm{eV}$$
Checking our closed-form repulsion formula: $-\dfrac{4 S \beta'}{1 - S^2} = -\dfrac{4(0.50)(-4.50)}{1 - 0.25} = \dfrac{+9.00}{0.75} = +12.00\;\mathrm{eV}$. Exact.`,
        },
        {
          id: 'chem-11-3-ex2',
          number: '11.3.2',
          title: String.raw`Inversion Parity ($g$ vs. $u$) and Midpoint Electron Density Analysis`,
          promptTex: String.raw`(a) Explain with explicit phase signs why bonding $\sigma_{2p}$ is $\sigma_g$ while bonding $\pi_{2p}$ is $\pi_u$, and why antibonding $\pi^*_{2p}$ is $\pi_g^*$. (b) At the bond midpoint $\mathbf{r}_m$ of $\ce{H2^+}$ where $\phi_A(\mathbf{r}_m) = \phi_B(\mathbf{r}_m) = \phi_0$ and $S = 0.50$, compute the ratio of bonding probability density $|\psi_+(\mathbf{r}_m)|^2$ to the average non-interacting atomic density $\dfrac{1}{2}[\phi_A(\mathbf{r}_m)^2 + \phi_B(\mathbf{r}_m)^2]$.`,
          stepsNote: String.raw`Place atom $A$ at $(0,0,-a)$ and atom $B$ at $(0,0,+a)$ with the bond midpoint at $(0,0,0)$. Under inversion $\hat{i}$, $(x,y,z) \to (-x,-y,-z)$.`,
          solutionTex: String.raw`**(a) Parity Under Inversion $\hat{i}: (x,y,z) \to (-x,-y,-z)$:**
- **Bonding $\sigma_{2p}$:** Two $2p_z$ orbitals point their positive ($+$) lobes inward toward the origin and their negative ($-$) lobes outward along $\pm z$. Inverting $(0,0,+z) \to (0,0,-z)$ maps the inner $+$ lobe on $B$ onto the inner $+$ lobe on $A$ and outer $-$ onto outer $-$. Sign is unchanged $\implies$ **gerade ($\sigma_g$)**.
- **Bonding $\pi_{2p}$:** Two parallel $2p_x$ orbitals both have $+$ lobes at $+x$ and $-$ lobes at $-x$. Inverting $(+x, 0, +a)$ sends it to $(-x, 0, -a)$, mapping a $+$ lobe on $B$ onto a $-$ lobe on $A$. Sign reverses everywhere $\implies$ **ungerade ($\pi_u$)**.
- **Antibonding $\pi^*_{2p}$:** $B$'s $2p_x$ is inverted relative to $A$ ($+$ at $+x$ on $A$, $-$ at $+x$ on $B$). Inverting $(+x, 0, +a)$ ($-$ lobe) to $(-x, 0, -a)$ ($-$ lobe) preserves the sign $\implies$ **gerade ($\pi_g^*$)**.

**(b) Midpoint Charge Buildup:**
At the midpoint, $\phi_A(\mathbf{r}_m) = \phi_B(\mathbf{r}_m) = \phi_0$, so the non-interacting average density is $\rho_0 = \dfrac{1}{2}(\phi_0^2 + \phi_0^2) = \phi_0^2$. For the normalized bonding MO:
$$|\psi_+(\mathbf{r}_m)|^2 = \dfrac{(\phi_0 + \phi_0)^2}{2(1 + S)} = \dfrac{4\phi_0^2}{2(1 + S)} = \dfrac{2}{1 + S}\,\phi_0^2$$
Substituting $S = 0.50$:
$$\dfrac{|\psi_+(\mathbf{r}_m)|^2}{\rho_0} = \dfrac{2}{1 + 0.50} = \dfrac{4}{3} = 1.333$$
Constructive interference boosts the electron density at the bond midpoint by **$33.3\%$** above non-interacting atoms, whereas $|\psi_-(\mathbf{r}_m)|^2 = 0$ (complete depletion).`,
        },
        {
          id: 'chem-11-3-ex3',
          number: '11.3.3',
          title: String.raw`Comparing $\ce{H2^+}$, $\ce{H2}$, $\ce{H2^-}$, and $\ce{He2^+}$ Stability and Magnetism`,
          promptTex: String.raw`Predict the MO configuration, bond order, spin-only magnetic moment $\mu_{\mathrm{so}}$, and relative stability of $\ce{H2^+}$, $\ce{H2}$, $\ce{H2^-}$, and $\ce{He2^+}$. Why is $\ce{H2^+}$ slightly stronger ($D_0 = 255\;\mathrm{kJ\cdot mol^{-1}}$, $r_e = 106\;\mathrm{pm}$) than $\ce{He2^+}$ ($D_0 = 238\;\mathrm{kJ\cdot mol^{-1}}$, $r_e = 108\;\mathrm{pm}$) even though both have $\mathrm{BO} = 0.5$?`,
          stepsNote: String.raw`Fill $\sigma_{1s}$ first ($2\;e^-$ max), then $\sigma^*_{1s}$, and compare antibonding destabilization vs. bonding stabilization.`,
          solutionTex: String.raw`$$\begin{array}{lclccc}
\hline
\textbf{Species} & \textbf{Electrons} & \textbf{Configuration} & \mathrm{BO} & \textbf{Unpaired } n & \mu_{\mathrm{so}}\;(\mu_B) \\
\hline
\ce{H2^+} & 1 & (\sigma_{1s})^1 & \dfrac{1 - 0}{2} = 0.5 & 1 & \sqrt{3} = 1.73 \\
\ce{H2} & 2 & (\sigma_{1s})^2 & \dfrac{2 - 0}{2} = 1.0 & 0 & 0\;(\text{diamagnetic}) \\
\ce{H2^-} & 3 & (\sigma_{1s})^2(\sigma^*_{1s})^1 & \dfrac{2 - 1}{2} = 0.5 & 1 & \sqrt{3} = 1.73 \\
\ce{He2^+} & 3 & (\sigma_{1s})^2(\sigma^*_{1s})^1 & \dfrac{2 - 1}{2} = 0.5 & 1 & \sqrt{3} = 1.73 \\
\hline
\end{array}$$

**Why $\ce{H2^+}$ is stronger than $\ce{He2^+}$ (and $\ce{H2^-}$):**
Although both $\ce{H2^+}$ and $\ce{He2^+}$ have formal $\mathrm{BO} = 0.5$, $\ce{He2^+}$ contains an electron in the **antibonding $\sigma^*_{1s}$** orbital (plus electron-electron repulsion among $3$ electrons). Because $|\Delta E_-| > |\Delta E_+|$ whenever $S > 0$, one antibonding electron cancels *more* than one bonding electron, weakening $\ce{He2^+}$ relative to $\ce{H2^+}$. (In $\ce{H2^-}$, the weak $Z = 1$ nuclei cannot bind the extra electron permanently, so $\ce{H2^-}$ auto-detaches into $\ce{H2 + e^-}$.)`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-11-3-pp1',
          number: '11.3.1',
          title: String.raw`Bond Order and Magnetic Character of $\ce{H2}$, $\ce{He2^+}$, and $\ce{He2^{2+}}$`,
          difficulty: 'Foundational',
          promptTex: String.raw`Write the MO electron configuration, bond order, and magnetic behavior of the dication $\ce{He2^{2+}}$. Explain why $\ce{He2^{2+}}$ is metastable in a deep local potential well (barrier $\approx 135\;\mathrm{kJ\cdot mol^{-1}}$) even though its overall dissociation to $2\;\ce{He^+}$ is exothermic.`,
          hintTex: String.raw`$\ce{He2^{2+}}$ is isoelectronic with $\ce{H2}$ ($2$ electrons), but the two $\ce{He^+}$ fragments repel via Coulomb's law $\dfrac{e^2}{4\pi\varepsilon_0 R}$ at long range.`,
          solutionTex: String.raw`$\ce{He2^{2+}}$ has $2$ electrons in $(\sigma_{1s})^2$, giving $\mathrm{BO} = \dfrac{2 - 0}{2} = 1.0$ and **diamagnetic** character ($n = 0$). At short distance ($r_e \approx 70\;\mathrm{pm}$), strong covalent $(\sigma_{1s})^2$ bonding creates a deep local minimum; at longer range, $\ce{He^+ \cdots He^+}$ Coulomb repulsion pushes the asymptote far below the minimum, producing a metastable potential curve.`,
        },
        {
          id: 'chem-11-3-pp2',
          number: '11.3.2',
          title: String.raw`Evaluating Normalization and Midpoint Density with Overlap $S = 0.65$`,
          difficulty: 'Standard',
          promptTex: String.raw`For a homonuclear diatomic with $S = 0.65$: (a) compute the normalization factors $N_+$ and $N_-$ of $\psi_+$ and $\psi_-$; (b) determine the exact ratio $\dfrac{|\Delta E_-|}{|\Delta E_+|}$; and (c) calculate the percent increase in electron probability density at the bond midpoint of $\psi_+$ compared to the average of two non-interacting atoms.`,
          hintTex: String.raw`Use $N_{\pm} = \dfrac{1}{\sqrt{2(1 \pm S)}}$, $\dfrac{|\Delta E_-|}{|\Delta E_+|} = \dfrac{1 + S}{1 - S}$, and $\dfrac{|\psi_+(\mathbf{r}_m)|^2}{\rho_0} = \dfrac{2}{1 + S}$.`,
          solutionTex: String.raw`**(a) Normalization Constants:**
$$N_+ = \dfrac{1}{\sqrt{2(1 + 0.65)}} = \dfrac{1}{\sqrt{3.30}} = 0.5505, \qquad N_- = \dfrac{1}{\sqrt{2(1 - 0.65)}} = \dfrac{1}{\sqrt{0.70}} = 1.195$$

**(b) Antibonding-to-Bonding Splitting Ratio:**
$$\dfrac{|\Delta E_-|}{|\Delta E_+|} = \dfrac{1 + 0.65}{1 - 0.65} = \dfrac{1.65}{0.35} = 4.71$$

**(c) Midpoint Density Enhancement:**
$$\dfrac{|\psi_+(\mathbf{r}_m)|^2}{\rho_0} = \dfrac{2}{1 + 0.65} = \dfrac{2}{1.65} = 1.212 \implies +21.2\%\text{ increase}$$`,
        },
        {
          id: 'chem-11-3-pp3',
          number: '11.3.3',
          title: String.raw`Variational Derivation of the Homonuclear Secular Equations`,
          difficulty: 'Derivation',
          promptTex: String.raw`Starting from the Rayleigh-Ritz functional $E(c_A, c_B) = \dfrac{c_A^2 \alpha + 2 c_A c_B \beta + c_B^2 \alpha}{c_A^2 + 2 c_A c_B S + c_B^2}$, differentiate $E \cdot (c_A^2 + 2 c_A c_B S + c_B^2) = c_A^2 \alpha + 2 c_A c_B \beta + c_B^2 \alpha$ implicitly with respect to $c_A$ and $c_B$, apply the stationarity conditions $\dfrac{\partial E}{\partial c_A} = \dfrac{\partial E}{\partial c_B} = 0$, and prove that $c_A = \pm c_B$ with eigenvalues $E_{\pm} = \dfrac{\alpha \pm \beta}{1 \pm S}$.`,
          hintTex: String.raw`Implicit differentiation avoids messy quotient-rule algebra because the $\dfrac{\partial E}{\partial c_i}$ terms vanish immediately at the stationary point.`,
          solutionTex: String.raw`Differentiating $E(c_A^2 + 2 c_A c_B S + c_B^2) = c_A^2 \alpha + 2 c_A c_B \beta + c_B^2 \alpha$ with respect to $c_A$ and setting $\dfrac{\partial E}{\partial c_A} = 0$:
$$E(2 c_A + 2 c_B S) = 2 c_A \alpha + 2 c_B \beta \implies (\alpha - E)c_A + (\beta - E S)c_B = 0$$
Differentiating with respect to $c_B$ and setting $\dfrac{\partial E}{\partial c_B} = 0$:
$$E(2 c_A S + 2 c_B) = 2 c_A \beta + 2 c_B \alpha \implies (\beta - E S)c_A + (\alpha - E)c_B = 0$$
Setting the determinant to zero gives $(\alpha - E)^2 = (\beta - E S)^2$, so:
1. If $\alpha - E = -(\beta - E S)$, then $E_+ = \dfrac{\alpha + \beta}{1 + S}$ and substituting into row $1$ gives $-(\beta - E_+ S)c_A + (\beta - E_+ S)c_B = 0 \implies c_A = c_B$.
2. If $\alpha - E = +(\beta - E S)$, then $E_- = \dfrac{\alpha - \beta}{1 - S}$ and substituting into row $1$ gives $(\beta - E_- S)(c_A + c_B) = 0 \implies c_A = -c_B$.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Homonuclear LCAO Eigenvalues',
          formulaTex: String.raw`E_+ = \dfrac{\alpha + \beta}{1 + S}, \qquad E_- = \dfrac{\alpha - \beta}{1 - S}, \qquad \dfrac{|\Delta E_-|}{|\Delta E_+|} = \dfrac{1 + S}{1 - S}`,
          conditionNote: String.raw`$\beta' = \beta - \alpha S < 0$; antibonding destabilization strictly exceeds bonding stabilization for $S > 0$.`,
        },
        {
          name: 'MO Bond Order & Spin Moment',
          formulaTex: String.raw`\mathrm{BO} = \dfrac{N_{\mathrm{b}} - N_{\mathrm{a}}}{2}, \qquad \mu_{\mathrm{so}} = \sqrt{n(n + 2)}\;\mu_B`,
          conditionNote: String.raw`$n$ is the number of unpaired electrons; $n = 0$ is diamagnetic, $n \ge 1$ is paramagnetic.`,
        },
      ],
      commonMistakes: [
        String.raw`Assigning $\pi_g$ to the bonding $\pi$ orbital; remember that inversion reverses the vertical sign of two parallel $p$ orbitals, so bonding $\pi$ is **$\pi_u$** and antibonding $\pi^*$ is **$\pi_g^*$**.`,
        String.raw`Forgetting the overlap integral $S$ when normalizing $\psi_{\pm}$ or thinking bonding and antibonding levels split symmetrically around $\alpha$ (which holds only in the $S = 0$ Hückel approximation).`,
      ],
    },
    {
      id: 'chem-11-4',
      chapterNumber: 11,
      sectionCode: '11.4',
      title: String.raw`Period 2 Homonuclear Diatomics, $2s$-$2p$ Orbital Mixing, and Heteronuclear MO Diagrams`,
      status: 'published',
      estimatedMinutes: 45,
      prerequisites: ['chem-11-3'],
      toolConnections: [
        {
          pageId: 'molecular-orbitals',
          label: 'Diatomic Molecular Orbitals',
          context: String.raw`Inspect $2s$-$2p$ orbital crossover from $\ce{Li2}$ through $\ce{Ne2}$, heteronuclear $\ce{CO}$, $\ce{NO}$, and $\ce{HF}$, and dioxygen redox bond orders.`,
        },
      ],
      mathConnections: [
        {
          sectionId: '3-4',
          sectionCode: '3.4',
          label: 'Eigenvalues, Eigenvectors, and Similarity Diagonalization',
          context: String.raw`Diagonalize asymmetric $2 \times 2$ heteronuclear Hamiltonians to extract MO polarization weights $c_A^2$ and $c_B^2$.`,
        },
      ],
      learningObjectives: [
        String.raw`Construct complete valence MO energy diagrams for Period $2$ homonuclear diatomics ($\ce{Li2}$ to $\ce{Ne2}$) and explain the physical origin of the **$2s$-$2p$ mixing crossover** between $\ce{N2}$ and $\ce{O2}$.`,
        String.raw`Predict bond order, bond length trends, bond dissociation energies, and magnetic moments across neutral diatomics and redox series ($\ce{O2^+}$, $\ce{O2}$, $\ce{O2^-}$, $\ce{O2^{2-}}$, and $\ce{N2^+}$, $\ce{N2}$, $\ce{N2^-}$).`,
        String.raw`Solve the asymmetric $2 \times 2$ heteronuclear secular equation ($E_{\pm} = \dfrac{\alpha_A + \alpha_B}{2} \mp \sqrt{\left(\dfrac{\alpha_A - \alpha_B}{2}\right)^2 + \beta^2}$) to compute orbital polarization weights $c_A^2$ and $c_B^2$.`,
        String.raw`Interpret heteronuclear MO diagrams for **$\ce{HF}$** (nonbonding lone pairs), **$\ce{CO}$** (carbon-centered $\sigma$ HOMO, small reversed dipole, and $\pi^*$ LUMO backbonding), **$\ce{NO}$**, and **$\ce{CN^-}$**.`,
      ],
      overviewTex: String.raw`Extending LCAO-MO theory to Period $2$ introduces eight valence atomic orbitals ($2s, 2p_x, 2p_y, 2p_z$ on each atom) and two subtle quantum effects that transform chemical predictions: **second-order $2s$-$2p$ orbital mixing** (which reverses the $\sigma_{2p}$ and $\pi_{2p}$ ordering for $\ce{Li2}$ through $\ce{N2}$) and **electronegativity asymmetry** in heteronuclear bonds (which polarizes bonding MOs toward the more electronegative atom and antibonding MOs toward the less electronegative atom). Together, these effects explain the paramagnetism of $\ce{B2}$ and $\ce{O2}$, the pure double $\pi$ bond of $\ce{C2}$, and why $\ce{CO}$ binds hemoglobin and metal catalysts exclusively through carbon.`,
      lectureBlocks: [
        {
          id: 'chem-11-4-b1',
          heading: String.raw`1. Period 2 Homonuclear MOs and the Physics of $2s$-$2p$ Mixing`,
          bodyTex: String.raw`Taking the internuclear axis as $z$, the eight Period $2$ valence atomic orbitals combine by axial symmetry into eight valence MOs:
- From $2s$ + $2s$: $\sigma_g(2s)$ and $\sigma_u^*(2s)$.
- From head-on $2p_z$ + $2p_z$: $\sigma_g(2p)$ and $\sigma_u^*(2p)$.
- From side-by-side $2p_x$ + $2p_x$ and $2p_y$ + $2p_y$: a doubly degenerate bonding pair $\pi_u(2p)$ and a doubly degenerate antibonding pair $\pi_g^*(2p)$.

If $2s$ and $2p$ orbitals did not interact, stronger head-on $p_z\text{-}p_z$ overlap would always place $\sigma_g(2p)$ **below** $\pi_u(2p)$. However, quantum mechanics allows any two orbitals of the **same symmetry** to mix, with a second-order level repulsion inversely proportional to their energy separation:
$$\Delta E_{\mathrm{mix}} \approx \dfrac{|H_{sp}|^2}{E_{2p} - E_{2s}}$$
Notice that $\sigma_g(2s)$ and $\sigma_g(2p)$ share identical $\sigma_g$ symmetry (and $\sigma_u^*(2s)$ shares $\sigma_u$ symmetry with $\sigma_u^*(2p)$), while $\pi_u(2p)$ has **no** $2s$ partner of $\pi$ symmetry and remains completely unaffected.
- **Early Period $2$ ($\ce{Li2}$, $\ce{Be2}$, $\ce{B2}$, $\ce{C2}$, $\ce{N2}$):** Low $Z_{\mathrm{eff}}$ keeps the atomic $2s$-$2p$ energy gap small ($\Delta E_{2s\text{-}2p} \approx 5.7\;\mathrm{eV}$ for $\ce{B}$, $8.8\;\mathrm{eV}$ for $\ce{C}$, $11.5\;\mathrm{eV}$ for $\ce{N}$). Strong $\sigma_g(2s)\text{-}\sigma_g(2p)$ repulsion pushes $\sigma_g(2s)$ downward and pushes **$\sigma_g(2p)$ upward *above* $\pi_u(2p)$**:
$$\sigma_{2s} < \sigma^*_{2s} < \pi_{2p} < \sigma_{2p} < \pi^*_{2p} < \sigma^*_{2p}$$
- **Late Period $2$ ($\ce{O2}$, $\ce{F2}$, $\ce{Ne2}$):** Higher $Z_{\mathrm{eff}}$ draws the penetrating $2s$ orbital sharply downward relative to $2p$ ($\Delta E_{2s\text{-}2p} \approx 16.5\;\mathrm{eV}$ for $\ce{O}$ and $21.5\;\mathrm{eV}$ for $\ce{F}$). Mixing becomes weak, restoring the unmixed ordering:
$$\sigma_{2s} < \sigma^*_{2s} < \sigma_{2p} < \pi_{2p} < \pi^*_{2p} < \sigma^*_{2p}$$

Experimental magnetism proves this crossover unequivocally: **$\ce{B2}$** ($6$ valence $e^-$) has configuration $(\sigma_{2s})^2(\sigma^*_{2s})^2(\pi_{2p})^2$ with **$2$ unpaired electrons** (paramagnetic, $\mu_{\mathrm{so}} = 2.83\;\mu_B$), and **$\ce{C2}$** ($8$ valence $e^-$) has $(\sigma_{2s})^2(\sigma^*_{2s})^2(\pi_{2p})^4$ (diamagnetic, with an unusual double bond made of **two pure $\pi$ bonds and zero net $\sigma$ bond**). Without $2s$-$2p$ mixing, MO theory would falsely predict diamagnetic $\ce{B2}$ and paramagnetic $\ce{C2}$.`,
        },
        {
          id: 'chem-11-4-b2',
          heading: String.raw`2. Complete Period 2 Homonuclear Correlation ($\ce{Li2}$ to $\ce{Ne2}$)`,
          bodyTex: String.raw`Filling the Period $2$ valence MOs across all eight elements tracks experimental bond lengths ($r_e$) and $0\;\mathrm{K}$ bond dissociation energies ($D_0$) with striking precision:

$$\begin{array}{lclcccc}
\hline
\textbf{Molecule} & \textbf{Val. } e^- & \textbf{Valence Configuration} & \mathrm{BO} & \textbf{Unpaired } e^- & r_e\;(\mathrm{pm}) & D_0\;(\mathrm{kJ\cdot mol^{-1}}) \\
\hline
\ce{Li2} & 2 & (\sigma_{2s})^2 & 1 & 0\;(\text{dia.}) & 267 & 105 \\
\ce{Be2} & 4 & (\sigma_{2s})^2(\sigma^*_{2s})^2 & 0 & 0\;(\text{unbound}) & \text{n/a} & \text{n/a} \\
\ce{B2} & 6 & (\sigma_{2s})^2(\sigma^*_{2s})^2(\pi_{2p})^2 & 1 & 2\;(\text{para.}) & 159 & 290 \\
\ce{C2} & 8 & (\sigma_{2s})^2(\sigma^*_{2s})^2(\pi_{2p})^4 & 2 & 0\;(\text{dia.}) & 124 & 602 \\
\ce{N2} & 10 & (\sigma_{2s})^2(\sigma^*_{2s})^2(\pi_{2p})^4(\sigma_{2p})^2 & 3 & 0\;(\text{dia.}) & 110 & 942 \\
\ce{O2} & 12 & (\sigma_{2s})^2(\sigma^*_{2s})^2(\sigma_{2p})^2(\pi_{2p})^4(\pi^*_{2p})^2 & 2 & 2\;(\text{para.}) & 121 & 494 \\
\ce{F2} & 14 & (\sigma_{2s})^2(\sigma^*_{2s})^2(\sigma_{2p})^2(\pi_{2p})^4(\pi^*_{2p})^4 & 1 & 0\;(\text{dia.}) & 141 & 155 \\
\ce{Ne2} & 16 & (\sigma_{2s})^2(\sigma^*_{2s})^2(\sigma_{2p})^2(\pi_{2p})^4(\pi^*_{2p})^4(\sigma^*_{2p})^2 & 0 & 0\;(\text{unbound}) & \text{n/a} & \text{n/a} \\
\hline
\end{array}$$

*(Note: in the table above, $\ce{Be2}$ and $\ce{Ne2}$ have zero covalent bond order and do not form stable covalent bonds.)*

Note the **key success of MO theory for $\ce{O2}$**: placing the final two electrons into the doubly degenerate $\pi^*_{2p}$ orbitals with parallel spins (Hund's rule) yields $\mathrm{BO} = \dfrac{8 - 4}{2} = 2$ and **two unpaired electrons** (ground-state triplet $^3\Sigma_g^-$). Removing an electron to form $\ce{O2^+}$ *removes an antibonding electron*, raising $\mathrm{BO}$ to $2.5$ and *shortening* the bond from $121\;\mathrm{pm}$ to $112\;\mathrm{pm}$. By contrast, ionizing $\ce{N2}$ to $\ce{N2^+}$ removes a *bonding* $\sigma_{2p}$ electron, lowering $\mathrm{BO}$ from $3.0$ to $2.5$ and *lengthening* the bond from $110\;\mathrm{pm}$ to $112\;\mathrm{pm}$.`,
        },
        {
          id: 'chem-11-4-b3',
          heading: String.raw`3. Heteronuclear Diatomics: Polarized Secular Equations, $\ce{HF}$, $\ce{CO}$, and $\ce{NO}$`,
          bodyTex: String.raw`In a heteronuclear diatomic $A\text{-}B$ where atom $B$ is more electronegative than atom $A$, the atomic orbital energy on $B$ lies strictly lower than on $A$: $\alpha_B < \alpha_A < 0$. Solving the asymmetric $2 \times 2$ secular determinant (taking $S \approx 0$ for clean closed-form insight):
$$\det\begin{pmatrix} \alpha_A - E & \beta \\ \beta & \alpha_B - E \end{pmatrix} = 0 \implies E_{\pm} = \dfrac{\alpha_A + \alpha_B}{2} \mp \sqrt{\left(\dfrac{\alpha_A - \alpha_B}{2}\right)^2 + \beta^2}$$
Writing $\Delta = \dfrac{\alpha_A - \alpha_B}{2} > 0$, two key principles follow immediately:
1. **Energy-Matching Rule:** When $|\alpha_A - \alpha_B| \gg |\beta|$, expanding the square root yields $E_+ \approx \alpha_B - \dfrac{\beta^2}{\alpha_A - \alpha_B}$ and $E_- \approx \alpha_A + \dfrac{\beta^2}{\alpha_A - \alpha_B}$. Orbitals separated by a large energy gap scarcely mix (producing nearly pure ionic bonds or unperturbed **nonbonding** orbitals).
2. **Orbital Polarization Rule:** In the lower-energy **bonding MO $\psi_+$**, the eigenvector is weighted heavily toward the lower-energy, more electronegative atom $B$ ($|c_B| > |c_A|$), concentrating bonding electron density onto $B$ ($\ce{A^{\delta+}-B^{\delta-}}$). By orthogonality, the higher-energy **antibonding MO $\psi_-$** is weighted heavily toward the less electronegative atom $A$ ($|c_A| > |c_B|$).

Three representative molecules illustrate heteronuclear MO structure:
- **Hydrogen Fluoride ($\ce{HF}$, $8$ valence $e^-$):** $\mathrm{F}\;2s$ ($-40.2\;\mathrm{eV}$) lies far below $\mathrm{H}\;1s$ ($-13.6\;\mathrm{eV}$) and remains an essentially **nonbonding** $1\sigma$ lone pair on $\ce{F}$. Only $\mathrm{F}\;2p_z$ ($-18.6\;\mathrm{eV}$) overlaps effectively with $\mathrm{H}\;1s$, forming a fluorine-polarized bonding $2\sigma$ MO and a hydrogen-polarized antibonding $3\sigma^*$ LUMO, while $\mathrm{F}\;2p_x$ and $2p_y$ have zero net overlap with $\mathrm{H}\;1s$ and remain strictly **nonbonding $1\pi$ lone pairs** on $\ce{F}$ (the HOMO of $\ce{HF}$).
- **Carbon Monoxide ($\ce{CO}$, $10$ valence $e^-$):** Isoelectronic with $\ce{N2}$ ($\mathrm{BO} = 3$), $\ce{CO}$ combines strong $2s$-$2p$ mixing with electronegativity polarization ($\mathrm{O}$ orbitals lie $\approx 5\text{ to }10\;\mathrm{eV}$ below $\mathrm{C}$). Although the bonding $1\pi$ MOs are polarized toward oxygen, $2s$-$2p$ mixing pushes the **HOMO ($3\sigma$)** upward into a weakly antibonding, **carbon-localized lone-pair orbital** pointing outward from carbon; this nearly cancels the $\pi$-bond polarization and gives $\ce{CO}$ its small reversed dipole moment ($\mu = 0.112\;\mathrm{D}$, pointing $\ce{^{\delta-}C#O^{\delta+}}$). Meanwhile, the **LUMO ($2\pi^*$)** is weighted predominantly on **carbon** (the less electronegative atom), so $\ce{CO}$ acts as both a carbon $\sigma$-donor ($3\sigma$) and a strong carbon $\pi$-acceptor ($2\pi^*$), explaining why $\ce{CO}$ coordinates transition metals and heme iron **through carbon** (synergistic $\pi$-backbonding, Chapter 23).
- **Nitric Oxide ($\ce{NO}$, $11$ valence $e^-$):** Places one unpaired electron into the nitrogen-weighted $2\pi^*$ antibonding MO ($\mathrm{BO} = 2.5$, paramagnetic radical). Removing this antibonding electron forms the nitrosonium cation $\ce{NO^+}$ ($\mathrm{BO} = 3.0$, $r_e$ shrinks from $115\;\mathrm{pm}$ to $106\;\mathrm{pm}$).`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-11-4-ex1',
          number: '11.4.1',
          title: String.raw`Redox Bond-Order Ladders in Dioxygen ($\ce{O2^+}$, $\ce{O2}$, $\ce{O2^-}$, $\ce{O2^{2-}}$) vs. Dinitrogen`,
          promptTex: String.raw`(a) Write the valence MO configurations, bond orders, and spin-only magnetic moments $\mu_{\mathrm{so}}$ for $\ce{O2^+}$, $\ce{O2}$, $\ce{O2^-}$ (superoxide), and $\ce{O2^{2-}}$ (peroxide), and rank them by increasing $\ce{O-O}$ bond length. (b) Explain why removing one electron from $\ce{N2}$ weakens the bond, whereas removing one electron from $\ce{O2}$ strengthens the bond.`,
          stepsNote: String.raw`Use the unmixed $\ce{O2}$ ordering ($\sigma_{2p} < \pi_{2p} < \pi^*_{2p}$) for the dioxygen family and the $2s$-$2p$ mixed ordering ($\pi_{2p} < \sigma_{2p} < \pi^*_{2p}$) for $\ce{N2}$.`,
          solutionTex: String.raw`**(a) Dioxygen Redox Series:**
All four species fill $(\sigma_{2s})^2(\sigma^*_{2s})^2(\sigma_{2p})^2(\pi_{2p})^4$ ($8$ bonding, $2$ antibonding) plus the remaining electrons in doubly degenerate $\pi^*_{2p}$:
- **$\ce{O2^+}$ ($11\;e^-$):** $(\dots)(\pi^*_{2p})^1 \implies \mathrm{BO} = \dfrac{8 - 3}{2} = 2.5$, $n = 1$, $\mu_{\mathrm{so}} = \sqrt{3} = 1.73\;\mu_B$.
- **$\ce{O2}$ ($12\;e^-$):** $(\dots)(\pi^*_{2p})^2 \implies \mathrm{BO} = \dfrac{8 - 4}{2} = 2.0$, $n = 2$, $\mu_{\mathrm{so}} = \sqrt{8} = 2.83\;\mu_B$.
- **$\ce{O2^-}$ ($13\;e^-$):** $(\dots)(\pi^*_{2p})^3 \implies \mathrm{BO} = \dfrac{8 - 5}{2} = 1.5$, $n = 1$, $\mu_{\mathrm{so}} = \sqrt{3} = 1.73\;\mu_B$.
- **$\ce{O2^{2-}}$ ($14\;e^-$):** $(\dots)(\pi^*_{2p})^4 \implies \mathrm{BO} = \dfrac{8 - 6}{2} = 1.0$, $n = 0$, $\mu_{\mathrm{so}} = 0$ (diamagnetic).

Increasing $\ce{O-O}$ bond length follows decreasing bond order strictly:
$$\ce{O2^+}\;(112\;\mathrm{pm}) < \ce{O2}\;(121\;\mathrm{pm}) < \ce{O2^-}\;(133\;\mathrm{pm}) < \ce{O2^{2-}}\;(149\;\mathrm{pm})$$

**(b) Ionization Contrast ($\ce{N2}$ vs. $\ce{O2}$):**
In $\ce{N2}$, the HOMO is the **bonding** $\sigma_{2p}$ orbital; ionizing $\ce{N2 -> N2^+ + e^-}$ removes bonding electron density, dropping $\mathrm{BO}$ from $3.0$ to $2.5$ ($r_e$ increases from $110\;\mathrm{pm}$ to $112\;\mathrm{pm}$, $D_0$ drops from $942$ to $841\;\mathrm{kJ\cdot mol^{-1}}$). In $\ce{O2}$, the HOMO is the **antibonding** $\pi^*_{2p}$ orbital; ionizing $\ce{O2 -> O2^+ + e^-}$ removes antibonding destabilization, raising $\mathrm{BO}$ from $2.0$ to $2.5$ ($D_0$ climbs from $494$ to $643\;\mathrm{kJ\cdot mol^{-1}}$).`,
        },
        {
          id: 'chem-11-4-ex2',
          number: '11.4.2',
          title: String.raw`Exact Heteronuclear Secular Eigenvalues and Orbital Polarization in $\ce{HF}$`,
          promptTex: String.raw`Model the polar $\sigma$ bond of $\ce{HF}$ by coupling $\mathrm{H}\;1s$ ($\alpha_{\mathrm{H}} = -13.60\;\mathrm{eV}$) with $\mathrm{F}\;2p_z$ ($\alpha_{\mathrm{F}} = -18.60\;\mathrm{eV}$) using resonance integral $\beta = -3.00\;\mathrm{eV}$ and $S \approx 0$. Compute: (a) the bonding ($E_b$) and antibonding ($E_a$) MO energies; (b) the normalized coefficients $c_{\mathrm{H}}, c_{\mathrm{F}}$ and fractional atomic character ($c_{\mathrm{H}}^2, c_{\mathrm{F}}^2$) of both MOs; and (c) the Mulliken-style partial charges $q_{\mathrm{H}}$ and $q_{\mathrm{F}}$ when $2$ electrons occupy the bonding MO.`,
          stepsNote: String.raw`Solve $(\alpha_{\mathrm{H}} - E_b)c_{\mathrm{H}} + \beta c_{\mathrm{F}} = 0$ together with $c_{\mathrm{H}}^2 + c_{\mathrm{F}}^2 = 1$.`,
          solutionTex: String.raw`**(a) Eigenvalues:**
Compute the midpoint $\bar{\alpha} = \dfrac{-13.60 + (-18.60)}{2} = -16.10\;\mathrm{eV}$ and half-gap $\Delta = \dfrac{-13.60 - (-18.60)}{2} = +2.50\;\mathrm{eV}$:
$$\sqrt{\Delta^2 + \beta^2} = \sqrt{(2.50)^2 + (-3.00)^2} = \sqrt{6.25 + 9.00} = \sqrt{15.25} = 3.905\;\mathrm{eV}$$
$$E_b = -16.10 - 3.905 = -20.01\;\mathrm{eV}, \qquad E_a = -16.10 + 3.905 = -12.20\;\mathrm{eV}$$
Notice covalent mixing stabilizes the bonding pair by $1.41\;\mathrm{eV}$ below $\mathrm{F}\;2p_z$ and pushes the antibonding level $1.41\;\mathrm{eV}$ above $\mathrm{H}\;1s$.

**(b) Normalized Eigenvectors and Weights:**
For the bonding MO ($E_b = -20.005\;\mathrm{eV}$):
$$(-13.60 - (-20.005))\,c_{\mathrm{H}} + (-3.00)\,c_{\mathrm{F}} = 0 \implies 6.405\,c_{\mathrm{H}} = 3.00\,c_{\mathrm{F}} \implies \dfrac{c_{\mathrm{H}}}{c_{\mathrm{F}}} = 0.4684$$
Enforcing $c_{\mathrm{H}}^2 + c_{\mathrm{F}}^2 = 1$:
$$c_{\mathrm{F}}^2(1 + 0.4684^2) = 1.2194\,c_{\mathrm{F}}^2 = 1 \implies c_{\mathrm{F}}^2 = 0.8201\;(82.0\%\;\ce{F}), \qquad c_{\mathrm{H}}^2 = 0.1799\;(18.0\%\;\ce{H})$$
$$\psi_b = 0.424\,\phi_{\mathrm{H}} + 0.906\,\phi_{\mathrm{F}}$$
By orthogonality ($\psi_a \perp \psi_b$), the antibonding LUMO reverses the weights:
$$\psi_a = 0.906\,\phi_{\mathrm{H}} - 0.424\,\phi_{\mathrm{F}} \quad (82.0\%\;\ce{H},\;18.0\%\;\ce{F})$$

**(c) Partial Atomic Charges:**
Each neutral atom contributes $1$ electron to this $\sigma$ bond. With $2$ electrons in $\psi_b$:
$$q_{\mathrm{H}} = 1 - 2(0.180) = +0.64, \qquad q_{\mathrm{F}} = 1 - 2(0.820) = -0.64$$
The calculation reproduces the strongly polar $\ce{H^{\delta+}-F^{\delta-}}$ bond directly from orbital energy mismatch.`,
        },
        {
          id: 'chem-11-4-ex3',
          number: '11.4.3',
          title: String.raw`Isoelectronic Carbon Monoxide ($\ce{CO}$), Cyanide ($\ce{CN^-}$), and Nitric Oxide ($\ce{NO}$)`,
          promptTex: String.raw`Compare $\ce{N2}$, $\ce{CO}$, $\ce{CN^-}$, $\ce{NO^+}$, and $\ce{NO}$ in terms of: (a) valence electron count, bond order, and magnetic character; (b) why $\ce{CO}$ has a slightly higher bond dissociation enthalpy ($1072\;\mathrm{kJ\cdot mol^{-1}}$) than $\ce{N2}$ ($945\;\mathrm{kJ\cdot mol^{-1}}$) yet is far more reactive as a transition-metal ligand; and (c) which atom ($\ce{C}$ or $\ce{N}$) serves as the primary nucleophilic donor site of $\ce{CN^-}$.`,
          stepsNote: String.raw`Check both the symmetry/energy of the HOMO (donor orbital) and the LUMO (acceptor orbital) across isoelectronic $10$-electron diatomics.`,
          solutionTex: String.raw`**(a) Electron Count, Bond Order, and Magnetism:**
- $\ce{N2}$, $\ce{CO}$, $\ce{CN^-}$, and $\ce{NO^+}$ all possess **$10$ valence electrons**, yielding $(1\sigma)^2(2\sigma)^2(1\pi)^4(3\sigma)^2$, $\mathrm{BO} = 3.0$, and **diamagnetic** ground states ($n = 0$).
- $\ce{NO}$ possesses **$11$ valence electrons**, placing $1$ electron in the antibonding $2\pi^*$ orbital: $\mathrm{BO} = 2.5$, **paramagnetic** ($n = 1$, $\mu_{\mathrm{so}} = 1.73\;\mu_B$).

**(b) $\ce{CO}$ Bond Strength vs. Coordination Reactivity:**
$\ce{CO}$ gains additional electrostatic (ionic) attraction across its polar $\sigma$ and $\pi$ bonds on top of its triple bond, lifting $D_{298}(\ce{CO}) = 1072\;\mathrm{kJ\cdot mol^{-1}}$ above $D_{298}(\ce{N2}) = 945\;\mathrm{kJ\cdot mol^{-1}}$. However, $\ce{N2}$'s HOMO ($-15.6\;\mathrm{eV}$) is deep and its LUMO is very high, making $\ce{N2}$ kinetically inert. In $\ce{CO}$, strong electronegativity polarization and $2s$-$2p$ mixing raise the carbon-centered $3\sigma$ HOMO ($-14.0\;\mathrm{eV}$, a good $\sigma$-donor) and lower the carbon-weighted $2\pi^*$ LUMO (an excellent $\pi$-acceptor), enabling strong metal-to-ligand $\pi$-backbonding.

**(c) Donor Atom of $\ce{CN^-}$:**
Exactly as in $\ce{CO}$, carbon is less electronegative than nitrogen, so the $3\sigma$ HOMO of $\ce{CN^-}$ has its larger lobe on **carbon**, making carbon the preferred soft nucleophilic / coordination donor site (forming metal cyanides $\ce{M-CN}$ and organic nitriles $\ce{R-CN}$).`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-11-4-pp1',
          number: '11.4.1',
          title: String.raw`Predicting Period 2 Diatomic Ions ($\ce{B2^-}$, $\ce{C2^{2-}}$, $\ce{F2^+}$)`,
          difficulty: 'Foundational',
          promptTex: String.raw`Determine the valence MO configuration, bond order, and number of unpaired electrons for (a) acetylide $\ce{C2^{2-}}$ (found in $\ce{CaC2}$), (b) $\ce{B2^-}$, and (c) $\ce{F2^+}$. Predict whether $\ce{F2^+}$ has a shorter or longer bond than neutral $\ce{F2}$.`,
          hintTex: String.raw`Use $2s$-$2p$ mixed ordering for $\ce{B2^-}$ and $\ce{C2^{2-}}$ ($7$ and $10$ valence $e^-$) and unmixed ordering for $\ce{F2^+}$ ($13$ valence $e^-$).`,
          solutionTex: String.raw`- **$\ce{C2^{2-}}$ ($10$ val. $e^-$, isoelectronic with $\ce{N2}$):** $(\sigma_{2s})^2(\sigma^*_{2s})^2(\pi_{2p})^4(\sigma_{2p})^2$, $\mathrm{BO} = 3.0$, $0$ unpaired $e^-$ (diamagnetic; explains the triple bond in $\ce{CaC2}$).
- **$\ce{B2^-}$ ($7$ val. $e^-$):** $(\sigma_{2s})^2(\sigma^*_{2s})^2(\pi_{2p})^3$, $\mathrm{BO} = \dfrac{5 - 2}{2} = 1.5$, $1$ unpaired $e^-$ (paramagnetic).
- **$\ce{F2^+}$ ($13$ val. $e^-$):** $(\sigma_{2s})^2(\sigma^*_{2s})^2(\sigma_{2p})^2(\pi_{2p})^4(\pi^*_{2p})^3$, $\mathrm{BO} = \dfrac{8 - 5}{2} = 1.5$, $1$ unpaired $e^-$ (paramagnetic). Removing an antibonding $\pi^*_{2p}$ electron raises $\mathrm{BO}$ from $1.0$ to $1.5$, so **$\ce{F2^+}$ has a shorter, stronger bond** ($132\;\mathrm{pm}$ vs. $141\;\mathrm{pm}$ in $\ce{F2}$).`,
        },
        {
          id: 'chem-11-4-pp2',
          number: '11.4.2',
          title: String.raw`Photoelectron Diagnostics of $2s$-$2p$ Mixing in $\ce{N2}$ vs. $\ce{O2}$`,
          difficulty: 'Standard',
          promptTex: String.raw`UV photoelectron spectroscopy of $\ce{N2}$ shows the lowest-energy ionization band at $15.58\;\mathrm{eV}$ with very little vibrational fine structure (meaning removing that electron barely changes $r_e$), followed by a second band at $16.98\;\mathrm{eV}$ with a long vibrational progression (meaning $r_e$ stretches strongly). Explain how this single spectrum proves that $\sigma_{2p}$ lies *above* $\pi_{2p}$ in $\ce{N2}$ and that $\sigma_{2p}$ has strong nonbonding/weakly bonding character due to $2s$-$2p$ mixing.`,
          hintTex: String.raw`Removing a strongly bonding $\pi_{2p}$ electron causes a large change in equilibrium bond length ($\Delta r_e$), producing many vibrational peaks (Franck-Condon principle).`,
          solutionTex: String.raw`The lowest ionization energy ($15.58\;\mathrm{eV}$) comes from the **HOMO**. Because removing this electron barely alters $r_e$ (sharp vertical peak), the HOMO must be only weakly bonding: that is **$\sigma_{2p}$**, which has been pushed up in energy and partially decoupled by $2s$-$2p$ mixing. The second band at $16.98\;\mathrm{eV}$ shows a broad vibrational progression (large bond lengthening), confirming it comes from the deeply bonding **$\pi_{2p}$** orbitals sitting *below* $\sigma_{2p}$. Thus PES provides direct experimental proof of $\pi_{2p} < \sigma_{2p}$ in $\ce{N2}$.`,
        },
        {
          id: 'chem-11-4-pp3',
          number: '11.4.3',
          title: String.raw`Perturbative Expansion of Heteronuclear MO Splitting and Mixing Ratio`,
          difficulty: 'Derivation',
          promptTex: String.raw`Starting from the exact $S = 0$ heteronuclear eigenvalues $E_{\pm} = \dfrac{\alpha_A + \alpha_B}{2} \mp \sqrt{\Delta^2 + \beta^2}$, where $\Delta = \dfrac{\alpha_A - \alpha_B}{2} > 0$: (a) use the binomial series $\sqrt{1 + x} \approx 1 + \dfrac{x}{2}$ in the strongly polar limit $|\beta| \ll \Delta$ to prove that $E_+ \approx \alpha_B - \dfrac{\beta^2}{\alpha_A - \alpha_B}$ and $E_- \approx \alpha_A + \dfrac{\beta^2}{\alpha_A - \alpha_B}$; and (b) prove that the bonding coefficient ratio satisfies $\left|\dfrac{c_A}{c_B}\right| \approx \dfrac{|\beta|}{\alpha_A - \alpha_B}$, showing mathematically why large energy gaps extinguish covalent mixing.`,
          hintTex: String.raw`Factor $\Delta$ out of the square root: $\sqrt{\Delta^2 + \beta^2} = \Delta\sqrt{1 + \left(\dfrac{\beta}{\Delta}\right)^2}$, and substitute $E_+$ into $(\alpha_A - E_+)c_A + \beta c_B = 0$.`,
          solutionTex: String.raw`**(a) Second-Order Perturbation Energies:**
Factoring $\Delta > 0$ out of the radical and expanding for $\dfrac{\beta^2}{\Delta^2} \ll 1$:
$$\sqrt{\Delta^2 + \beta^2} = \Delta\sqrt{1 + \dfrac{\beta^2}{\Delta^2}} \approx \Delta\left(1 + \dfrac{\beta^2}{2\Delta^2}\right) = \Delta + \dfrac{\beta^2}{2\Delta}$$
Since $\dfrac{\alpha_A + \alpha_B}{2} - \Delta = \alpha_B$, $\dfrac{\alpha_A + \alpha_B}{2} + \Delta = \alpha_A$, and $2\Delta = \alpha_A - \alpha_B$:
$$E_+ \approx \alpha_B - \dfrac{\beta^2}{\alpha_A - \alpha_B}, \qquad E_- \approx \alpha_A + \dfrac{\beta^2}{\alpha_A - \alpha_B}$$

**(b) Coefficient Ratio:**
From the first secular equation $(\alpha_A - E_+)c_A + \beta c_B = 0$:
$$\dfrac{c_A}{c_B} = -\dfrac{\beta}{\alpha_A - E_+} \approx -\dfrac{\beta}{\alpha_A - \alpha_B + \dfrac{\beta^2}{\alpha_A - \alpha_B}} \approx -\dfrac{\beta}{\alpha_A - \alpha_B}$$
Taking magnitudes gives $\left|\dfrac{c_A}{c_B}\right| \approx \dfrac{|\beta|}{\alpha_A - \alpha_B} \ll 1$: as the atomic orbital energy mismatch $\alpha_A - \alpha_B$ grows, $|c_A|^2 \to 0$ and $|c_B|^2 \to 1$, recovering a purely nonbonding/ionic orbital on atom $B$.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Period 2 MO Orderings',
          formulaTex: String.raw`\ce{Li2}\text{ to }\ce{N2}:\;\pi_{2p} < \sigma_{2p} \qquad \text{vs.} \qquad \ce{O2}\text{ to }\ce{Ne2}:\;\sigma_{2p} < \pi_{2p}`,
          conditionNote: String.raw`Driven by second-order $2s$-$2p_z$ mixing $\propto \dfrac{|H_{sp}|^2}{E_{2p} - E_{2s}}$.`,
        },
        {
          name: 'Heteronuclear 2x2 MO Energies',
          formulaTex: String.raw`E_{\pm} = \dfrac{\alpha_A + \alpha_B}{2} \mp \sqrt{\left(\dfrac{\alpha_A - \alpha_B}{2}\right)^2 + \beta^2} \;\xrightarrow{|\beta| \ll \Delta}\; \alpha_B - \dfrac{\beta^2}{\alpha_A - \alpha_B},\;\;\alpha_A + \dfrac{\beta^2}{\alpha_A - \alpha_B}`,
          conditionNote: String.raw`For $\alpha_B < \alpha_A$, bonding MO is $B$-polarized ($|c_B| > |c_A|$) and antibonding MO is $A$-polarized ($|c_A| > |c_B|$).`,
        },
      ],
      commonMistakes: [
        String.raw`Applying the $\ce{O2}$/$\ce{F2}$ energy ordering to $\ce{B2}$, $\ce{C2}$, or $\ce{N2}$ (which wrongly predicts diamagnetic $\ce{B2}$ and paramagnetic $\ce{C2}$).`,
        String.raw`Assuming the HOMO of $\ce{CO}$ sits on the more electronegative oxygen atom; $2s$-$2p$ mixing and antibonding repulsion push the $3\sigma$ HOMO onto **carbon**, explaining carbon-bound metal carbonyls.`,
        String.raw`Assuming ionizing a molecule always weakens its bond; removing an electron from an antibonding orbital ($\ce{O2 -> O2^+}$, $\ce{NO -> NO^+}$, $\ce{F2 -> F2^+}$) increases bond order and shortens the bond.`,
      ],
    },
    {
      id: 'chem-11-5',
      chapterNumber: 11,
      sectionCode: '11.5',
      title: 'Polyatomic Molecular Orbitals, Symmetry-Adapted Linear Combinations (SALCs), and Multi-Center Bonding',
      status: 'published',
      estimatedMinutes: 40,
      prerequisites: ['chem-10-4', 'chem-11-4'],
      mathConnections: [
        {
          sectionId: '3-3',
          sectionCode: '3.3',
          label: 'Determinants, Vector Spaces, and Inner Products',
          context: String.raw`Project ligand orbitals onto orthogonal symmetry-adapted group orbitals (SALCs) to block-diagonalize polyatomic Hamiltonians.`,
        },
      ],
      learningObjectives: [
        String.raw`Construct **Symmetry-Adapted Linear Combinations (SALCs)** for linear $\ce{BeH2}$ ($D_{\infty h}$) and bent $\ce{H2O}$ ($C_{2v}$) and use **Walsh correlation diagrams** to predict triatomic bending angles.`,
        String.raw`Reconcile localized Valence Bond orbitals with delocalized **canonical MOs** and explain how UV **photoelectron spectroscopy (PES)** directly measures canonical MO energies in $\ce{CH4}$ and $\ce{H2O}$.`,
        String.raw`Solve the $3$-center Hückel secular matrix to construct MO diagrams for **3-center 2-electron (3c-2e)** bonds ($\ce{H3^+}$, diborane $\ce{B2H6}$) and **3-center 4-electron (3c-4e)** hypercoordinate bonds ($\ce{XeF2}$, $\ce{I3^-}$, $\ce{SF6}$).`,
        String.raw`Prove why 3c-4e MO theory accounts for hypercoordinate main-group bonding with $\mathrm{BO} = 0.5$ per linkage and **zero valence $d$-orbital involvement**.`,
      ],
      overviewTex: String.raw`When moving from diatomics to polyatomic molecules ($\ce{BeH2}$, $\ce{H2O}$, $\ce{CH4}$, $\ce{B2H6}$, $\ce{XeF2}$), molecular orbitals spread simultaneously across the entire nuclear skeleton. Rather than coupling each ligand orbital one by one, **group symmetry** pre-combines equivalent peripheral atomic orbitals into orthogonal **Symmetry-Adapted Linear Combinations (SALCs)** that match the symmetry of central-atom orbitals. This single framework explains UV photoelectron spectra, **Walsh bending rules**, electron-deficient $\ce{B-H-B}$ bridges in diborane, and octet-compliant hypercoordinate bonding in $\ce{XeF2}$ and $\ce{SF6}$.`,
      lectureBlocks: [
        {
          id: 'chem-11-5-b1',
          heading: String.raw`1. Canonical Polyatomic MOs, Photoelectron Spectroscopy, and Localized Orbitals`,
          bodyTex: String.raw`Valence Bond theory pictures methane ($\ce{CH4}$) as four equivalent localized $sp^3\text{-}1s$ $\ce{C-H}$ bonds, which naively suggests all eight valence electrons share one single ionization energy. Yet the experimental **UV photoelectron spectrum (PES)** of $\ce{CH4}$ displays **two distinct valence ionization bands** in a $1:3$ intensity ratio:
- One deep, non-degenerate band at $I_1 = 23.0\;\mathrm{eV}$ (**$a_1$** symmetry, $2\;e^-$): carbon's $2s$ orbital overlapping in-phase with the totally symmetric sum of all four $\mathrm{H}\;1s$ orbitals:
$$\psi_{a_1} = c_s\,(2s_{\mathrm{C}}) + c_{\mathrm{H}}\left[\dfrac{1}{2}(1s_1 + 1s_2 + 1s_3 + 1s_4)\right]$$
- One triply degenerate band at $I_2 = 14.0\;\mathrm{eV}$ (**$t_2$** symmetry, $6\;e^-$): carbon's $2p_x$, $2p_y$, and $2p_z$ orbitals overlapping with three mutually orthogonal antisymmetric $\mathrm{H}\;1s$ combinations (e.g., $\Phi_{t_2,x} = \dfrac{1}{2}(1s_1 + 1s_2 - 1s_3 - 1s_4)$).

Is VB theory wrong about $\ce{CH4}$? Not for the *total* $8$-electron ground-state density. Because a closed-shell Slater determinant is invariant under any unitary transformation among its occupied orbitals, taking the four orthogonal tetrahedral linear combinations of $\{a_1, t_{2x}, t_{2y}, t_{2z}\}$ recovers four localized $\ce{C-H}$ bond orbitals with the **exact same total electron density $\rho(\mathbf{r})$ and total ground-state energy**. However, **single-electron excitations and ionizations** (PES, UV-Vis spectroscopy) *must* be described by the delocalized symmetry eigenstates (**canonical MOs**).`,
        },
        {
          id: 'chem-11-5-b2',
          heading: String.raw`2. SALCs for $\ce{BeH2}$ and $\ce{H2O}$, and Walsh Diagrams`,
          bodyTex: String.raw`For any symmetric triatomic $\ce{AH2}$ ($z$ along the molecular axis in linear $D_{\infty h}$, or bisecting $\angle(\ce{H-A-H})$ in bent $C_{2v}$), the two $\mathrm{H}\;1s$ orbitals $\phi_1$ and $\phi_2$ combine into two orthonormal **SALCs**:
$$\Phi_+ = \dfrac{1}{\sqrt{2}}(\phi_1 + \phi_2) \quad (\text{symmetric}), \qquad \Phi_- = \dfrac{1}{\sqrt{2}}(\phi_1 - \phi_2) \quad (\text{antisymmetric})$$
In **linear $\ce{BeH2}$** ($4$ valence $e^-$):
- $\Phi_+$ ($\sigma_g$) overlaps constructively with $\mathrm{Be}\;2s$ ($\sigma_g$) to form bonding $1\sigma_g$ and antibonding $2\sigma_g^*$.
- $\Phi_-$ ($\sigma_u$) overlaps with $\mathrm{Be}\;2p_z$ ($\sigma_u$) to form bonding $1\sigma_u$ and antibonding $2\sigma_u^*$.
- $\mathrm{Be}\;2p_x$ and $2p_y$ ($\pi_u$) have **zero net overlap** with both $\Phi_+$ and $\Phi_-$ and remain strictly nonbonding.
- Filling $4$ valence electrons yields $(1\sigma_g)^2(1\sigma_u)^2$: two delocalized bonding pairs distributed over two $\ce{Be-H}$ bonds ($\mathrm{BO} = 1$ per bond).

Now bend the molecule from $180^\circ$ toward $90^\circ$ ($C_{2v}$ symmetry, tracking energies on a **Walsh diagram**):
- In the $C_{2v}$ plane ($yz$-plane, with $z$ bisecting $\angle(\ce{H-A-H})$), $\mathrm{A}\;2p_z$ (previously one of the nonbonding $\pi_u$ orbitals.) now acquires the **same $a_1$ symmetry** as $\mathrm{A}\;2s$ and $\Phi_+$.
- Consequently, as $\theta$ decreases, the originally pure nonbonding $\pi_u(2p_z)$ orbital mixes strongly with $\mathrm{A}\;2s$ and $\Phi_+$, dropping steeply in energy to become the **$2a_1$** orbital (water's in-plane lone pair).
- Meanwhile, the $1b_2$ orbital (formerly $1\sigma_u$, formed from $2p_y$ + $\Phi_-$) loses overlap and rises slightly in energy as $\theta$ bends.
- The perpendicular $2p_x$ orbital ($1b_1$) stays strictly nonbonding at every angle.

This single **Walsh diagram** predicts triatomic geometry across the periodic table:
- **$4$ valence $e^-$ ($\ce{BeH2}$, $\ce{BH2^+}$):** Only $1a_1$ and $1b_2$ are occupied; since $1b_2$ is lowest at $180^\circ$, $\ce{BeH2}$ is **linear**.
- **$6, 7, 8$ valence $e^-$ ($\ce{CH2}$, $\ce{NH2}$, $\ce{H2O}$):** Populating the steeply descending **$2a_1$** orbital drives strong bending ($\ce{H2O}$ adopts $(1a_1)^2(1b_2)^2(2a_1)^2(1b_1)^2$ at $104.5^\circ$). Notice also that $\ce{H2O}$'s two canonical lone pairs ($2a_1$ in-plane vs. $1b_1$ pure $2p_x$) have **different ionization energies** ($14.7\;\mathrm{eV}$ vs. $12.6\;\mathrm{eV}$ in PES), proving why naive "rabbit-ear" identical $sp^3$ lone pairs are only a localized transformation.`,
        },
        {
          id: 'chem-11-5-b3',
          heading: String.raw`3. Three-Center Bonding: 3c-2e ($\ce{H3^+}$, $\ce{B2H6}$) and 3c-4e ($\ce{XeF2}$, $\ce{I3^-}$, $\ce{SF6}$)`,
          bodyTex: String.raw`Consider any linear three-center symmetric array $X_1\text{-}A\text{-}X_2$ (with $1$ valence orbital on each atom, simplified to equal site energies $\alpha$ and adjacent coupling $\beta < 0$, $S = 0$). Writing the $3 \times 3$ secular matrix:
$$\mathbf{H} = \begin{pmatrix} \alpha & \beta & 0 \\ \beta & \alpha & \beta \\ 0 & \beta & \alpha \end{pmatrix}$$
Diagonalizing $\det(\mathbf{H} - E\mathbf{I}) = (\alpha - E)\big[(\alpha - E)^2 - 2\beta^2\big] = 0$ yields three iconic multi-center MOs:
- **Bonding MO ($\psi_b$):** $E_1 = \alpha + \sqrt{2}\,\beta$, $\psi_1 = \dfrac{1}{2}\phi_1 + \dfrac{1}{\sqrt{2}}\phi_A + \dfrac{1}{2}\phi_2$ ($0$ nodes; spans all three atoms).
- **Nonbonding MO ($\psi_{nb}$):** $E_2 = \alpha$, $\psi_2 = \dfrac{1}{\sqrt{2}}(\phi_1 - \phi_2)$ ($1$ node directly on central atom $A$, so **zero amplitude on $A$**).
- **Antibonding MO ($\psi_a^*$):** $E_3 = \alpha - \sqrt{2}\,\beta$, $\psi_3 = \dfrac{1}{2}\phi_1 - \dfrac{1}{\sqrt{2}}\phi_A + \dfrac{1}{2}\phi_2$ ($2$ nodes).

This exact $3$-orbital manifold unifies two classic "octet exceptions" from Chapter 10:
1. **3-Center 2-Electron (3c-2e) Electron-Deficient Bonding:** In **diborane ($\ce{B2H6}$, $12$ valence $e^-$)**, four terminal $\ce{B-H}$ bonds consume $8$ electrons, leaving only $4$ electrons to hold **two** $\ce{B-H-B}$ bridges together ($2$ electrons per bridge). Placing $2$ electrons in $\psi_1$ gives total bond order $1$ shared across two linkages ($\mathrm{BO} = 0.5$ per $\ce{B-H}$ bridge), explaining why bridging $\ce{B-H}$ bonds ($133\;\mathrm{pm}$) are longer and weaker than terminal $\ce{B-H}$ bonds ($119\;\mathrm{pm}$). The same 3c-2e motif stabilizes interstellar **$\ce{H3^+}$** (equilateral triangle, $E_1 = \alpha + 2\beta$ holding $2\;e^-$).
2. **3-Center 4-Electron (3c-4e) Hypercoordinate Bonding:** In linear **$\ce{XeF2}$** (or **$\ce{I3^-}$**), xenon's filled $5p_z$ orbital ($2\;e^-$) interacts with two terminal $\mathrm{F}\;2p_z$ orbitals ($1\;e^-$ each) for $4$ electrons total, filling $(\psi_1)^2(\psi_2)^2$. Because $\psi_2$ is strictly **nonbonding** and localized purely on the two terminal fluorines:
   - Total net bond order across both linkages is $\dfrac{2 - 0}{2} = 1$, giving $\mathrm{BO} = 0.5$ per $\ce{Xe-F}$ bond.
   - Electron density on the central atom $A$ never exceeds an octet. Summing squared coefficients gives $N(\mathrm{Xe}) = 2\left(\dfrac{1}{2}\right) + 2(0) = 1.0\;e^-$ (net formal charge $+1.0$) and $N(\mathrm{F}) = 2\left(\dfrac{1}{4}\right) + 2\left(\dfrac{1}{2}\right) = 1.5\;e^-$ (net formal charge $-0.5$ on each terminal $\ce{F}$).
   - This explains directly why hypercoordinate main-group compounds ($\ce{XeF2}$, $\ce{SF6}$, $\ce{PF5}$, $\ce{ClF3}$) require **highly electronegative terminal ligands** ($\ce{F, O, Cl}$) that stabilize the ligand-centered $\psi_{nb}$ orbital, with **zero $d$-orbital hybridization needed**.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-11-5-ex1',
          number: '11.5.1',
          title: String.raw`SALC Construction and Walsh Geometry Prediction for $\ce{BeH2}$, $\ce{CH2}$, and $\ce{H2O}$`,
          promptTex: String.raw`Using the $\ce{AH2}$ Walsh diagram orbital sequence $(1a_1 < 1b_2 < 2a_1 < 1b_1)$: (a) verify that the two hydrogen SALCs $\Phi_+ = \dfrac{1}{\sqrt{2}}(\phi_1 + \phi_2)$ and $\Phi_- = \dfrac{1}{\sqrt{2}}(\phi_1 - \phi_2)$ are orthonormal (neglecting H-H overlap); (b) predict the ground-state geometry (linear vs. bent) and spin state for $\ce{BeH2}$ ($4\;e^-$), $\ce{NH2^+}$ ($6\;e^-$), and $\ce{H2O}$ ($8\;e^-$); and (c) explain why the experimental UV photoelectron spectrum of $\ce{H2O}$ shows two distinct lone-pair bands at $12.6\;\mathrm{eV}$ and $14.7\;\mathrm{eV}$.`,
          stepsNote: String.raw`Remember that in linear $D_{\infty h}$, the $2a_1$ and $1b_1$ orbitals merge into a doubly degenerate $\pi_u$ pair, whereas bending drops $2a_1$ sharply below $1b_1$.`,
          solutionTex: String.raw`**(a) SALC Orthonormality:**
$$\langle \Phi_+ \mid \Phi_+ \rangle = \dfrac{1}{2}(1 + 1) = 1, \qquad \langle \Phi_- \mid \Phi_- \rangle = \dfrac{1}{2}(1 + 1) = 1$$
$$\langle \Phi_+ \mid \Phi_- \rangle = \dfrac{1}{2}\big(\langle \phi_1 \mid \phi_1 \rangle - \langle \phi_2 \mid \phi_2 \rangle\big) = \dfrac{1}{2}(1 - 1) = 0$$

**(b) Walsh Geometry Predictions:**
- **$\ce{BeH2}$ ($4$ val. $e^-$):** $(1\sigma_g)^2(1\sigma_u)^2$; neither $\pi_u$ ($2a_1/1b_1$) orbital is occupied, and $1\sigma_u$ ($1b_2$) prefers $180^\circ \implies$ **linear ($180^\circ$)**, diamagnetic.
- **$\ce{NH2^+}$ ($6$ val. $e^-$, isoelectronic with $\ce{CH2}$):** Placing $2$ electrons into the descending $2a_1$ orbital lowers energy upon bending $\implies$ **bent** (its ground state is actually a bent triplet $(1a_1)^2(1b_2)^2(2a_1)^1(1b_1)^1$ with $\theta \approx 150^\circ$, while the lowest singlet $(2a_1)^2$ bends tightly to $\approx 108^\circ$).
- **$\ce{H2O}$ ($8$ val. $e^-$):** $(1a_1)^2(1b_2)^2(2a_1)^2(1b_1)^2$; double occupation of the strongly descending $2a_1$ orbital drives tight bending to **$104.5^\circ$**, diamagnetic.

**(c) Photoelectron Bands of $\ce{H2O}$:**
The highest occupied canonical MO of $\ce{H2O}$ is the pure nonbonding out-of-plane $2p_x$ orbital (**$1b_1$**, $I_1 = 12.6\;\mathrm{eV}$). The second lone pair sits in the deeper $2s$-stabilized in-plane **$2a_1$** orbital ($I_2 = 14.7\;\mathrm{eV}$), followed by the $\ce{O-H}$ bonding **$1b_2$** band ($18.5\;\mathrm{eV}$) and deep **$1a_1$** band ($32.2\;\mathrm{eV}$).`,
        },
        {
          id: 'chem-11-5-ex2',
          number: '11.5.2',
          title: String.raw`Quantitative 3c-2e and 3c-4e Secular Analysis of $\ce{B2H6}$ and $\ce{XeF2}$`,
          promptTex: String.raw`For the symmetric linear $3$-center Hückel manifold $\psi_1 = \dfrac{1}{2}\phi_1 + \dfrac{1}{\sqrt{2}}\phi_A + \dfrac{1}{2}\phi_2$ ($E_1 = \alpha + \sqrt{2}\beta$), $\psi_2 = \dfrac{1}{\sqrt{2}}(\phi_1 - \phi_2)$ ($E_2 = \alpha$), and $\psi_3 = \dfrac{1}{2}\phi_1 - \dfrac{1}{\sqrt{2}}\phi_A + \dfrac{1}{2}\phi_2$ ($E_3 = \alpha - \sqrt{2}\beta$): (a) compute the total stabilization energy relative to isolated atoms ($\alpha$) for a 3c-2e bond ($\ce{B-H-B}$ in $\ce{B2H6}$) and a 3c-4e bond ($\ce{F-Xe-F}$ in $\ce{XeF2}$); (b) verify electron populations and formal atomic charges on $\ce{F}$ and $\ce{Xe}$ in $\ce{XeF2}$; and (c) calculate the mobile bond order $p_{1A} = \sum_k n_k c_{k1} c_{kA}$ of each $\ce{Xe-F}$ linkage.`,
          stepsNote: String.raw`In the 3c-4e model of $\ce{XeF2}$, $\ce{Xe}$ contributes $2\;e^-$ (its $5p_z^2$ pair) and each $\ce{F}$ contributes $1\;e^-$ (its singly occupied $2p_z^1$ orbital).`,
          solutionTex: String.raw`**(a) Total Stabilization Energy:**
- **3c-2e ($\ce{B-H-B}$, occupation $\psi_1^2$):**
$$E(3\text{c-}2e) = 2(\alpha + \sqrt{2}\beta) = 2\alpha + 2\sqrt{2}\beta \implies \Delta E = 2\sqrt{2}\beta \approx 2.828\beta$$
- **3c-4e ($\ce{F-Xe-F}$, occupation $\psi_1^2 \psi_2^2$):**
$$E(3\text{c-}4e) = 2(\alpha + \sqrt{2}\beta) + 2(\alpha) = 4\alpha + 2\sqrt{2}\beta \implies \Delta E = 2\sqrt{2}\beta \approx 2.828\beta$$
Notably, adding two more electrons into the strictly nonbonding $\psi_2$ level costs **zero** bonding energy.

**(b) Atomic Electron Populations and Charges in $\ce{XeF2}$:**
Summing $N_r = \sum_k n_k c_{kr}^2$ over $\psi_1^2 \psi_2^2$:
- On terminal $\mathrm{F}_1$ (and symmetrically $\mathrm{F}_2$):
$$N(\mathrm{F}_1) = 2\left(\dfrac{1}{2}\right)^2 + 2\left(\dfrac{1}{\sqrt{2}}\right)^2 = 2\left(\dfrac{1}{4}\right) + 2\left(\dfrac{1}{2}\right) = 0.50 + 1.00 = 1.50\;e^-$$
$$q(\mathrm{F}_1) = 1.00 - 1.50 = -0.50$$
- On central $\mathrm{Xe}$:
$$N(\mathrm{Xe}) = 2\left(\dfrac{1}{\sqrt{2}}\right)^2 + 2(0)^2 = 1.00\;e^- \implies q(\mathrm{Xe}) = 2.00 - 1.00 = +1.00$$
Check charge conservation: $-0.50 + 1.00 - 0.50 = 0$. The MO charges reproduce the exact resonance average of $[\ce{F-Xe^+ \; F^-} \longleftrightarrow \ce{F^- \; ^+Xe-F}]$.

**(c) Mobile Bond Order per Linkage:**
$$p_{1A} = 2\,c_{11} c_{1A} + 2\,c_{21} c_{2A} = 2\left(\dfrac{1}{2}\right)\left(\dfrac{1}{\sqrt{2}}\right) + 2\left(\dfrac{1}{\sqrt{2}}\right)(0) = \dfrac{1}{\sqrt{2}} \approx 0.707$$
(While net electron-pair counting gives $\mathrm{BO} = \dfrac{1}{2}(2 - 0) / 2\text{ bonds} = 0.50$ per $\ce{Xe-F}$ linkage, reflecting weaker, longer bonds than a standard $2$c-$2e$ single bond.)`,
        },
        {
          id: 'chem-11-5-ex3',
          number: '11.5.3',
          title: String.raw`Octahedral $\ce{SF6}$ Bonding Without $3d$ Orbitals (Six-Center MO Accounting)`,
          promptTex: String.raw`Construct the qualitative symmetry MO diagram for octahedral $\ce{SF6}$ ($12$ bonding electrons from sulfur's $6$ valence electrons plus $1$ $2p_\sigma$ electron from each of the $6$ fluorines) using *only* sulfur's $3s$ and $3p$ orbitals ($4$ AOs) and the six fluorine $2p_\sigma$ ligand orbitals ($6$ SALCs: $a_{1g}$, triply degenerate $t_{1u}$, and doubly degenerate $e_g$). Determine: (a) how many bonding, nonbonding, and antibonding MOs form; (b) the occupation of all $12$ electrons; and (c) the average $\ce{S-F}$ bond order without using any $3d$ orbital.`,
          stepsNote: String.raw`Match central-atom symmetries ($3s \to a_{1g}$; $3p_x, 3p_y, 3p_z \to t_{1u}$) against the $6$ ligand SALCs ($a_{1g} + t_{1u} + e_g$).`,
          solutionTex: String.raw`**(a) Orbital Symmetry Matching ($4$ S AOs + $6$ F SALCs $= 10$ MOs total):**
- $\mathrm{S}\;3s$ ($a_{1g}$) + $\Phi_{a_{1g}}$ $\longrightarrow$ $1$ bonding $a_{1g}$ + $1$ antibonding $a_{1g}^*$.
- $\mathrm{S}\;3p_x, 3p_y, 3p_z$ ($t_{1u}$) + $\Phi_{t_{1u}}$ $\longrightarrow$ $3$ bonding $t_{1u}$ + $3$ antibonding $t_{1u}^*$.
- The two remaining fluorine SALCs ($\Phi_{e_g}$) have **no symmetry partner** among $\mathrm{S}\;3s/3p$ and therefore form **$2$ strictly nonbonding ligand-centered $e_g$ MOs**.
Total: **$4$ bonding** ($a_{1g}, t_{1u}$), **$2$ nonbonding** ($e_g$), and **$4$ antibonding** ($a_{1g}^*, t_{1u}^*$) MOs.

**(b) Electron Configuration ($12$ electrons):**
$$(a_{1g})^2\,(t_{1u})^6\,(e_g^{\mathrm{nb}})^4$$
Notice that **$8$ electrons** occupy the $4$ bonding MOs (obeying the octet around sulfur) while the remaining **$4$ electrons** reside strictly on the six electronegative fluorine atoms in the nonbonding $e_g$ orbitals (so no sulfur $3d$ orbitals are required).

**(c) Average $\ce{S-F}$ Bond Order:**
With $8$ bonding electrons and $0$ antibonding electrons distributed equally across $6$ $\ce{S-F}$ bonds:
$$\mathrm{BO}(\ce{S-F}) = \dfrac{8 - 0}{2 \times 6} = \dfrac{4}{6} = \dfrac{2}{3} \approx 0.67$$
(Equivalently, $\ce{SF6}$ acts as three orthogonal 3c-4e $\ce{F-S-F}$ axes mixed with the isotropic $3s$ bond.)`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-11-5-pp1',
          number: '11.5.1',
          title: String.raw`Identifying 3c-2e vs. 3c-4e Species and Bond Lengths`,
          difficulty: 'Foundational',
          promptTex: String.raw`Classify each species as exhibiting 3c-2e bonding, 3c-4e bonding, or standard 2c-2e bonding: (a) bridging $\ce{B-H-B}$ in $\ce{B2H6}$; (b) linear triiodide $\ce{I3^-}$; (c) interstellar $\ce{H3^+}$; and (d) axial $\ce{F-P-F}$ bonds in trigonal bipyramidal $\ce{PF5}$. Explain why axial $\ce{P-F}$ bonds ($158\;\mathrm{pm}$) are longer than equatorial $\ce{P-F}$ bonds ($153\;\mathrm{pm}$) in $\ce{PF5}$.`,
          hintTex: String.raw`Count how many electrons participate in the three-center linkage; lower bond order ($\mathrm{BO} = 0.5$ vs. $1.0$) produces longer, weaker bonds.`,
          solutionTex: String.raw`- **(a) $\ce{B2H6}$ bridges:** **3c-2e** ($\mathrm{BO} = 0.5$ per bridge).
- **(b) $\ce{I3^-}$:** **3c-4e** ($\mathrm{BO} = 0.5$ per $\ce{I-I}$ bond; $r(\ce{I-I}) = 290\;\mathrm{pm}$ vs. $267\;\mathrm{pm}$ in $\ce{I2}$).
- **(c) $\ce{H3^+}$:** **3c-2e** (equilateral triangle, $\mathrm{BO} = \dfrac{1}{3}$ per $\ce{H-H}$ edge).
- **(d) $\ce{PF5}$ axial bonds:** **3c-4e** (using $\mathrm{P}\;3p_z$ and the two axial $\ce{F}$ atoms, giving $\mathrm{BO} \approx 0.5$ per axial bond), whereas the three equatorial $\ce{P-F}$ bonds are standard **$sp^2$ 2c-2e single bonds** ($\mathrm{BO} \approx 1.0$). Lower bond order explains directly why axial $\ce{P-F}$ bonds ($158\;\mathrm{pm}$) are longer and weaker than equatorial bonds ($153\;\mathrm{pm}$).`,
        },
        {
          id: 'chem-11-5-pp2',
          number: '11.5.2',
          title: String.raw`Predicting Geometry of $\ce{BH2^-}$, $\ce{NH2^-}$, and $\ce{NO2^+}$ via Walsh Rules`,
          difficulty: 'Standard',
          promptTex: String.raw`Use the $\ce{AH2}$ Walsh diagram (and its extension to $16$-electron triatomics like $\ce{CO2}$) to predict whether each ion is linear or bent: (a) $\ce{BH2^+}$ ($4$ val. $e^-$); (b) $\ce{BH2^-}$ ($6$ val. $e^-$); (c) $\ce{NH2^-}$ ($8$ val. $e^-$); and (d) nitronium $\ce{NO2^+}$ ($16$ val. $e^-$) vs. nitrite $\ce{NO2^-}$ ($18$ val. $e^-$).`,
          hintTex: String.raw`For $\ce{AH2}$, occupying the $2a_1$ orbital ($> 4$ val. $e^-$) drives bending; for $\ce{AB2}$ with $\pi$ ligands ($\ce{CO2}$, $\ce{NO2^+}$), $16$ valence electrons fill strictly through the linear-preferring levels, while electrons $17$ and $18$ enter a strongly bending-stabilized $\pi^* \to a_1$ orbital.`,
          solutionTex: String.raw`- **$\ce{BH2^+}$ ($4\;e^-$):** **Linear ($180^\circ$)** (empty $2a_1$).
- **$\ce{BH2^-}$ ($6\;e^-$):** **Bent** ($\approx 102^\circ$, doubly occupied $2a_1$).
- **$\ce{NH2^-}$ ($8\;e^-$):** **Bent** ($\approx 104^\circ$, isoelectronic with $\ce{H2O}$).
- **$\ce{NO2^+}$ ($16\;e^-$, isoelectronic with $\ce{CO2}$):** **Linear ($180^\circ$)**. Adding $2$ electrons to form **$\ce{NO2^-}$ ($18\;e^-$)** populates the strongly descending $a_1$ orbital (derived from linear $\pi_u^*$), bending the angle to **$115^\circ$**.`,
        },
        {
          id: 'chem-11-5-pp3',
          number: '11.5.3',
          title: String.raw`Exact Diagonalization of the Symmetric 3-Center Secular Determinant`,
          difficulty: 'Derivation',
          promptTex: String.raw`Starting from the symmetric $3$-center secular matrix
$$\mathbf{H} - E\mathbf{I} = \begin{pmatrix} \alpha - E & \beta & 0 \\ \beta & \alpha - E & \beta \\ 0 & \beta & \alpha - E \end{pmatrix}$$
(a) expand the determinant to solve for all three eigenvalues $E_1, E_2, E_3$; and (b) substitute each eigenvalue back into $(\mathbf{H} - E\mathbf{I})\mathbf{c} = \mathbf{0}$ and normalize ($c_1^2 + c_2^2 + c_3^2 = 1$) to derive the exact eigenvectors $\psi_1, \psi_2, \psi_3$.`,
          hintTex: String.raw`Define the dimensionless variable $x = \dfrac{\alpha - E}{\beta}$ so the determinant simplifies immediately to $x(x^2 - 2) = 0$.`,
          solutionTex: String.raw`**(a) Eigenvalues:**
Let $x = \dfrac{\alpha - E}{\beta}$ (with $\beta < 0$). Dividing each row by $\beta$:
$$\det\begin{pmatrix} x & 1 & 0 \\ 1 & x & 1 \\ 0 & 1 & x \end{pmatrix} = x(x^2 - 1) - 1(x - 0) = x^3 - 2x = x(x^2 - 2) = 0$$
The three roots are $x = -\sqrt{2},\;0,\;+\sqrt{2}$, yielding:
$$E_1 = \alpha + \sqrt{2}\,\beta, \qquad E_2 = \alpha, \qquad E_3 = \alpha - \sqrt{2}\,\beta$$

**(b) Normalized Eigenvectors:**
The linear system is $x c_1 + c_2 = 0$, $c_1 + x c_2 + c_3 = 0$, $c_2 + x c_3 = 0$:
1. **$x = -\sqrt{2}$ ($E_1$):** $c_2 = \sqrt{2}\,c_1$ and $c_3 = c_1$. Normalization: $c_1^2(1 + 2 + 1) = 1 \implies c_1 = \dfrac{1}{2}$, giving $\psi_1 = \dfrac{1}{2}\phi_1 + \dfrac{1}{\sqrt{2}}\phi_2 + \dfrac{1}{2}\phi_3$.
2. **$x = 0$ ($E_2$):** $c_2 = 0$ and $c_1 + c_3 = 0 \implies c_3 = -c_1$. Normalization: $2 c_1^2 = 1 \implies c_1 = \dfrac{1}{\sqrt{2}}$, giving $\psi_2 = \dfrac{1}{\sqrt{2}}(\phi_1 - \phi_3)$.
3. **$x = +\sqrt{2}$ ($E_3$):** $c_2 = -\sqrt{2}\,c_1$ and $c_3 = c_1 \implies \psi_3 = \dfrac{1}{2}\phi_1 - \dfrac{1}{\sqrt{2}}\phi_2 + \dfrac{1}{2}\phi_3$.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Triatomic Hydrogen SALCs',
          formulaTex: String.raw`\Phi_+ = \dfrac{1}{\sqrt{2}}(\phi_1 + \phi_2), \qquad \Phi_- = \dfrac{1}{\sqrt{2}}(\phi_1 - \phi_2)`,
          conditionNote: String.raw`Matches $2s$ ($\sigma_g$/$a_1$) and $2p_z$/$2p_y$ ($\sigma_u$/$b_2$) symmetries cleanly.`,
        },
        {
          name: 'Symmetric 3-Center MO Manifold',
          formulaTex: String.raw`E_1 = \alpha + \sqrt{2}\,\beta\;(\psi_b), \qquad E_2 = \alpha\;(\psi_{nb},\;c_A = 0), \qquad E_3 = \alpha - \sqrt{2}\,\beta\;(\psi_a^*)`,
          conditionNote: String.raw`Applies to 3c-2e ($\psi_1^2$, e.g. $\ce{B2H6}$) and 3c-4e ($\psi_1^2\psi_2^2$, e.g. $\ce{XeF2}$, $\ce{I3^-}$); both yield $\mathrm{BO} = 0.5$ per linkage.`,
        },
      ],
      commonMistakes: [
        String.raw`Assuming the four $\ce{C-H}$ bonds of $\ce{CH4}$ or the two lone pairs of $\ce{H2O}$ must give a single photoelectron peak; PES measures delocalized canonical symmetry MOs ($a_1 + t_2$ for $\ce{CH4}$, $1b_1 + 2a_1$ for $\ce{H2O}$).`,
        String.raw`Placing central-atom amplitude into the nonbonding MO $\psi_2$ of a 3c-4e bond; by symmetry $c_A = 0$, which is precisely why central-atom octet expansion is never needed.`,
      ],
    },
    {
      id: 'chem-11-6',
      chapterNumber: 11,
      sectionCode: '11.6',
      title: String.raw`Conjugated $\pi$ Systems, Hückel Molecular Orbital Theory, Aromaticity, and Solid-State Band Theory`,
      status: 'published',
      estimatedMinutes: 45,
      prerequisites: ['chem-11-2', 'chem-11-4'],
      toolConnections: [
        {
          pageId: 'huckel-mo',
          label: 'Hückel Molecular Orbital Explorer',
          context: String.raw`Diagonalize linear and cyclic conjugated $\pi$ systems for Frost polygons, bond orders, delocalization energy, and $4n+2$ aromaticity.`,
        },
      ],
      mathConnections: [
        {
          sectionId: '2-2',
          sectionCode: '2.2',
          label: "Euler's Formula, De Moivre's Theorem, and Roots of Unity",
          context: String.raw`Derive cyclic polyene eigenvalues $E_k = \alpha + 2\beta\cos\!\left(\dfrac{2\pi k}{N}\right)$ directly from complex $N$-th roots of unity.`,
        },
      ],
      learningObjectives: [
        String.raw`Apply the **Hückel Molecular Orbital (HMO)** approximations to compute exact closed-form eigenvalues $E_k$, MO coefficients $c_{kj}$, $\pi$ delocalization energies $\mathrm{DE}_\pi$, and mobile $\pi$ bond orders $p_{rs}$ for linear polyenes.`,
        String.raw`Derive **Frost-Hückel cyclic eigenvalues** $E_k = \alpha + 2\beta\cos\!\left(\dfrac{2\pi k}{N}\right)$ via periodic boundary conditions and prove **Hückel's $(4n+2)$ rule** distinguishing **aromatic** vs. **antiaromatic** rings.`,
        String.raw`Explain optical HOMO-LUMO gap shrinkage with conjugation length and heteroaromatic $\pi$-electron counting (pyridine, pyrrole, furan, and charged annulenes).`,
        String.raw`Extend $N$-atom orbital delocalization to the $N \to \infty$ solid-state limit (**band theory**), deriving the tight-binding band dispersion $E(\kappa) = \alpha + 2\beta\cos(\kappa a)$ and distinguishing **metals**, **semiconductors**, and **insulators** via band gap $E_g$ and doping.`,
      ],
      overviewTex: String.raw`Whenever three or more adjacent $sp^2$ (or $sp$) atoms align parallel unhybridized $p_z$ orbitals, $\pi$ electrons delocalize across the entire conjugated skeleton rather than alternating between fixed Lewis double bonds. **Erich Hückel's** ($1931$) tight-binding $\pi$-MO model yields exact analytical eigenvalues for both linear polyenes and cyclic annulenes, explaining the partial double-bond character of $1,3$-butadiene, the shrinkage of dye absorption energies, and the high $(4n+2)$ stability of **aromatic** rings. Carrying this exact tight-binding mathematics to $N \sim 10^{23}$ atoms bridges molecular orbital theory seamlessly into **solid-state band theory**, unifying metals, semiconductors, and insulators.

\chemdiagram{ps023-polyenes-diagram}`,
      lectureBlocks: [
        {
          id: 'chem-11-6-b1',
          heading: String.raw`1. Hückel Molecular Orbital Theory for Linear Conjugated Polyenes`,
          bodyTex: String.raw`In any planar conjugated hydrocarbon, the $p_z$ orbitals are antisymmetric with respect to reflection in the molecular plane while all $\sigma$ orbitals are symmetric; therefore $\langle \sigma \mid \hat{H} \mid \pi \rangle = 0$ identically, allowing us to solve the $\pi$ network independently (**$\sigma$-$\pi$ separability**). **Hückel MO (HMO) theory** makes four clean tight-binding approximations:
1. All carbon $p_z$ Coulomb integrals are equal: $H_{ii} = \alpha < 0$.
2. Nearest-neighbor bonded carbons couple via a single resonance integral: $H_{ij} = \beta < 0$ (empirically $\beta \approx -75\;\mathrm{kJ\cdot mol^{-1}}$ from thermochemical resonance energies, or $\beta \approx -2.5\;\mathrm{eV}$ spectroscopically).
3. Non-adjacent carbons have zero coupling: $H_{ij} = 0$ if $i$ and $j$ are not directly bonded.
4. Overlap matrix is set to the identity: $S_{ij} = \delta_{ij}$.

For a **linear conjugated polyene** of $N$ carbon atoms (ethene $N=2$, allyl $N=3$, $1,3$-butadiene $N=4$, hexatriene $N=6$, $\beta$-carotene $N=22$), the tridiagonal $N \times N$ Hückel secular matrix has exact analytical standing-wave eigenvalues and normalized coefficients:
$$E_k = \alpha + 2\beta\cos\!\left(\dfrac{k\pi}{N + 1}\right), \qquad c_{kj} = \sqrt{\dfrac{2}{N + 1}}\sin\!\left(\dfrac{k j \pi}{N + 1}\right), \qquad k = 1, 2, \dots, N$$
where $k$ counts the MO from lowest to highest energy (carrying exactly $k - 1$ vertical nodal planes.) and $j = 1, 2, \dots, N$ indexes the carbon atom along the chain. Three fundamental chemical observables follow immediately:
- **$\pi$ Delocalization (Resonance) Energy:** $\mathrm{DE}_\pi = E_\pi(\text{conjugated}) - \dfrac{N}{2}\,E_\pi(\text{ethene})$, where $E_\pi(\text{ethene}) = 2\alpha + 2\beta$ (for even $N$).
- **Coulson Mobile $\pi$ Bond Order** between adjacent carbons $r$ and $s$:
$$p_{rs} = \sum_{k=1}^{N} n_k\,c_{kr}\,c_{ks}, \qquad \text{total bond order} = 1 + p_{rs}$$
- **HOMO-LUMO Optical Gap:** For an even-$N$ polyene ($k_{\mathrm{HOMO}} = \dfrac{N}{2}$, $k_{\mathrm{LUMO}} = \dfrac{N}{2} + 1$), the excitation gap shrinks steadily as conjugation grows:
$$\Delta E_{\mathrm{H-L}} = E_{\mathrm{LUMO}} - E_{\mathrm{HOMO}} = -4\beta\sin\!\left(\dfrac{\pi}{2(N + 1)}\right) \xrightarrow{N \gg 1} \dfrac{2\pi|\beta|}{N + 1}$$
As $N$ increases from ethene ($\lambda_{\max} = 165\;\mathrm{nm}$, UV) to $1,3$-butadiene ($217\;\mathrm{nm}$, UV) to $\beta$-carotene ($N = 22$, $\lambda_{\max} = 450\;\mathrm{nm}$, blue absorption $\implies$ orange pigment), $\Delta E_{\mathrm{H-L}}$ shifts from the deep ultraviolet right into visible light.`,
        },
        {
          id: 'chem-11-6-b2',
          heading: String.raw`2. Cyclic Polyenes, Frost Polygons, and Hückel’s $(4n + 2)$ Aromaticity Rule`,
          bodyTex: String.raw`Closing a linear chain of $N$ $p_z$ orbitals into a regular planar ring (an **annulene**, $\ce{C_N H_N}$) couples atom $N$ back to atom $1$ (periodic boundary condition $c_{j+N} = c_j$). Expressing the eigenvectors in terms of the complex $N$-th roots of unity $\omega_k = \exp\!\left(\dfrac{2\pi i k}{N}\right)$ diagonalizes the cyclic Hückel matrix instantaneously:
$$E_k = \alpha + 2\beta\cos\!\left(\dfrac{2\pi k}{N}\right), \qquad k = 0, 1, 2, \dots, N - 1$$
Note the **Frost-Musulin polygon mnemonic**: *inscribe a regular $N$-gon **vertex-down** inside a circle of radius $2|\beta|$ centered at energy $\alpha$; the vertical heights of the $N$ vertices give the exact Hückel MO energies.*

Because $\cos\!\left(\dfrac{2\pi k}{N}\right) = \cos\!\left(\dfrac{2\pi(N - k)}{N}\right)$, the eigenvalue spectrum of *every* cyclic conjugated ring has an immutable shell structure:
- **$k = 0$:** One unique **non-degenerate** lowest bonding orbital at $E_0 = \alpha + 2\beta$ (holds **$2$ electrons**).
- **$k = \pm 1, \pm 2, \dots$:** **Doubly degenerate** pairs of orbitals (each pair holds **$4$ electrons**).

This exact degeneracy pattern proves **Hückel's $(4n + 2)$ rule** for planar, cyclic, fully conjugated rings:
- **Aromatic ($N_\pi = 4n + 2$, i.e., $2, 6, 10, 14, \dots$ $\pi$ electrons, $n = 0, 1, 2, \dots$):** Completely fills the bottom singlet ($2\;e^-$) plus $n$ full degenerate shells ($4n\;e^-$), producing a closed-shell diamagnetic ground state with a large HOMO-LUMO gap and substantial thermodynamic resonance stabilization ($\ce{C3H3^+}$, $\ce{C5H5^-}$, benzene $\ce{C6H6}$, tropylium $\ce{C7H7^+}$, cyclooctatetraenyl dianion $\ce{C8H8^{2-}}$, pyridine, pyrrole, furan).
- **Antiaromatic ($N_\pi = 4n$, i.e., $4, 8, 12, \dots$ $\pi$ electrons):** Places only $2$ electrons into the highest degenerate pair of orbitals (which sit at the nonbonding line $E = \alpha$ for $N = 4, 8, 12, \dots$). By Hund's rule this creates an unstable open-shell diradical with zero or negative delocalization energy. Consequently, real $4n$ rings evade antiaromaticity by distorting geometrically: **cyclobutadiene ($\ce{C4H4}$)** undergoes rectangular Jahn-Teller bond alternation (two short $135\;\mathrm{pm}$ double bonds and two long $157\;\mathrm{pm}$ single bonds), while **cyclooctatetraene ($\ce{C8H8}$)** puckers out of planarity into a non-aromatic tub shape.
- **Non-aromatic:** Any ring lacking a continuous planar loop of $p$ orbitals (e.g., cyclopentadiene $\ce{C5H6}$, interrupted by an $sp^3$ $\ce{CH2}$ carbon) cannot achieve cyclic delocalization.`,
        },
        {
          id: 'chem-11-6-b3',
          heading: String.raw`3. Solid-State Band Theory: From $N$-Orbital Chains to Metals, Semiconductors, and Insulators`,
          bodyTex: String.raw`What happens when we extend a 1D chain of $N$ atoms (such as lithium $2s$ orbitals or polyacetylene $p_z$ orbitals separated by lattice constant $a$) to macroscopic crystal sizes ($N \sim 10^{23}$)? Define the crystal wavevector $\kappa = \dfrac{k\pi}{(N + 1)a}$ spanning the **first Brillouin zone** ($0 < \kappa < \dfrac{\pi}{a}$, or $-\dfrac{\pi}{a} \le \kappa \le \dfrac{\pi}{a}$ with periodic boundary conditions). The discrete Hückel eigenvalues merge into a quasi-continuous **energy band**:
$$E(\kappa) = \alpha + 2\beta\cos(\kappa a)$$
whose total **bandwidth** is $W = E_{\max} - E_{\min} = (\alpha - 2\beta) - (\alpha + 2\beta) = 4|\beta|$ (note $\beta < 0$), with adjacent levels separated by $\Delta E \sim \dfrac{4|\beta|}{N} \sim 10^{-23}\;\mathrm{eV}$. Stronger orbital overlap ($|\beta|$) produces wider bands and higher electron mobility.

At $T = 0\;\mathrm{K}$, electrons fill the bands from bottom up to the **Fermi energy $E_F$**. The electrical and optical properties of every crystalline solid are governed by the filling of its highest occupied **valence band (VB)** and the **band gap $E_g$** to its lowest empty **conduction band (CB)**:
- **Metals (Conductors, $E_g = 0$):** Either the highest band is only partially filled (e.g., alkali metals like $\ce{Li}$ and $\ce{Na}$ contribute $1$ valence $s$ electron per atom, half-filling the $s$ band of capacity $2N$), OR a filled valence band overlaps in energy with an empty higher band (e.g., alkaline earths like $\ce{Mg}$ and $\ce{Ca}$, where the filled $3s$ band overlaps the empty $3p$ band). Because unoccupied states lie infinitesimally above $E_F$, an applied electric field accelerates electrons effortlessly. Heating increases lattice vibrations (**phonons**), so metallic conductivity *decreases* with temperature.
- **Insulators (Large band gap, $E_g \gtrsim 3.5\;\mathrm{eV}$):** The valence band is completely full and separated from the empty conduction band by a wide forbidden gap (e.g., diamond $E_g = 5.47\;\mathrm{eV}$, quartz $\ce{SiO2}$ $E_g \approx 9\;\mathrm{eV}$). Thermal energy $k_B T \approx 0.0257\;\mathrm{eV}$ at $298\;\mathrm{K}$ cannot promote electrons across the gap, and visible photons ($1.8\text{ to }3.1\;\mathrm{eV}$) pass through unabsorbed (making pure diamond optically transparent).
- **Intrinsic Semiconductors (Narrow band gap, $E_g \approx 0.2\text{ to }3.0\;\mathrm{eV}$):** In **silicon** ($E_g = 1.12\;\mathrm{eV}$) or **germanium** ($E_g = 0.67\;\mathrm{eV}$), thermal excitation promotes a small, strongly temperature-dependent density of electrons into the CB, leaving positively charged **holes** in the VB:
$$n_i(T) = A\,T^{3/2}\exp\!\left(-\dfrac{E_g}{2 k_B T}\right)$$
Unlike metals, semiconductor conductivity *increases exponentially* with temperature, and photons with $h\nu \ge E_g$ ($\lambda \le \dfrac{hc}{E_g}$) are strongly absorbed (the physical basis of solar photovoltaics and LEDs).
- **Extrinsic Doping:** Substituting trace Group $15$ atoms ($\ce{P}$, $\ce{As}$; $5$ valence $e^-$) into silicon injects shallow **donor levels** just below the CB (**$n$-type semiconductor**, negative electron majority carriers). Substituting trace Group $13$ atoms ($\ce{B}$, $\ce{Ga}$; $3$ valence $e^-$) creates shallow **acceptor levels** just above the VB (**$p$-type semiconductor**, positive hole majority carriers). Joining $p$- and $n$-type regions forms the **$p$-$n$ junction** at the heart of diodes, transistors, and solar cells.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-11-6-ex1',
          number: '11.6.1',
          title: String.raw`Exact Hückel Eigenvalues, Delocalization Energy, and Bond Orders of $1,3$-Butadiene`,
          promptTex: String.raw`For $1,3$-butadiene ($\ce{CH2=CH-CH=CH2}$, $N = 4$, $4\;\pi$ electrons), use the linear Hückel formulas $E_k = \alpha + 2\beta\cos\!\left(\dfrac{k\pi}{5}\right)$ and $c_{kj} = \sqrt{\dfrac{2}{5}}\sin\!\left(\dfrac{kj\pi}{5}\right)$ to compute: (a) all four MO energies and the HOMO-LUMO gap; (b) the $\pi$ delocalization energy $\mathrm{DE}_\pi$ relative to two isolated ethene double bonds; and (c) the mobile $\pi$ bond orders $p_{12}$ and $p_{23}$ and total bond orders for $\ce{C1-C2}$ and $\ce{C2-C3}$.`,
          stepsNote: String.raw`Use the exact trigonometric values $\cos(36^\circ) = \dfrac{\sqrt{5}+1}{4} = 0.8090$ and $\cos(72^\circ) = \dfrac{\sqrt{5}-1}{4} = 0.3090$.`,
          solutionTex: String.raw`**(a) Eigenvalues and HOMO-LUMO Gap:**
Evaluating $k = 1, 2, 3, 4$ with $\dfrac{\pi}{5} = 36^\circ$:
- $E_1 = \alpha + 2\beta\cos(36^\circ) = \alpha + \dfrac{\sqrt{5}+1}{2}\beta = \alpha + 1.618\beta$ (occupied, $2\;e^-$)
- $E_2 = \alpha + 2\beta\cos(72^\circ) = \alpha + \dfrac{\sqrt{5}-1}{2}\beta = \alpha + 0.618\beta$ (HOMO, $2\;e^-$)
- $E_3 = \alpha + 2\beta\cos(108^\circ) = \alpha - 0.618\beta$ (LUMO, empty)
- $E_4 = \alpha + 2\beta\cos(144^\circ) = \alpha - 1.618\beta$ (empty)
$$\Delta E_{\mathrm{H-L}} = E_3 - E_2 = (\alpha - 0.618\beta) - (\alpha + 0.618\beta) = -1.236\beta = 1.236|\beta|$$
Notice this is markedly smaller than ethene's gap ($2|\beta|$), explaining why $1,3$-butadiene absorbs at a longer wavelength ($217\;\mathrm{nm}$) than ethene ($165\;\mathrm{nm}$).

**(b) $\pi$ Delocalization Energy:**
$$E_\pi(\text{butadiene}) = 2(\alpha + 1.6180\beta) + 2(\alpha + 0.6180\beta) = 4\alpha + 2\sqrt{5}\,\beta = 4\alpha + 4.472\beta$$
Comparing against two isolated ethene $\pi$ bonds ($2(2\alpha + 2\beta) = 4\alpha + 4\beta$):
$$\mathrm{DE}_\pi = (4\alpha + 4.472\beta) - (4\alpha + 4\beta) = +0.472\beta \approx -35\;\mathrm{kJ\cdot mol^{-1}}$$
(Since $\beta < 0$, positive multiples of $\beta$ signify net thermodynamic stabilization.)

**(c) Mobile $\pi$ Bond Orders ($c_{kj} = \sqrt{0.4}\sin(36^\circ kj)$):**
- In $\psi_1$: $c_{11} = c_{14} = 0.6325\sin 36^\circ = 0.3717$; $c_{12} = c_{13} = 0.6325\sin 72^\circ = 0.6015$.
- In $\psi_2$: $c_{21} = -c_{24} = 0.6325\sin 72^\circ = 0.6015$; $c_{22} = -c_{23} = 0.6325\sin 144^\circ = 0.3717$.
Computing $p_{rs} = 2(c_{1r}c_{1s} + c_{2r}c_{2s})$:
$$p_{12} = 2\big[(0.3717)(0.6015) + (0.6015)(0.3717)\big] = 0.8944 = \dfrac{2}{\sqrt{5}} \implies \mathrm{BO}_{12} = 1.894$$
$$p_{23} = 2\big[(0.6015)(0.6015) + (0.3717)(-0.3717)\big] = 0.4472 = \dfrac{1}{\sqrt{5}} \implies \mathrm{BO}_{23} = 1.447$$
The central $\ce{C2-C3}$ bond gains nearly half a $\pi$ bond ($p_{23} = 0.447$), explaining why its experimental length ($146\;\mathrm{pm}$) is significantly shorter than a standard $\ce{C-C}$ single bond ($154\;\mathrm{pm}$).`,
        },
        {
          id: 'chem-11-6-ex2',
          number: '11.6.2',
          title: String.raw`Frost Polygon Delocalization Energies: Benzene, Cyclopentadienyl Anion, and Cyclobutadiene`,
          promptTex: String.raw`Using the Frost-Hückel formula $E_k = \alpha + 2\beta\cos\!\left(\dfrac{2\pi k}{N}\right)$, compute the total $\pi$ energy $E_\pi$, delocalization energy $\mathrm{DE}_\pi$, and ground-state spin character of: (a) benzene ($\ce{C6H6}$, $6\;\pi\;e^-$); (b) the cyclopentadienyl anion ($\ce{C5H5^-}$, $6\;\pi\;e^-$); and (c) square planar cyclobutadiene ($\ce{C4H4}$, $4\;\pi\;e^-$).`,
          stepsNote: String.raw`Compare $\ce{C6H6}$ against $3$ localized ethene $\pi$ bonds ($6\alpha + 6\beta$), $\ce{C5H5^-}$ against $2$ ethene $\pi$ bonds + $1$ localized nonbonding carbanion pair ($6\alpha + 4\beta$), and $\ce{C4H4}$ against $2$ ethene $\pi$ bonds ($4\alpha + 4\beta$).`,
          solutionTex: String.raw`**(a) Benzene ($N = 6$, $6\;\pi\;e^-$):**
- $k = 0$: $E_0 = \alpha + 2\beta$ ($2\;e^-$)
- $k = \pm 1$: $E_{\pm 1} = \alpha + 2\beta\cos(60^\circ) = \alpha + \beta$ ($4\;e^-$)
- $k = \pm 2$: $\alpha - \beta$ (empty); $k = 3$: $\alpha - 2\beta$ (empty)
$$E_\pi(\ce{C6H6}) = 2(\alpha + 2\beta) + 4(\alpha + \beta) = 6\alpha + 8\beta$$
$$\mathrm{DE}_\pi = (6\alpha + 8\beta) - (6\alpha + 6\beta) = 2\beta \approx -150\;\mathrm{kJ\cdot mol^{-1}} \quad (\text{aromatic, diamagnetic})$$

**(b) Cyclopentadienyl Anion ($N = 5$, $6\;\pi\;e^-$):**
- $k = 0$: $E_0 = \alpha + 2\beta$ ($2\;e^-$)
- $k = \pm 1$: $E_{\pm 1} = \alpha + 2\beta\cos(72^\circ) = \alpha + 0.6180\beta$ ($4\;e^-$)
- $k = \pm 2$: $E_{\pm 2} = \alpha + 2\beta\cos(144^\circ) = \alpha - 1.6180\beta$ (empty)
$$E_\pi(\ce{C5H5^-}) = 2(\alpha + 2\beta) + 4(\alpha + 0.6180\beta) = 6\alpha + 6.472\beta$$
$$\mathrm{DE}_\pi = (6\alpha + 6.472\beta) - (6\alpha + 4\beta) = 2.472\beta \approx -185\;\mathrm{kJ\cdot mol^{-1}} \quad (\text{aromatic, diamagnetic})$$
This large aromatic stabilization explains why cyclopentadiene ($\ce{C5H6}$, $\mathrm{p}K_a \approx 16$) deprotonates $10^{34}$ times more readily than typical hydrocarbons and why $\ce{C5H5^-}$ forms ultra-stable metallocenes like ferrocene ($\ce{Fe(C5H5)2}$).

**(c) Square Planar Cyclobutadiene ($N = 4$, $4\;\pi\;e^-$):**
- $k = 0$: $E_0 = \alpha + 2\beta$ ($2\;e^-$)
- $k = 1, 3$: $E_{1,3} = \alpha + 2\beta\cos(90^\circ) = \alpha$ (doubly degenerate nonbonding pair, $1\;e^-$ each by Hund's rule.)
- $k = 2$: $E_2 = \alpha - 2\beta$ (empty)
$$E_\pi(\ce{C4H4}) = 2(\alpha + 2\beta) + 2\alpha = 4\alpha + 4\beta \implies \mathrm{DE}_\pi = 0$$
Square $\ce{C4H4}$ gains **zero** delocalization energy and suffers **antiaromatic** diradical instability, driving immediate rectangular distortion.`,
        },
        {
          id: 'chem-11-6-ex3',
          number: '11.6.3',
          title: String.raw`Optical Absorption Edge and Thermal Carrier Activation in Silicon vs. Diamond`,
          promptTex: String.raw`Silicon ($\ce{Si}$) has a band gap of $E_g = 1.12\;\mathrm{eV}$, whereas diamond ($\ce{C}$) has $E_g = 5.47\;\mathrm{eV}$ ($hc = 1239.84\;\mathrm{eV\cdot nm}$, $k_B = 8.6173 \times 10^{-5}\;\mathrm{eV\cdot K^{-1}}$). (a) Calculate the longest photon wavelength $\lambda_{\max}$ absorbed across the band gap of $\ce{Si}$ and diamond, and explain their opposite optical appearances. (b) Using $n_i(T) \propto T^{3/2}\exp\!\left(-\dfrac{E_g}{2 k_B T}\right)$, compute by what factor the intrinsic charge-carrier concentration of pure silicon increases when heated from $T_1 = 300\;\mathrm{K}$ to $T_2 = 400\;\mathrm{K}$.`,
          stepsNote: String.raw`Use $\lambda_{\max} = \dfrac{hc}{E_g}$ and take the ratio $\dfrac{n_i(T_2)}{n_i(T_1)} = \left(\dfrac{T_2}{T_1}\right)^{3/2}\exp\!\left[-\dfrac{E_g}{2 k_B}\left(\dfrac{1}{T_2} - \dfrac{1}{T_1}\right)\right]$.`,
          solutionTex: String.raw`**(a) Optical Absorption Edges:**
- **Silicon ($E_g = 1.12\;\mathrm{eV}$):**
$$\lambda_{\max}(\ce{Si}) = \dfrac{1239.84\;\mathrm{eV\cdot nm}}{1.12\;\mathrm{eV}} = 1107\;\mathrm{nm} \quad (\text{near-infrared})$$
Because every visible photon ($400\text{ to }700\;\mathrm{nm}$) has $\lambda < 1107\;\mathrm{nm}$ (energy $> 1.12\;\mathrm{eV}$), silicon absorbs the entire visible spectrum and appears opaque dark metallic gray (ideal for photovoltaic cells).
- **Diamond ($E_g = 5.47\;\mathrm{eV}$):**
$$\lambda_{\max}(\text{diamond}) = \dfrac{1239.84\;\mathrm{eV\cdot nm}}{5.47\;\mathrm{eV}} = 227\;\mathrm{nm} \quad (\text{deep UV})$$
Visible photons lack the energy to cross diamond's $5.47\;\mathrm{eV}$ gap, so light transmits cleanly without absorption, making pure diamond crystal-clear.

**(b) Thermal Carrier Activation in Silicon ($300\;\mathrm{K} \to 400\;\mathrm{K}$):**
Compute $\dfrac{E_g}{2 k_B T}$ at each temperature (with $\dfrac{E_g}{2} = 0.560\;\mathrm{eV}$):
- At $T_1 = 300\;\mathrm{K}$: $k_B T_1 = 0.02585\;\mathrm{eV} \implies \dfrac{E_g}{2 k_B T_1} = \dfrac{0.560}{0.02585} = 21.662$.
- At $T_2 = 400\;\mathrm{K}$: $k_B T_2 = 0.03447\;\mathrm{eV} \implies \dfrac{E_g}{2 k_B T_2} = \dfrac{0.560}{0.03447} = 16.246$.
Forming the ratio:
$$\dfrac{n_i(400\;\mathrm{K})}{n_i(300\;\mathrm{K})} = \left(\dfrac{400}{300}\right)^{3/2}\exp(21.662 - 16.246) = (1.540)\exp(5.416) = (1.540)(225.0) = 346$$
A modest $100\;\mathrm{K}$ temperature rise multiplies silicon's intrinsic carrier concentration by **$346$-fold**, demonstrating why semiconductor conductivity surges with heating.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-11-6-pp1',
          number: '11.6.1',
          title: String.raw`Aromaticity Classification Across Charged and Heterocyclic Rings`,
          difficulty: 'Foundational',
          promptTex: String.raw`Count the conjugated $\pi$ electrons and classify each planar ring as **aromatic**, **antiaromatic**, or **non-aromatic**: (a) cyclopropenyl cation $\ce{C3H3^+}$; (b) tropylium cation $\ce{C7H7^+}$; (c) cyclopentadienyl cation $\ce{C5H5^+}$; (d) furan ($\ce{C4H4O}$); and (e) $1,3$-cyclohexadiene ($\ce{C6H8}$).`,
          hintTex: String.raw`Verify planar cyclic conjugation first (no $sp^3$ carbon breaks), then check $4n + 2$ vs. $4n$. Remember that an $sp^2$ oxygen in furan donates only *one* of its two lone pairs to the $p_z$ $\pi$ ring.`,
          solutionTex: String.raw`- **(a) $\ce{C3H3^+}$:** $2\;\pi\;e^-$ ($4(0) + 2$, planar cyclic) $\implies$ **aromatic**.
- **(b) $\ce{C7H7^+}$:** $6\;\pi\;e^-$ ($4(1) + 2$, empty $p_z$ completes loop) $\implies$ **aromatic**.
- **(c) $\ce{C5H5^+}$:** $4\;\pi\;e^-$ ($4(1)$, planar cyclic) $\implies$ **antiaromatic**.
- **(d) Furan ($\ce{C4H4O}$):** $4$ from two $\ce{C=C}$ bonds + $2$ from one $\mathrm{O}\;2p_z$ lone pair $= 6\;\pi\;e^-$ $\implies$ **aromatic** (oxygen's second lone pair sits in an in-plane $sp^2$ orbital).
- **(e) $1,3$-Cyclohexadiene:** Contains two $sp^3$ $\ce{CH2}$ carbons breaking the cyclic loop $\implies$ **non-aromatic**.`,
        },
        {
          id: 'chem-11-6-pp2',
          number: '11.6.2',
          title: String.raw`Allyl System ($\ce{C3H5^+}$, $\ce{C3H5^\bullet}$, $\ce{C3H5^-}$) and Semiconductor Doping`,
          difficulty: 'Standard',
          promptTex: String.raw`(a) Using $E_k = \alpha + 2\beta\cos\!\left(\dfrac{k\pi}{4}\right)$ ($N = 3$), compute the $\pi$ energies and delocalization energies of the allyl cation ($2\;\pi\;e^-$), allyl radical ($3\;\pi\;e^-$), and allyl anion ($4\;\pi\;e^-$) relative to localized ethene + nonbonding carbon ($E_{\mathrm{loc}} = N_\pi \alpha + 2\beta$). Why do all three have the **same** $\mathrm{DE}_\pi$? (b) Classify germanium ($\ce{Ge}$, Group $14$) doped with $10\;\mathrm{ppm}$ gallium ($\ce{Ga}$, Group $13$) vs. $10\;\mathrm{ppm}$ arsenic ($\ce{As}$, Group $15$) as $n$-type or $p$-type, identifying the majority charge carrier in each case.`,
          hintTex: String.raw`For $N = 3$, the middle MO ($k = 2$) has energy $E_2 = \alpha$ (strictly nonbonding).`,
          solutionTex: String.raw`**(a) Allyl Manifold ($N = 3$):**
$E_1 = \alpha + \sqrt{2}\beta$, $E_2 = \alpha$ (nonbonding), $E_3 = \alpha - \sqrt{2}\beta$:
- Cation ($2\;e^-$ in $\psi_1$): $E_\pi = 2\alpha + 2\sqrt{2}\beta \implies \mathrm{DE}_\pi = (2\sqrt{2} - 2)\beta = 0.828\beta$.
- Radical ($2$ in $\psi_1$, $1$ in $\psi_2$): $E_\pi = 3\alpha + 2\sqrt{2}\beta \implies \mathrm{DE}_\pi = 0.828\beta$.
- Anion ($2$ in $\psi_1$, $2$ in $\psi_2$): $E_\pi = 4\alpha + 2\sqrt{2}\beta \implies \mathrm{DE}_\pi = 0.828\beta$.
Because the third and fourth electrons enter the **strictly nonbonding** orbital $E_2 = \alpha$ (with zero amplitude on the central carbon), all three allyl species enjoy identical $\pi$ resonance stabilization ($0.828\beta$).

**(b) Semiconductor Doping:**
- **$\ce{Ge}$ doped with $\ce{Ga}$ (Group $13$, $3$ val. $e^-$):** One electron short per dopant $\implies$ **$p$-type semiconductor** (majority carriers: positive **holes** in the valence band).
- **$\ce{Ge}$ doped with $\ce{As}$ (Group $15$, $5$ val. $e^-$):** One extra electron per dopant $\implies$ **$n$-type semiconductor** (majority carriers: negative **electrons** in the conduction band).`,
        },
        {
          id: 'chem-11-6-pp3',
          number: '11.6.3',
          title: String.raw`Deriving Frost-Hückel Cyclic Eigenvalues from Complex Roots of Unity`,
          difficulty: 'Derivation',
          promptTex: String.raw`For a cyclic $N$-atom Hückel ring with periodic boundary conditions ($c_{j+N} = c_j$), the $j$-th secular equation is $(\alpha - E)c_j + \beta(c_{j-1} + c_{j+1}) = 0$. Substitute the Bloch/plane-wave trial solution $c_j = \exp\!\left(\dfrac{2\pi i k j}{N}\right)$ ($k = 0, 1, \dots, N-1$) and use Euler's identity $e^{i\theta} + e^{-i\theta} = 2\cos\theta$ to prove that $E_k = \alpha + 2\beta\cos\!\left(\dfrac{2\pi k}{N}\right)$. Then take the $N \to \infty$ limit with $\kappa = \dfrac{2\pi k}{N a}$ to derive the 1D tight-binding band dispersion $E(\kappa)$ and total bandwidth $W$.`,
          hintTex: String.raw`Factor out $c_j = \exp\!\left(\dfrac{2\pi i k j}{N}\right)$ from $c_{j-1} + c_{j+1}$ immediately.`,
          solutionTex: String.raw`First verify periodicity of $c_j = e^{2\pi i k j / N}$:
$$c_{j + N} = e^{2\pi i k (j + N)/N} = e^{2\pi i k j / N}\,e^{2\pi i k} = c_j \cdot 1 = c_j$$
Now substitute $c_{j \pm 1} = c_j\,e^{\pm 2\pi i k / N}$ into the $j$-th secular equation:
$$(\alpha - E_k)\,c_j + \beta\,c_j\!\left(e^{-2\pi i k / N} + e^{+2\pi i k / N}\right) = 0$$
Dividing by $c_j \neq 0$ and applying Euler's identity $e^{i\theta} + e^{-i\theta} = 2\cos\theta$:
$$\alpha - E_k + 2\beta\cos\!\left(\dfrac{2\pi k}{N}\right) = 0 \implies E_k = \alpha + 2\beta\cos\!\left(\dfrac{2\pi k}{N}\right)$$
In the macroscopic solid-state limit $N \to \infty$ with interatomic spacing $a$, defining the continuous wavevector $\kappa = \dfrac{2\pi k}{N a}$ (shifted symmetrically to $-\dfrac{\pi}{a} \le \kappa \le \dfrac{\pi}{a}$) gives:
$$E(\kappa) = \alpha + 2\beta\cos(\kappa a)$$
The band runs from $E_{\min} = \alpha + 2\beta$ (at $\kappa = 0$, fully in-phase) to $E_{\max} = \alpha - 2\beta$ (at $\kappa = \pm\dfrac{\pi}{a}$, fully alternating sign), giving exact bandwidth:
$$W = E_{\max} - E_{\min} = (\alpha - 2\beta) - (\alpha + 2\beta) = -4\beta = 4|\beta|$$`,
        },
      ],
      formulaSheet: [
        {
          name: 'Linear Polyene Hückel Spectrum',
          formulaTex: String.raw`E_k = \alpha + 2\beta\cos\!\left(\dfrac{k\pi}{N + 1}\right), \qquad c_{kj} = \sqrt{\dfrac{2}{N + 1}}\sin\!\left(\dfrac{k j \pi}{N + 1}\right), \qquad p_{rs} = \sum_k n_k c_{kr} c_{ks}`,
          conditionNote: String.raw`$k = 1, \dots, N$; $\beta < 0$; total bond order $= 1 + p_{rs}$.`,
        },
        {
          name: 'Frost-Hückel Cyclic Eigenvalues',
          formulaTex: String.raw`E_k = \alpha + 2\beta\cos\!\left(\dfrac{2\pi k}{N}\right) \quad (k = 0,\dots,N-1), \qquad \text{Aromaticity: } N_\pi = 4n + 2`,
          conditionNote: String.raw`Inscribe regular $N$-gon vertex-down in a circle of radius $2|\beta|$ centered at $\alpha$.`,
        },
        {
          name: '1D Band Dispersion & Intrinsic Carriers',
          formulaTex: String.raw`E(\kappa) = \alpha + 2\beta\cos(\kappa a) \;\;(W = 4|\beta|), \qquad \lambda_{\max} = \dfrac{hc}{E_g}, \qquad n_i(T) \propto T^{3/2}\exp\!\left(-\dfrac{E_g}{2 k_B T}\right)`,
          conditionNote: String.raw`Applies across $-\dfrac{\pi}{a} \le \kappa \le \dfrac{\pi}{a}$; $E_g = 0$ (metal), $0.2\text{ to }3\;\mathrm{eV}$ (semiconductor), $> 3.5\;\mathrm{eV}$ (insulator).`,
        },
      ],
      commonMistakes: [
        String.raw`Forgetting that $\beta < 0$: a positive multiple of $\beta$ (such as $\mathrm{DE}_\pi = 2\beta$ for benzene) represents thermodynamic **stabilization** (negative energy), not destabilization.`,
        String.raw`Inscribing a Frost polygon with a flat edge at the bottom instead of a **single vertex pointing down** ($k = 0$ is always non-degenerate).`,
        String.raw`Counting *both* lone pairs of oxygen in furan or nitrogen's in-plane $sp^2$ lone pair in pyridine toward the Hückel $\pi$-electron count; at most one $p_z$ orbital per ring atom can participate in cyclic $\pi$ conjugation.`,
      ],
    },
  ],
};

export default chapter;
