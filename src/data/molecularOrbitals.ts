export type MoLevelId =
  | 'sigma2s'
  | 'sigma2s_star'
  | 'sigma2pz'
  | 'pi2px'
  | 'pi2py'
  | 'pi2px_star'
  | 'pi2py_star'
  | 'sigma2pz_star';

export interface ExperimentalBondData {
  bondLengthPm?: number;
  bdeKjMol?: number;
  freqCm1?: number;
  note?: string;
}

export interface DiatomicSpec {
  id: string;
  formulaTex: string;
  name: string;
  atomASymbol: string;
  atomBSymbol: string;
  atomAColor: string;
  atomBColor: string;
  atomAValence: number;
  atomBValence: number;
  spMixing: boolean;
  heteronuclear: boolean;
  /** Relative energy offset for Atom B AOs (negative = lower energy / more electronegative) */
  atomBOffset: number;
  /** Weight of Atom A vs Atom B in bonding orbitals (0.707/0.707 for homonuclear) */
  cABonding: number;
  cBBonding: number;
  summary: string;
  frontierNote: string;
  experimentalByCharge?: Partial<Record<number, ExperimentalBondData>>;
}

export interface MoLevelSpec {
  id: MoLevelId;
  labelTex: string;
  shortTex: string;
  kind: 'bonding' | 'antibonding';
  /** Degeneracy group key so pi_x and pi_y share the same energy tier in the MO diagram */
  tierKey: 'sigma2s' | 'sigma2s_star' | 'sigma2pz' | 'pi2p' | 'pi2p_star' | 'sigma2pz_star';
  orbitalType: '2s' | '2pz' | '2px' | '2py';
  phaseSign: 1 | -1;
  nodalCount: number;
  nodalDescTex: string;
  symmetryDinfH: string;
  symmetryCinfV: string;
}

