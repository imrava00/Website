export type PourbaixRegime = 'immunity' | 'passivation' | 'corrosion';

export interface PourbaixSpecies {
  id: string;
  formulaTex: string;
  label: string;
  state: 's' | 'aq';
  regime: PourbaixRegime;
  /** Number of metal atoms per formula unit (1 for mononuclear, 2 for Fe2O3, 3 for Fe3O4) */
  metalAtoms: number;
  /** Standard Gibbs free energy of formation at 298.15 K (kJ/mol of formula unit) */
  deltaGfKj: number;
  /** Oxygen atoms in the formula unit */
  oxygenCount: number;
  /** Hydrogen atoms in the formula unit */
  hydrogenCount: number;
  /** Net ionic charge of the formula unit */
  charge: number;
  /** Display color hex for 2D & 3D domains */
  colorHex: string;
  /** Lighter fill hex for 2D SVG regions */
  fillHex: string;
  /** Subtle text color on 2D chart */
  textHex: string;
}

export interface PourbaixMetalPreset {
  id: string;
  symbol: string;
  name: string;
  standardPotentialNote: string;
  overviewNote: string;
  metalHex: string;
  defaultPh: number;
  defaultE: number;
  species: PourbaixSpecies[];
}

export const R_GAS = 8.314462618; // J / (mol K)
export const FARADAY = 96485.33212; // C / mol
export const DG_H2O_298 = -237.13; // kJ / mol H2O(l)

