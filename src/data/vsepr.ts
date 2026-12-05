export type VseprClassId =
  | 'AX2'
  | 'AX3'
  | 'AX2E'
  | 'AX4'
  | 'AX3E'
  | 'AX2E2'
  | 'AX5'
  | 'AX4E'
  | 'AX3E2'
  | 'AX2E3'
  | 'AX6'
  | 'AX5E'
  | 'AX4E2';

export interface VseprGeometrySpec {
  id: VseprClassId;
  notation: string;
  notationTex: string;
  stericNumber: number;
  bondingPairs: number;
  lonePairs: number;
  electronGeometry: string;
  molecularGeometry: string;
  pointGroup: string;
  pointGroupTex: string;
  hybridization: string;
  hybridizationTex: string;
  idealAngleTex: string;
  description: string;
}

export interface AtomAppearance {
  symbol: string;
  name: string;
  colorHex: string;
  radius: number;
  electronegativity: number;
}

export interface SimpleMoleculePreset {
  id: string;
  formula: string;
  formulaTex: string;
  name: string;
  vseprId: VseprClassId;
  centralAtom: AtomAppearance;
  outerAtoms: Array<{
    atom: AtomAppearance;
    bondOrder: 1 | 2 | 3;
  }>;
  experimentalAngleTex: string;
  angleDegrees?: number; // primary bond angle in degrees for bent / distorted presets
  polar: boolean;
  polarityNote: string;
  valenceBreakdown: string;
  note: string;
}

export const ATOMS: Record<string, AtomAppearance> = {
  H: { symbol: 'H', name: 'Hydrogen', colorHex: '#e2e8f0', radius: 0.24, electronegativity: 2.2 },
  Be: { symbol: 'Be', name: 'Beryllium', colorHex: '#84cc16', radius: 0.38, electronegativity: 1.57 },
  B: { symbol: 'B', name: 'Boron', colorHex: '#fb7185', radius: 0.39, electronegativity: 2.04 },
  C: { symbol: 'C', name: 'Carbon', colorHex: '#334155', radius: 0.42, electronegativity: 2.55 },
  N: { symbol: 'N', name: 'Nitrogen', colorHex: '#2563eb', radius: 0.4, electronegativity: 3.04 },
  O: { symbol: 'O', name: 'Oxygen', colorHex: '#dc2626', radius: 0.38, electronegativity: 3.44 },
  F: { symbol: 'F', name: 'Fluorine', colorHex: '#4ade80', radius: 0.34, electronegativity: 3.98 },
  P: { symbol: 'P', name: 'Phosphorus', colorHex: '#ea580c', radius: 0.46, electronegativity: 2.19 },
  S: { symbol: 'S', name: 'Sulfur', colorHex: '#eab308', radius: 0.46, electronegativity: 2.58 },
  Cl: { symbol: 'Cl', name: 'Chlorine', colorHex: '#16a34a', radius: 0.41, electronegativity: 3.16 },
  Br: { symbol: 'Br', name: 'Bromine', colorHex: '#991b1b', radius: 0.45, electronegativity: 2.96 },
  Xe: { symbol: 'Xe', name: 'Xenon', colorHex: '#0891b2', radius: 0.5, electronegativity: 2.6 },
};