export const MO_LEVELS: Record<MoLevelId, MoLevelSpec> = {
  sigma2s: {
    id: 'sigma2s',
    labelTex: '\\sigma_{2s}',
    shortTex: '\\sigma_{2s}',
    kind: 'bonding',
    tierKey: 'sigma2s',
    orbitalType: '2s',
    phaseSign: 1,
    nodalCount: 0,
    nodalDescTex: '\\text{No internuclear angular node (constructive } 2s + 2s \\text{ overlap)}',
    symmetryDinfH: '2\\sigma_g',
    symmetryCinfV: '3\\sigma',
  },
  sigma2s_star: {
    id: 'sigma2s_star',
    labelTex: '\\sigma_{2s}^*',
    shortTex: '\\sigma_{2s}^*',
    kind: 'antibonding',
    tierKey: 'sigma2s_star',
    orbitalType: '2s',
    phaseSign: -1,
    nodalCount: 1,
    nodalDescTex: '\\text{1 perpendicular nodal plane bisecting the bond axis}',
    symmetryDinfH: '2\\sigma_u^*',
    symmetryCinfV: '4\\sigma^*',
  },
  sigma2pz: {
    id: 'sigma2pz',
    labelTex: '\\sigma_{2p_z}',
    shortTex: '\\sigma_{2p}',
    kind: 'bonding',
    tierKey: 'sigma2pz',
    orbitalType: '2pz',
    phaseSign: 1,
    nodalCount: 2,
    nodalDescTex: '\\text{2 perpendicular nodal planes behind each nucleus (head-on } \\sigma \\text{ overlap)}',
    symmetryDinfH: '3\\sigma_g',
    symmetryCinfV: '5\\sigma',
  },
  pi2px: {
    id: 'pi2px',
    labelTex: '\\pi_{2p_x}',
    shortTex: '\\pi_{2p}',
    kind: 'bonding',
    tierKey: 'pi2p',
    orbitalType: '2px',
    phaseSign: 1,
    nodalCount: 1,
    nodalDescTex: '\\text{1 nodal plane containing the internuclear } z\\text{-axis}',
    symmetryDinfH: '1\\pi_u',
    symmetryCinfV: '1\\pi',
  },
  pi2py: {
    id: 'pi2py',
    labelTex: '\\pi_{2p_y}',
    shortTex: '\\pi_{2p}',
    kind: 'bonding',
    tierKey: 'pi2p',
    orbitalType: '2py',
    phaseSign: 1,
    nodalCount: 1,
    nodalDescTex: '\\text{1 nodal plane containing the internuclear } z\\text{-axis (orthogonal to } \\pi_{2p_x}\\text{)}',
    symmetryDinfH: '1\\pi_u',
    symmetryCinfV: '1\\pi',
  },
  pi2px_star: {
    id: 'pi2px_star',
    labelTex: '\\pi_{2p_x}^*',
    shortTex: '\\pi_{2p}^*',
    kind: 'antibonding',
    tierKey: 'pi2p_star',
    orbitalType: '2px',
    phaseSign: -1,
    nodalCount: 2,
    nodalDescTex: '\\text{2 orthogonal nodal planes (along } z\\text{-axis and bisecting the bond)}',
    symmetryDinfH: '1\\pi_g^*',
    symmetryCinfV: '2\\pi^*',
  },
  pi2py_star: {
    id: 'pi2py_star',
    labelTex: '\\pi_{2p_y}^*',
    shortTex: '\\pi_{2p}^*',
    kind: 'antibonding',
    tierKey: 'pi2p_star',
    orbitalType: '2py',
    phaseSign: -1,
    nodalCount: 2,
    nodalDescTex: '\\text{2 orthogonal nodal planes (along } z\\text{-axis and bisecting the bond)}',
    symmetryDinfH: '1\\pi_g^*',
    symmetryCinfV: '2\\pi^*',
  },
  sigma2pz_star: {
    id: 'sigma2pz_star',
    labelTex: '\\sigma_{2p_z}^*',
    shortTex: '\\sigma_{2p}^*',
    kind: 'antibonding',
    tierKey: 'sigma2pz_star',
    orbitalType: '2pz',
    phaseSign: -1,
    nodalCount: 3,
    nodalDescTex: '\\text{3 nodal planes including 1 perpendicular node between the two nuclei}',
    symmetryDinfH: '3\\sigma_u^*',
    symmetryCinfV: '6\\sigma^*',
  },
};

