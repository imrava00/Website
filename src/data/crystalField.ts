export type CftGeometryId =
  | 'octahedral'
  | 'tetrahedral'
  | 'square-planar'
  | 'tetragonal-elongated';

export type SpinPreference = 'auto' | 'high-spin' | 'low-spin';

export interface MetalIonSpec {
  id: string;
  formulaTex: string;
  label: string;
  series: '3d' | '4d' | '5d';
  dCount: number;
  gFactorCmInv: number; // Jorgensen g-factor (10^3 cm^-1 * 1000 -> cm^-1)
  pairingEnergyCmInv: number; // Mean pairing energy P in cm^-1
  note: string;
}

export interface LigandSpec {
  id: string;
  formulaTex: string;
  label: string;
  fFactor: number; // Jorgensen f-factor relative to H2O = 1.00
  fieldClass: 'Weak-Field (π-Donor)' | 'Intermediate' | 'Strong-Field (π-Acceptor)';
}

export interface OrbitalLevelDef {
  id: string;
  label: string;
  symmetryGroup: string;
  energyUnitsDeltaO: number; // in units of Delta_o (relative to barycenter 0)
  subIndex: number; // horizontal offset index when degenerate
  groupSize: number;
}

export interface CftBenchmark {
  id: string;
  formulaTex: string;
  label: string;
  geometry: CftGeometryId;
  metalId: string;
  ligandId: string;
  spinPreference: SpinPreference;
}

export const CFT_GEOMETRIES: Array<{
  id: CftGeometryId;
  name: string;
  pointGroupTex: string;
  cn: number;
  description: string;
}> = [
  {
    id: 'octahedral',
    name: 'Octahedral',
    pointGroupTex: 'O_h',
    cn: 6,
    description:
      'Six ligands along $\\pm x, \\pm y, \\pm z$ strongly destabilize $e_g$ ($d_{z^2}, d_{x^2-y^2}$) above nonbonding/$\\pi$-interacting $t_{2g}$ ($d_{xy}, d_{xz}, d_{yz}$).',
  },
  {
    id: 'tetrahedral',
    name: 'Tetrahedral',
    pointGroupTex: 'T_d',
    cn: 4,
    description:
      'Four ligands avoid direct head-on orbital overlap, inverting the splitting ($e$ below $t_2$) with $\\Delta_t \\approx \\dfrac{4}{9}\\Delta_o$, keeping tetrahedral complexes high-spin.',
  },
  {
    id: 'square-planar',
    name: 'Square Planar',
    pointGroupTex: 'D_{4h}',
    cn: 4,
    description:
      'Removing axial $z$-ligands stabilizes $d_{z^2}, d_{xz}, d_{yz}$ and raises $d_{x^2-y^2}$ steeply ($+1.23\\,\\Delta_o$), strongly favoring low-spin $d^8$ complexes.',
  },
  {
    id: 'tetragonal-elongated',
    name: 'Jahn–Teller Elongated',
    pointGroupTex: 'D_{4h}',
    cn: 6,
    description:
      'Axial $z$-elongation lifts $e_g$ and $t_{2g}$ degeneracies, stabilizing $d_{z^2}$ below $d_{x^2-y^2}$ for electronically degenerate $d^4$ (HS) and $d^9$ ions.',
  },
];

