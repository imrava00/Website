export type HsabClass = 'hard' | 'borderline' | 'soft';

export interface HsabSpecies {
  id: string;
  role: 'acid' | 'base';
  formulaTex: string;
  name: string;
  hsabClass: HsabClass;
  charge: number;
  /** Pearson absolute electronegativity χ = (I + A)/2 in eV */
  chiEv: number;
  /** Pearson chemical hardness η = (I - A)/2 in eV */
  etaEv: number;
  /** Global softness S = 1/(2η) in eV^-1 */
  softnessEvInv: number;
  /** Schematic frontier orbital energy (LUMO for acids, HOMO for bases) in eV */
  frontierOrbitalEv: number;
  frontierOrbitalTex: string;
  /** Relative electrostatic charge-density factor (0..1) for Klopman–Salem Term 1 */
  electrostaticWeight: number;
  /** Relative covalent orbital-overlap / polarizability factor (0..1) for Klopman–Salem Term 2 */
  covalentWeight: number;
  characteristicTex: string;
  description: string;
}

export const LEWIS_ACIDS: HsabSpecies[] = [
  // Hard Acids
  {
    id: 'h_plus',
    role: 'acid',
    formulaTex: '\\mathrm{H^+}',
    name: 'Proton',
    hsabClass: 'hard',
    charge: 1,
    chiEv: 13.6,
    etaEv: 13.6,
    softnessEvInv: 0.037,
    frontierOrbitalEv: -13.6,
    frontierOrbitalTex: '1s\\text{ (unshielded)}',
    electrostaticWeight: 0.98,
    covalentWeight: 0.25,
    characteristicTex: 'r \\to 0,\\; \\text{zero core polarizability}',
    description:
      'Bare proton with extreme charge density ($z/r$); binds strongly to localized lone pairs on $\\mathrm{O}$, $\\mathrm{N}$, and $\\mathrm{F}$ donors.',
  },
  {
    id: 'li_plus',
    role: 'acid',
    formulaTex: '\\mathrm{Li^+}',
    name: 'Lithium(I) ion',
    hsabClass: 'hard',
    charge: 1,
    chiEv: 40.5,
    etaEv: 35.1,
    softnessEvInv: 0.014,
    frontierOrbitalEv: -5.39,
    frontierOrbitalTex: '2s\\text{ LUMO}',
    electrostaticWeight: 0.92,
    covalentWeight: 0.14,
    characteristicTex: 'I_2 = 75.6\\text{ eV},\\; r_{\\mathrm{ion}} = 0.76\\text{ \\AA}',
    description:
      'Compact $1s^2$ noble-gas core resists polarization; governs 1,2-carbonyl addition and $\\mathrm{O}$-coordination in organolithium aggregates.',
  },
  {
    id: 'mg_2plus',
    role: 'acid',
    formulaTex: '\\mathrm{Mg^{2+}}',
    name: 'Magnesium(II) ion',
    hsabClass: 'hard',
    charge: 2,
    chiEv: 47.6,
    etaEv: 32.6,
    softnessEvInv: 0.015,
    frontierOrbitalEv: -15.04,
    frontierOrbitalTex: '3s\\text{ LUMO}',
    electrostaticWeight: 0.95,
    covalentWeight: 0.16,
    characteristicTex: 'I_3 = 80.1\\text{ eV},\\; z^2/r = 5.56',
    description:
      'Divalent closed-shell cation with high electrostatic potential; coordinates phosphate oxygens in ATP and activates $\\mathrm{C=O}$ electrophiles.',
  },
  {
    id: 'al_3plus',
    role: 'acid',
    formulaTex: '\\mathrm{Al^{3+}}',
    name: 'Aluminum(III) ion',
    hsabClass: 'hard',
    charge: 3,
    chiEv: 74.2,
    etaEv: 45.8,
    softnessEvInv: 0.011,
    frontierOrbitalEv: -28.45,
    frontierOrbitalTex: '3s/3p\\text{ LUMO}',
    electrostaticWeight: 0.99,
    covalentWeight: 0.18,
    characteristicTex: 'I_4 = 120.0\\text{ eV},\\; r_{\\mathrm{ion}} = 0.54\\text{ \\AA}',
    description:
      'Prototypical hard trivalent Lewis acid; strongly oxophilic and fluorophilic with minimal valence $d$-orbital participation.',
  },
  {
    id: 'bf3',
    role: 'acid',
    formulaTex: '\\mathrm{BF_3}',
    name: 'Boron trifluoride',
    hsabClass: 'hard',
    charge: 0,
    chiEv: 6.2,
    etaEv: 7.8,
    softnessEvInv: 0.064,
    frontierOrbitalEv: -1.1,
    frontierOrbitalTex: '2p_z(\\mathrm{B})\\text{ LUMO}',
    electrostaticWeight: 0.84,
    covalentWeight: 0.34,
    characteristicTex: '\\text{Trigonal planar } D_{3h},\\; \\text{vacant } 2p_z',
    description:
      'Strongly polarized $\\mathrm{B^{\\delta+}\\text{–}F^{\\delta-}}$ bonds yield a hard boron center that prefers $\\mathrm{F^-}$ and ether $\\mathrm{O}$ donors.',
  },
  {
    id: 'ti_4plus',
    role: 'acid',
    formulaTex: '\\mathrm{Ti^{4+}}',
    name: 'Titanium(IV) center',
    hsabClass: 'hard',
    charge: 4,
    chiEv: 71.5,
    etaEv: 28.3,
    softnessEvInv: 0.018,
    frontierOrbitalEv: -43.27,
    frontierOrbitalTex: '3d^0\\text{ LUMO}',
    electrostaticWeight: 0.97,
    covalentWeight: 0.24,
    characteristicTex: 'd^0\\text{ early metal},\\; \\text{oxophilic}',
    description:
      'High-valent $d^0$ early transition-metal acid lacking $d$-electrons for $\\pi$-backbonding; forms robust $\\mathrm{Ti\\text{–}O}$ and $\\mathrm{Ti\\text{–}F}$ bonds.',
  },

  // Borderline Acids
  {
    id: 'fe_2plus',
    role: 'acid',
    formulaTex: '\\mathrm{Fe^{2+}}',
    name: 'Iron(II) ion',
    hsabClass: 'borderline',
    charge: 2,
    chiEv: 23.4,
    etaEv: 7.2,
    softnessEvInv: 0.069,
    frontierOrbitalEv: -16.18,
    frontierOrbitalTex: '3d^6\\text{ frontier}',
    electrostaticWeight: 0.56,
    covalentWeight: 0.54,
    characteristicTex: 'd^6,\\; \\text{spin-state dependent}',
    description:
      'Borderline divalent $3d$ ion; coordinates both hard $\\mathrm{H_2O}$/imidazole donors and soft $\\mathrm{CO}$/$\\mathrm{O_2}$ in heme scaffolds.',
  },
  {
    id: 'ni_2plus',
    role: 'acid',
    formulaTex: '\\mathrm{Ni^{2+}}',
    name: 'Nickel(II) ion',
    hsabClass: 'borderline',
    charge: 2,
    chiEv: 26.7,
    etaEv: 8.5,
    softnessEvInv: 0.059,
    frontierOrbitalEv: -18.17,
    frontierOrbitalTex: '3d^8\\text{ } (e_g / d_{x^2-y^2})',
    electrostaticWeight: 0.55,
    covalentWeight: 0.58,
    characteristicTex: 'd^8\\text{ borderline},\\; \\text{tunable by ligands}',
    description:
      'Exhibits classic borderline adaptability: octahedral with $\\mathrm{H_2O}$/$\mathrm{NH_3}$ and square-planar with soft phosphines or $\\mathrm{CN^-}$.',
  },
  {
    id: 'cu_2plus',
    role: 'acid',
    formulaTex: '\\mathrm{Cu^{2+}}',
    name: 'Copper(II) ion',
    hsabClass: 'borderline',
    charge: 2,
    chiEv: 28.6,
    etaEv: 8.3,
    softnessEvInv: 0.06,
    frontierOrbitalEv: -20.29,
    frontierOrbitalTex: '3d^9\\text{ } d_{x^2-y^2}\\text{ SOMO/LUMO}',
    electrostaticWeight: 0.54,
    covalentWeight: 0.6,
    characteristicTex: 'd^9\\text{ Jahn–Teller},\\; \\text{Irving–Williams peak}',
    description:
      'Borderline late $3d$ ion favoring nitrogen/oxygen chelates as well as thiolate/halide coordination in redox enzymes.',
  },
  {
    id: 'zn_2plus',
    role: 'acid',
    formulaTex: '\\mathrm{Zn^{2+}}',
    name: 'Zinc(II) ion',
    hsabClass: 'borderline',
    charge: 2,
    chiEv: 28.8,
    etaEv: 10.9,
    softnessEvInv: 0.046,
    frontierOrbitalEv: -17.96,
    frontierOrbitalTex: '4s\\text{ LUMO (filled } 3d^{10}\\text{)}',
    electrostaticWeight: 0.62,
    covalentWeight: 0.48,
    characteristicTex: '3d^{10}\\text{ closed shell},\\; \\text{tetrahedral}',
    description:
      'Bridges hard carboxylates and soft cysteine thiolates seamlessly in metalloenzymes such as carbonic anhydrase and zinc fingers.',
  },
  {
    id: 'so2',
    role: 'acid',
    formulaTex: '\\mathrm{SO_2}',
    name: 'Sulfur dioxide',
    hsabClass: 'borderline',
    charge: 0,
    chiEv: 6.7,
    etaEv: 5.6,
    softnessEvInv: 0.089,
    frontierOrbitalEv: -3.2,
    frontierOrbitalTex: '\\pi^*\\text{ LUMO on } \\mathrm{S}',
    electrostaticWeight: 0.48,
    covalentWeight: 0.56,
    characteristicTex: '\\text{Amphoteric } \\mathrm{S}\\text{-acceptor / } \\mathrm{O}\\text{-donor}',
    description:
      'Neutral molecular Lewis acid with an accessible $\\pi^*$ orbital at sulfur; binds borderline amines and soft transition-metal centers.',
  },

  // Soft Acids
  {
    id: 'cu_plus',
    role: 'acid',
    formulaTex: '\\mathrm{Cu^+}',
    name: 'Copper(I) ion',
    hsabClass: 'soft',
    charge: 1,
    chiEv: 14.0,
    etaEv: 6.3,
    softnessEvInv: 0.079,
    frontierOrbitalEv: -7.73,
    frontierOrbitalTex: '4s\\text{ LUMO} + 3d^{10}\\text{ } \\pi\\text{-donor}',
    electrostaticWeight: 0.28,
    covalentWeight: 0.86,
    characteristicTex: '3d^{10}\\text{ polarizable},\\; \\text{Gilman } \\mathrm{R_2CuLi}',
    description:
      'Low charge and high $3d^{10}$ polarizability promote orbital-controlled 1,4-conjugate addition to soft $\\alpha,\\beta$-unsaturated enones.',
  },
  {
    id: 'ag_plus',
    role: 'acid',
    formulaTex: '\\mathrm{Ag^+}',
    name: 'Silver(I) ion',
    hsabClass: 'soft',
    charge: 1,
    chiEv: 14.5,
    etaEv: 7.0,
    softnessEvInv: 0.071,
    frontierOrbitalEv: -7.58,
    frontierOrbitalTex: '5s\\text{ LUMO} + 4d^{10}',
    electrostaticWeight: 0.24,
    covalentWeight: 0.9,
    characteristicTex: 'K_{\\mathrm{sp}}(\\mathrm{AgI}) \\ll K_{\\mathrm{sp}}(\\mathrm{AgF})',
    description:
      'Classic soft $4d^{10}$ cation; soluble as $\\mathrm{AgF}$ yet precipitates quantitatively with soft $\\mathrm{I^-}$, $\\mathrm{CN^-}$, and alkenes.',
  },
  {
    id: 'pd_2plus',
    role: 'acid',
    formulaTex: '\\mathrm{Pd^{2+}}',
    name: 'Palladium(II) center',
    hsabClass: 'soft',
    charge: 2,
    chiEv: 26.2,
    etaEv: 6.8,
    softnessEvInv: 0.074,
    frontierOrbitalEv: -19.43,
    frontierOrbitalTex: '4d_{x^2-y^2}\\text{ LUMO}',
    electrostaticWeight: 0.26,
    covalentWeight: 0.94,
    characteristicTex: '4d^8\\text{ square-planar},\\; \\pi\\text{-alkene activation}',
    description:
      'Soft $4d^8$ catalytic center; forms tight covalent bonds with phosphines, alkenes, aryl carbons, and soft halides ($\\mathrm{I^-}, \\mathrm{Br^-}$).',
  },
  {
    id: 'hg_2plus',
    role: 'acid',
    formulaTex: '\\mathrm{Hg^{2+}}',
    name: 'Mercury(II) ion',
    hsabClass: 'soft',
    charge: 2,
    chiEv: 26.5,
    etaEv: 7.7,
    softnessEvInv: 0.065,
    frontierOrbitalEv: -18.76,
    frontierOrbitalTex: '6s\\text{ (relativistically contracted)}',
    electrostaticWeight: 0.2,
    covalentWeight: 0.96,
    characteristicTex: '5d^{10}\\text{ relativistic } 6s\\text{ LUMO}',
    description:
      'Relativistic stabilization of $6s$ lowers the LUMO and yields extraordinary affinity for thiols ($\\mathrm{RSH}$), $\\mathrm{I^-}$, and alkynes.',
  },
  {
    id: 'bh3',
    role: 'acid',
    formulaTex: '\\mathrm{BH_3}',
    name: 'Borane',
    hsabClass: 'soft',
    charge: 0,
    chiEv: 6.2,
    etaEv: 6.1,
    softnessEvInv: 0.082,
    frontierOrbitalEv: -2.4,
    frontierOrbitalTex: '2p_z(\\mathrm{B})\\text{ LUMO}',
    electrostaticWeight: 0.25,
    covalentWeight: 0.85,
    characteristicTex: '\\text{Minimal } \\mathrm{B^{\\delta+}}\\text{ dipole},\\; \\mathrm{THF/SMe_2}',
    description:
      'Unlike $\\mathrm{BF_3}$, $\\mathrm{BH_3}$ carries negligible positive charge on boron and forms tighter adducts with soft $\\mathrm{CO}$, $\\mathrm{PR_3}$, and $\\mathrm{Me_2S}$ than ethers.',
  },
  {
    id: 'i2',
    role: 'acid',
    formulaTex: '\\mathrm{I_2}',
    name: 'Molecular iodine',
    hsabClass: 'soft',
    charge: 0,
    chiEv: 6.0,
    etaEv: 3.4,
    softnessEvInv: 0.147,
    frontierOrbitalEv: -2.6,
    frontierOrbitalTex: '\\sigma^*_{5p}(\\mathrm{I\\text{–}I})\\text{ LUMO}',
    electrostaticWeight: 0.12,
    covalentWeight: 0.92,
    characteristicTex: '\\text{Low-lying } \\sigma^*\\text{ } \\sigma\\text{-hole}',
    description:
      'Very small $\\eta = 3.4\\text{ eV}$ and diffuse $5p$ $\\sigma^*$ LUMO drive charge-transfer halogen bonding with $\\mathrm{I^-}$ ($\\mathrm{I_3^-}$) and thioethers.',
  },
];