export const DIATOMICS: DiatomicSpec[] = [
  {
    id: 'li2',
    formulaTex: '\\mathrm{Li_2}',
    name: 'Dilithium',
    atomASymbol: 'Li',
    atomBSymbol: 'Li',
    atomAColor: '#a855f7',
    atomBColor: '#a855f7',
    atomAValence: 1,
    atomBValence: 1,
    spMixing: true,
    heteronuclear: false,
    atomBOffset: 0,
    cABonding: 0.707,
    cBBonding: 0.707,
    summary:
      'Two valence $2s$ electrons fill the bonding $\\sigma_{2s}$ orbital, giving a weak covalent single bond ($\\mathrm{BO} = 1$) observed in lithium vapor.',
    frontierNote:
      'The filled $2\\sigma_g$ ($\\sigma_{2s}$) HOMO lies close in energy to $2\\sigma_u^*$, producing a long, soft single bond ($267\\,\\mathrm{pm}$).',
    experimentalByCharge: {
      0: { bondLengthPm: 267, bdeKjMol: 102, freqCm1: 351 },
      1: { bondLengthPm: 311, bdeKjMol: 124, freqCm1: 262 },
    },
  },
  {
    id: 'be2',
    formulaTex: '\\mathrm{Be_2}',
    name: 'Diberyllium',
    atomASymbol: 'Be',
    atomBSymbol: 'Be',
    atomAColor: '#10b981',
    atomBColor: '#10b981',
    atomAValence: 2,
    atomBValence: 2,
    spMixing: true,
    heteronuclear: false,
    atomBOffset: 0,
    cABonding: 0.707,
    cBBonding: 0.707,
    summary:
      'Equal occupation of $\\sigma_{2s}$ and $\\sigma_{2s}^*$ cancels net covalent bonding ($\\mathrm{BO} = 0$). Only weak $2s\\text{–}2p$ configuration mixing and dispersion yield a fragile $9\\,\\mathrm{kJ\\cdot mol^{-1}}$ dimer.',
    frontierNote:
      'Removing an electron to form $\\mathrm{Be_2^+}$ depopulates the antibonding $2\\sigma_u^*$ HOMO, raising the bond order to $0.5$ and tightening the bond.',
    experimentalByCharge: {
      0: { bondLengthPm: 245, bdeKjMol: 9, note: 'Dispersion-stabilized' },
      1: { bondLengthPm: 221, bdeKjMol: 196, freqCm1: 502 },
    },
  },
  {
    id: 'b2',
    formulaTex: '\\mathrm{B_2}',
    name: 'Diboron',
    atomASymbol: 'B',
    atomBSymbol: 'B',
    atomAColor: '#fb7185',
    atomBColor: '#fb7185',
    atomAValence: 3,
    atomBValence: 3,
    spMixing: true,
    heteronuclear: false,
    atomBOffset: 0,
    cABonding: 0.707,
    cBBonding: 0.707,
    summary:
      'Because $2s$–$2p$ mixing raises $\\sigma_{2p_z}$ above $\\pi_{2p}$, the two $2p$ electrons occupy $\\pi_{2p_x}$ and $\\pi_{2p_y}$ with parallel spins, making $\\mathrm{B_2}$ paramagnetic with a bond order of $1$.',
    frontierNote:
      'Try toggling $2s$–$2p$ mixing off above: without mixing, $\\sigma_{2p_z}$ drops below $\\pi_{2p}$ and pairs the electrons, falsely predicting diamagnetism.',
    experimentalByCharge: {
      0: { bondLengthPm: 159, bdeKjMol: 290, freqCm1: 1051 },
    },
  },
  {
    id: 'c2',
    formulaTex: '\\mathrm{C_2}',
    name: 'Dicarbon',
    atomASymbol: 'C',
    atomBSymbol: 'C',
    atomAColor: '#334155',
    atomBColor: '#334155',
    atomAValence: 4,
    atomBValence: 4,
    spMixing: true,
    heteronuclear: false,
    atomBOffset: 0,
    cABonding: 0.707,
    cBBonding: 0.707,
    summary:
      'With $s$–$p$ mixing, all four $2p$ electrons fill the degenerate $\\pi_{2p}$ orbitals, making $\\mathrm{C_2}$ diamagnetic with a double bond composed purely of two $\\pi$ bonds.',
    frontierNote:
      'Addition of two electrons forms acetylide $\\mathrm{C_2^{2-}}$, filling the low-lying $3\\sigma_g$ LUMO to reach a bond order of $3$.',
    experimentalByCharge: {
      [-1]: { bondLengthPm: 127, freqCm1: 1781 },
      0: { bondLengthPm: 124, bdeKjMol: 602, freqCm1: 1855 },
    },
  },
  {
    id: 'n2',
    formulaTex: '\\mathrm{N_2}',
    name: 'Dinitrogen',
    atomASymbol: 'N',
    atomBSymbol: 'N',
    atomAColor: '#2563eb',
    atomBColor: '#2563eb',
    atomAValence: 5,
    atomBValence: 5,
    spMixing: true,
    heteronuclear: false,
    atomBOffset: 0,
    cABonding: 0.707,
    cBBonding: 0.707,
    summary:
      'All bonding orbitals up to $\\sigma_{2p_z}$ are filled and all antibonding $2p$ orbitals are empty, yielding a strong triple bond ($\\mathrm{BO} = 3$) and a large HOMO–LUMO gap.',
    frontierNote:
      'Both oxidation ($\\mathrm{N_2^+}$, removing bonding $3\\sigma_g$) and reduction ($\\mathrm{N_2^-}$, populating antibonding $1\\pi_g^*$) lower the bond order to $2.5$ and weaken the bond.',
    experimentalByCharge: {
      0: { bondLengthPm: 110, bdeKjMol: 945, freqCm1: 2359 },
      1: { bondLengthPm: 112, bdeKjMol: 841, freqCm1: 2207 },
    },
  },
  {
    id: 'o2',
    formulaTex: '\\mathrm{O_2}',
    name: 'Dioxygen',
    atomASymbol: 'O',
    atomBSymbol: 'O',
    atomAColor: '#dc2626',
    atomBColor: '#dc2626',
    atomAValence: 6,
    atomBValence: 6,
    spMixing: false,
    heteronuclear: false,
    atomBOffset: 0,
    cABonding: 0.707,
    cBBonding: 0.707,
    summary:
      'Large $2s$–$2p$ energy separation suppresses $s$–$p$ mixing so $\\sigma_{2p_z}$ drops below $\\pi_{2p}$. Two unpaired electrons in $\\pi_{2p}^*$ explain $\\mathrm{O_2}$’s triplet ground state and paramagnetism.',
    frontierNote:
      'Sequential reduction ($\\mathrm{O_2^+} \\to \\mathrm{O_2} \\to \\mathrm{O_2^-} \\to \\mathrm{O_2^{2-}}$) populates $1\\pi_g^*$, stepping $\\mathrm{BO}$ down from $2.5$ to $1$ and stretching the bond from $112$ to $149\\,\\mathrm{pm}$.',
    experimentalByCharge: {
      [-2]: { bondLengthPm: 149, bdeKjMol: 213, freqCm1: 770, note: 'Peroxide' },
      [-1]: { bondLengthPm: 135, bdeKjMol: 395, freqCm1: 1090, note: 'Superoxide' },
      0: { bondLengthPm: 121, bdeKjMol: 498, freqCm1: 1580, note: 'Triplet' },
      1: { bondLengthPm: 112, bdeKjMol: 643, freqCm1: 1905, note: 'Dioxygenyl' },
    },
  },
  {
    id: 'f2',
    formulaTex: '\\mathrm{F_2}',
    name: 'Difluorine',
    atomASymbol: 'F',
    atomBSymbol: 'F',
    atomAColor: '#16a34a',
    atomBColor: '#16a34a',
    atomAValence: 7,
    atomBValence: 7,
    spMixing: false,
    heteronuclear: false,
    atomBOffset: 0,
    cABonding: 0.707,
    cBBonding: 0.707,
    summary:
      'Four electrons populate the $\\pi_{2p}^*$ antibonding pair, cancelling the two $\\pi_{2p}$ bonds and leaving a weak single $\\sigma$ bond ($\\mathrm{BO} = 1$).',
    frontierNote:
      'A low-lying $3\\sigma_u^*$ LUMO combined with weak $\\mathrm{F–F}$ bonding ($159\\,\\mathrm{kJ\\cdot mol^{-1}}$) makes $\\mathrm{F_2}$ an exceptionally strong two-electron oxidant.',
    experimentalByCharge: {
      0: { bondLengthPm: 141, bdeKjMol: 159, freqCm1: 917 },
      1: { bondLengthPm: 132, freqCm1: 1073 },
    },
  },
  {
    id: 'ne2',
    formulaTex: '\\mathrm{Ne_2}',
    name: 'Dineon',
    atomASymbol: 'Ne',
    atomBSymbol: 'Ne',
    atomAColor: '#06b6d4',
    atomBColor: '#06b6d4',
    atomAValence: 8,
    atomBValence: 8,
    spMixing: false,
    heteronuclear: false,
    atomBOffset: 0,
    cABonding: 0.707,
    cBBonding: 0.707,
    summary:
      'All $2s$ and $2p$ bonding and antibonding levels are completely filled ($8$ bonding, $8$ antibonding electrons), giving zero covalent bond order ($\\mathrm{BO} = 0$).',
    frontierNote:
      'Ionization to $\\mathrm{Ne_2^+}$ removes one $3\\sigma_u^*$ antibonding electron, creating a half-bond ($\\mathrm{BO} = 0.5$) observed in noble-gas discharge plasmas.',
    experimentalByCharge: {
      0: { bondLengthPm: 309, bdeKjMol: 0.4, note: 'van der Waals only' },
      1: { bondLengthPm: 175, bdeKjMol: 131, freqCm1: 586 },
    },
  },
  {
    id: 'co',
    formulaTex: '\\mathrm{CO}',
    name: 'Carbon Monoxide',
    atomASymbol: 'C',
    atomBSymbol: 'O',
    atomAColor: '#334155',
    atomBColor: '#dc2626',
    atomAValence: 4,
    atomBValence: 6,
    spMixing: true,
    heteronuclear: true,
    atomBOffset: 0.28,
    cABonding: 0.56,
    cBBonding: 0.83,
    summary:
      'Isoelectronic with $\\mathrm{N_2}$ ($\\mathrm{BO} = 3$). Oxygen’s lower-energy AOs polarize bonding $\\pi$ density toward $\\mathrm{O}$, while the HOMO ($\\sigma$) and LUMO ($\\pi^*$) carry larger amplitude on $\\mathrm{C}$, explaining C-bound metal carbonyl coordination.',
    frontierNote:
      'Carbon acts simultaneously as a $5\\sigma$ $\\sigma$-donor and a $2\\pi^*$ $\\pi$-acceptor (Dewar–Chatt–Duncanson synergic backbonding to low-valent transition metals).',
    experimentalByCharge: {
      0: { bondLengthPm: 113, bdeKjMol: 1076, freqCm1: 2170 },
      1: { bondLengthPm: 112, bdeKjMol: 805, freqCm1: 2214 },
    },
  },
  {
    id: 'no',
    formulaTex: '\\mathrm{NO}',
    name: 'Nitric Oxide',
    atomASymbol: 'N',
    atomBSymbol: 'O',
    atomAColor: '#2563eb',
    atomBColor: '#dc2626',
    atomAValence: 5,
    atomBValence: 6,
    spMixing: false,
    heteronuclear: true,
    atomBOffset: 0.18,
    cABonding: 0.63,
    cBBonding: 0.78,
    summary:
      'With $11$ valence electrons, the odd electron enters the $\\pi_{2p}^*$ orbital, producing a paramagnetic radical with a fractional bond order of $2.5$.',
    frontierNote:
      'Oxidation to nitrosonium $\\mathrm{NO^+}$ removes the $2\\pi^*$ electron, raising $\\mathrm{BO}$ to $3.0$ and increasing $\\tilde{\\nu}$ from $1904$ to $2376\\,\\mathrm{cm^{-1}}$.',
    experimentalByCharge: {
      [-1]: { bondLengthPm: 126, freqCm1: 1363 },
      0: { bondLengthPm: 115, bdeKjMol: 631, freqCm1: 1904 },
      1: { bondLengthPm: 106, bdeKjMol: 1050, freqCm1: 2376 },
    },
  },
  {
    id: 'cn',
    formulaTex: '\\mathrm{CN}',
    name: 'Cyano Radical / Cyanide',
    atomASymbol: 'C',
    atomBSymbol: 'N',
    atomAColor: '#334155',
    atomBColor: '#2563eb',
    atomAValence: 4,
    atomBValence: 5,
    spMixing: true,
    heteronuclear: true,
    atomBOffset: 0.16,
    cABonding: 0.64,
    cBBonding: 0.77,
    summary:
      'Neutral $\\mathrm{CN}$ has $9$ valence electrons ($\\mathrm{BO} = 2.5$) with a singly occupied $5\\sigma$ orbital. One-electron reduction yields cyanide $\\mathrm{CN^-}$ ($\\mathrm{BO} = 3$), isoelectronic with $\\mathrm{CO}$ and $\\mathrm{N_2}$.',
    frontierNote:
      'At charge $-1$, $\\mathrm{CN^-}$ has a carbon-polarized $5\\sigma$ HOMO, making it a classic strong-field ligand in coordination chemistry.',
    experimentalByCharge: {
      [-1]: { bondLengthPm: 118, freqCm1: 2080, note: 'Cyanide anion' },
      0: { bondLengthPm: 117, bdeKjMol: 754, freqCm1: 2069 },
    },
  },
];