export const VSEPR_SPECS: Record<VseprClassId, VseprGeometrySpec> = {
  AX2: {
    id: 'AX2',
    notation: 'AX₂',
    notationTex: '\\mathrm{AX}_2',
    stericNumber: 2,
    bondingPairs: 2,
    lonePairs: 0,
    electronGeometry: 'Linear',
    molecularGeometry: 'Linear',
    pointGroup: 'D∞h',
    pointGroupTex: 'D_{\\infty h}',
    hybridization: 'sp',
    hybridizationTex: 'sp',
    idealAngleTex: '180^\\circ',
    description:
      'Two electron domains repel each other to opposite sides of the central atom ($180^\\circ$), yielding a linear $sp$-hybridized backbone.',
  },
  AX3: {
    id: 'AX3',
    notation: 'AX₃',
    notationTex: '\\mathrm{AX}_3',
    stericNumber: 3,
    bondingPairs: 3,
    lonePairs: 0,
    electronGeometry: 'Trigonal Planar',
    molecularGeometry: 'Trigonal Planar',
    pointGroup: 'D3h',
    pointGroupTex: 'D_{3h}',
    hybridization: 'sp²',
    hybridizationTex: 'sp^2',
    idealAngleTex: '120^\\circ',
    description:
      'Three equivalent bonding domains lie in a single plane separated by $120^\\circ$ around an $sp^2$-hybridized center.',
  },
  AX2E: {
    id: 'AX2E',
    notation: 'AX₂E',
    notationTex: '\\mathrm{AX}_2\\mathrm{E}',
    stericNumber: 3,
    bondingPairs: 2,
    lonePairs: 1,
    electronGeometry: 'Trigonal Planar',
    molecularGeometry: 'Bent (V-Shaped)',
    pointGroup: 'C2v',
    pointGroupTex: 'C_{2v}',
    hybridization: 'sp²',
    hybridizationTex: 'sp^2',
    idealAngleTex: '< 120^\\circ',
    description:
      'One nonbonding lone pair occupies an $sp^2$ vertex and exerts greater repulsion than bonding pairs, slightly compressing the $\\mathrm{X\\text{–}A\\text{–}X}$ angle below $120^\\circ$.',
  },
  AX4: {
    id: 'AX4',
    notation: 'AX₄',
    notationTex: '\\mathrm{AX}_4',
    stericNumber: 4,
    bondingPairs: 4,
    lonePairs: 0,
    electronGeometry: 'Tetrahedral',
    molecularGeometry: 'Tetrahedral',
    pointGroup: 'Td',
    pointGroupTex: 'T_d',
    hybridization: 'sp³',
    hybridizationTex: 'sp^3',
    idealAngleTex: '109.5^\\circ',
    description:
      'Four equivalent $sp^3$ bonding domains maximize 3D separation at the vertices of a regular tetrahedron ($109.5^\\circ$).',
  },
  AX3E: {
    id: 'AX3E',
    notation: 'AX₃E',
    notationTex: '\\mathrm{AX}_3\\mathrm{E}',
    stericNumber: 4,
    bondingPairs: 3,
    lonePairs: 1,
    electronGeometry: 'Tetrahedral',
    molecularGeometry: 'Trigonal Pyramidal',
    pointGroup: 'C3v',
    pointGroupTex: 'C_{3v}',
    hybridization: 'sp³',
    hybridizationTex: 'sp^3',
    idealAngleTex: '< 109.5^\\circ',
    description:
      'One apical lone pair in an $sp^3$ orbital pushes the three bonding pairs downward, forming a trigonal pyramid with bond angles near $107^\\circ$.',
  },
  AX2E2: {
    id: 'AX2E2',
    notation: 'AX₂E₂',
    notationTex: '\\mathrm{AX}_2\\mathrm{E}_2',
    stericNumber: 4,
    bondingPairs: 2,
    lonePairs: 2,
    electronGeometry: 'Tetrahedral',
    molecularGeometry: 'Bent (Angular)',
    pointGroup: 'C2v',
    pointGroupTex: 'C_{2v}',
    hybridization: 'sp³',
    hybridizationTex: 'sp^3',
    idealAngleTex: '\\ll 109.5^\\circ',
    description:
      'Two lone pairs on a tetrahedral $sp^3$ frame compress the two bonding domains together (e.g. $104.5^\\circ$ in $\\mathrm{H_2O}$), creating a strong molecular dipole.',
  },
  AX5: {
    id: 'AX5',
    notation: 'AX₅',
    notationTex: '\\mathrm{AX}_5',
    stericNumber: 5,
    bondingPairs: 5,
    lonePairs: 0,
    electronGeometry: 'Trigonal Bipyramidal',
    molecularGeometry: 'Trigonal Bipyramidal',
    pointGroup: 'D3h',
    pointGroupTex: 'D_{3h}',
    hybridization: 'sp³d',
    hybridizationTex: 'sp^3d',
    idealAngleTex: '90^\\circ,\\, 120^\\circ',
    description:
      'Three equatorial domains ($120^\\circ$ apart) and two axial domains ($90^\\circ$ to the equatorial plane, $180^\\circ$ to each other) around an $sp^3d$ center.',
  },
  AX4E: {
    id: 'AX4E',
    notation: 'AX₄E',
    notationTex: '\\mathrm{AX}_4\\mathrm{E}',
    stericNumber: 5,
    bondingPairs: 4,
    lonePairs: 1,
    electronGeometry: 'Trigonal Bipyramidal',
    molecularGeometry: 'Seesaw',
    pointGroup: 'C2v',
    pointGroupTex: 'C_{2v}',
    hybridization: 'sp³d',
    hybridizationTex: 'sp^3d',
    idealAngleTex: '< 90^\\circ,\\, < 120^\\circ',
    description:
      'The $sp^3d$ lone pair occupies an equatorial site (only two $90^\\circ$ neighbors instead of three) and bends both axial and equatorial bonds away to form a seesaw geometry.',
  },
  AX3E2: {
    id: 'AX3E2',
    notation: 'AX₃E₂',
    notationTex: '\\mathrm{AX}_3\\mathrm{E}_2',
    stericNumber: 5,
    bondingPairs: 3,
    lonePairs: 2,
    electronGeometry: 'Trigonal Bipyramidal',
    molecularGeometry: 'T-Shaped',
    pointGroup: 'C2v',
    pointGroupTex: 'C_{2v}',
    hybridization: 'sp³d',
    hybridizationTex: 'sp^3d',
    idealAngleTex: '< 90^\\circ',
    description:
      'Two equatorial lone pairs in $sp^3d$ orbitals leave two axial atoms and one equatorial atom, bending the axial bonds slightly below $90^\\circ$.',
  },
  AX2E3: {
    id: 'AX2E3',
    notation: 'AX₂E₃',
    notationTex: '\\mathrm{AX}_2\\mathrm{E}_3',
    stericNumber: 5,
    bondingPairs: 2,
    lonePairs: 3,
    electronGeometry: 'Trigonal Bipyramidal',
    molecularGeometry: 'Linear',
    pointGroup: 'D∞h',
    pointGroupTex: 'D_{\\infty h}',
    hybridization: 'sp³d',
    hybridizationTex: 'sp^3d',
    idealAngleTex: '180^\\circ',
    description:
      'All three equatorial $sp^3d$ sites hold lone pairs spaced $120^\\circ$ apart, cancelling their lateral repulsions and leaving the two axial bonds strictly linear at $180^\\circ$.',
  },
  AX6: {
    id: 'AX6',
    notation: 'AX₆',
    notationTex: '\\mathrm{AX}_6',
    stericNumber: 6,
    bondingPairs: 6,
    lonePairs: 0,
    electronGeometry: 'Octahedral',
    molecularGeometry: 'Octahedral',
    pointGroup: 'Oh',
    pointGroupTex: 'O_h',
    hybridization: 'sp³d²',
    hybridizationTex: 'sp^3d^2',
    idealAngleTex: '90^\\circ',
    description:
      'Six symmetry-equivalent $sp^3d^2$ bonding domains point along $\\pm x$, $\\pm y$, and $\\pm z$ axes at $90^\\circ$ intervals.',
  },
  AX5E: {
    id: 'AX5E',
    notation: 'AX₅E',
    notationTex: '\\mathrm{AX}_5\\mathrm{E}',
    stericNumber: 6,
    bondingPairs: 5,
    lonePairs: 1,
    electronGeometry: 'Octahedral',
    molecularGeometry: 'Square Pyramidal',
    pointGroup: 'C4v',
    pointGroupTex: 'C_{4v}',
    hybridization: 'sp³d²',
    hybridizationTex: 'sp^3d^2',
    idealAngleTex: '< 90^\\circ',
    description:
      'One lone pair replaces an axial $sp^3d^2$ vertex of the octahedron and pushes the four basal bonds slightly upward toward the apical atom ($< 90^\\circ$).',
  },
  AX4E2: {
    id: 'AX4E2',
    notation: 'AX₄E₂',
    notationTex: '\\mathrm{AX}_4\\mathrm{E}_2',
    stericNumber: 6,
    bondingPairs: 4,
    lonePairs: 2,
    electronGeometry: 'Octahedral',
    molecularGeometry: 'Square Planar',
    pointGroup: 'D4h',
    pointGroupTex: 'D_{4h}',
    hybridization: 'sp³d²',
    hybridizationTex: 'sp^3d^2',
    idealAngleTex: '90^\\circ',
    description:
      'Two lone pairs adopt trans $sp^3d^2$ positions ($180^\\circ$ apart) to minimize lone pair–lone pair repulsion, leaving four coplanar bonds at $90^\\circ$.',
  },
};

