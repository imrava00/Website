import type { ChemChapterGroup } from '../../types/chemistryLectures';

const chapter: ChemChapterGroup = {
  number: 11,
  title: 'Chemical Bonding II: Valence Bond and Molecular Orbital Theories',
  subtitle: 'Valence bond overlap and sp/sp2/sp3 hybridization, sigma vs. pi multiple bonding, LCAO-MO diatomic diagrams with s–p mixing, and delocalized Hückel pi molecular orbitals.',
  sections: [
    {
      id: 'chem-11-1',
      chapterNumber: 11,
      sectionCode: '11.1',
      title: 'Valence Bond Theory, Hybridization of Atomic Orbitals, and Multiple Bonds',
      status: 'published',
      estimatedMinutes: 35,
      prerequisites: ['chem-8-3', 'chem-10-3'],
      toolConnections: [
        {
          pageId: 'molecular-geometry',
          label: 'Molecular Geometry & Dipole Explorer',
          context: 'Relate steric electron domains directly to sp, sp2, and sp3 hybridization angles.',
        },
      ],
      mathConnections: [
        {
          sectionId: '3-3',
          sectionCode: '3.3',
          label: 'Orthogonal Basis & Inner Products',
          context: 'Construct orthonormal sp^n hybrid orbitals from orthogonal s and p basis functions.',
        },
      ],
      learningObjectives: [
        String.raw`Construct normalized $sp$, $sp^2$, and $sp^3$ hybrid orbitals as orthogonal linear combinations of $s$ and $p$ valence atomic orbitals.`,
        String.raw`Match VSEPR steric number $\mathrm{SN} = \text{bonds} + \text{lone pairs}$ to orbital hybridization ($sp \to 180^\circ$, $sp^2 \to 120^\circ$, $sp^3 \to 109.5^\circ$, $sp^3d$, $sp^3d^2$).`,
        String.raw`Distinguish cylindrical $\sigma$ head-on overlap (free single-bond rotation) from side-by-side $\pi$ overlap (locked planarity and cis/trans isomerism).`,
      ],
      overviewTex: String.raw`**Valence Bond (VB) theory** treats each covalent bond as the localized pairing of opposite-spin electrons in overlapping atomic or **hybrid orbitals**. Promoting and mixing $n_s$ and $n_p$ orbitals yields directional lobes (such as four tetrahedral $sp^3$ orbitals) whose increased overlap amplitude explains observed bond angles and strengths, while unhybridized $p$ orbitals form side-on $\pi$ bonds in alkenes and alkynes.`,
      lectureBlocks: [
        {
          id: 'chem-11-1-hybrids',
          heading: '1. Orthonormal Hybrid Orbitals & Fractional s-Character',
          bodyTex: String.raw`For a symmetric $sp^n$ hybrid, mixing one $s$ orbital with $n$ $p$ orbitals sets fractional $s$-character $f_s = \dfrac{1}{1+n}$ and inter-orbital angle $\theta$ via **Coulson's theorem**:
\begin{equation}
1 + n\cos\theta = 0 \implies \cos\theta = -\dfrac{1}{n}.
\end{equation}
Checking the canonical cases reproduces VSEPR angles cleanly:
- **$sp$ ($n=1$):** $\cos\theta = -1 \implies \theta = 180^\circ$, $50\%\;s$-character, orbitals $\psi_{\pm} = \dfrac{1}{\sqrt{2}}(s \pm p_z)$.
- **$sp^2$ ($n=2$):** $\cos\theta = -\dfrac{1}{2} \implies \theta = 120^\circ$, $33.3\%\;s$-character, leaves one orthogonal $p_z$ orbital to form a $\pi$ bond.
- **$sp^3$ ($n=3$):** $\cos\theta = -\dfrac{1}{3} \implies \theta = 109.47^\circ$, $25\%\;s$-character.

Because $s$ orbitals lie lower in energy and closer to the nucleus than $p$ orbitals, higher $s$-character produces **shorter, stronger, more electronegative** carbon atoms ($\ce{C_{sp}} > \ce{C_{sp^2}} > \ce{C_{sp^3}}$).`,
        },
        {
          id: 'chem-11-1-sigma-pi',
          heading: '2. Sigma ($\sigma$) vs. Pi ($\pi$) Framework & Restricted Rotation',
          bodyTex: String.raw`Every single bond is a cylindrically symmetric $\sigma$ bond formed by head-on overlap along the internuclear axis. A double bond consists of one $\sigma$ bond plus one $\pi$ bond (from parallel $p\text{–}p$ overlap above and below the nodal plane); a triple bond consists of one $\sigma$ plus two perpendicular $\pi$ bonds.

Rotating around a $\ce{C=C}$ double bond by $90^\circ$ destroys $\pi$ overlap completely ($\Delta E \approx 260\;\mathrm{kJ\cdot mol^{-1}}$), locking cis/trans geometric isomers at room temperature.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-11-1-1',
          number: 'Example 11.1.1',
          title: 'Hybridization, Sigma/Pi Counting, and Non-Equivalent Hybrids in CH2Cl2',
          promptTex: String.raw`(a) Count total $\sigma$ and $\pi$ bonds and assign hybridization to every non-hydrogen atom in acrylonitrile, $\ce{CH2=CH-C#N}$. (b) In $\ce{CH2F2}$, the experimental $\angle(\ce{F-C-F}) = 108.3^\circ$ deviates from $109.5^\circ$. Using Coulson's theorem, determine the $s$-character of the $\ce{C-F}$ hybrid orbitals.`,
          stepsNote: String.raw`Count $\sigma$ bonds as single linkages ($1$ per bond regardless of multiplicity) and subtract $1$ from bond order for $\pi$ bonds.`,
          solutionTex: String.raw`(a) Connectivity $\ce{H2C_{(1)}=C_{(2)}H-C_{(3)}}\equiv\ce{N}$:
- $\sigma$ count: $3\;(\ce{C-H}) + 2\;(\ce{C-C}) + 1\;(\ce{C-N}) = 6\;\sigma$ bonds.
- $\pi$ count: $1\;(\text{in }\ce{C=C}) + 2\;(\text{in }\ce{C#N}) = 3\;\pi$ bonds.
- Hybridizations: $\mathrm{C}_{(1)}$ ($\mathrm{SN}=3$) is $sp^2$; $\mathrm{C}_{(2)}$ ($\mathrm{SN}=3$) is $sp^2$; $\mathrm{C}_{(3)}$ ($\mathrm{SN}=2$) is $sp$; $\mathrm{N}$ ($\mathrm{SN}=1\text{ bond}+1\text{ LP}=2$) is $sp$.

(b) For two equivalent $\ce{C-F}$ hybrids of index $n_{\mathrm{CF}}$:
$$n_{\mathrm{CF}} = -\dfrac{1}{\cos 108.3^\circ} = -\dfrac{1}{-0.3140} = 3.185 \implies f_s(\ce{C-F}) = \dfrac{1}{1 + 3.185} = 0.239\;(23.9\%\;s).$$
As **Bent's rule** predicts, carbon puts slightly more $p$-character into bonds to electronegative $\ce{F}$ and concentrates extra $s$-character into the $\ce{C-H}$ bonds.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-11-1-1',
          number: '11.1',
          title: 'Allene Geometry & Perpendicular Pi Planes',
          difficulty: 'Standard',
          promptTex: String.raw`In allene ($\ce{H2C=C=CH2}$), assign the hybridization of all three carbons and determine whether the two $\ce{CH2}$ terminal planes are coplanar or perpendicular.`,
          hintTex: String.raw`The central $sp$-hybridized carbon uses two orthogonal $p$ orbitals ($p_x$ and $p_y$) for its two adjacent $\pi$ bonds.`,
          solutionTex: String.raw`Terminal carbons are $sp^2$ and the central carbon is $sp$. Because the central carbon forms one $\pi$ bond with $p_x$ (to left C) and the second $\pi$ bond with $p_y$ (to right C), the two $\ce{CH2}$ planes are forced to be **perpendicular ($90^\circ$)** to one another.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Coulson Hybridization Angle',
          formulaTex: String.raw`\cos\theta = -\dfrac{1}{n} \quad (sp^n\text{ hybrid}), \qquad f_s = \dfrac{1}{1+n}`,
          conditionNote: 'Exact for orthonormal s/p hybrids with equivalent ligands.',
        },
      ],
      commonMistakes: [
        'Counting only 1 bond for a double bond or counting the pi bond as part of the VSEPR steric number.',
        'Forgetting that terminal atoms with a lone pair and a triple bond (like N in R-CN) are sp-hybridized, not unhybridized.',
      ],
    },
    {
      id: 'chem-11-2',
      chapterNumber: 11,
      sectionCode: '11.2',
      title: 'Molecular Orbital Theory: LCAO Diatomics, s–p Mixing, and Heteronuclear Bonds',
      status: 'published',
      estimatedMinutes: 35,
      prerequisites: ['chem-11-1'],
      toolConnections: [
        {
          pageId: 'molecular-orbitals',
          label: 'Diatomic Molecular Orbitals',
          context: 'Inspect 2s–2p mixing, MO correlation diagrams from H2 to Ne2, CO, NO, and redox bond orders.',
        },
      ],
      mathConnections: [
        {
          sectionId: '3-4',
          sectionCode: '3.4',
          label: 'Matrix Diagonalization & Eigenvalues',
          context: 'Solve the 2x2 secular determinant det(H - ES) = 0 for bonding/antibonding splitting.',
        },
      ],
      learningObjectives: [
        String.raw`Construct linear combinations of atomic orbitals $\psi_{\pm} = c_A\phi_A \pm c_B\phi_B$ and rationalize bonding ($\sigma,\pi$) vs. antibonding ($\sigma^*,\pi^*$) energy splitting.`,
        String.raw`Compute bond order $\mathrm{BO} = \dfrac{n_{\mathrm{b}} - n_{\mathrm{a}}}{2}$ and magnetic character (paramagnetic vs. diamagnetic) across Period 1 and Period 2 homonuclear diatomics.`,
        String.raw`Explain why $2s\text{–}2p$ mixing inverts $\sigma_{2p}$ above $\pi_{2p}$ for $\ce{B2, C2, N2}$, and construct polarized MO diagrams for $\ce{CO}$, $\ce{NO}$, and $\ce{HF}$.`,
      ],
      overviewTex: String.raw`While localized valence-bond theory fails to predict the paramagnetism of $\ce{O2}$, **Molecular Orbital (MO) theory** builds delocalized molecular eigenstates spanning the entire molecule. Electrons fill bonding and antibonding MOs via the Aufbau principle and Hund's rule, naturally explaining fractional bond orders ($\ce{O2^+}$, $\ce{NO}$), $\ce{B2}$/$\ce{O2}$ paramagnetism, and the $2s\text{–}2p$ orbital crossover between $\ce{N2}$ and $\ce{O2}$.`,
      lectureBlocks: [
        {
          id: 'chem-11-2-lcao',
          heading: '1. Bond Order, Magnetic Moment & Second-Period s–p Mixing',
          bodyTex: String.raw`Combining two atomic orbitals with overlap integral $S = \int \phi_A^* \phi_B\,d\tau$ yields bonding ($+$) and antibonding ($-$) combinations:
\begin{equation}
\psi_{\pm} = \dfrac{\phi_A \pm \phi_B}{\sqrt{2(1 \pm S)}}, \qquad \mathrm{BO} = \dfrac{N_{\mathrm{bonding}} - N_{\mathrm{antibonding}}}{2}.
\end{equation}
Notice the antibonding destabilization slightly exceeds bonding stabilization when $S > 0$, making $\ce{He2}$ ($\mathrm{BO} = 0$, $2\;\mathrm{b}, 2\;\mathrm{a}$) slightly repulsive overall.

In Period 2 homonuclear diatomics:
- **$\ce{Li2}$ through $\ce{N2}$ (large $2s\text{–}2p$ mixing):** $\sigma_{2s} < \sigma^*_{2s} < \pi_{2p} < \sigma_{2p} < \pi^*_{2p} < \sigma^*_{2p}$. Thus $\ce{B2}$ ($(\pi_{2p})^2$) is paramagnetic ($2$ unpaired $e^-$) and $\ce{C2}$ ($(\pi_{2p})^4$) has a pure double $\pi$ bond!
- **$\ce{O2}$ and $\ce{F2}$ (small $2s\text{–}2p$ mixing):** $\sigma_{2s} < \sigma^*_{2s} < \sigma_{2p} < \pi_{2p} < \pi^*_{2p} < \sigma^*_{2p}$. Filling $(\pi^*_{2p})^2$ in $\ce{O2}$ leaves **two unpaired spins** ($\mathrm{BO}=2$, paramagnetic).`,
        },
        {
          id: 'chem-11-2-heteronuclear',
          heading: '2. Heteronuclear Diatomics (CO, NO, CN−)',
          bodyTex: String.raw`When $\chi_B > \chi_A$, atomic orbitals on $B$ start lower in energy: bonding MOs gain predominantly $B$ character (polarizing electron density toward $B$), while antibonding MOs gain predominantly $A$ character. In carbon monoxide ($\ce{CO}$), carbon's higher-energy $2s/2p$ orbitals push the $\mathrm{HOMO}$ ($\sigma_{2p}$-type) mostly onto **carbon**, explaining why $\ce{CO}$ binds transition metals through carbon rather than oxygen!`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-11-2-1',
          number: 'Example 11.2.1',
          title: 'Redox Trends in O2+, O2, O2−, and O22− Bond Lengths',
          promptTex: String.raw`Write the valence MO electron configurations, bond orders, and number of unpaired electrons for $\ce{O2^+}$, $\ce{O2}$, $\ce{O2^-}$ (superoxide), and $\ce{O2^{2-}}$ (peroxide), and rank them by $\mathrm{O\text{–}O}$ bond length.`,
          stepsNote: String.raw`Each added electron goes into the doubly degenerate $\pi^*_{2p}$ antibonding level.`,
          solutionTex: String.raw`Using $\ce{O2}$ ordering ($\sigma_{2s},\sigma^*_{2s},\sigma_{2p},\pi_{2p},\pi^*_{2p},\sigma^*_{2p}$):
- $\ce{O2^+}$ ($11$ val. $e^-$): $(\dots)(\pi_{2p})^4(\pi^*_{2p})^1 \implies \mathrm{BO} = \dfrac{8-3}{2} = 2.5$, $1$ unpaired $e^-$.
- $\ce{O2}$ ($12$ val. $e^-$): $(\dots)(\pi_{2p})^4(\pi^*_{2p})^2 \implies \mathrm{BO} = \dfrac{8-4}{2} = 2.0$, $2$ unpaired $e^-$.
- $\ce{O2^-}$ ($13$ val. $e^-$): $(\dots)(\pi_{2p})^4(\pi^*_{2p})^3 \implies \mathrm{BO} = \dfrac{8-5}{2} = 1.5$, $1$ unpaired $e^-$.
- $\ce{O2^{2-}}$ ($14$ val. $e^-$): $(\dots)(\pi_{2p})^4(\pi^*_{2p})^4 \implies \mathrm{BO} = \dfrac{8-6}{2} = 1.0$, $0$ unpaired $e^-$ (diamagnetic).

Higher bond order pulls nuclei closer together, so bond length increases strictly as:
$$\ce{O2^+}\;(112\;\mathrm{pm}) < \ce{O2}\;(121\;\mathrm{pm}) < \ce{O2^-}\;(133\;\mathrm{pm}) < \ce{O2^{2-}}\;(149\;\mathrm{pm}).$$`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-11-2-1',
          number: '11.2',
          title: 'Isoelectronic CO, N2, and NO+ Comparison',
          difficulty: 'Foundational',
          promptTex: String.raw`Compute the bond order and spin state of $\ce{NO}$, $\ce{NO^+}$, and $\ce{CN^-}$. Which species is paramagnetic?`,
          hintTex: String.raw`Count total valence electrons: $\ce{NO}$ has $5+6=11$, while $\ce{NO^+}$ and $\ce{CN^-}$ each have $10$ valence electrons like $\ce{N2}$.`,
          solutionTex: String.raw`$\ce{NO^+}$ and $\ce{CN^-}$ ($10$ val. $e^-$) are isoelectronic with $\ce{N2}$: $\mathrm{BO} = \dfrac{8-2}{2} = 3$, diamagnetic ($0$ unpaired $e^-$). $\ce{NO}$ ($11$ val. $e^-$) places $1$ electron in $\pi^*_{2p}$, giving $\mathrm{BO} = 2.5$ and **paramagnetic** character ($1$ unpaired $e^-$).`,
        },
      ],
      formulaSheet: [
        {
          name: 'MO Bond Order',
          formulaTex: String.raw`\mathrm{BO} = \dfrac{n_{\mathrm{bonding}} - n_{\mathrm{antibonding}}}{2}`,
          conditionNote: 'Higher BO gives shorter, stiffer, higher-dissociation-energy bonds.',
        },
      ],
      commonMistakes: [
        'Applying the O2/F2 MO level ordering to B2, C2, or N2; omitting 2s–2p mixing falsely predicts C2 is paramagnetic and B2 is diamagnetic!',
      ],
    },
    {
      id: 'chem-11-3',
      chapterNumber: 11,
      sectionCode: '11.3',
      title: 'Delocalized Molecular Orbitals, Aromaticity, and Band Theory Preview',
      status: 'published',
      estimatedMinutes: 30,
      prerequisites: ['chem-11-2'],
      toolConnections: [
        {
          pageId: 'huckel-mo',
          label: 'Hückel Molecular Orbital Explorer',
          context: 'Diagonalize conjugated pi systems for Frost polygons, delocalization energy, and 4n+2 aromaticity.',
        },
      ],
      mathConnections: [
        {
          sectionId: '2-2',
          sectionCode: '2.2',
          label: 'Roots of Unity & Frost Polygons',
          context: 'Derive cyclic polyene eigenvalues E_k = alpha + 2 beta cos(2 pi k / N) from roots of unity.',
        },
      ],
      learningObjectives: [
        String.raw`Contrast localized Lewis resonance descriptions of $\ce{O3}$, $\ce{NO3^-}$, and benzene with single delocalized $\pi$ molecular orbitals.`,
        String.raw`Apply the **Hückel $4n+2$ rule** and Frost circle eigenvalue formula $E_k = \alpha + 2\beta\cos\!\left(\dfrac{2\pi k}{N}\right)$ to classify aromatic vs. antiaromatic rings.`,
        String.raw`Understand how $N \to \infty$ orbital delocalization in metals creates continuous valence and conduction **energy bands**.`,
      ],
      overviewTex: String.raw`Whenever a conjugated $\pi$ network spans three or more adjacent $p_z$ orbitals (from ozone and carbonate to benzene and graphene), electrons delocalize across the entire skeleton rather than hopping between resonance structures. In the **Hückel MO** model, cyclic rings obey **Frost's polygon rule**, giving closed-shell stabilization strictly for $(4n+2)\;\pi$ electrons (**aromaticity**), while macroscopic chains merge into metallic and semiconducting **energy bands**.

\chemdiagram{ps023-polyenes-diagram}`,
      lectureBlocks: [
        {
          id: 'chem-11-3-huckel',
          heading: '1. Delocalized Pi MOs & Hückel 4n+2 Aromaticity',
          bodyTex: String.raw`For a regular cyclic conjugated ring of $N$ carbon $p_z$ orbitals with Coulomb integral $\alpha < 0$ and resonance integral $\beta < 0$, the exact Hückel eigenvalues are:
\begin{equation}
E_k = \alpha + 2\beta\cos\!\left(\dfrac{2\pi k}{N}\right), \qquad k = 0, 1, \dots, N-1.
\end{equation}
Notice $k=0$ is ALWAYS a unique non-degenerate lowest bonding orbital ($\alpha + 2\beta$), followed by degenerate pairs ($\cos\dfrac{2\pi k}{N} = \cos\dfrac{2\pi(N-k)}{N}$). Filling the unique bottom MO ($2\;e^-$) plus $n$ filled degenerate pairs ($4n\;e^-$) requires **$4n+2\;\pi$ electrons** ($2, 6, 10, 14,\dots$) for a closed-shell **aromatic** system, whereas $4n\;\pi$ electrons leave a half-filled degenerate $\mathrm{HOMO}$ (**antiaromatic** triplet instability).`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-11-3-1',
          number: 'Example 11.3.1',
          title: 'Benzene Pi Delocalization Energy via Hückel Eigenvalues',
          promptTex: String.raw`Using $E_k = \alpha + 2\beta\cos\!\left(\dfrac{2\pi k}{6}\right)$, compute the total $\pi$ energy of benzene ($\ce{C6H6}$, $6\;\pi$ electrons) and compare it to three isolated ethene $\pi$ bonds ($E_\pi(\text{ethene}) = 2\alpha + 2\beta$) to find benzene's resonance **delocalization energy** $\mathrm{DE}_\pi$.`,
          stepsNote: String.raw`Remember $\beta < 0$, so more negative multiples of $\beta$ indicate stronger stabilization.`,
          solutionTex: String.raw`Evaluating $k=0,\pm 1,\pm 2, 3$ for $N=6$:
- $k=0$: $E_0 = \alpha + 2\beta$ (holds $2\;e^-$)
- $k=\pm 1$: $E_{\pm 1} = \alpha + 2\beta\cos(60^\circ) = \alpha + \beta$ (doubly degenerate, holds $4\;e^-$)
- $k=\pm 2$: $E_{\pm 2} = \alpha - \beta$ (empty)
- $k=3$: $E_3 = \alpha - 2\beta$ (empty)

Summing all $6\;\pi$ electrons:
$$E_\pi(\ce{C6H6}) = 2(\alpha + 2\beta) + 4(\alpha + \beta) = 6\alpha + 8\beta.$$
Comparing against $3$ localized $\ce{C=C}$ $\pi$ bonds ($3(2\alpha + 2\beta) = 6\alpha + 6\beta$):
$$\mathrm{DE}_\pi = E_\pi(\ce{C6H6}) - 3E_\pi(\ce{C2H4}) = 2\beta \approx -150\;\mathrm{kJ\cdot mol^{-1}},$$
accounting for benzene's exceptional thermodynamic stability.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-11-3-1',
          number: '11.3',
          title: 'Aromaticity of Small Ring Ions',
          difficulty: 'Foundational',
          promptTex: String.raw`Classify the cyclopropenyl cation ($\ce{C3H3^+}$), cyclopentadienyl anion ($\ce{C5H5^-}$), and cyclobutadiene ($\ce{C4H4}$) as aromatic or antiaromatic, and report each species' $\pi$-electron count.`,
          hintTex: String.raw`Check planar conjugation and test whether $\pi$-electron count matches $4n+2$ or $4n$.`,
          solutionTex: String.raw`$\ce{C3H3^+}$ has $2\;\pi\;e^-$ ($4(0)+2 \implies$ **aromatic**); $\ce{C5H5^-}$ has $6\;\pi\;e^-$ ($4(1)+2 \implies$ **aromatic**); planar $\ce{C4H4}$ has $4\;\pi\;e^-$ ($4(1) \implies$ **antiaromatic**, hence distorts into a rectangle).`,
        },
      ],
      formulaSheet: [
        {
          name: 'Frost–Hückel Cyclic Eigenvalues',
          formulaTex: String.raw`E_k = \alpha + 2\beta\cos\!\left(\dfrac{2\pi k}{N}\right), \qquad \text{Aromaticity: } N_\pi = 4n+2`,
          conditionNote: 'β < 0; inscribe regular N-gon vertex-down inside circle of radius 2|β|.',
        },
      ],
      commonMistakes: [
        'Forgetting that an sp3 CH2 carbon breaks cyclic conjugation (e.g. cyclopentadiene is non-aromatic until deprotonated to C5H5−).',
      ],
    },
  ],
};

export default chapter;