export const LEWIS_BASES: HsabSpecies[] = [
  // Hard Bases
  {
    id: 'f_minus',
    role: 'base',
    formulaTex: '\\mathrm{F^-}',
    name: 'Fluoride ion',
    hsabClass: 'hard',
    charge: -1,
    chiEv: 10.4,
    etaEv: 7.0,
    softnessEvInv: 0.071,
    frontierOrbitalEv: -10.4,
    frontierOrbitalTex: '2p\\text{ compact lone pair}',
    electrostaticWeight: 0.97,
    covalentWeight: 0.18,
    characteristicTex: 'I(\\mathrm{F^-}) = 3.40\\text{ eV},\\; \\text{tight } 2p^6\\text{ shell}',
    description:
      'Smallest halide with high surface charge density and tightly held $2p$ electrons; forms unusually strong ionic bonds with $\\mathrm{H^+}$, $\\mathrm{Si^{IV}}$, and $\\mathrm{Al^{3+}}$.',
  },
  {
    id: 'oh_minus',
    role: 'base',
    formulaTex: '\\mathrm{OH^-}',
    name: 'Hydroxide ion',
    hsabClass: 'hard',
    charge: -1,
    chiEv: 7.5,
    etaEv: 5.7,
    softnessEvInv: 0.088,
    frontierOrbitalEv: -7.5,
    frontierOrbitalTex: '2p(\\mathrm{O})\\text{ HOMO}',
    electrostaticWeight: 0.94,
    covalentWeight: 0.24,
    characteristicTex: '\\text{Localized } \\mathrm{O^-}\\text{ charge}',
    description:
      'Hard anionic oxygen nucleophile; attacks hard carbonyl carbons ($\\mathrm{C=O}$) and hard proton donors far faster than soft alkyl halides.',
  },
  {
    id: 'h2o',
    role: 'base',
    formulaTex: '\\mathrm{H_2O}',
    name: 'Water',
    hsabClass: 'hard',
    charge: 0,
    chiEv: 3.1,
    etaEv: 9.5,
    softnessEvInv: 0.053,
    frontierOrbitalEv: -12.6,
    frontierOrbitalTex: '2b_1(\\mathrm{O})\\text{ lone pair}',
    electrostaticWeight: 0.88,
    covalentWeight: 0.2,
    characteristicTex: '\\eta = 9.5\\text{ eV},\\; \\mu = 1.85\\text{ D}',
    description:
      'Large HOMO–LUMO gap ($\\eta = 9.5\\text{ eV}$) makes $\\mathrm{H_2O}$ a classic hard neutral donor that solvates compact high-valent cations.',
  },
  {
    id: 'nh3',
    role: 'base',
    formulaTex: '\\mathrm{NH_3}',
    name: 'Ammonia',
    hsabClass: 'hard',
    charge: 0,
    chiEv: 2.6,
    etaEv: 8.2,
    softnessEvInv: 0.061,
    frontierOrbitalEv: -10.8,
    frontierOrbitalTex: '3a_1(\\mathrm{N})\\text{ lone pair}',
    electrostaticWeight: 0.82,
    covalentWeight: 0.3,
    characteristicTex: '\\text{Pure } \\sigma\\text{-donor},\\; \\text{no } \\pi\\text{-acceptor orbitals}',
    description:
      'Hard $\\sigma$-only nitrogen base with high $\\eta$; binds $\\mathrm{H^+}$, $\\mathrm{BF_3}$, and first-row $M^{2+/3+}$ ions without $\\pi$-backbonding.',
  },
  {
    id: 'ro_minus',
    role: 'base',
    formulaTex: '\\mathrm{RO^-}',
    name: 'Alkoxide ion',
    hsabClass: 'hard',
    charge: -1,
    chiEv: 7.2,
    etaEv: 5.5,
    softnessEvInv: 0.091,
    frontierOrbitalEv: -7.2,
    frontierOrbitalTex: '2p(\\mathrm{O})\\text{ localized HOMO}',
    electrostaticWeight: 0.91,
    covalentWeight: 0.27,
    characteristicTex: '\\text{High basicity},\\; \\text{hard } \\mathrm{O}\\text{-donor}',
    description:
      'Hard oxygen base that favors E2 deprotonation or 1,2-carbonyl addition over $S_{\\mathrm{N}}2$ displacement at soft centers.',
  },

  // Borderline Bases
  {
    id: 'cl_minus',
    role: 'base',
    formulaTex: '\\mathrm{Cl^-}',
    name: 'Chloride ion',
    hsabClass: 'borderline',
    charge: -1,
    chiEv: 8.3,
    etaEv: 4.7,
    softnessEvInv: 0.106,
    frontierOrbitalEv: -8.3,
    frontierOrbitalTex: '3p\\text{ HOMO}',
    electrostaticWeight: 0.62,
    covalentWeight: 0.5,
    characteristicTex: '\\text{Intermediate } 3p\\text{ radius } (1.81\\text{ \\AA})',
    description:
      'Sits near the hard–borderline boundary; bridges main-group chlorides and late transition-metal halide complexes.',
  },
  {
    id: 'br_minus',
    role: 'base',
    formulaTex: '\\mathrm{Br^-}',
    name: 'Bromide ion',
    hsabClass: 'borderline',
    charge: -1,
    chiEv: 7.6,
    etaEv: 4.2,
    softnessEvInv: 0.119,
    frontierOrbitalEv: -7.6,
    frontierOrbitalTex: '4p\\text{ HOMO}',
    electrostaticWeight: 0.48,
    covalentWeight: 0.64,
    characteristicTex: '\\text{More polarizable } 4p\\text{ valence}',
    description:
      'Borderline-to-soft halide; acts as a competent nucleophile in polar aprotic $S_{\\mathrm{N}}2$ reactions and $\\mathrm{Pd}$-catalyzed couplings.',
  },
  {
    id: 'py',
    role: 'base',
    formulaTex: '\\mathrm{C_5H_5N}',
    name: 'Pyridine',
    hsabClass: 'borderline',
    charge: 0,
    chiEv: 4.4,
    etaEv: 5.0,
    softnessEvInv: 0.1,
    frontierOrbitalEv: -9.4,
    frontierOrbitalTex: 'sp^2(\\mathrm{N})\\text{ lone pair} + \\pi^*',
    electrostaticWeight: 0.52,
    covalentWeight: 0.58,
    characteristicTex: 'sp^2\\text{ } \\mathrm{N}\\text{-donor},\\; \\text{aromatic } \\pi^*',
    description:
      'Delocalized heteroaromatic ring lowers $\\eta$ relative to $\\mathrm{NH_3}$, making pyridine an ideal borderline ligand for $\\mathrm{Cu^{2+}}$, $\\mathrm{Zn^{2+}}$, and $\\mathrm{Pd^{2+}}$.',
  },
  {
    id: 'n3_minus',
    role: 'base',
    formulaTex: '\\mathrm{N_3^-}',
    name: 'Azide ion',
    hsabClass: 'borderline',
    charge: -1,
    chiEv: 6.4,
    etaEv: 4.5,
    softnessEvInv: 0.111,
    frontierOrbitalEv: -6.4,
    frontierOrbitalTex: '\\pi_{nb}\\text{ HOMO}',
    electrostaticWeight: 0.5,
    covalentWeight: 0.62,
    characteristicTex: '\\text{Delocalized linear } 16e^-\\text{ } \\pi\\text{-system}',
    description:
      'Resonance-stabilized $16$-electron triatomic anion with borderline softness and strong nucleophilicity at carbon.',
  },

  // Soft Bases
  {
    id: 'i_minus',
    role: 'base',
    formulaTex: '\\mathrm{I^-}',
    name: 'Iodide ion',
    hsabClass: 'soft',
    charge: -1,
    chiEv: 6.8,
    etaEv: 3.7,
    softnessEvInv: 0.135,
    frontierOrbitalEv: -6.8,
    frontierOrbitalTex: '5p\\text{ diffuse HOMO}',
    electrostaticWeight: 0.24,
    covalentWeight: 0.9,
    characteristicTex: '\\eta = 3.7\\text{ eV},\\; \\text{high polarizability}',
    description:
      'Largest, most polarizable halide; forms covalent adducts with $\\mathrm{Ag^+}$, $\\mathrm{Hg^{2+}}$, $\\mathrm{Pd^{2+}}$, and $\\mathrm{I_2}$ ($\\mathrm{I_3^-}$).',
  },
  {
    id: 'rs_minus',
    role: 'base',
    formulaTex: '\\mathrm{RS^-}',
    name: 'Thiolate ion',
    hsabClass: 'soft',
    charge: -1,
    chiEv: 5.5,
    etaEv: 3.6,
    softnessEvInv: 0.139,
    frontierOrbitalEv: -5.5,
    frontierOrbitalTex: '3p(\\mathrm{S})\\text{ high-lying HOMO}',
    electrostaticWeight: 0.22,
    covalentWeight: 0.94,
    characteristicTex: '\\text{High-energy } 3p\\text{ lone pairs}',
    description:
      'Prototypical soft organic nucleophile; far more reactive toward alkyl halides and soft heavy metals ($\\mathrm{Hg^{2+}}$, $\\mathrm{Au^+}$) than alkoxides.',
  },
  {
    id: 'pph3',
    role: 'base',
    formulaTex: '\\mathrm{PPh_3}',
    name: 'Triphenylphosphine',
    hsabClass: 'soft',
    charge: 0,
    chiEv: 3.5,
    etaEv: 4.1,
    softnessEvInv: 0.122,
    frontierOrbitalEv: -7.6,
    frontierOrbitalTex: '3p/sp^3(\\mathrm{P})\\text{ HOMO} + \\sigma^*_{\\mathrm{P–C}}',
    electrostaticWeight: 0.18,
    covalentWeight: 0.95,
    characteristicTex: '\\sigma\\text{-donor} + \\pi\\text{-acceptor } (\\sigma^*_{\\mathrm{P–C}})',
    description:
      'Flagship soft organometallic ancillary ligand; stabilizes low-valent $\\mathrm{Pd^0/Pd^{II}}$, $\\mathrm{Rh^I}$, and $\\mathrm{Ni^0}$ catalysts via synergistic $\\sigma$-donation and $\\pi$-acceptance.',
  },
  {
    id: 'co',
    role: 'base',
    formulaTex: '\\mathrm{CO}',
    name: 'Carbon monoxide',
    hsabClass: 'soft',
    charge: 0,
    chiEv: 6.1,
    etaEv: 7.9,
    softnessEvInv: 0.063,
    frontierOrbitalEv: -7.2,
    frontierOrbitalTex: '5\\sigma(\\mathrm{C})\\text{ HOMO} + 2\\pi^*\\text{ LUMO}',
    electrostaticWeight: 0.14,
    covalentWeight: 0.93,
    characteristicTex: '\\text{Strong } \\pi\\text{-acid backbonding ligand}',
    description:
      'Although neutral $\\mathrm{CO}$ has a wide isolated gap, its carbon-centered $5\\sigma$ donor and low-lying $2\\pi^*$ acceptor bind soft low-valent metals with strong covalent synergy.',
  },
  {
    id: 'cn_minus',
    role: 'base',
    formulaTex: '\\mathrm{CN^-}',
    name: 'Cyanide ion',
    hsabClass: 'soft',
    charge: -1,
    chiEv: 6.9,
    etaEv: 5.3,
    softnessEvInv: 0.094,
    frontierOrbitalEv: -6.9,
    frontierOrbitalTex: '5\\sigma(\\mathrm{C})\\text{ HOMO} + \\pi^*',
    electrostaticWeight: 0.28,
    covalentWeight: 0.89,
    characteristicTex: '\\mathrm{C}\\text{-ambident } \\sigma\\text{-donor}/\\pi\\text{-acceptor}',
    description:
      'Strong-field soft ligand that dissolves noble metals ($\\mathrm{Au^+}$, $\\mathrm{Ag^+}$) and drives carbon-selective nucleophilic attack.',
  },
  {
    id: 'c2h4',
    role: 'base',
    formulaTex: '\\mathrm{C_2H_4}',
    name: 'Ethylene (π-donor)',
    hsabClass: 'soft',
    charge: 0,
    chiEv: 4.4,
    etaEv: 6.2,
    softnessEvInv: 0.081,
    frontierOrbitalEv: -10.5,
    frontierOrbitalTex: '\\pi_{\\mathrm{C=C}}\\text{ HOMO} + \\pi^*_{\\mathrm{C=C}}',
    electrostaticWeight: 0.08,
    covalentWeight: 0.91,
    characteristicTex: '\\text{Dewar–Chatt–Duncanson } \\pi\\text{-coordination}',
    description:
      'Neutral $\\pi$-base with no lone pair or net charge; coordinates selectively to soft $d^8/d^{10}$ metals ($\mathrm{Pd^{2+}}$, $\\mathrm{Pt^{2+}}$, $\\mathrm{Ag^+}$).',
  },
];