export function findVseprSpec(bondingPairs: number, lonePairs: number): VseprGeometrySpec | null {
  const match = Object.values(VSEPR_SPECS).find(
    (s) => s.bondingPairs === bondingPairs && s.lonePairs === lonePairs
  );
  return match ?? null;
}

export const SIMPLE_MOLECULES: SimpleMoleculePreset[] = [
  {
    id: 'co2',
    formula: 'CO₂',
    formulaTex: '\\mathrm{CO_2}',
    name: 'Carbon Dioxide',
    vseprId: 'AX2',
    centralAtom: ATOMS.C,
    outerAtoms: [
      { atom: ATOMS.O, bondOrder: 2 },
      { atom: ATOMS.O, bondOrder: 2 },
    ],
    experimentalAngleTex: '180.0^\\circ',
    angleDegrees: 180,
    polar: false,
    polarityNote: 'Nonpolar (opposing $\\mathrm{C=O}$ bond dipoles cancel by inversion symmetry)',
    valenceBreakdown:
      '$4 + 2(6) = 16$ valence $e^-$ $\\rightarrow$ $2$ $\\sigma$-domains, $0$ lone pairs on $\\mathrm{C}$',
    note: 'Each $\\mathrm{C=O}$ double bond counts as a single steric electron domain in VSEPR theory, leaving unhybridized $2p$ orbitals on carbon for $\\pi$-bonding and a linear $180^\\circ$ geometry.',
  },
  {
    id: 'hcn',
    formula: 'HCN',
    formulaTex: '\\mathrm{HCN}',
    name: 'Hydrogen Cyanide',
    vseprId: 'AX2',
    centralAtom: ATOMS.C,
    outerAtoms: [
      { atom: ATOMS.H, bondOrder: 1 },
      { atom: ATOMS.N, bondOrder: 3 },
    ],
    experimentalAngleTex: '180.0^\\circ',
    angleDegrees: 180,
    polar: true,
    polarityNote: 'Polar (net dipole points toward electronegative nitrogen)',
    valenceBreakdown:
      '$1 + 4 + 5 = 10$ valence $e^-$ $\\rightarrow$ $2$ $\\sigma$-domains ($\\mathrm{H\\text{–}C{\\equiv}N}$), $0$ lone pairs on $\\mathrm{C}$',
    note: 'A classic linear $sp$-hybridized molecule combining a $\\mathrm{C\\text{–}H}$ $\\sigma$-bond with a $\\mathrm{C{\\equiv}N}$ triple bond using two orthogonal $2p$ $\\pi$-orbitals.',
  },
  {
    id: 'bf3',
    formula: 'BF₃',
    formulaTex: '\\mathrm{BF_3}',
    name: 'Boron Trifluoride',
    vseprId: 'AX3',
    centralAtom: ATOMS.B,
    outerAtoms: [
      { atom: ATOMS.F, bondOrder: 1 },
      { atom: ATOMS.F, bondOrder: 1 },
      { atom: ATOMS.F, bondOrder: 1 },
    ],
    experimentalAngleTex: '120.0^\\circ',
    angleDegrees: 120,
    polar: false,
    polarityNote: 'Nonpolar (three coplanar $\\mathrm{B\\text{–}F}$ dipoles at $120^\\circ$ sum to zero)',
    valenceBreakdown:
      '$3 + 3(7) = 24$ valence $e^-$ $\\rightarrow$ $3$ bonding pairs, $0$ lone pairs on $\\mathrm{B}$',
    note: 'Electron-deficient 6-valence-electron boron adopts a flat trigonal-planar $D_{3h}$ geometry ($sp^2$) with an empty $2p_z$ acceptor orbital.',
  },
  {
    id: 'so2',
    formula: 'SO₂',
    formulaTex: '\\mathrm{SO_2}',
    name: 'Sulfur Dioxide',
    vseprId: 'AX2E',
    centralAtom: ATOMS.S,
    outerAtoms: [
      { atom: ATOMS.O, bondOrder: 2 },
      { atom: ATOMS.O, bondOrder: 2 },
    ],
    experimentalAngleTex: '119.0^\\circ',
    angleDegrees: 119,
    polar: true,
    polarityNote: 'Polar (bent shape prevents cancellation of $\\mathrm{S\\text{–}O}$ bond dipoles)',
    valenceBreakdown:
      '$6 + 2(6) = 18$ valence $e^-$ $\\rightarrow$ $2$ bonding domains, $1$ lone pair on $\\mathrm{S}$',
    note: 'Unlike linear $\\mathrm{CO_2}$, sulfur carries one stereochemically active lone pair in an $sp^2$ orbital that bends the $\\mathrm{O\\text{–}S\\text{–}O}$ angle to $119^\\circ$.',
  },
  {
    id: 'ch4',
    formula: 'CH₄',
    formulaTex: '\\mathrm{CH_4}',
    name: 'Methane',
    vseprId: 'AX4',
    centralAtom: ATOMS.C,
    outerAtoms: [
      { atom: ATOMS.H, bondOrder: 1 },
      { atom: ATOMS.H, bondOrder: 1 },
      { atom: ATOMS.H, bondOrder: 1 },
      { atom: ATOMS.H, bondOrder: 1 },
    ],
    experimentalAngleTex: '109.5^\\circ',
    angleDegrees: 109.5,
    polar: false,
    polarityNote: 'Nonpolar (perfect $T_d$ tetrahedral symmetry cancels bond dipoles)',
    valenceBreakdown:
      '$4 + 4(1) = 8$ valence $e^-$ $\\rightarrow$ $4$ bonding pairs, $0$ lone pairs on $\\mathrm{C}$',
    note: 'Archetypal tetrahedral $sp^3$ molecule where four equivalent $sp^3$–$1s$ $\\sigma$-bonds meet at $109.5^\\circ$.',
  },
  {
    id: 'nh3',
    formula: 'NH₃',
    formulaTex: '\\mathrm{NH_3}',
    name: 'Ammonia',
    vseprId: 'AX3E',
    centralAtom: ATOMS.N,
    outerAtoms: [
      { atom: ATOMS.H, bondOrder: 1 },
      { atom: ATOMS.H, bondOrder: 1 },
      { atom: ATOMS.H, bondOrder: 1 },
    ],
    experimentalAngleTex: '107.0^\\circ',
    angleDegrees: 107.0,
    polar: true,
    polarityNote: 'Polar ($C_{3v}$ pyramid with dipole pointing toward the lone pair)',
    valenceBreakdown:
      '$5 + 3(1) = 8$ valence $e^-$ $\\rightarrow$ $3$ bonding pairs, $1$ lone pair on $\\mathrm{N}$',
    note: 'The single lone pair in an $sp^3$ orbital on nitrogen compresses the $\\mathrm{H\\text{–}N\\text{–}H}$ angles from $109.5^\\circ$ down to $107.0^\\circ$.',
  },
  {
    id: 'h2o',
    formula: 'H₂O',
    formulaTex: '\\mathrm{H_2O}',
    name: 'Water',
    vseprId: 'AX2E2',
    centralAtom: ATOMS.O,
    outerAtoms: [
      { atom: ATOMS.H, bondOrder: 1 },
      { atom: ATOMS.H, bondOrder: 1 },
    ],
    experimentalAngleTex: '104.5^\\circ',
    angleDegrees: 104.5,
    polar: true,
    polarityNote: 'Strongly polar ($1.85\\text{ D}$ dipole bisecting the $\\mathrm{H\\text{–}O\\text{–}H}$ angle)',
    valenceBreakdown:
      '$6 + 2(1) = 8$ valence $e^-$ $\\rightarrow$ $2$ bonding pairs, $2$ lone pairs on $\\mathrm{O}$',
    note: 'Two $sp^3$ lone pairs exert stronger lone-pair repulsion than bonding pairs, compressing the $\\mathrm{H\\text{–}O\\text{–}H}$ bond angle to $104.5^\\circ$.',
  },
  {
    id: 'pcl5',
    formula: 'PCl₅',
    formulaTex: '\\mathrm{PCl_5}',
    name: 'Phosphorus Pentachloride',
    vseprId: 'AX5',
    centralAtom: ATOMS.P,
    outerAtoms: [
      { atom: ATOMS.Cl, bondOrder: 1 },
      { atom: ATOMS.Cl, bondOrder: 1 },
      { atom: ATOMS.Cl, bondOrder: 1 },
      { atom: ATOMS.Cl, bondOrder: 1 },
      { atom: ATOMS.Cl, bondOrder: 1 },
    ],
    experimentalAngleTex: '90.0^\\circ / 120.0^\\circ',
    polar: false,
    polarityNote: 'Nonpolar (both axial and equatorial subsets cancel in $D_{3h}$)',
    valenceBreakdown:
      '$5 + 5(7) = 40$ valence $e^-$ $\\rightarrow$ $5$ bonding pairs, $0$ lone pairs on $\\mathrm{P}$',
    note: 'Gas-phase $\\mathrm{PCl_5}$ displays two distinct bond environments: shorter equatorial $\\mathrm{P\\text{–}Cl}$ bonds ($202\\text{ pm}$) and longer axial bonds ($214\\text{ pm}$).',
  },
  {
    id: 'sf4',
    formula: 'SF₄',
    formulaTex: '\\mathrm{SF_4}',
    name: 'Sulfur Tetrafluoride',
    vseprId: 'AX4E',
    centralAtom: ATOMS.S,
    outerAtoms: [
      { atom: ATOMS.F, bondOrder: 1 },
      { atom: ATOMS.F, bondOrder: 1 },
      { atom: ATOMS.F, bondOrder: 1 },
      { atom: ATOMS.F, bondOrder: 1 },
    ],
    experimentalAngleTex: '101.6^\\circ\\text{ (eq)} / 173.1^\\circ\\text{ (ax)}',
    angleDegrees: 101.6,
    polar: true,
    polarityNote: 'Polar (asymmetric seesaw shape leaves a net dipole away from the lone pair)',
    valenceBreakdown:
      '$6 + 4(7) = 34$ valence $e^-$ $\\rightarrow$ $4$ bonding pairs, $1$ equatorial lone pair on $\\mathrm{S}$',
    note: 'Placing the lone pair in an equatorial site avoids three $90^\\circ$ repulsions; both axial $\\mathrm{F}$ atoms bend slightly away to $173.1^\\circ$.',
  },
  {
    id: 'clf3',
    formula: 'ClF₃',
    formulaTex: '\\mathrm{ClF_3}',
    name: 'Chlorine Trifluoride',
    vseprId: 'AX3E2',
    centralAtom: ATOMS.Cl,
    outerAtoms: [
      { atom: ATOMS.F, bondOrder: 1 },
      { atom: ATOMS.F, bondOrder: 1 },
      { atom: ATOMS.F, bondOrder: 1 },
    ],
    experimentalAngleTex: '87.5^\\circ',
    angleDegrees: 87.5,
    polar: true,
    polarityNote: 'Polar (T-shaped geometry leaves an uncompensated equatorial $\\mathrm{Cl\\text{–}F}$ dipole)',
    valenceBreakdown:
      '$7 + 3(7) = 28$ valence $e^-$ $\\rightarrow$ $3$ bonding pairs, $2$ equatorial lone pairs on $\\mathrm{Cl}$',
    note: 'Two equatorial lone pairs compress the $\\mathrm{F_{ax}\\text{–}Cl\\text{–}F_{eq}}$ bond angle from $90^\\circ$ down to $87.5^\\circ$.',
  },
  {
    id: 'xef2',
    formula: 'XeF₂',
    formulaTex: '\\mathrm{XeF_2}',
    name: 'Xenon Difluoride',
    vseprId: 'AX2E3',
    centralAtom: ATOMS.Xe,
    outerAtoms: [
      { atom: ATOMS.F, bondOrder: 1 },
      { atom: ATOMS.F, bondOrder: 1 },
    ],
    experimentalAngleTex: '180.0^\\circ',
    angleDegrees: 180,
    polar: false,
    polarityNote: 'Nonpolar (three equatorial lone pairs cancel at $120^\\circ$; linear $\\mathrm{Xe\\text{–}F}$ bonds cancel)',
    valenceBreakdown:
      '$8 + 2(7) = 22$ valence $e^-$ $\\rightarrow$ $2$ bonding pairs, $3$ equatorial lone pairs on $\\mathrm{Xe}$',
    note: 'Despite five $sp^3d$ electron domains around xenon, three symmetric equatorial lone pairs yield a strictly linear $D_{\\infty h}$ molecule.',
  },
  {
    id: 'sf6',
    formula: 'SF₆',
    formulaTex: '\\mathrm{SF_6}',
    name: 'Sulfur Hexafluoride',
    vseprId: 'AX6',
    centralAtom: ATOMS.S,
    outerAtoms: [
      { atom: ATOMS.F, bondOrder: 1 },
      { atom: ATOMS.F, bondOrder: 1 },
      { atom: ATOMS.F, bondOrder: 1 },
      { atom: ATOMS.F, bondOrder: 1 },
      { atom: ATOMS.F, bondOrder: 1 },
      { atom: ATOMS.F, bondOrder: 1 },
    ],
    experimentalAngleTex: '90.0^\\circ',
    polar: false,
    polarityNote: 'Nonpolar ($O_h$ octahedral symmetry cancels all six $\\mathrm{S\\text{–}F}$ dipoles)',
    valenceBreakdown:
      '$6 + 6(7) = 48$ valence $e^-$ $\\rightarrow$ $6$ bonding pairs, $0$ lone pairs on $\\mathrm{S}$',
    note: 'High $O_h$ symmetry and six tightly packed fluorine atoms confer exceptional kinetic and chemical inertness.',
  },
  {
    id: 'brf5',
    formula: 'BrF₅',
    formulaTex: '\\mathrm{BrF_5}',
    name: 'Bromine Pentafluoride',
    vseprId: 'AX5E',
    centralAtom: ATOMS.Br,
    outerAtoms: [
      { atom: ATOMS.F, bondOrder: 1 },
      { atom: ATOMS.F, bondOrder: 1 },
      { atom: ATOMS.F, bondOrder: 1 },
      { atom: ATOMS.F, bondOrder: 1 },
      { atom: ATOMS.F, bondOrder: 1 },
    ],
    experimentalAngleTex: '84.8^\\circ',
    angleDegrees: 84.8,
    polar: true,
    polarityNote: 'Polar ($C_{4v}$ square pyramid has an uncancelled apical $\\mathrm{Br\\text{–}F}$ dipole)',
    valenceBreakdown:
      '$7 + 5(7) = 42$ valence $e^-$ $\\rightarrow$ $5$ bonding pairs, $1$ axial lone pair on $\\mathrm{Br}$',
    note: 'The axial lone pair pushes the four basal $\\mathrm{Br\\text{–}F}$ bonds upward, closing the $\\mathrm{F_{ap}\\text{–}Br\\text{–}F_{bas}}$ angle to $84.8^\\circ$.',
  },
  {
    id: 'xef4',
    formula: 'XeF₄',
    formulaTex: '\\mathrm{XeF_4}',
    name: 'Xenon Tetrafluoride',
    vseprId: 'AX4E2',
    centralAtom: ATOMS.Xe,
    outerAtoms: [
      { atom: ATOMS.F, bondOrder: 1 },
      { atom: ATOMS.F, bondOrder: 1 },
      { atom: ATOMS.F, bondOrder: 1 },
      { atom: ATOMS.F, bondOrder: 1 },
    ],
    experimentalAngleTex: '90.0^\\circ',
    angleDegrees: 90,
    polar: false,
    polarityNote: 'Nonpolar ($D_{4h}$ square planar bonds and trans lone pairs cancel completely)',
    valenceBreakdown:
      '$8 + 4(7) = 36$ valence $e^-$ $\\rightarrow$ $4$ bonding pairs, $2$ trans lone pairs on $\\mathrm{Xe}$',
    note: 'The two lone pairs sit $180^\\circ$ apart above and below the molecular plane, leaving a flat square-planar $\\mathrm{XeF_4}$ structure.',
  },
];