export interface FilledMoTier {
  tierKey: MoLevelSpec['tierKey'];
  levels: MoLevelSpec[];
  capacity: number;
  electrons: number;
  /** Per-orbital electron count (0, 1, or 2) */
  orbitalCounts: number[];
  isHomo: boolean;
  isLumo: boolean;
}

export interface MoFillingSummary {
  totalValenceElectrons: number;
  tiers: FilledMoTier[];
  bondingElectrons: number;
  antibondingElectrons: number;
  bondOrder: number;
  unpairedElectrons: number;
  configTex: string;
  homoLevelId: MoLevelId;
  lumoLevelId: MoLevelId | null;
  effectiveSpMixing: boolean;
}

export function getOrderedMoTiers(spMixing: boolean): Array<{
  tierKey: MoLevelSpec['tierKey'];
  levels: MoLevelSpec[];
}> {
  if (spMixing) {
    return [
      { tierKey: 'sigma2s', levels: [MO_LEVELS.sigma2s] },
      { tierKey: 'sigma2s_star', levels: [MO_LEVELS.sigma2s_star] },
      { tierKey: 'pi2p', levels: [MO_LEVELS.pi2px, MO_LEVELS.pi2py] },
      { tierKey: 'sigma2pz', levels: [MO_LEVELS.sigma2pz] },
      { tierKey: 'pi2p_star', levels: [MO_LEVELS.pi2px_star, MO_LEVELS.pi2py_star] },
      { tierKey: 'sigma2pz_star', levels: [MO_LEVELS.sigma2pz_star] },
    ];
  }
  return [
    { tierKey: 'sigma2s', levels: [MO_LEVELS.sigma2s] },
    { tierKey: 'sigma2s_star', levels: [MO_LEVELS.sigma2s_star] },
    { tierKey: 'sigma2pz', levels: [MO_LEVELS.sigma2pz] },
    { tierKey: 'pi2p', levels: [MO_LEVELS.pi2px, MO_LEVELS.pi2py] },
    { tierKey: 'pi2p_star', levels: [MO_LEVELS.pi2px_star, MO_LEVELS.pi2py_star] },
    { tierKey: 'sigma2pz_star', levels: [MO_LEVELS.sigma2pz_star] },
  ];
}