export const CFT_METALS: MetalIonSpec[] = [
  {
    id: 'ti3',
    formulaTex: '\\mathrm{Ti^{3+}}',
    label: 'Ti³⁺ (3d¹)',
    series: '3d',
    dCount: 1,
    gFactorCmInv: 20300,
    pairingEnergyCmInv: 18500,
    note: 'Single $d^1$ electron gives $[\\mathrm{Ti(H_2O)_6}]^{3+}$ a purple $d$–$d$ absorption near $20{,}300\\,\\mathrm{cm^{-1}}$ ($\\approx 493\\,\\mathrm{nm}$).',
  },
  {
    id: 'v3',
    formulaTex: '\\mathrm{V^{3+}}',
    label: 'V³⁺ (3d²)',
    series: '3d',
    dCount: 2,
    gFactorCmInv: 18600,
    pairingEnergyCmInv: 21000,
    note: 'Two parallel electrons occupy $t_{2g}$ with $-0.80\\,\\Delta_o$ stabilization in octahedral geometry.',
  },
  {
    id: 'cr3',
    formulaTex: '\\mathrm{Cr^{3+}}',
    label: 'Cr³⁺ (3d³)',
    series: '3d',
    dCount: 3,
    gFactorCmInv: 17400,
    pairingEnergyCmInv: 23500,
    note: 'Half-filled $t_{2g}^3$ shell ($-1.20\\,\\Delta_o$ CFSE) confers classic kinetic inertness to ligand substitution.',
  },
  {
    id: 'cr2',
    formulaTex: '\\mathrm{Cr^{2+}}',
    label: 'Cr²⁺ (3d⁴)',
    series: '3d',
    dCount: 4,
    gFactorCmInv: 14100,
    pairingEnergyCmInv: 20400,
    note: 'High-spin $d^4$ ($t_{2g}^3 e_g^1$) exhibits pronounced Jahn–Teller axial elongation.',
  },
  {
    id: 'mn2',
    formulaTex: '\\mathrm{Mn^{2+}}',
    label: 'Mn²⁺ (3d⁵)',
    series: '3d',
    dCount: 5,
    gFactorCmInv: 8500,
    pairingEnergyCmInv: 25500,
    note: 'Very high pairing energy ($25{,}500\\,\\mathrm{cm^{-1}}$) keeps $\\mathrm{Mn^{2+}}$ high-spin ($t_{2g}^3 e_g^2$, $0$ CFSE) with nearly all common ligands.',
  },
  {
    id: 'fe3',
    formulaTex: '\\mathrm{Fe^{3+}}',
    label: 'Fe³⁺ (3d⁵)',
    series: '3d',
    dCount: 5,
    gFactorCmInv: 14000,
    pairingEnergyCmInv: 29800,
    note: 'Higher $+3$ charge raises both $\\Delta_o$ and pairing energy; weak/aqua ligands stay high-spin ($S = 5/2$), while $\\mathrm{CN^-}$ forces low-spin ($S = 1/2$).',
  },
  {
    id: 'fe2',
    formulaTex: '\\mathrm{Fe^{2+}}',
    label: 'Fe²⁺ (3d⁶)',
    series: '3d',
    dCount: 6,
    gFactorCmInv: 10000,
    pairingEnergyCmInv: 17600,
    note: 'Classic spin-crossover case: $[\\mathrm{Fe(H_2O)_6}]^{2+}$ is high-spin ($4$ unpaired $e^-$), whereas $[\\mathrm{Fe(CN)_6}]^{4-}$ is low-spin diamagnetic.',
  },
  {
    id: 'co3',
    formulaTex: '\\mathrm{Co^{3+}}',
    label: 'Co³⁺ (3d⁶)',
    series: '3d',
    dCount: 6,
    gFactorCmInv: 18200,
    pairingEnergyCmInv: 19000,
    note: 'High $+3$ charge yields large $\\Delta_o$, so $\\mathrm{Co^{3+}}$ is low-spin diamagnetic with $\\mathrm{NH_3}$ and $\\mathrm{H_2O}$, and high-spin only with weak $\\mathrm{F^-}$.',
  },
  {
    id: 'co2',
    formulaTex: '\\mathrm{Co^{2+}}',
    label: 'Co²⁺ (3d⁷)',
    series: '3d',
    dCount: 7,
    gFactorCmInv: 9300,
    pairingEnergyCmInv: 22500,
    note: 'Favors high-spin octahedral (pink) or tetrahedral (deep blue $[\\mathrm{CoCl_4}]^{2-}$) due to small CFSE difference.',
  },
  {
    id: 'ni2',
    formulaTex: '\\mathrm{Ni^{2+}}',
    label: 'Ni²⁺ (3d⁸)',
    series: '3d',
    dCount: 8,
    gFactorCmInv: 8900,
    pairingEnergyCmInv: 21000,
    note: 'Octahedral $d^8$ ($t_{2g}^6 e_g^2$) has high CFSE ($-1.20\\,\\Delta_o$); strong-field $\\mathrm{CN^-}$ switches $\\mathrm{Ni^{2+}}$ to square-planar diamagnetic $[\\mathrm{Ni(CN)_4}]^{2-}$.',
  },
  {
    id: 'cu2',
    formulaTex: '\\mathrm{Cu^{2+}}',
    label: 'Cu²⁺ (3d⁹)',
    series: '3d',
    dCount: 9,
    gFactorCmInv: 12000,
    pairingEnergyCmInv: 22000,
    note: 'Asymmetric $e_g^3$ occupancy makes $\\mathrm{Cu^{2+}}$ complexes undergo strong Jahn–Teller axial elongation.',
  },
  {
    id: 'pt2',
    formulaTex: '\\mathrm{Pt^{2+}}',
    label: 'Pt²⁺ (5d⁸)',
    series: '5d',
    dCount: 8,
    gFactorCmInv: 24500,
    pairingEnergyCmInv: 15000,
    note: '$5d$ orbitals exhibit massive splitting ($\\Delta > P$) and low pairing energy, making $\\mathrm{Pt^{2+}}$ complexes uniformly square-planar and diamagnetic.',
  },
];