export interface AngleControlSpec {
  adjustable: boolean;
  min: number;
  max: number;
  step: number;
  defaultAngle: number;
  angleLabel: string;
  angleLabelTex: string;
  supportsCoulson: boolean;
}

export function getAngleControlSpec(
  vseprId: VseprClassId,
  presetAngle?: number
): AngleControlSpec {
  switch (vseprId) {
    case 'AX2':
      return {
        adjustable: true,
        min: 90,
        max: 180,
        step: 0.5,
        defaultAngle: presetAngle ?? 180,
        angleLabel: 'X-A-X Bond Angle',
        angleLabelTex: '\\theta(\\mathrm{X\\text{–}A\\text{–}X})',
        supportsCoulson: true,
      };
    case 'AX3':
      return {
        adjustable: true,
        min: 92,
        max: 120,
        step: 0.5,
        defaultAngle: presetAngle ?? 120,
        angleLabel: 'X-A-X Pyramidalization Angle',
        angleLabelTex: '\\theta(\\mathrm{X\\text{–}A\\text{–}X})',
        supportsCoulson: true,
      };
    case 'AX2E':
      return {
        adjustable: true,
        min: 90,
        max: 180,
        step: 0.5,
        defaultAngle: presetAngle ?? 119,
        angleLabel: 'X-A-X Bent Angle',
        angleLabelTex: '\\theta(\\mathrm{X\\text{–}A\\text{–}X})',
        supportsCoulson: true,
      };
    case 'AX3E':
      return {
        adjustable: true,
        min: 91,
        max: 120,
        step: 0.5,
        defaultAngle: presetAngle ?? 107,
        angleLabel: 'X-A-X Pyramidal Angle',
        angleLabelTex: '\\theta(\\mathrm{X\\text{–}A\\text{–}X})',
        supportsCoulson: true,
      };
    case 'AX2E2':
      return {
        adjustable: true,
        min: 90,
        max: 180,
        step: 0.5,
        defaultAngle: presetAngle ?? 104.5,
        angleLabel: 'X-A-X Bent Angle',
        angleLabelTex: '\\theta(\\mathrm{X\\text{–}A\\text{–}X})',
        supportsCoulson: true,
      };
    case 'AX4E':
      return {
        adjustable: true,
        min: 84,
        max: 120,
        step: 0.5,
        defaultAngle: presetAngle ?? 101.6,
        angleLabel: 'Equatorial X-A-X Angle',
        angleLabelTex: '\\theta_{\\mathrm{eq}}(\\mathrm{X\\text{–}A\\text{–}X})',
        supportsCoulson: false,
      };
    case 'AX3E2':
      return {
        adjustable: true,
        min: 76,
        max: 100,
        step: 0.5,
        defaultAngle: presetAngle ?? 87.5,
        angleLabel: 'Axial-Equatorial Angle',
        angleLabelTex: '\\theta(\\mathrm{X_{ax}\\text{–}A\\text{–}X_{eq}})',
        supportsCoulson: false,
      };
    case 'AX5E':
      return {
        adjustable: true,
        min: 76,
        max: 96,
        step: 0.5,
        defaultAngle: presetAngle ?? 84.8,
        angleLabel: 'Apical-Basal Angle',
        angleLabelTex: '\\theta(\\mathrm{X_{ap}\\text{–}A\\text{–}X_{bas}})',
        supportsCoulson: false,
      };
    case 'AX4':
      return {
        adjustable: false,
        min: 109.5,
        max: 109.5,
        step: 0.5,
        defaultAngle: 109.5,
        angleLabel: 'Tetrahedral Angle',
        angleLabelTex: '\\theta = 109.5^\\circ',
        supportsCoulson: true,
      };
    case 'AX5':
      return {
        adjustable: false,
        min: 90,
        max: 120,
        step: 0.5,
        defaultAngle: 90,
        angleLabel: 'Axial-Equatorial Angle',
        angleLabelTex: '90^\\circ / 120^\\circ',
        supportsCoulson: false,
      };
    case 'AX2E3':
      return {
        adjustable: false,
        min: 180,
        max: 180,
        step: 0.5,
        defaultAngle: 180,
        angleLabel: 'Linear Angle',
        angleLabelTex: '180^\\circ',
        supportsCoulson: false,
      };
    case 'AX6':
    case 'AX4E2':
    default:
      return {
        adjustable: false,
        min: 90,
        max: 90,
        step: 0.5,
        defaultAngle: 90,
        angleLabel: 'Octahedral / Square Angle',
        angleLabelTex: '90^\\circ',
        supportsCoulson: false,
      };
  }
}