export function computeMoFilling(
  spec: DiatomicSpec,
  charge: number,
  spMixingOverride?: boolean | null
): MoFillingSummary {
  const effectiveSpMixing =
    typeof spMixingOverride === 'boolean' ? spMixingOverride : spec.spMixing;

  const totalValenceElectrons = Math.max(
    1,
    Math.min(16, spec.atomAValence + spec.atomBValence - charge)
  );

  const ordered = getOrderedMoTiers(effectiveSpMixing);
  let remaining = totalValenceElectrons;
  let bondingElectrons = 0;
  let antibondingElectrons = 0;
  let unpairedElectrons = 0;

  const tiers: FilledMoTier[] = ordered.map((group) => {
    const numOrbitals = group.levels.length;
    const capacity = numOrbitals * 2;
    const placed = Math.min(capacity, Math.max(0, remaining));
    remaining -= placed;

    // Hund's rule: fill 1 electron per degenerate orbital before pairing
    const orbitalCounts = new Array<number>(numOrbitals).fill(0);
    for (let e = 0; e < placed; e++) {
      orbitalCounts[e % numOrbitals] += 1;
    }

    for (const c of orbitalCounts) {
      if (c === 1) unpairedElectrons += 1;
    }

    if (group.levels[0].kind === 'bonding') {
      bondingElectrons += placed;
    } else {
      antibondingElectrons += placed;
    }

    return {
      tierKey: group.tierKey,
      levels: group.levels,
      capacity,
      electrons: placed,
      orbitalCounts,
      isHomo: false,
      isLumo: false,
    };
  });

  // Identify HOMO (highest occupied) and LUMO (lowest unoccupied or partially occupied)
  let homoIdx = 0;
  for (let i = tiers.length - 1; i >= 0; i--) {
    if (tiers[i].electrons > 0) {
      homoIdx = i;
      break;
    }
  }
  tiers[homoIdx].isHomo = true;

  let lumoIdx: number | null = null;
  if (tiers[homoIdx].electrons < tiers[homoIdx].capacity) {
    // Partially filled degenerate HOMO also acts as electron acceptor (SOMO/LUMO)
    lumoIdx = homoIdx;
  } else if (homoIdx + 1 < tiers.length) {
    lumoIdx = homoIdx + 1;
  }
  if (lumoIdx !== null) {
    tiers[lumoIdx].isLumo = true;
  }

  const configParts = tiers
    .filter((t) => t.electrons > 0)
    .map((t) => `(${t.levels[0].shortTex})^{${t.electrons}}`);

  return {
    totalValenceElectrons,
    tiers,
    bondingElectrons,
    antibondingElectrons,
    bondOrder: (bondingElectrons - antibondingElectrons) / 2,
    unpairedElectrons,
    configTex: configParts.join('\\,'),
    homoLevelId: tiers[homoIdx].levels[0].id,
    lumoLevelId: lumoIdx !== null ? tiers[lumoIdx].levels[0].id : null,
    effectiveSpMixing,
  };
}