export const POURBAIX_PRESETS: PourbaixMetalPreset[] = [
  {
    id: 'fe',
    symbol: 'Fe',
    name: 'Iron',
    standardPotentialNote: '$E^\\circ(\\mathrm{Fe^{2+}/Fe}) = -0.44\\;\\mathrm{V}$',
    overviewNote:
      'Classic Pourbaix corrosion map showing cathodic immunity ($\\mathrm{Fe}$), acidic/alkaline corrosion ($\\mathrm{Fe^{2+}}$, $\\mathrm{Fe^{3+}}$, $\\mathrm{HFeO_2^-}$), and protective magnetite/hematite passivation ($\\mathrm{Fe_3O_4}$, $\\mathrm{Fe_2O_3}$).',
    metalHex: '#94a3b8',
    defaultPh: 7.0,
    defaultE: 0.25,
    species: [
      {
        id: 'fe-s',
        formulaTex: '\\mathrm{Fe(s)}',
        label: 'Fe(s)',
        state: 's',
        regime: 'immunity',
        metalAtoms: 1,
        deltaGfKj: 0,
        oxygenCount: 0,
        hydrogenCount: 0,
        charge: 0,
        colorHex: '#64748b',
        fillHex: '#e2e8f0',
        textHex: '#1e293b',
      },
      {
        id: 'fe2+',
        formulaTex: '\\mathrm{Fe^{2+}(aq)}',
        label: 'Fe²⁺',
        state: 'aq',
        regime: 'corrosion',
        metalAtoms: 1,
        deltaGfKj: -84.91,
        oxygenCount: 0,
        hydrogenCount: 0,
        charge: 2,
        colorHex: '#f43f5e',
        fillHex: '#ffe4e6',
        textHex: '#9f1239',
      },
      {
        id: 'fe3+',
        formulaTex: '\\mathrm{Fe^{3+}(aq)}',
        label: 'Fe³⁺',
        state: 'aq',
        regime: 'corrosion',
        metalAtoms: 1,
        deltaGfKj: -10.52,
        oxygenCount: 0,
        hydrogenCount: 0,
        charge: 3,
        colorHex: '#e11d48',
        fillHex: '#fecdd3',
        textHex: '#881337',
      },
      {
        id: 'fe3o4',
        formulaTex: '\\mathrm{Fe_3O_4(s)}',
        label: 'Fe₃O₄',
        state: 's',
        regime: 'passivation',
        metalAtoms: 3,
        deltaGfKj: -1015.4,
        oxygenCount: 4,
        hydrogenCount: 0,
        charge: 0,
        colorHex: '#0d9488',
        fillHex: '#ccfbf1',
        textHex: '#115e59',
      },
      {
        id: 'fe2o3',
        formulaTex: '\\mathrm{Fe_2O_3(s)}',
        label: 'Fe₂O₃',
        state: 's',
        regime: 'passivation',
        metalAtoms: 2,
        deltaGfKj: -742.2,
        oxygenCount: 3,
        hydrogenCount: 0,
        charge: 0,
        colorHex: '#10b981',
        fillHex: '#d1fae5',
        textHex: '#065f46',
      },
      {
        id: 'hfeo2-',
        formulaTex: '\\mathrm{HFeO_2^-(aq)}',
        label: 'HFeO₂⁻',
        state: 'aq',
        regime: 'corrosion',
        metalAtoms: 1,
        deltaGfKj: -377.7,
        oxygenCount: 2,
        hydrogenCount: 1,
        charge: -1,
        colorHex: '#fb7185',
        fillHex: '#fff1f2',
        textHex: '#9f1239',
      },
    ],
  },
  {
    id: 'cu',
    symbol: 'Cu',
    name: 'Copper',
    standardPotentialNote: '$E^\\circ(\\mathrm{Cu^{2+}/Cu}) = +0.34\\;\\mathrm{V}$',
    overviewNote:
      'Copper exhibits a wide immunity domain extending well inside the water stability window, explaining why metallic copper resists corrosion in neutral, non-oxidizing water.',
    metalHex: '#d97706',
    defaultPh: 7.5,
    defaultE: 0.45,
    species: [
      {
        id: 'cu-s',
        formulaTex: '\\mathrm{Cu(s)}',
        label: 'Cu(s)',
        state: 's',
        regime: 'immunity',
        metalAtoms: 1,
        deltaGfKj: 0,
        oxygenCount: 0,
        hydrogenCount: 0,
        charge: 0,
        colorHex: '#94a3b8',
        fillHex: '#e2e8f0',
        textHex: '#1e293b',
      },
      {
        id: 'cu2+',
        formulaTex: '\\mathrm{Cu^{2+}(aq)}',
        label: 'Cu²⁺',
        state: 'aq',
        regime: 'corrosion',
        metalAtoms: 1,
        deltaGfKj: 65.49,
        oxygenCount: 0,
        hydrogenCount: 0,
        charge: 2,
        colorHex: '#f43f5e',
        fillHex: '#ffe4e6',
        textHex: '#9f1239',
      },
      {
        id: 'cu2o',
        formulaTex: '\\mathrm{Cu_2O(s)}',
        label: 'Cu₂O',
        state: 's',
        regime: 'passivation',
        metalAtoms: 2,
        deltaGfKj: -146.0,
        oxygenCount: 1,
        hydrogenCount: 0,
        charge: 0,
        colorHex: '#0d9488',
        fillHex: '#ccfbf1',
        textHex: '#115e59',
      },
      {
        id: 'cuo',
        formulaTex: '\\mathrm{CuO(s)}',
        label: 'CuO',
        state: 's',
        regime: 'passivation',
        metalAtoms: 1,
        deltaGfKj: -129.7,
        oxygenCount: 1,
        hydrogenCount: 0,
        charge: 0,
        colorHex: '#10b981',
        fillHex: '#d1fae5',
        textHex: '#065f46',
      },
      {
        id: 'cuo2-2',
        formulaTex: '\\mathrm{CuO_2^{2-}(aq)}',
        label: 'CuO₂²⁻',
        state: 'aq',
        regime: 'corrosion',
        metalAtoms: 1,
        deltaGfKj: -183.6,
        oxygenCount: 2,
        hydrogenCount: 0,
        charge: -2,
        colorHex: '#fb7185',
        fillHex: '#fff1f2',
        textHex: '#9f1239',
      },
    ],
  },
  {
    id: 'al',
    symbol: 'Al',
    name: 'Aluminum',
    standardPotentialNote: '$E^\\circ(\\mathrm{Al^{3+}/Al}) = -1.68\\;\\mathrm{V}$',
    overviewNote:
      'Aluminum is thermodynamically reactive across the entire water window, yet resists corrosion near neutral $\\mathrm{pH}$ due to an amphoteric $\\mathrm{Al(OH)_3}$ passivation film that dissolves in strong acid or base.',
    metalHex: '#cbd5e1',
    defaultPh: 6.8,
    defaultE: -0.4,
    species: [
      {
        id: 'al-s',
        formulaTex: '\\mathrm{Al(s)}',
        label: 'Al(s)',
        state: 's',
        regime: 'immunity',
        metalAtoms: 1,
        deltaGfKj: 0,
        oxygenCount: 0,
        hydrogenCount: 0,
        charge: 0,
        colorHex: '#64748b',
        fillHex: '#e2e8f0',
        textHex: '#1e293b',
      },
      {
        id: 'al3+',
        formulaTex: '\\mathrm{Al^{3+}(aq)}',
        label: 'Al³⁺',
        state: 'aq',
        regime: 'corrosion',
        metalAtoms: 1,
        deltaGfKj: -485.0,
        oxygenCount: 0,
        hydrogenCount: 0,
        charge: 3,
        colorHex: '#f43f5e',
        fillHex: '#ffe4e6',
        textHex: '#9f1239',
      },
      {
        id: 'aloh3',
        formulaTex: '\\mathrm{Al(OH)_3(s)}',
        label: 'Al(OH)₃',
        state: 's',
        regime: 'passivation',
        metalAtoms: 1,
        deltaGfKj: -1154.9,
        oxygenCount: 3,
        hydrogenCount: 3,
        charge: 0,
        colorHex: '#10b981',
        fillHex: '#d1fae5',
        textHex: '#065f46',
      },
      {
        id: 'aloh4-',
        formulaTex: '\\mathrm{Al(OH)_4^-(aq)}',
        label: 'Al(OH)₄⁻',
        state: 'aq',
        regime: 'corrosion',
        metalAtoms: 1,
        deltaGfKj: -1305.3,
        oxygenCount: 4,
        hydrogenCount: 4,
        charge: -1,
        colorHex: '#fb7185',
        fillHex: '#fecdd3',
        textHex: '#881337',
      },
    ],
  },
  {
    id: 'zn',
    symbol: 'Zn',
    name: 'Zinc',
    standardPotentialNote: '$E^\\circ(\\mathrm{Zn^{2+}/Zn}) = -0.76\\;\\mathrm{V}$',
    overviewNote:
      'Zinc provides sacrificial cathodic protection to iron ($E^\\circ = -0.76\\;\\mathrm{V} < -0.44\\;\\mathrm{V}$), passivates mildly as $\\mathrm{Zn(OH)_2}$ in alkaline media, and dissolves amphotericly above $\\mathrm{pH}\\;12$.',
    metalHex: '#94a3b8',
    defaultPh: 10.2,
    defaultE: -0.2,
    species: [
      {
        id: 'zn-s',
        formulaTex: '\\mathrm{Zn(s)}',
        label: 'Zn(s)',
        state: 's',
        regime: 'immunity',
        metalAtoms: 1,
        deltaGfKj: 0,
        oxygenCount: 0,
        hydrogenCount: 0,
        charge: 0,
        colorHex: '#64748b',
        fillHex: '#e2e8f0',
        textHex: '#1e293b',
      },
      {
        id: 'zn2+',
        formulaTex: '\\mathrm{Zn^{2+}(aq)}',
        label: 'Zn²⁺',
        state: 'aq',
        regime: 'corrosion',
        metalAtoms: 1,
        deltaGfKj: -147.06,
        oxygenCount: 0,
        hydrogenCount: 0,
        charge: 2,
        colorHex: '#f43f5e',
        fillHex: '#ffe4e6',
        textHex: '#9f1239',
      },
      {
        id: 'znoh2',
        formulaTex: '\\mathrm{Zn(OH)_2(s)}',
        label: 'Zn(OH)₂',
        state: 's',
        regime: 'passivation',
        metalAtoms: 1,
        deltaGfKj: -555.0,
        oxygenCount: 2,
        hydrogenCount: 2,
        charge: 0,
        colorHex: '#10b981',
        fillHex: '#d1fae5',
        textHex: '#065f46',
      },
      {
        id: 'znoh4-2',
        formulaTex: '\\mathrm{Zn(OH)_4^{2-}(aq)}',
        label: 'Zn(OH)₄²⁻',
        state: 'aq',
        regime: 'corrosion',
        metalAtoms: 1,
        deltaGfKj: -858.5,
        oxygenCount: 4,
        hydrogenCount: 4,
        charge: -2,
        colorHex: '#fb7185',
        fillHex: '#fecdd3',
        textHex: '#881337',
      },
    ],
  },
  {
    id: 'mn',
    symbol: 'Mn',
    name: 'Manganese',
    standardPotentialNote: '$E^\\circ(\\mathrm{MnO_4^-/Mn^{2+}}) = +1.51\\;\\mathrm{V}$',
    overviewNote:
      'Manganese spans five accessible oxidation states ($0, +2, +8/3, +3, +4, +7$), showcasing stepwise oxide passivation ($\\mathrm{Mn(OH)_2 \\to Mn_3O_4 \\to Mn_2O_3 \\to MnO_2}$) and strongly oxidizing permanganate.',
    metalHex: '#a1a1aa',
    defaultPh: 6.5,
    defaultE: 0.9,
    species: [
      {
        id: 'mn-s',
        formulaTex: '\\mathrm{Mn(s)}',
        label: 'Mn(s)',
        state: 's',
        regime: 'immunity',
        metalAtoms: 1,
        deltaGfKj: 0,
        oxygenCount: 0,
        hydrogenCount: 0,
        charge: 0,
        colorHex: '#64748b',
        fillHex: '#e2e8f0',
        textHex: '#1e293b',
      },
      {
        id: 'mn2+',
        formulaTex: '\\mathrm{Mn^{2+}(aq)}',
        label: 'Mn²⁺',
        state: 'aq',
        regime: 'corrosion',
        metalAtoms: 1,
        deltaGfKj: -228.1,
        oxygenCount: 0,
        hydrogenCount: 0,
        charge: 2,
        colorHex: '#f43f5e',
        fillHex: '#ffe4e6',
        textHex: '#9f1239',
      },
      {
        id: 'mnoh2',
        formulaTex: '\\mathrm{Mn(OH)_2(s)}',
        label: 'Mn(OH)₂',
        state: 's',
        regime: 'passivation',
        metalAtoms: 1,
        deltaGfKj: -615.0,
        oxygenCount: 2,
        hydrogenCount: 2,
        charge: 0,
        colorHex: '#14b8a6',
        fillHex: '#ccfbf1',
        textHex: '#115e59',
      },
      {
        id: 'mn3o4',
        formulaTex: '\\mathrm{Mn_3O_4(s)}',
        label: 'Mn₃O₄',
        state: 's',
        regime: 'passivation',
        metalAtoms: 3,
        deltaGfKj: -1283.2,
        oxygenCount: 4,
        hydrogenCount: 0,
        charge: 0,
        colorHex: '#10b981',
        fillHex: '#d1fae5',
        textHex: '#065f46',
      },
      {
        id: 'mn2o3',
        formulaTex: '\\mathrm{Mn_2O_3(s)}',
        label: 'Mn₂O₃',
        state: 's',
        regime: 'passivation',
        metalAtoms: 2,
        deltaGfKj: -881.1,
        oxygenCount: 3,
        hydrogenCount: 0,
        charge: 0,
        colorHex: '#059669',
        fillHex: '#a7f3d0',
        textHex: '#064e3b',
      },
      {
        id: 'mno2',
        formulaTex: '\\mathrm{MnO_2(s)}',
        label: 'MnO₂',
        state: 's',
        regime: 'passivation',
        metalAtoms: 1,
        deltaGfKj: -465.1,
        oxygenCount: 2,
        hydrogenCount: 0,
        charge: 0,
        colorHex: '#047857',
        fillHex: '#6ee7b7',
        textHex: '#064e3b',
      },
      {
        id: 'mno4-',
        formulaTex: '\\mathrm{MnO_4^-(aq)}',
        label: 'MnO₄⁻',
        state: 'aq',
        regime: 'corrosion',
        metalAtoms: 1,
        deltaGfKj: -447.2,
        oxygenCount: 4,
        hydrogenCount: 0,
        charge: -1,
        colorHex: '#c026d3',
        fillHex: '#fae8ff',
        textHex: '#701a75',
      },
    ],
  },
];