export interface CoulsonMetrics {
  applicable: boolean;
  lambda: number | null;
  sPercent: number | null;
  pPercent: number | null;
  hybridTex: string;
}

export function computeCoulsonHybridization(
  vseprId: VseprClassId,
  angleDeg: number
): CoulsonMetrics {
  const spec = VSEPR_SPECS[vseprId];
  if (spec.stericNumber > 4) {
    return {
      applicable: false,
      lambda: null,
      sPercent: null,
      pPercent: null,
      hybridTex: spec.hybridizationTex,
    };
  }

  const clamped = Math.min(180, Math.max(90, angleDeg));
  const cosTheta = Math.cos((clamped * Math.PI) / 180);
  if (cosTheta >= -1e-4) {
    return {
      applicable: true,
      lambda: Infinity,
      sPercent: 0,
      pPercent: 100,
      hybridTex: 'p\\text{ (pure)}',
    };
  }
  const lambda = -1 / cosTheta;
  const sPct = (1 / (1 + lambda)) * 100;
  const pPct = 100 - sPct;
  const lambdaDisplay = Math.abs(lambda - Math.round(lambda)) < 0.04
    ? String(Math.round(lambda))
    : lambda.toFixed(2);
  const hybridTex = lambdaDisplay === '1' ? 'sp' : `sp^{${lambdaDisplay}}`;

  return {
    applicable: true,
    lambda,
    sPercent: sPct,
    pPercent: pPct,
    hybridTex,
  };
}