export const SPECTROCHEMICAL_LIGANDS: LigandSpec[] = [
  { id: 'i', formulaTex: '\\mathrm{I^-}', label: 'I⁻', fFactor: 0.72, fieldClass: 'Weak-Field (π-Donor)' },
  { id: 'br', formulaTex: '\\mathrm{Br^-}', label: 'Br⁻', fFactor: 0.76, fieldClass: 'Weak-Field (π-Donor)' },
  { id: 'cl', formulaTex: '\\mathrm{Cl^-}', label: 'Cl⁻', fFactor: 0.80, fieldClass: 'Weak-Field (π-Donor)' },
  { id: 'f', formulaTex: '\\mathrm{F^-}', label: 'F⁻', fFactor: 0.90, fieldClass: 'Weak-Field (π-Donor)' },
  { id: 'h2o', formulaTex: '\\mathrm{H_2O}', label: 'H₂O', fFactor: 1.00, fieldClass: 'Intermediate' },
  { id: 'nh3', formulaTex: '\\mathrm{NH_3}', label: 'NH₃', fFactor: 1.25, fieldClass: 'Intermediate' },
  { id: 'en', formulaTex: '\\mathrm{en}', label: 'en', fFactor: 1.28, fieldClass: 'Intermediate' },
  { id: 'bpy', formulaTex: '\\mathrm{bpy}', label: 'bpy', fFactor: 1.45, fieldClass: 'Strong-Field (π-Acceptor)' },
  { id: 'cn', formulaTex: '\\mathrm{CN^-}', label: 'CN⁻', fFactor: 1.70, fieldClass: 'Strong-Field (π-Acceptor)' },
  { id: 'co', formulaTex: '\\mathrm{CO}', label: 'CO', fFactor: 1.95, fieldClass: 'Strong-Field (π-Acceptor)' },
];

// Experimental octahedral Δ_o values (cm^-1) from spectroscopic data (Huheey, Housecroft & Sharpe, Miessler-Tarr)
// Accounts for π-backbonding stabilization in low-valent CN⁻ / bpy / CO complexes where Jorgensen's σ-only f·g underestimates Δ_o.
const EXPERIMENTAL_DELTA_O: Record<string, number> = {
  'ti3:h2o': 20300,
  'v3:h2o': 17850,
  'cr3:cl': 13700,
  'cr3:f': 15200,
  'cr3:h2o': 17400,
  'cr3:nh3': 21550,
  'cr3:en': 21900,
  'cr3:cn': 26600,
  'cr2:h2o': 14000,
  'mn2:h2o': 8500,
  'mn2:en': 10100,
  'mn2:cn': 30000,
  'fe3:f': 14000,
  'fe3:h2o': 14300,
  'fe3:cn': 35000,
  'fe2:h2o': 10400,
  'fe2:nh3': 13000,
  'fe2:en': 14800,
  'fe2:bpy': 19500,
  'fe2:cn': 33000,
  'fe2:co': 36000,
  'co3:f': 13100,
  'co3:h2o': 20760,
  'co3:nh3': 22900,
  'co3:en': 23200,
  'co3:cn': 33500,
  'co2:cl': 7425,
  'co2:h2o': 9300,
  'co2:nh3': 10200,
  'co2:cn': 24000,
  'ni2:br': 7000,
  'ni2:cl': 7200,
  'ni2:f': 7300,
  'ni2:h2o': 8500,
  'ni2:nh3': 10800,
  'ni2:en': 11500,
  'ni2:bpy': 12650,
  'cu2:h2o': 12600,
  'cu2:nh3': 15100,
  'pt2:cl': 24500,
  'pt2:nh3': 31000,
  'pt2:cn': 43000,
};