export interface SpeciesPotentialEval {
  species: PourbaixSpecies;
  /** Grand chemical potential Phi (kJ per mol of metal atom) relative to pure M(s) + H2O */
  phiKjPerMolM: number;
  /** Proton coefficient per mol M: M + b H2O -> species/nu + h H+ + n e- */
  hPerM: number;
  /** Electron coefficient per mol M (oxidation state of M) */
  nPerM: number;
  /** Water coefficient per mol M */
  bPerM: number;
}

export interface PourbaixPointEval {
  dominant: PourbaixSpecies;
  marginKj: number;
  /** Stability energy above M(s) baseline (-min Phi, kJ/mol M) */
  stabilityReliefKj: number;
  waterH2PotentialV: number;
  waterO2PotentialV: number;
  waterRegion: 'h2-evolution' | 'water-stable' | 'o2-evolution';
  evaluations: SpeciesPotentialEval[];
}

export function getNernstSlope(tempK: number): number {
  return (R_GAS * tempK * Math.LN10) / FARADAY;
}

export function waterLineH2(ph: number, tempK: number): number {
  return -getNernstSlope(tempK) * ph;
}

export function waterLineO2(ph: number, tempK: number): number {
  return 1.229 - getNernstSlope(tempK) * ph;
}

export function evaluateSpeciesPhi(
  species: PourbaixSpecies,
  ph: number,
  eSheV: number,
  log10Activity: number,
  tempK: number
): SpeciesPotentialEval {
  const nu = species.metalAtoms;
  const bPerM = species.oxygenCount / nu;
  const hPerM = (2 * species.oxygenCount - species.hydrogenCount) / nu;
  const nPerM = (species.charge + 2 * species.oxygenCount - species.hydrogenCount) / nu;

  const rtKj = (R_GAS * tempK) / 1000;
  const activityTermKj =
    species.state === 'aq' ? (rtKj * Math.LN10 * log10Activity) / nu : 0;
  const gEffKj = species.deltaGfKj / nu + activityTermKj;

  const phShiftKj = hPerM * rtKj * Math.LN10 * ph;
  const eShiftKj = nPerM * (FARADAY / 1000) * eSheV;

  const phiKjPerMolM = gEffKj - bPerM * DG_H2O_298 - phShiftKj - eShiftKj;

  return {
    species,
    phiKjPerMolM,
    hPerM,
    nPerM,
    bPerM,
  };
}