export function getBondUnitVectors(
  vseprId: VseprClassId,
  angleDegrees?: number
): Array<[number, number, number]> {
  if (vseprId === 'AX2') {
    if (angleDegrees !== undefined && angleDegrees < 179.9) {
      const half = (angleDegrees * Math.PI) / 360;
      return [
        [-Math.sin(half), -Math.cos(half), 0],
        [Math.sin(half), -Math.cos(half), 0],
      ];
    }
    return [
      [-1, 0, 0],
      [1, 0, 0],
    ];
  }

  if (vseprId === 'AX3') {
    if (angleDegrees !== undefined && angleDegrees < 119.9) {
      const alpha = (angleDegrees * Math.PI) / 180;
      const sinPhi = Math.min(0.99, (2 / Math.sqrt(3)) * Math.sin(alpha / 2));
      const cosPhi = Math.sqrt(1 - sinPhi * sinPhi);
      return [0, 1, 2].map((i) => {
        const a = (i * 2 * Math.PI) / 3;
        return [sinPhi * Math.cos(a), -cosPhi, sinPhi * Math.sin(a)];
      });
    }
    return [0, 1, 2].map((i) => {
      const a = (i * 2 * Math.PI) / 3 + Math.PI / 6;
      return [Math.cos(a), Math.sin(a), 0];
    });
  }

  if (vseprId === 'AX2E') {
    const half = (((angleDegrees ?? 119) * Math.PI) / 180) / 2;
    return [
      [-Math.sin(half), -Math.cos(half), 0],
      [Math.sin(half), -Math.cos(half), 0],
    ];
  }

  if (vseprId === 'AX4') {
    const s = 1 / Math.sqrt(3);
    return [
      [s, s, s],
      [s, -s, -s],
      [-s, s, -s],
      [-s, -s, s],
    ];
  }

  if (vseprId === 'AX3E') {
    const alpha = ((angleDegrees ?? 107) * Math.PI) / 180;
    const sinPhi = Math.min(0.99, (2 / Math.sqrt(3)) * Math.sin(alpha / 2));
    const cosPhi = Math.sqrt(1 - sinPhi * sinPhi);
    return [0, 1, 2].map((i) => {
      const a = (i * 2 * Math.PI) / 3;
      return [sinPhi * Math.cos(a), -cosPhi, sinPhi * Math.sin(a)];
    });
  }

  if (vseprId === 'AX2E2') {
    const half = (((angleDegrees ?? 104.5) * Math.PI) / 180) / 2;
    return [
      [-Math.sin(half), -Math.cos(half), 0],
      [Math.sin(half), -Math.cos(half), 0],
    ];
  }

  if (vseprId === 'AX5') {
    return [
      [0, 1, 0],
      [0, -1, 0],
      [1, 0, 0],
      [-0.5, 0, Math.sqrt(3) * 0.5],
      [-0.5, 0, -Math.sqrt(3) * 0.5],
    ];
  }

  if (vseprId === 'AX4E') {
    const eqHalf = (((angleDegrees ?? 101.6) * Math.PI) / 180) / 2;
    const axTilt = (3.45 * Math.PI) / 180;
    return [
      [0, Math.cos(axTilt), -Math.sin(axTilt)],
      [0, -Math.cos(axTilt), -Math.sin(axTilt)],
      [Math.sin(eqHalf), 0, -Math.cos(eqHalf)],
      [-Math.sin(eqHalf), 0, -Math.cos(eqHalf)],
    ];
  }

  if (vseprId === 'AX3E2') {
    const axAngle = ((angleDegrees ?? 87.5) * Math.PI) / 180;
    return [
      [0, 0, -1],
      [0, Math.sin(axAngle), -Math.cos(axAngle)],
      [0, -Math.sin(axAngle), -Math.cos(axAngle)],
    ];
  }

  if (vseprId === 'AX2E3') {
    return [
      [0, 1, 0],
      [0, -1, 0],
    ];
  }

  if (vseprId === 'AX6') {
    return [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1],
    ];
  }

  if (vseprId === 'AX5E') {
    const angle = ((angleDegrees ?? 84.8) * Math.PI) / 180;
    const basY = Math.cos(angle);
    const basR = Math.sin(angle);
    return [
      [0, 1, 0],
      [basR, basY, 0],
      [0, basY, basR],
      [-basR, basY, 0],
      [0, basY, -basR],
    ];
  }

  // AX4E2
  return [
    [1, 0, 0],
    [0, 0, 1],
    [-1, 0, 0],
    [0, 0, -1],
  ];
}

export function computeNetDipoleVector(
  vseprId: VseprClassId,
  centralAtom: AtomAppearance,
  outerAtoms: Array<{ atom: AtomAppearance }>,
  angleDegrees?: number
): {
  netVector: [number, number, number];
  netMagnitude: number;
  bondTerms: Array<{
    atom: AtomAppearance;
    deltaChi: number;
    unitVec: [number, number, number];
  }>;
} {
  const unitVectors = getBondUnitVectors(vseprId, angleDegrees);
  let sx = 0;
  let sy = 0;
  let sz = 0;
  const bondTerms = unitVectors.map((u, idx) => {
    const atom = outerAtoms[idx]?.atom ?? ATOMS.F;
    const deltaChi = atom.electronegativity - centralAtom.electronegativity;
    sx += deltaChi * u[0];
    sy += deltaChi * u[1];
    sz += deltaChi * u[2];
    return { atom, deltaChi, unitVec: u };
  });
  const mag = Math.sqrt(sx * sx + sy * sy + sz * sz);
  return {
    netVector: [sx, sy, sz],
    netMagnitude: mag < 1e-4 ? 0 : mag,
    bondTerms,
  };
}