export const CFT_BENCHMARKS: CftBenchmark[] = [
  {
    id: 'fe-h2o',
    formulaTex: '[\\mathrm{Fe(H_2O)_6}]^{2+}',
    label: '[Fe(H₂O)₆]²⁺ (HS)',
    geometry: 'octahedral',
    metalId: 'fe2',
    ligandId: 'h2o',
    spinPreference: 'auto',
  },
  {
    id: 'fe-cn',
    formulaTex: '[\\mathrm{Fe(CN)_6}]^{4-}',
    label: '[Fe(CN)₆]⁴⁻ (LS)',
    geometry: 'octahedral',
    metalId: 'fe2',
    ligandId: 'cn',
    spinPreference: 'auto',
  },
  {
    id: 'co-nh3',
    formulaTex: '[\\mathrm{Co(NH_3)_6}]^{3+}',
    label: '[Co(NH₃)₆]³⁺ (LS)',
    geometry: 'octahedral',
    metalId: 'co3',
    ligandId: 'nh3',
    spinPreference: 'auto',
  },
  {
    id: 'co-f',
    formulaTex: '[\\mathrm{CoF_6}]^{3-}',
    label: '[CoF₆]³⁻ (HS)',
    geometry: 'octahedral',
    metalId: 'co3',
    ligandId: 'f',
    spinPreference: 'auto',
  },
  {
    id: 'co-cl4',
    formulaTex: '[\\mathrm{CoCl_4}]^{2-}',
    label: '[CoCl₄]²⁻ (Td)',
    geometry: 'tetrahedral',
    metalId: 'co2',
    ligandId: 'cl',
    spinPreference: 'auto',
  },
  {
    id: 'pt-cl4',
    formulaTex: '[\\mathrm{PtCl_4}]^{2-}',
    label: '[PtCl₄]²⁻ (Sq. Pl.)',
    geometry: 'square-planar',
    metalId: 'pt2',
    ligandId: 'cl',
    spinPreference: 'auto',
  },
  {
    id: 'cu-h2o',
    formulaTex: '[\\mathrm{Cu(H_2O)_6}]^{2+}',
    label: '[Cu(H₂O)₆]²⁺ (J–T)',
    geometry: 'tetragonal-elongated',
    metalId: 'cu2',
    ligandId: 'h2o',
    spinPreference: 'auto',
  },
  {
    id: 'cr-h2o',
    formulaTex: '[\\mathrm{Cr(H_2O)_6}]^{3+}',
    label: '[Cr(H₂O)₆]³⁺',
    geometry: 'octahedral',
    metalId: 'cr3',
    ligandId: 'h2o',
    spinPreference: 'auto',
  },
];

export function getGeometryLevels(geometry: CftGeometryId): OrbitalLevelDef[] {
  if (geometry === 'octahedral') {
    return [
      { id: 'dxy', label: 'd_xy', symmetryGroup: 't₂g', energyUnitsDeltaO: -0.4, subIndex: 0, groupSize: 3 },
      { id: 'dxz', label: 'd_xz', symmetryGroup: 't₂g', energyUnitsDeltaO: -0.4, subIndex: 1, groupSize: 3 },
      { id: 'dyz', label: 'd_yz', symmetryGroup: 't₂g', energyUnitsDeltaO: -0.4, subIndex: 2, groupSize: 3 },
      { id: 'dz2', label: 'd_z²', symmetryGroup: 'e_g', energyUnitsDeltaO: 0.6, subIndex: 0, groupSize: 2 },
      { id: 'dx2y2', label: 'd_x²−y²', symmetryGroup: 'e_g', energyUnitsDeltaO: 0.6, subIndex: 1, groupSize: 2 },
    ];
  }
  if (geometry === 'tetrahedral') {
    // Delta_t = 4/9 Delta_o (~0.444 Delta_o); e at -0.6 Delta_t = -0.267 Delta_o, t2 at +0.4 Delta_t = +0.178 Delta_o
    const scale = 4 / 9;
    return [
      { id: 'dz2', label: 'd_z²', symmetryGroup: 'e', energyUnitsDeltaO: -0.6 * scale, subIndex: 0, groupSize: 2 },
      { id: 'dx2y2', label: 'd_x²−y²', symmetryGroup: 'e', energyUnitsDeltaO: -0.6 * scale, subIndex: 1, groupSize: 2 },
      { id: 'dxy', label: 'd_xy', symmetryGroup: 't₂', energyUnitsDeltaO: 0.4 * scale, subIndex: 0, groupSize: 3 },
      { id: 'dxz', label: 'd_xz', symmetryGroup: 't₂', energyUnitsDeltaO: 0.4 * scale, subIndex: 1, groupSize: 3 },
      { id: 'dyz', label: 'd_yz', symmetryGroup: 't₂', energyUnitsDeltaO: 0.4 * scale, subIndex: 2, groupSize: 3 },
    ];
  }
  if (geometry === 'square-planar') {
    return [
      { id: 'dxz', label: 'd_xz', symmetryGroup: 'e_g', energyUnitsDeltaO: -0.514, subIndex: 0, groupSize: 2 },
      { id: 'dyz', label: 'd_yz', symmetryGroup: 'e_g', energyUnitsDeltaO: -0.514, subIndex: 1, groupSize: 2 },
      { id: 'dz2', label: 'd_z²', symmetryGroup: 'a₁g', energyUnitsDeltaO: -0.428, subIndex: 0, groupSize: 1 },
      { id: 'dxy', label: 'd_xy', symmetryGroup: 'b₂g', energyUnitsDeltaO: 0.228, subIndex: 0, groupSize: 1 },
      { id: 'dx2y2', label: 'd_x²−y²', symmetryGroup: 'b₁g', energyUnitsDeltaO: 1.228, subIndex: 0, groupSize: 1 },
    ];
  }
  // tetragonal-elongated (Jahn-Teller z-elongation)
  return [
    { id: 'dxz', label: 'd_xz', symmetryGroup: 'e_g', energyUnitsDeltaO: -0.45, subIndex: 0, groupSize: 2 },
    { id: 'dyz', label: 'd_yz', symmetryGroup: 'e_g', energyUnitsDeltaO: -0.45, subIndex: 1, groupSize: 2 },
    { id: 'dxy', label: 'd_xy', symmetryGroup: 'b₂g', energyUnitsDeltaO: -0.30, subIndex: 0, groupSize: 1 },
    { id: 'dz2', label: 'd_z²', symmetryGroup: 'a₁g', energyUnitsDeltaO: 0.45, subIndex: 0, groupSize: 1 },
    { id: 'dx2y2', label: 'd_x²−y²', symmetryGroup: 'b₁g', energyUnitsDeltaO: 0.75, subIndex: 0, groupSize: 1 },
  ];
}