export function evaluatePourbaixPoint(
  preset: PourbaixMetalPreset,
  ph: number,
  eSheV: number,
  log10Activity: number,
  tempK: number
): PourbaixPointEval {
  const evaluations = preset.species.map((sp) =>
    evaluateSpeciesPhi(sp, ph, eSheV, log10Activity, tempK)
  );
  evaluations.sort((a, b) => a.phiKjPerMolM - b.phiKjPerMolM);

  const dominantEval = evaluations[0];
  const runnerUpEval = evaluations[1] ?? evaluations[0];
  const marginKj = runnerUpEval.phiKjPerMolM - dominantEval.phiKjPerMolM;
  const stabilityReliefKj = Math.max(0, -dominantEval.phiKjPerMolM);

  const waterH2PotentialV = waterLineH2(ph, tempK);
  const waterO2PotentialV = waterLineO2(ph, tempK);
  let waterRegion: 'h2-evolution' | 'water-stable' | 'o2-evolution' = 'water-stable';
  if (eSheV < waterH2PotentialV) waterRegion = 'h2-evolution';
  else if (eSheV > waterO2PotentialV) waterRegion = 'o2-evolution';

  return {
    dominant: dominantEval.species,
    marginKj,
    stabilityReliefKj,
    waterH2PotentialV,
    waterO2PotentialV,
    waterRegion,
    evaluations,
  };
}