export function formatFormulaWithChargeTex(formulaTex: string, charge: number): string {
  if (charge === 0) return formulaTex;
  if (charge > 0) return `${formulaTex}^{${charge === 1 ? '' : charge}+}`;
  return `${formulaTex}^{${Math.abs(charge) === 1 ? '' : Math.abs(charge)}-}`;
}

export function getLcaoEquationTex(spec: DiatomicSpec, level: MoLevelSpec): string {
  const op = level.phaseSign === 1 ? '+' : '-';
  const symSuffix = level.orbitalType;
  const orbTex =
    symSuffix === '2s'
      ? '2s'
      : symSuffix === '2pz'
        ? '2p_z'
        : symSuffix === '2px'
          ? '2p_x'
          : '2p_y';

  if (!spec.heteronuclear) {
    const normDenom = level.phaseSign === 1 ? '2(1 + S)' : '2(1 - S)';
    return `\\psi(${level.labelTex}) = \\dfrac{1}{\\sqrt{${normDenom}}}\\left(\\phi_{${orbTex}}^{\\mathrm{A}} ${op} \\phi_{${orbTex}}^{\\mathrm{B}}\\right)`;
  }

  const cA = level.kind === 'bonding' ? spec.cABonding : spec.cBBonding;
  const cB = level.kind === 'bonding' ? spec.cBBonding : spec.cABonding;
  return `\\psi(${level.labelTex}) \\approx ${cA.toFixed(2)}\\,\\phi_{${orbTex}}^{\\mathrm{${spec.atomASymbol}}} ${op} ${cB.toFixed(2)}\\,\\phi_{${orbTex}}^{\\mathrm{${spec.atomBSymbol}}}`;
}