export interface OrbitalOccupancy {
  orbital: OrbitalLevelDef;
  electrons: number; // 0, 1, or 2
}

export type JahnTellerStatus = 'strong' | 'weak' | 'none' | 'distorted';

export interface CrystalFieldResult {
  deltaOCmInv: number;
  effectiveSplitCmInv: number; // Delta_o or Delta_t
  splitLabel: string;
  splitTex: string;
  deltaKjMol: number;
  deltaEv: number;
  lambdaNm: number;
  absorbedColorName: string;
  solutionColorNote: string;
  swatchHex: string;
  selectionRuleNote: string;
  pairingEnergyCmInv: number;
  spinCrossoverApplicable: boolean;
  effectiveSpinState: 'high-spin' | 'low-spin' | 'unique';
  occupancies: OrbitalOccupancy[];
  configText: string;
  configTex: string;
  unpairedCount: number;
  spinTotalS: number;
  muEffBohr: number;
  cfseDeltaO: number;
  cfseKjMol: number;
  extraPairedCount: number;
  jahnTellerStatus: JahnTellerStatus;
  jahnTellerLabel: string;
  jahnTellerNote: string;
}

function estimateSolutionColor(lambdaNm: number): {
  absorbed: string;
  solution: string;
  swatchHex: string;
} {
  if (lambdaNm < 400) {
    return { absorbed: 'Ultraviolet (<400 nm)', solution: 'Colorless / Pale Yellow', swatchHex: '#fef9c3' };
  }
  if (lambdaNm < 450) {
    return { absorbed: 'Violet (400–450 nm)', solution: 'Yellow-Amber', swatchHex: '#fbbf24' };
  }
  if (lambdaNm < 490) {
    return { absorbed: 'Blue (450–490 nm)', solution: 'Orange-Red', swatchHex: '#f97316' };
  }
  if (lambdaNm < 560) {
    return { absorbed: 'Green (490–560 nm)', solution: 'Purple-Magenta', swatchHex: '#a855f7' };
  }
  if (lambdaNm < 600) {
    return { absorbed: 'Yellow (560–600 nm)', solution: 'Violet-Blue', swatchHex: '#4f46e5' };
  }
  if (lambdaNm < 750) {
    return { absorbed: 'Red-Orange (600–750 nm)', solution: 'Blue-Green', swatchHex: '#06b6d4' };
  }
  return { absorbed: 'Near-IR (>750 nm)', solution: 'Pale Blue / Colorless', swatchHex: '#e0f2fe' };
}