export interface BalancedCoupleReaction {
  oxidizedTex: string;
  reducedTex: string;
  equationTex: string;
  isElectrochemical: boolean;
  slopeVPerPh: number;
  interceptV: number;
  equilibriumValue: string;
}

/**
 * Generates exact balanced reaction between dominant species A and runner-up species B
 * normalized to 1 mol of metal M.
 */
export function buildBoundaryReaction(
  a: SpeciesPotentialEval,
  b: SpeciesPotentialEval,
  log10Activity: number,
  tempK: number
): BalancedCoupleReaction {
  // Put higher oxidation state (larger nPerM) on the left (oxidized) if electrochemical
  const [ox, red] = a.nPerM >= b.nPerM ? [a, b] : [b, a];
  const dn = ox.nPerM - red.nPerM;
  const dh = ox.hPerM - red.hPerM;
  const db = ox.bPerM - red.bPerM;

  const fmtCoeff = (val: number): string => {
    const abs = Math.abs(val);
    if (Math.abs(abs - 1) < 1e-3) return '';
    const thirds = Math.round(abs * 3);
    if (Math.abs(thirds / 3 - abs) < 1e-3) {
      if (thirds === 1) return '\\dfrac{1}{3}';
      if (thirds === 2) return '\\dfrac{2}{3}';
      if (thirds === 4) return '\\dfrac{4}{3}';
    }
    const halves = Math.round(abs * 2);
    if (Math.abs(halves / 2 - abs) < 1e-3) {
      if (halves === 1) return '\\dfrac{1}{2}';
      if (halves === 3) return '\\dfrac{3}{2}';
    }
    return abs.toFixed(2).replace(/\.?0+$/, '');
  };

  const oxTerm = `${fmtCoeff(1 / ox.species.metalAtoms)}${ox.species.formulaTex}`;
  const redTerm = `${fmtCoeff(1 / red.species.metalAtoms)}${red.species.formulaTex}`;

  const lhs: string[] = [oxTerm];
  const rhs: string[] = [redTerm];

  // Balance: ox_M + dh H+ + dn e- <-> red_M + db H2O
  if (dh > 1e-4) lhs.push(`${fmtCoeff(dh)}\\mathrm{H^+}`);
  else if (dh < -1e-4) rhs.push(`${fmtCoeff(dh)}\\mathrm{H^+}`);

  if (dn > 1e-4) lhs.push(`${fmtCoeff(dn)}e^-`);
  else if (dn < -1e-4) rhs.push(`${fmtCoeff(dn)}e^-`);

  if (db > 1e-4) rhs.push(`${fmtCoeff(db)}\\mathrm{H_2O}`);
  else if (db < -1e-4) lhs.push(`${fmtCoeff(db)}\\mathrm{H_2O}`);

  const equationTex = `${lhs.join(' + ')} \\rightleftharpoons ${rhs.join(' + ')}`;

  const rtKj = (R_GAS * tempK) / 1000;
  const g0Ox = ox.species.deltaGfKj / ox.species.metalAtoms;
  const g0Red = red.species.deltaGfKj / red.species.metalAtoms;
  const actOx = ox.species.state === 'aq' ? (rtKj * Math.LN10 * log10Activity) / ox.species.metalAtoms : 0;
  const actRed = red.species.state === 'aq' ? (rtKj * Math.LN10 * log10Activity) / red.species.metalAtoms : 0;

  if (Math.abs(dn) > 1e-4) {
    // At boundary: Phi_ox = Phi_red => dn*(F/1000)*E = (gOx - gRed) - db*DG_H2O - dh*RTln10*pH
    const e0Intercept =
      (g0Ox + actOx - (g0Red + actRed) - db * DG_H2O_298) / ((dn * FARADAY) / 1000);
    const slope = -(dh / dn) * getNernstSlope(tempK);
    const slopeStr =
      Math.abs(slope) < 1e-4
        ? ''
        : ` ${slope < 0 ? '-' : '+'} ${Math.abs(slope).toFixed(3)}\\,\\mathrm{pH}`;
    return {
      oxidizedTex: ox.species.formulaTex,
      reducedTex: red.species.formulaTex,
      equationTex,
      isElectrochemical: true,
      slopeVPerPh: slope,
      interceptV: e0Intercept,
      equilibriumValue: `E = ${e0Intercept.toFixed(2)}\\;\\mathrm{V}${slopeStr}`,
    };
  }

  // Chemical (vertical) acid-base precipitation boundary: dh * RTln10 * pH = (gOx - gRed - db*DG_H2O)
  const phEq =
    Math.abs(dh) > 1e-4
      ? (g0Ox + actOx - (g0Red + actRed) - db * DG_H2O_298) / (dh * rtKj * Math.LN10)
      : 7;

  return {
    oxidizedTex: ox.species.formulaTex,
    reducedTex: red.species.formulaTex,
    equationTex,
    isElectrochemical: false,
    slopeVPerPh: 0,
    interceptV: phEq,
    equilibriumValue: `\\mathrm{pH} = ${phEq.toFixed(2)}`,
  };
}