// Evaluate simplified Slater-type 2s / 2p AO centered at origin in Bohr-like scaled coordinates
export function evalAoValue(
  type: MoLevelSpec['orbitalType'],
  cx: number,
  cy: number,
  cz: number
): number {
  const r = Math.sqrt(cx * cx + cy * cy + cz * cz);
  const zeta = 1.45;
  const expTerm = Math.exp(-zeta * r);

  if (type === '2s') {
    return (1 - 0.52 * zeta * r) * expTerm;
  }
  if (type === '2pz') {
    return 1.25 * cz * expTerm;
  }
  if (type === '2px') {
    return 1.25 * cx * expTerm;
  }
  return 1.25 * cy * expTerm;
}

export function evalMoComponents(
  diatomic: DiatomicSpec,
  moLevel: MoLevelSpec,
  cx: number,
  cy: number,
  cz: number,
  halfBond = 1.1
): { contribA: number; contribB: number; psi: number } {
  const cA = moLevel.kind === 'bonding' ? diatomic.cABonding : diatomic.cBBonding;
  const cB = moLevel.kind === 'bonding' ? diatomic.cBBonding : diatomic.cABonding;

  const phiA = evalAoValue(moLevel.orbitalType, cx, cy, cz + halfBond);
  const bOrient = moLevel.orbitalType === '2pz' ? -1 : 1;
  const phiB = evalAoValue(moLevel.orbitalType, cx, cy, cz - halfBond);

  const contribA = cA * phiA;
  const contribB = moLevel.phaseSign * bOrient * cB * phiB;
  return {
    contribA,
    contribB,
    psi: contribA + contribB,
  };
}