export function computeCrystalFieldState(
  geometry: CftGeometryId,
  metal: MetalIonSpec,
  ligand: LigandSpec,
  spinPreference: SpinPreference
): CrystalFieldResult {
  const levels = getGeometryLevels(geometry);
  const expKey = `${metal.id}:${ligand.id}`;
  // Fallback uses Jorgensen f·g, enhanced for π-backbonding when strong π-acceptors pair with d5–d9 metals
  const piBoost =
    (ligand.id === 'cn' || ligand.id === 'co') && metal.dCount >= 5
      ? 1.55
      : ligand.id === 'bpy' && metal.dCount >= 5
        ? 1.32
        : 1.0;
  const deltaOCmInv =
    EXPERIMENTAL_DELTA_O[expKey] ?? Math.round(metal.gFactorCmInv * ligand.fFactor * piBoost);
  const effectiveSplitCmInv =
    geometry === 'tetrahedral' ? Math.round((4 / 9) * deltaOCmInv) : deltaOCmInv;
  const splitLabel =
    geometry === 'tetrahedral'
      ? 'Δ_t'
      : geometry === 'square-planar'
        ? 'Δ_sp'
        : 'Δ_o';
  const splitTex =
    geometry === 'tetrahedral'
      ? '\\Delta_t'
      : geometry === 'square-planar'
        ? '\\Delta_{\\mathrm{sp}}'
        : '\\Delta_o';

  const gapForWavelength =
    geometry === 'square-planar' ? Math.round(deltaOCmInv * 1.2) : effectiveSplitCmInv;
  const lambdaNm = Math.round(1e7 / Math.max(1000, gapForWavelength));
  const colorEst = estimateSolutionColor(lambdaNm);

  const dCount = metal.dCount;
  const pairingCmInv = metal.pairingEnergyCmInv;

  // Spin crossover applies classically to Oh d4..d7 (or we let tetrahedral always be high-spin)
  const spinCrossoverApplicable =
    geometry === 'octahedral' && dCount >= 4 && dCount <= 7;

  let effectiveSpin: 'high-spin' | 'low-spin' | 'unique' = 'unique';
  if (spinCrossoverApplicable) {
    if (spinPreference === 'auto') {
      effectiveSpin = deltaOCmInv > pairingCmInv ? 'low-spin' : 'high-spin';
    } else {
      effectiveSpin = spinPreference;
    }
  } else if (geometry === 'tetrahedral') {
    effectiveSpin = 'high-spin';
  } else if (geometry === 'square-planar') {
    effectiveSpin = 'low-spin';
  } else if (geometry === 'tetragonal-elongated' && dCount >= 4 && dCount <= 7) {
    effectiveSpin =
      spinPreference === 'auto'
        ? deltaOCmInv > pairingCmInv
          ? 'low-spin'
          : 'high-spin'
        : spinPreference;
  }

  // Group orbitals by energy level (within 0.005)
  const counts = new Array(levels.length).fill(0) as number[];
  const freeIonPairs = Math.max(0, dCount - 5);

  if (effectiveSpin === 'low-spin') {
    // Fill lowest-energy groups completely (Hund's rule within degenerate subshell) before moving up
    let rem = dCount;
    let idx = 0;
    while (idx < levels.length && rem > 0) {
      const e = levels[idx].energyUnitsDeltaO;
      const groupIndices: number[] = [];
      while (idx < levels.length && Math.abs(levels[idx].energyUnitsDeltaO - e) < 0.005) {
        groupIndices.push(idx);
        idx++;
      }
      // First pass: 1 e- per orbital in subshell
      for (const gi of groupIndices) {
        if (rem > 0) {
          counts[gi] += 1;
          rem--;
        }
      }
      // Second pass: pair within same subshell
      for (const gi of groupIndices) {
        if (rem > 0) {
          counts[gi] += 1;
          rem--;
        }
      }
    }
  } else {
    // High-spin: Hund's rule across all orbitals first unless splitting > pairing (tetrahedral / unique always single-fill first)
    let rem = dCount;
    for (let pass = 0; pass < 2; pass++) {
      for (let i = 0; i < levels.length; i++) {
        if (rem > 0 && counts[i] === pass) {
          counts[i] += 1;
          rem--;
        }
      }
    }
  }

  const occupancies: OrbitalOccupancy[] = levels.map((orb, i) => ({
    orbital: orb,
    electrons: counts[i],
  }));

  const unpairedCount = counts.filter((c) => c === 1).length;
  const totalPairs = counts.filter((c) => c === 2).length;
  const extraPairedCount = Math.max(0, totalPairs - freeIonPairs);
  const spinTotalS = unpairedCount * 0.5;
  const muEffBohr = Math.sqrt(unpairedCount * (unpairedCount + 2));

  // CFSE relative to spherical field (negative = stabilizing)
  const cfseDeltaO = occupancies.reduce(
    (sum, occ) => sum + occ.electrons * occ.orbital.energyUnitsDeltaO,
    0
  );
  const cfseCmInv = cfseDeltaO * deltaOCmInv + extraPairedCount * pairingCmInv;
  const cfseKjMol = cfseCmInv * 0.0119627;

  // Build readable configuration string grouped by symmetryGroup
  const groupTotals: Array<{ sym: string; n: number }> = [];
  occupancies.forEach((occ) => {
    const prev = groupTotals[groupTotals.length - 1];
    if (prev && prev.sym === occ.orbital.symmetryGroup) {
      prev.n += occ.electrons;
    } else {
      groupTotals.push({ sym: occ.orbital.symmetryGroup, n: occ.electrons });
    }
  });
  const symToTex = (sym: string): string => {
    if (sym === 't₂g') return 't_{2g}';
    if (sym === 'e_g') return 'e_g';
    if (sym === 't₂') return 't_2';
    if (sym === 'e') return 'e';
    if (sym === 'a₁g') return 'a_{1g}';
    if (sym === 'b₁g') return 'b_{1g}';
    if (sym === 'b₂g') return 'b_{2g}';
    return sym;
  };

  const configText = groupTotals
    .filter((g) => g.n > 0)
    .map((g) => `${g.sym}^${g.n}`)
    .join(' ');
  const configTex = groupTotals
    .filter((g) => g.n > 0)
    .map((g) => `${symToTex(g.sym)}^{${g.n}}`)
    .join('\\,');

  // Jahn-Teller evaluation across geometries
  let jahnTellerStatus: JahnTellerStatus = 'none';
  let jahnTellerLabel = 'No Jahn–Teller Distortion';
  let jahnTellerNote = 'Orbitally non-degenerate ground state with symmetric subshell occupancy.';

  const isOhStrongJT =
    (dCount === 4 && effectiveSpin === 'high-spin') ||
    (dCount === 7 && effectiveSpin === 'low-spin') ||
    dCount === 9;
  const isOhWeakJT =
    dCount === 1 ||
    dCount === 2 ||
    (dCount === 4 && effectiveSpin === 'low-spin') ||
    (dCount === 5 && effectiveSpin === 'low-spin') ||
    (dCount === 6 && effectiveSpin === 'high-spin') ||
    (dCount === 7 && effectiveSpin === 'high-spin');

  if (geometry === 'octahedral') {
    if (isOhStrongJT) {
      jahnTellerStatus = 'strong';
      jahnTellerLabel = 'Strong Jahn–Teller Distortion';
      jahnTellerNote =
        'Asymmetric $e_g$ occupancy ($e_g^1$ or $e_g^3$) breaks octahedral symmetry strongly, elongating the axial $z$-bonds ($O_h \\to D_{4h}$).';
    } else if (isOhWeakJT) {
      jahnTellerStatus = 'weak';
      jahnTellerLabel = 'Weak Jahn–Teller Distortion';
      jahnTellerNote =
        'Asymmetric $t_{2g}$ occupancy creates mild orbital degeneracy, producing only a subtle distortion because $t_{2g}$ lobes point between ligands.';
    } else {
      jahnTellerStatus = 'none';
      jahnTellerLabel = 'No Jahn–Teller Distortion';
      jahnTellerNote =
        'Both $t_{2g}$ and $e_g$ subshells are symmetrically occupied (orbitally non-degenerate $A$-type ground term), preserving regular $O_h$ symmetry.';
    }
  } else if (geometry === 'tetrahedral') {
    if (dCount === 3 || dCount === 4 || dCount === 8 || dCount === 9) {
      jahnTellerStatus = 'strong';
      jahnTellerLabel = 'Jahn–Teller Active ($T_d \\to D_{2d}$)';
      jahnTellerNote =
        'Asymmetric occupancy of the higher-energy $t_2$ orbitals drives tetrahedral flattening or elongation toward $D_{2d}$ symmetry.';
    } else if (dCount === 1 || dCount === 6) {
      jahnTellerStatus = 'weak';
      jahnTellerLabel = 'Weak Jahn–Teller Distortion';
      jahnTellerNote =
        'Asymmetric $e$ occupancy ($e^1$ or $e^3$) produces a weak distortion because $e$ orbitals do not point directly at tetrahedral ligands.';
    } else {
      jahnTellerStatus = 'none';
      jahnTellerLabel = 'No Jahn–Teller Distortion';
      jahnTellerNote =
        'Both $e$ and $t_2$ subshells are symmetrically filled ($e^2 t_2^0$, $e^2 t_2^3$, or $e^4 t_2^3$), preserving regular $T_d$ symmetry.';
    }
  } else if (geometry === 'tetragonal-elongated') {
    if (isOhStrongJT) {
      jahnTellerStatus = 'distorted';
      jahnTellerLabel = 'Distorted & Stabilized ($D_{4h}$)';
      jahnTellerNote =
        'Axial $z$-elongation relieves the strong $e_g$ degeneracy of $O_h$ ($d_{z^2}$ drops below $d_{x^2-y^2}$), yielding net Jahn–Teller stabilization.';
    } else if (isOhWeakJT) {
      jahnTellerStatus = 'distorted';
      jahnTellerLabel = 'Elongated $D_{4h}$ (Weak $O_h$ JT Driving Force)';
      jahnTellerNote =
        'Removes minor $t_{2g}$ degeneracy ($d_{xz}, d_{yz}$ below $d_{xy}$), though real complexes of this configuration show only slight distortion.';
    } else {
      jahnTellerStatus = 'none';
      jahnTellerLabel = 'No Electronic JT Driving Force in $O_h$';
      jahnTellerNote =
        'Symmetric $t_{2g}/e_g$ occupancy gains zero net electronic stabilization from $O_h \\to D_{4h}$ elongation unless forced by unequal ligands.';
    }
  } else if (geometry === 'square-planar') {
    if (dCount === 5 || dCount === 7) {
      jahnTellerStatus = 'weak';
      jahnTellerLabel = 'Residual $e_g$ Asymmetry ($D_{4h}$)';
      jahnTellerNote =
        'Odd-electron count leaves degenerate $e_g$ ($d_{xz}, d_{yz}$) unevenly occupied; most stable square-planar species are low-spin $d^8$.';
    } else {
      jahnTellerStatus = 'none';
      jahnTellerLabel = 'Non-Degenerate Ground State ($D_{4h}$)';
      jahnTellerNote =
        'Complete loss of axial ligands creates a large $b_{1g}$ ($d_{x^2-y^2}$) gap that strongly stabilizes low-spin $d^8$ without degeneracy.';
    }
  }

  const selectionRuleNote =
    effectiveSpin === 'high-spin' && dCount === 5
      ? 'Spin- and Laporte-forbidden ($S = 5/2$): $d$–$d$ transitions are extremely faint ($\\varepsilon < 1\\,\\mathrm{L\\cdot mol^{-1}\\cdot cm^{-1}}$).'
      : geometry === 'tetrahedral'
        ? 'Laporte-allowed via $d$–$p$ mixing (non-centrosymmetric $T_d$): intense $d$–$d$ bands ($\\varepsilon \\sim 10^2\\text{–}10^3\\,\\mathrm{L\\cdot mol^{-1}\\cdot cm^{-1}}$).'
        : 'Laporte-forbidden (centrosymmetric): weak vibronically coupled $d$–$d$ bands ($\\varepsilon \\sim 5\\text{–}50\\,\\mathrm{L\\cdot mol^{-1}\\cdot cm^{-1}}$).';

  return {
    deltaOCmInv,
    effectiveSplitCmInv,
    splitLabel,
    splitTex,
    deltaKjMol: effectiveSplitCmInv * 0.0119627,
    deltaEv: effectiveSplitCmInv / 8065.54,
    lambdaNm,
    absorbedColorName: colorEst.absorbed,
    solutionColorNote: colorEst.solution,
    swatchHex: colorEst.swatchHex,
    selectionRuleNote,
    pairingEnergyCmInv: pairingCmInv,
    spinCrossoverApplicable,
    effectiveSpinState: effectiveSpin,
    occupancies,
    configText,
    configTex,
    unpairedCount,
    spinTotalS,
    muEffBohr,
    cfseDeltaO,
    cfseKjMol,
    extraPairedCount,
    jahnTellerStatus,
    jahnTellerLabel,
    jahnTellerNote,
  };
}