export type MatchVerdict =
  | 'hard-hard'
  | 'soft-soft'
  | 'mismatch'
  | 'borderline';

export interface PairAnalysis {
  verdict: MatchVerdict;
  verdictLabel: string;
  controlRegime: string;
  electrostaticScore: number; // 0..100 relative contribution
  covalentScore: number; // 0..100 relative contribution
  fmoGapEv: number;
  deltaN: number; // fractional electron transfer from base -> acid
  summaryText: string;
  mechanisticNote: string;
}

export function analyzeAcidBasePair(acid: HsabSpecies, base: HsabSpecies): PairAnalysis {
  // Klopman–Salem balance estimate (normalized 0..100 for diagram clarity)
  const electrostaticRaw = acid.electrostaticWeight * base.electrostaticWeight;
  const covalentRaw = acid.covalentWeight * base.covalentWeight;
  const electrostaticScore = Math.round(Math.min(98, Math.max(8, electrostaticRaw * 100)));
  const covalentScore = Math.round(Math.min(98, Math.max(8, covalentRaw * 100)));

  // Effective frontier orbital gap (positive when base HOMO lies below acid LUMO in vacuum, or small gap for soft-soft)
  const fmoGapEv = Math.max(1.2, Math.abs(acid.frontierOrbitalEv - base.frontierOrbitalEv) * 0.42);

  // Conceptual DFT fractional charge transfer ΔN from base -> acid: (χ_A - χ_B) / [2(η_A + η_B)]
  const deltaN = (acid.chiEv - base.chiEv) / (2 * (acid.etaEv + base.etaEv));

  let verdict: MatchVerdict = 'borderline';
  let verdictLabel = 'Borderline Interaction (Tunable)';
  let controlRegime = 'Mixed Electrostatic & Orbital Control';
  let summaryText = '';
  let mechanisticNote = '';

  if (acid.hsabClass === 'hard' && base.hsabClass === 'hard') {
    verdict = 'hard-hard';
    verdictLabel = 'Favored Hard–Hard Match';
    controlRegime = 'Charge-Controlled (Klopman–Salem Term 1)';
    summaryText = `Both $${acid.formulaTex}$ and $${base.formulaTex}$ possess compact, low-polarizability valence shells. Complexation is driven primarily by strong Coulombic attraction at short internuclear distance rather than frontier orbital mixing.`;
    mechanisticNote =
      'Expect high thermodynamic stability with predominantly ionic bonding character and minimal $\\pi$-backdonation.';
  } else if (acid.hsabClass === 'soft' && base.hsabClass === 'soft') {
    verdict = 'soft-soft';
    verdictLabel = 'Favored Soft–Soft Match';
    controlRegime = 'Frontier-Orbital Controlled (Klopman–Salem Term 2)';
    summaryText = `Diffuse, polarizable orbitals on $${acid.formulaTex}$ and $${base.formulaTex}$ minimize the frontier orbital energy gap, maximizing second-order covalent stabilization.`;
    mechanisticNote =
      'Strong orbital overlap and $\\sigma/\\pi$ synergy promote inner-sphere covalent bonding and soft-center catalytic activation.';
  } else if (
    (acid.hsabClass === 'hard' && base.hsabClass === 'soft') ||
    (acid.hsabClass === 'soft' && base.hsabClass === 'hard')
  ) {
    verdict = 'mismatch';
    verdictLabel = 'Hard–Soft Mismatch';
    controlRegime = 'Weak / Labile Interaction';
    summaryText =
      acid.hsabClass === 'hard'
        ? `The hard acceptor $${acid.formulaTex}$ relies on localized Coulombic charge density, whereas the soft donor $${base.formulaTex}$ spreads electron density over diffuse orbitals, limiting both electrostatic attraction and covalent match.`
        : `The soft acceptor $${acid.formulaTex}$ seeks polarizable frontier orbital overlap, which the tightly held, high-$\\eta$ lone pair of $${base.formulaTex}$ cannot supply effectively.`;
    mechanisticNote =
      'In competitive equilibria or aqueous/protic media, this adduct is readily displaced by a complementary matched partner.';
  } else {
    verdict = 'borderline';
    verdictLabel = 'Borderline–Complementary Match';
    controlRegime = 'Mixed Electrostatic & Orbital Control';
    summaryText = `Because at least one partner is borderline, the interaction between $${acid.formulaTex}$ and $${base.formulaTex}$ balances moderate Coulombic attraction with partial frontier orbital covalency, making ligand geometry and solvent decisive.`;
    mechanisticNote =
      'Ancillary ligands, oxidation state, and solvent dielectric readily tip the selectivity toward either ionic or covalent coordination.';
  }

  return {
    verdict,
    verdictLabel,
    controlRegime,
    electrostaticScore,
    covalentScore,
    fmoGapEv,
    deltaN,
    summaryText,
    mechanisticNote,
  };
}