export function evalMoPsiValue(
  diatomic: DiatomicSpec,
  moLevel: MoLevelSpec,
  cx: number,
  cy: number,
  cz: number,
  halfBond = 1.1
): number {
  return evalMoComponents(diatomic, moLevel, cx, cy, cz, halfBond).psi;
}

export interface AxialSample {
  z: number;
  contribA: number;
  contribB: number;
  psi: number;
  density: number;
}

/** Sample 1D wavefunction along the z-axis (on-axis for sigma, off-axis parallel cut for pi). */
export function computeAxialProfile(
  diatomic: DiatomicSpec,
  moLevel: MoLevelSpec,
  halfBond: number,
  samples = 121
): { points: AxialSample[]; overlapMagnitude: number; sliceLabelTex: string } {
  const cx = moLevel.orbitalType === '2px' ? 0.72 : 0;
  const cy = moLevel.orbitalType === '2py' ? 0.72 : 0;
  const zMin = -3.4;
  const zMax = 3.4;
  const dz = (zMax - zMin) / (samples - 1);

  const points: AxialSample[] = [];
  let crossInt = 0;
  let normA = 0;
  let normB = 0;

  for (let i = 0; i < samples; i++) {
    const z = zMin + i * dz;
    const { contribA, contribB, psi } = evalMoComponents(
      diatomic,
      moLevel,
      cx,
      cy,
      z,
      halfBond
    );
    const phiA = evalAoValue(moLevel.orbitalType, cx, cy, z + halfBond);
    const bOrient = moLevel.orbitalType === '2pz' ? -1 : 1;
    const phiB = bOrient * evalAoValue(moLevel.orbitalType, cx, cy, z - halfBond);

    const w = i === 0 || i === samples - 1 ? 0.5 : 1;
    crossInt += w * phiA * phiB * dz;
    normA += w * phiA * phiA * dz;
    normB += w * phiB * phiB * dz;

    points.push({
      z,
      contribA,
      contribB,
      psi,
      density: psi * psi,
    });
  }

  const denom = Math.sqrt(Math.max(1e-9, normA * normB));
  const overlapMagnitude = Math.min(0.99, Math.max(0, Math.abs(crossInt / denom)));

  const sliceLabelTex =
    moLevel.orbitalType === '2px'
      ? 'x = 0.72\\,a_0,\\; y = 0'
      : moLevel.orbitalType === '2py'
        ? 'x = 0,\\; y = 0.72\\,a_0'
        : 'x = 0,\\; y = 0\\;(\\text{bond axis})';

  return { points, overlapMagnitude, sliceLabelTex };
}

