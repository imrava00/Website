import { useMemo, useState } from 'react';
import { ToolChapterKicker } from './ToolChapterKicker';
import { RotateCcw } from 'lucide-react';
import { KatexInline, KatexProse } from './KatexInline';
import { LatexSelect } from './LatexSelect';
import { PiOrbitalViewer3D, type PiAtom3D, type PiBond3D } from './PiOrbitalViewer3D';
import { Viewer3DErrorBoundary } from './ErrorBoundary';

interface AtomNode {
  id: number;
  label: string;
  x: number;
  y: number;
  baseZ: number; // core pi electron contribution (1 for C/pyridine N, 2 for pyrrole N)
}

interface BondEdge {
  a: number;
  b: number;
  isDoubleRef: boolean; // used for bond alternation / localized reference
}

interface HuckelPreset {
  id: string;
  label: string;
  formulaTex: string;
  atoms: AtomNode[];
  bonds: BondEdge[];
  isMonocyclic: boolean;
  defaultElectrons: number;
  localizedPairs: number;
  heteroIndex: number | null;
  defaultHx: number;
  defaultKAlt: number;
  note: string;
}

function regularPolygonAtoms(n: number, cx: number, cy: number, r: number, vertexDown = true): AtomNode[] {
  // Orient polygon with vertex pointing down (Frost-Musulin convention) when vertexDown=true
  const offset = vertexDown ? Math.PI / 2 : -Math.PI / 2;
  return Array.from({ length: n }, (_, i) => {
    const angle = offset + (2 * Math.PI * i) / n;
    return {
      id: i,
      label: `C${i + 1}`,
      x: cx + r * Math.cos(angle),
      y: cy + r * Math.sin(angle),
      baseZ: 1,
    };
  });
}

function cycleBonds(n: number): BondEdge[] {
  return Array.from({ length: n }, (_, i) => ({
    a: i,
    b: (i + 1) % n,
    isDoubleRef: i % 2 === 0,
  }));
}

const HUCKEL_PRESETS: HuckelPreset[] = [
  {
    id: 'ethene',
    label: 'Ethene',
    formulaTex: '\\mathrm{C_2H_4}',
    atoms: [
      { id: 0, label: 'C1', x: 110, y: 150, baseZ: 1 },
      { id: 1, label: 'C2', x: 230, y: 150, baseZ: 1 },
    ],
    bonds: [{ a: 0, b: 1, isDoubleRef: true }],
    isMonocyclic: false,
    defaultElectrons: 2,
    localizedPairs: 1,
    heteroIndex: null,
    defaultHx: 0,
    defaultKAlt: 1.0,
    note: 'Minimal two-center $\\pi$ reference with bonding $E_1 = \\alpha + \\beta$ and antibonding $E_2 = \\alpha - \\beta$, giving $E_{\\mathrm{loc}} = 2\\alpha + 2\\beta$ per isolated $\\mathrm{C=C}$ unit.',
  },
  {
    id: 'allyl',
    label: 'Allyl System',
    formulaTex: '\\mathrm{C_3H_5^{\\bullet}}',
    atoms: [
      { id: 0, label: 'C1', x: 75, y: 185, baseZ: 1 },
      { id: 1, label: 'C2', x: 170, y: 115, baseZ: 1 },
      { id: 2, label: 'C3', x: 265, y: 185, baseZ: 1 },
    ],
    bonds: [
      { a: 0, b: 1, isDoubleRef: true },
      { a: 1, b: 2, isDoubleRef: false },
    ],
    isMonocyclic: false,
    defaultElectrons: 3,
    localizedPairs: 1,
    heteroIndex: null,
    defaultHx: 0,
    defaultKAlt: 1.0,
    note: 'Odd alternant $\\pi$ system featuring a non-bonding orbital ($E_2 = \\alpha$) whose central node places zero unpaired spin or excess charge on $\\mathrm{C_2}$.',
  },
  {
    id: 'butadiene',
    label: '1,3-Butadiene',
    formulaTex: '\\mathrm{C_4H_6}',
    atoms: [
      { id: 0, label: 'C1', x: 55, y: 185, baseZ: 1 },
      { id: 1, label: 'C2', x: 128, y: 118, baseZ: 1 },
      { id: 2, label: 'C3', x: 212, y: 182, baseZ: 1 },
      { id: 3, label: 'C4', x: 285, y: 115, baseZ: 1 },
    ],
    bonds: [
      { a: 0, b: 1, isDoubleRef: true },
      { a: 1, b: 2, isDoubleRef: false },
      { a: 2, b: 3, isDoubleRef: true },
    ],
    isMonocyclic: false,
    defaultElectrons: 4,
    localizedPairs: 2,
    heteroIndex: null,
    defaultHx: 0,
    defaultKAlt: 1.0,
    note: 'Four $\\pi$ orbitals at $\\alpha \\pm 1.618\\beta$ and $\\alpha \\pm 0.618\\beta$ yield $0.472|\\beta|$ delocalization stabilization and slight central $\\mathrm{C_2\\text{–}C_3}$ double-bond character ($p_{23} = 0.447$).',
  },
  {
    id: 'cyclobutadiene',
    label: 'Cyclobutadiene',
    formulaTex: '\\mathrm{C_4H_4}',
    atoms: regularPolygonAtoms(4, 170, 150, 88, true),
    bonds: cycleBonds(4),
    isMonocyclic: true,
    defaultElectrons: 4,
    localizedPairs: 2,
    heteroIndex: null,
    defaultHx: 0,
    defaultKAlt: 1.0,
    note: 'Hückel $4n$ antiaromatic ring ($4\\pi$) with two degenerate non-bonding orbitals ($E = \\alpha$), producing an open-shell diradical with zero delocalization gain in square geometry.',
  },
  {
    id: 'cyclopentadienyl',
    label: 'Cyclopentadienyl',
    formulaTex: '\\mathrm{C_5H_5^-}',
    atoms: regularPolygonAtoms(5, 170, 150, 92, true),
    bonds: cycleBonds(5),
    isMonocyclic: true,
    defaultElectrons: 6,
    localizedPairs: 2,
    heteroIndex: null,
    defaultHx: 0,
    defaultKAlt: 1.0,
    note: 'Five-membered ring becomes closed-shell aromatic ($6\\pi = 4(1)+2$) as the monoanion $\\mathrm{C_5H_5^-}$, explaining its unusually acidic $\\mathrm{p}K_a \\approx 16$.',
  },
  {
    id: 'benzene',
    label: 'Benzene',
    formulaTex: '\\mathrm{C_6H_6}',
    atoms: regularPolygonAtoms(6, 170, 150, 95, true),
    bonds: cycleBonds(6),
    isMonocyclic: true,
    defaultElectrons: 6,
    localizedPairs: 3,
    heteroIndex: null,
    defaultHx: 0,
    defaultKAlt: 1.0,
    note: 'Archetypal $6\\pi$ aromatic hexagon: all bonding MOs ($a_{2u}, e_{1g}$) are filled below $E=\\alpha$, yielding $\\mathrm{DE}_\\pi = 2.000|\\beta|$ and uniform bond orders $p_{rs} = 0.667$.',
  },
  {
    id: 'pyridine',
    label: 'Pyridine',
    formulaTex: '\\mathrm{C_5H_5N}',
    atoms: regularPolygonAtoms(6, 170, 150, 95, true).map((a, idx) =>
      idx === 0 ? { ...a, label: 'N' } : a
    ),
    bonds: cycleBonds(6),
    isMonocyclic: true,
    defaultElectrons: 6,
    localizedPairs: 3,
    heteroIndex: 0,
    defaultHx: 0.5,
    defaultKAlt: 1.0,
    note: 'Electronegative nitrogen ($\\alpha_{\\mathrm{N}} = \\alpha + h_{\\mathrm{N}}\\beta$) lifts $e_{1g}/e_{2u}$ degeneracies and withdraws $\\pi$ density from the ortho/para carbons.',
  },
  {
    id: 'naphthalene',
    label: 'Naphthalene',
    formulaTex: '\\mathrm{C_{10}H_8}',
    atoms: [
      // Left ring (counter-clockwise starting top-left) + bridgehead + right ring
      { id: 0, label: 'C1', x: 120, y: 80, baseZ: 1 },
      { id: 1, label: 'C2', x: 64, y: 112, baseZ: 1 },
      { id: 2, label: 'C3', x: 64, y: 178, baseZ: 1 },
      { id: 3, label: 'C4', x: 120, y: 210, baseZ: 1 },
      { id: 4, label: 'C4a', x: 176, y: 178, baseZ: 1 },
      { id: 5, label: 'C8a', x: 176, y: 112, baseZ: 1 },
      { id: 6, label: 'C8', x: 232, y: 80, baseZ: 1 },
      { id: 7, label: 'C7', x: 288, y: 112, baseZ: 1 },
      { id: 8, label: 'C6', x: 288, y: 178, baseZ: 1 },
      { id: 9, label: 'C5', x: 232, y: 210, baseZ: 1 },
    ],
    bonds: [
      { a: 0, b: 1, isDoubleRef: true },
      { a: 1, b: 2, isDoubleRef: false },
      { a: 2, b: 3, isDoubleRef: true },
      { a: 3, b: 4, isDoubleRef: false },
      { a: 4, b: 5, isDoubleRef: true },
      { a: 5, b: 0, isDoubleRef: false },
      { a: 5, b: 6, isDoubleRef: true },
      { a: 6, b: 7, isDoubleRef: false },
      { a: 7, b: 8, isDoubleRef: true },
      { a: 8, b: 9, isDoubleRef: false },
      { a: 9, b: 4, isDoubleRef: true },
    ],
    isMonocyclic: false,
    defaultElectrons: 10,
    localizedPairs: 5,
    heteroIndex: null,
    defaultHx: 0,
    defaultKAlt: 1.0,
    note: 'Fused $10\\pi$ aromatic bicyclic system ($n=2$ in $4n+2$); its $\\mathrm{C_1\\text{–}C_2}$ bond order ($0.725$) exceeds $\\mathrm{C_2\\text{–}C_3}$ ($0.603$), matching observed bond-length alternation.',
  },
  {
    id: 'azulene',
    label: 'Azulene',
    formulaTex: '\\mathrm{C_{10}H_8}',
    atoms: [
      // 5-membered ring on left fused to 7-membered ring on right
      { id: 0, label: 'C1', x: 104, y: 92, baseZ: 1 },
      { id: 1, label: 'C2', x: 56, y: 150, baseZ: 1 },
      { id: 2, label: 'C3', x: 104, y: 208, baseZ: 1 },
      { id: 3, label: 'C3a', x: 162, y: 184, baseZ: 1 },
      { id: 4, label: 'C8a', x: 162, y: 116, baseZ: 1 },
      { id: 5, label: 'C8', x: 212, y: 78, baseZ: 1 },
      { id: 6, label: 'C7', x: 274, y: 90, baseZ: 1 },
      { id: 7, label: 'C6', x: 304, y: 150, baseZ: 1 },
      { id: 8, label: 'C5', x: 274, y: 210, baseZ: 1 },
      { id: 9, label: 'C4', x: 212, y: 222, baseZ: 1 },
    ],
    bonds: [
      { a: 0, b: 1, isDoubleRef: true },
      { a: 1, b: 2, isDoubleRef: false },
      { a: 2, b: 3, isDoubleRef: true },
      { a: 3, b: 4, isDoubleRef: false },
      { a: 4, b: 0, isDoubleRef: false },
      { a: 4, b: 5, isDoubleRef: true },
      { a: 5, b: 6, isDoubleRef: false },
      { a: 6, b: 7, isDoubleRef: true },
      { a: 7, b: 8, isDoubleRef: false },
      { a: 8, b: 9, isDoubleRef: true },
      { a: 9, b: 3, isDoubleRef: false },
    ],
    isMonocyclic: false,
    defaultElectrons: 10,
    localizedPairs: 5,
    heteroIndex: null,
    defaultHx: 0,
    defaultKAlt: 1.0,
    note: 'Non-alternant $10\\pi$ isomer of naphthalene; five- and seven-membered rings exchange $\\pi$ density toward $6\\pi$ cyclopentadienyl-like ($\\delta^-$) and tropylium-like ($\\delta^+$) character.',
  },
];

interface SolvedMo {
  index: number; // 0-based lowest energy -> highest energy
  xVal: number; // E = alpha + xVal * beta (descending xVal since beta < 0)
  coeffs: number[]; // length N
  occupancy: number; // 0, 1, or 2
}

// Classical Jacobi eigenvalue algorithm for real symmetric N x N matrix
function solveSymmetricJacobi(mat: number[][]): { eigenvalues: number[]; eigenvectors: number[][] } {
  const n = mat.length;
  const a: number[][] = mat.map((row) => [...row]);
  const v: number[][] = Array.from({ length: n }, (_, i) =>
    Array.from({ length: n }, (_, j): number => (i === j ? 1 : 0))
  );

  for (let sweep = 0; sweep < 80; sweep += 1) {
    let maxVal = 0;
    let p = 0;
    let q = 1;
    for (let i = 0; i < n; i += 1) {
      for (let j = i + 1; j < n; j += 1) {
        const absVal = Math.abs(a[i][j]);
        if (absVal > maxVal) {
          maxVal = absVal;
          p = i;
          q = j;
        }
      }
    }
    if (maxVal < 1e-11) break;

    const app = a[p][p];
    const aqq = a[q][q];
    const apq = a[p][q];
    const tau = (aqq - app) / (2 * apq);
    const t = tau >= 0 ? 1 / (tau + Math.sqrt(1 + tau * tau)) : -1 / (-tau + Math.sqrt(1 + tau * tau));
    const c = 1 / Math.sqrt(1 + t * t);
    const s = t * c;

    a[p][p] = app - t * apq;
    a[q][q] = aqq + t * apq;
    a[p][q] = 0;
    a[q][p] = 0;

    for (let r = 0; r < n; r += 1) {
      if (r !== p && r !== q) {
        const arp = a[r][p];
        const arq = a[r][q];
        a[r][p] = c * arp - s * arq;
        a[p][r] = a[r][p];
        a[r][q] = s * arp + c * arq;
        a[q][r] = a[r][q];
      }
      const vrp = v[r][p];
      const vrq = v[r][q];
      v[r][p] = c * vrp - s * vrq;
      v[r][q] = s * vrp + c * vrq;
    }
  }

  const pairs = Array.from({ length: n }, (_, k) => ({
    val: a[k][k],
    vec: v.map((row) => row[k]),
  }));

  // Sort descending by lambda (because beta < 0, largest lambda = lowest energy MO)
  pairs.sort((u, w) => w.val - u.val);

  return {
    eigenvalues: pairs.map((p) => p.val),
    eigenvectors: pairs.map((p) => p.vec),
  };
}

function assignHundOccupancies(xVals: number[], totalElectrons: number): number[] {
  const n = xVals.length;
  const occ = new Array<number>(n).fill(0);
  let rem = Math.max(0, Math.min(2 * n, totalElectrons));

  // Group degenerate levels within 1e-4
  let i = 0;
  while (i < n && rem > 0) {
    let j = i;
    while (j + 1 < n && Math.abs(xVals[j + 1] - xVals[i]) < 1e-4) {
      j += 1;
    }
    const deg = j - i + 1;
    // First pass: 1 electron per degenerate orbital (Hund's rule)
    for (let k = i; k <= j && rem > 0; k += 1) {
      occ[k] += 1;
      rem -= 1;
    }
    // Second pass: pair electrons if remaining
    if (rem > 0) {
      for (let k = i; k <= j && rem > 0; k += 1) {
        if (occ[k] < 2) {
          occ[k] += 1;
          rem -= 1;
        }
      }
    }
    i = i + deg;
  }
  return occ;
}

export function HuckelMoSection() {
  const [presetId, setPresetId] = useState<string>('benzene');
  const [nElectrons, setNElectrons] = useState<number>(6);
  const [hParam, setHParam] = useState<number>(0);
  const [kAlt, setKAlt] = useState<number>(1.0);
  const [selectedMoIdx, setSelectedMoIdx] = useState<number>(2); // 0-indexed

  const preset = useMemo(
    () => HUCKEL_PRESETS.find((p) => p.id === presetId) ?? HUCKEL_PRESETS[0],
    [presetId]
  );

  const selectPreset = (p: HuckelPreset) => {
    setPresetId(p.id);
    setNElectrons(p.defaultElectrons);
    setHParam(p.defaultHx);
    setKAlt(p.defaultKAlt);
    const defaultHomo = Math.max(0, Math.min(p.atoms.length - 1, Math.ceil(p.defaultElectrons / 2) - 1));
    setSelectedMoIdx(defaultHomo);
  };

  const resetCurrent = () => {
    selectPreset(preset);
  };

  // Construct Hückel matrix M (H = alpha I + beta M) and diagonalize
  const solution = useMemo(() => {
    const n = preset.atoms.length;
    const mat = Array.from({ length: n }, () => new Array<number>(n).fill(0));
    const heteroIdx = preset.heteroIndex ?? 0;
    mat[heteroIdx][heteroIdx] = hParam;

    for (const bond of preset.bonds) {
      const kVal = bond.isDoubleRef ? 1.0 : kAlt;
      mat[bond.a][bond.b] = kVal;
      mat[bond.b][bond.a] = kVal;
    }

    const { eigenvalues, eigenvectors } = solveSymmetricJacobi(mat);
    const occ = assignHundOccupancies(eigenvalues, nElectrons);

    const mos: SolvedMo[] = eigenvalues.map((xVal, idx) => ({
      index: idx,
      xVal,
      coeffs: eigenvectors[idx],
      occupancy: occ[idx],
    }));

    // Total pi energy coeff sum: sum n_k * x_k (in units of beta, so positive sum = stabilizing |beta|)
    const totalBetaCoeff = mos.reduce((acc, m) => acc + m.occupancy * m.xVal, 0);
    // Localized reference: min(localizedPairs * 2, nElectrons) electrons in localized C=C (alpha + beta), remainder non-bonding at alpha
    const refBetaCoeff = Math.min(preset.localizedPairs * 2, nElectrons);
    const delocBeta = totalBetaCoeff - refBetaCoeff;

    // Atomic pi electron populations q_r and formal charges delta_r = baseZ - q_r
    const qAtoms = Array.from({ length: n }, (_, r) =>
      mos.reduce((acc, m) => acc + m.occupancy * m.coeffs[r] * m.coeffs[r], 0)
    );
    const deltaAtoms = qAtoms.map((q, r) => preset.atoms[r].baseZ - q);

    // Coulson pi-bond orders p_rs
    const bondOrders = preset.bonds.map((bond) =>
      mos.reduce((acc, m) => acc + m.occupancy * m.coeffs[bond.a] * m.coeffs[bond.b], 0)
    );

    // HOMO / LUMO indices
    let homoIdx = -1;
    for (let k = 0; k < n; k += 1) {
      if (mos[k].occupancy > 0) homoIdx = k;
    }
    const lumoIdx = homoIdx + 1 < n ? homoIdx + 1 : -1;
    const unpairedCount = mos.filter((m) => m.occupancy === 1).length;
    const hasOpenShell = unpairedCount > 0;

    let gapBeta = 0;
    if (hasOpenShell) {
      gapBeta = 0;
    } else if (homoIdx >= 0 && lumoIdx >= 0) {
      gapBeta = Math.max(0, mos[homoIdx].xVal - mos[lumoIdx].xVal);
    }

    // Classification
    let classification = 'Conjugated Polyene';
    if (hasOpenShell) {
      classification =
        preset.isMonocyclic && nElectrons % 4 === 0
          ? '$4n$ Antiaromatic Diradical'
          : 'Open-Shell Radical';
    } else if (preset.isMonocyclic) {
      if (nElectrons >= 2 && (nElectrons - 2) % 4 === 0) {
        classification = '$4n + 2$ Aromatic';
      } else if (nElectrons % 4 === 0 && nElectrons > 0) {
        classification = '$4n$ Antiaromatic';
      } else {
        classification = 'Closed-Shell Cyclic';
      }
    } else if (preset.id === 'naphthalene' || preset.id === 'azulene') {
      if (nElectrons === 10) classification = '$10\\pi$ Bicyclic Aromatic';
      else if (nElectrons % 4 === 0) classification = '$4n$ Perturbed Bicyclic';
    }

    return {
      mos,
      totalBetaCoeff,
      delocBeta,
      qAtoms,
      deltaAtoms,
      bondOrders,
      homoIdx,
      lumoIdx,
      gapBeta,
      unpairedCount,
      hasOpenShell,
      classification,
    };
  }, [preset, nElectrons, hParam, kAlt]);

  const safeMoIdx = Math.min(solution.mos.length - 1, Math.max(0, selectedMoIdx));
  const selectedMo = solution.mos[safeMoIdx];

  // Group degenerate levels for horizontal side-by-side stacking in SVG energy diagram
  const energyGroups = useMemo(() => {
    const groups: SolvedMo[][] = [];
    for (const mo of solution.mos) {
      const last = groups[groups.length - 1];
      if (last && Math.abs(last[0].xVal - mo.xVal) < 1e-3) {
        last.push(mo);
      } else {
        groups.push([mo]);
      }
    }
    return groups;
  }, [solution.mos]);

  // SVG dimensions for MO diagram (Left plot)
  const diagW = 350;
  const diagH = 320;
  const padL = 46;
  const padR = 54;
  const padT = 24;
  const padB = 26;
  const yMinX = -2.6; // top (antibonding: E = alpha - 2.6 beta)
  const yMaxX = 2.6; // bottom (bonding: E = alpha + 2.6 beta)
  const xToY = (xVal: number) =>
    padT + ((yMaxX - xVal) / (yMaxX - yMinX)) * (diagH - padT - padB);

  // Frost circle geometry (centered on x=0 reference line, radius = 2 |beta|)
  const showFrost = preset.isMonocyclic && preset.atoms.length >= 3 && preset.atoms.length <= 8;
  const frostCx = 166;
  const frostCy = xToY(0);
  const frostR = Math.abs(xToY(2) - xToY(0));

  // Filter energy-ladder right labels to avoid vertical overlap on dense systems (e.g. N=10)
  const visibleGroupLabels = useMemo(() => {
    const priorityOrder: number[] = [];
    const findGrpIdx = (moIdx: number) =>
      energyGroups.findIndex((grp) => grp.some((m) => m.index === moIdx));

    const selGrp = findGrpIdx(safeMoIdx);
    const homoGrp = findGrpIdx(solution.homoIdx);
    const lumoGrp = findGrpIdx(solution.lumoIdx);
    if (selGrp >= 0) priorityOrder.push(selGrp);
    if (homoGrp >= 0) priorityOrder.push(homoGrp);
    if (lumoGrp >= 0) priorityOrder.push(lumoGrp);
    for (let i = 0; i < energyGroups.length; i += 1) priorityOrder.push(i);

    const kept = new Set<number>();
    const keptYs: number[] = [];
    for (const gIdx of priorityOrder) {
      if (kept.has(gIdx)) continue;
      const y = xToY(energyGroups[gIdx][0].xVal);
      const collides = keptYs.some((ky) => Math.abs(ky - y) < 14);
      if (!collides || gIdx === selGrp) {
        kept.add(gIdx);
        keptYs.push(y);
      }
    }
    return kept;
  }, [energyGroups, safeMoIdx, solution.homoIdx, solution.lumoIdx]);

  const nodalFlipCount = useMemo(
    () =>
      preset.bonds.reduce((cnt, bond) => {
        const c1 = selectedMo.coeffs[bond.a];
        const c2 = selectedMo.coeffs[bond.b];
        return c1 * c2 < -1e-4 ? cnt + 1 : cnt;
      }, 0),
    [preset.bonds, selectedMo]
  );

  const chargeShift = preset.atoms.reduce((s, a) => s + a.baseZ, 0) - nElectrons;
  const heteroAtomLabel = preset.atoms[preset.heteroIndex ?? 0].label;
  const heteroLabelTex =
    heteroAtomLabel === 'N' ? '\\mathrm{N}' : `\\mathrm{C_{${heteroAtomLabel.slice(1)}}}`;

  const huckel3D = useMemo(() => {
    const n = preset.atoms.length;
    const cx = preset.atoms.reduce((s, a) => s + a.x, 0) / n;
    const cy = preset.atoms.reduce((s, a) => s + a.y, 0) / n;

    let bondLenSum = 0;
    for (const b of preset.bonds) {
      const a1 = preset.atoms[b.a];
      const a2 = preset.atoms[b.b];
      bondLenSum += Math.hypot(a2.x - a1.x, a2.y - a1.y);
    }
    const avgLen = preset.bonds.length > 0 ? bondLenSum / preset.bonds.length : 80;
    const scale = 1.44 / Math.max(1, avgLen);

    const atoms: PiAtom3D[] = preset.atoms.map((a, idx) => ({
      id: a.id,
      label: a.label,
      x: (a.x - cx) * scale,
      z: (a.y - cy) * scale,
      coeff: selectedMo.coeffs[idx] ?? 0,
      isHeteroN: a.label === 'N',
    }));

    const bonds: PiBond3D[] = preset.bonds.map((b) => ({
      a: b.a,
      b: b.b,
      isDouble: b.isDoubleRef,
    }));

    return { atoms, bonds };
  }, [preset, selectedMo]);

  const selectedBadge =
    safeMoIdx === solution.homoIdx
      ? 'HOMO'
      : safeMoIdx === solution.lumoIdx
        ? 'LUMO'
        : undefined;

  return (
    <section id="huckel-mo" className="border-b border-slate-200 bg-white py-10 dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 dark:border-slate-800 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <ToolChapterKicker toolId="huckel-mo" />
            <h1 className="mt-1.5 font-serif text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-100 sm:text-4xl">
              H&uuml;ckel Molecular Orbital (<KatexInline tex="\pi\text{-HMO}" />) Explorer
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              <KatexProse text={'Diagonalize exact topological $H_{\\pi}$ matrices ($H_{rr} = \\alpha + h_r\\beta$, $H_{rs} = k_{rs}\\beta$) to visualize Frost–Musulin circles, delocalization energy $\\mathrm{DE}_\\pi$, LCAO $p_z$ phase lobes, and Coulson $\\pi$-bond orders.'} />
            </p>
          </div>
          <button
            type="button"
            onClick={resetCurrent}
            className="inline-flex items-center gap-1.5 self-start rounded-md border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset Preset
          </button>
        </div>

        {/* Conjugated System Dropdown */}
        <div className="mt-7 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-3">
              <label
                htmlFor="huckel-molecule-select"
                className="text-xs font-semibold uppercase tracking-wider text-slate-600 whitespace-nowrap dark:text-slate-400"
              >
                Conjugated System
              </label>
              <LatexSelect
                id="huckel-molecule-select"
                ariaLabel="Conjugated System"
                value={presetId}
                onChange={(val) => {
                  const found = HUCKEL_PRESETS.find((p) => p.id === val);
                  if (found) selectPreset(found);
                }}
                className="min-w-[260px]"
                options={HUCKEL_PRESETS.map((p) => ({
                  value: p.id,
                  label: (
                    <span className="inline-flex flex-wrap items-center gap-1.5">
                      <span>{p.label}</span>
                      <span className="text-slate-500 font-normal dark:text-slate-400">
                        ({p.atoms.length} sites, <KatexInline tex={`${p.defaultElectrons}\\pi`} />)
                      </span>
                    </span>
                  ),
                }))}
              />
            </div>
            <div className="text-xs font-medium text-slate-600 dark:text-slate-400">
              <KatexInline tex={preset.formulaTex} className="font-semibold text-slate-800 dark:text-slate-100" />
              <span className="mx-2 text-slate-300 dark:text-slate-700" aria-hidden="true">·</span>
              <span>
                {preset.atoms.length} <KatexInline tex="\pi" /> centers
              </span>
              <span className="mx-2 text-slate-300 dark:text-slate-700" aria-hidden="true">·</span>
              <span>
                <KatexProse text={solution.classification} />
              </span>
            </div>
          </div>
          <p className="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            <KatexProse text={preset.note} />
          </p>
        </div>

        {/* Main Workbench */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Left Controls */}
          <div className="lg:col-span-4 space-y-5">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 space-y-5 dark:border-slate-800 dark:bg-slate-900">
              {/* Electron Count / Redox State */}
              <div>
                <div className="flex items-center justify-between text-xs font-medium text-slate-700 dark:text-slate-300">
                  <span>
                    <KatexInline tex="\pi" />-Electron Count (<KatexInline tex="N_\pi" />)
                  </span>
                  <span className="font-mono font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                    <KatexInline tex={`N_\\pi = ${nElectrons}\\;\\mathrm{e^-}`} /> (
                    {chargeShift === 0
                      ? 'neutral'
                      : <KatexInline tex={`q = ${chargeShift > 0 ? `+${chargeShift}` : chargeShift}`} />}
                    )
                  </span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={preset.atoms.length * 2}
                  step={1}
                  value={nElectrons}
                  onChange={(e) => setNElectrons(parseInt(e.target.value, 10))}
                  aria-label="Number of pi electrons"
                  className="mt-2 w-full accent-blue-700 dark:accent-blue-500 cursor-pointer"
                />
                <div className="mt-1 flex justify-between font-mono text-[10px] text-slate-400 dark:text-slate-500">
                  <span>
                    1 <KatexInline tex="\mathrm{e^-}" />
                  </span>
                  <span>
                    {preset.defaultElectrons} <KatexInline tex="\mathrm{e^-}" /> (Neutral)
                  </span>
                  <span>
                    {preset.atoms.length * 2} <KatexInline tex="\mathrm{e^-}" />
                  </span>
                </div>
              </div>

              {/* Coulomb Heteroatom Shift h_X */}
              <div>
                <div className="flex items-center justify-between text-xs font-medium text-slate-700 dark:text-slate-300">
                  <span>
                    Heteroatom Shift <KatexInline tex={`h_{${heteroLabelTex}}`} />
                  </span>
                  <span className="font-mono font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                    {hParam.toFixed(2)} <KatexInline tex="\beta" />
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={1.8}
                  step={0.05}
                  value={hParam}
                  onChange={(e) => setHParam(parseFloat(e.target.value))}
                  aria-label="Heteroatom Coulomb parameter h"
                  className="mt-2 w-full accent-blue-700 dark:accent-blue-500 cursor-pointer"
                />
                <div className="mt-1 flex justify-between font-mono text-[10px] text-slate-400 dark:text-slate-500">
                  <span>
                    0.00 (Pure <KatexInline tex="\mathrm{C}" />)
                  </span>
                  <span>
                    0.50 (Pyridine <KatexInline tex="\mathrm{N}" />)
                  </span>
                  <span>1.80 (Strong EWG)</span>
                </div>
              </div>

              {/* Single-Bond Alternation / Resonance Scaling k */}
              <div>
                <div className="flex items-center justify-between text-xs font-medium text-slate-700 dark:text-slate-300">
                  <span>
                    Resonance Alternation <KatexInline tex="k_{\mathrm{single}}" />
                  </span>
                  <span className="font-mono font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                    {kAlt.toFixed(2)} <KatexInline tex="\beta" />
                  </span>
                </div>
                <input
                  type="range"
                  min={0.4}
                  max={1.2}
                  step={0.05}
                  value={kAlt}
                  onChange={(e) => setKAlt(parseFloat(e.target.value))}
                  aria-label="Bond resonance alternation factor k"
                  className="mt-2 w-full accent-blue-700 dark:accent-blue-500 cursor-pointer"
                />
                <div className="mt-1 flex justify-between font-mono text-[10px] text-slate-400 dark:text-slate-500">
                  <span>0.40 (Localized)</span>
                  <span>1.00 (Ideal H&uuml;ckel)</span>
                  <span>1.20</span>
                </div>
              </div>

              {/* Inspected Molecular Orbital Selector */}
              <div>
                <div className="flex items-center justify-between text-xs font-medium text-slate-700 dark:text-slate-300">
                  <label htmlFor="huckel-mo-select">
                    Inspected MO <KatexInline tex="\psi_k" />
                  </label>
                  <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                    <KatexInline
                      tex={`E_{${safeMoIdx + 1}} = \\alpha ${
                        selectedMo.xVal >= 0 ? '+' : '-'
                      } ${Math.abs(selectedMo.xVal).toFixed(3)}\\beta`}
                    />
                  </span>
                </div>
                <LatexSelect
                  id="huckel-mo-select"
                  ariaLabel="Inspected MO psi_k"
                  value={String(safeMoIdx)}
                  onChange={(val) => setSelectedMoIdx(Number(val))}
                  className="mt-2 w-full"
                  options={solution.mos.map((m) => {
                    const roleTag =
                      m.index === solution.homoIdx
                        ? ' [HOMO]'
                        : m.index === solution.lumoIdx
                          ? ' [LUMO]'
                          : '';
                    return {
                      value: String(m.index),
                      label: (
                        <span className="inline-flex flex-wrap items-center gap-1.5">
                          <KatexInline
                            tex={`\\psi_{${m.index + 1}},\\; E_{${m.index + 1}} = \\alpha ${
                              m.xVal >= 0 ? '+' : '-'
                            } ${Math.abs(m.xVal).toFixed(3)}\\beta`}
                          />
                          {roleTag && (
                            <span className="font-mono text-xs font-semibold text-blue-700 dark:text-blue-400">
                              {roleTag}
                            </span>
                          )}
                        </span>
                      ),
                    };
                  })}
                />
              </div>
            </div>

            {/* Secular Equations & Quantum Observables Card */}
            <div className="rounded-xl border border-slate-200 bg-white p-4 text-xs text-slate-600 space-y-2.5 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
              <p className="font-semibold text-slate-800 dark:text-slate-100">
                H&uuml;ckel Secular Equations (<KatexInline tex={`\\psi_{${safeMoIdx + 1}}`} />)
              </p>
              <div className="grid grid-cols-2 gap-2">
                <div className="rounded-lg border border-slate-100 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-900">
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Occupancy <KatexInline tex={`n_{${safeMoIdx + 1}}`} />
                  </p>
                  <p className="mt-0.5 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                    {selectedMo.occupancy} <KatexInline tex="\mathrm{e^-}" /> ({nodalFlipCount}{' '}
                    {nodalFlipCount === 1 ? 'flip' : 'flips'})
                  </p>
                </div>
                <div className="rounded-lg border border-slate-100 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-900">
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Unpaired Spins
                  </p>
                  <p className="mt-0.5 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                    {solution.unpairedCount} <KatexInline tex="\mathrm{e^-}" /> (
                    {solution.unpairedCount === 0 ? 'Closed' : 'Open'})
                  </p>
                </div>
              </div>
              <div className="rounded-lg bg-slate-50 px-3.5 py-3 text-slate-900 space-y-2.5 dark:bg-slate-900 dark:text-slate-100">
                <div className="flex flex-col items-center gap-2.5 py-1 text-base">
                  <KatexInline tex="\displaystyle \det\!\left(\mathbf{H}_\pi - E\mathbf{I}\right) = 0" />
                  <KatexInline tex="\displaystyle E_k = \alpha + x_k\beta" />
                </div>
                <div className="border-t border-slate-200/80 pt-2.5 flex flex-wrap items-center justify-around gap-3 text-sm sm:text-base text-slate-800 dark:border-slate-800 dark:text-slate-200">
                  <KatexInline tex="\displaystyle q_r = \sum_k n_k c_{rk}^2" />
                  <KatexInline tex="\displaystyle p_{rs} = \sum_k n_k c_{rk} c_{sk}" />
                </div>
              </div>
              <p className="leading-relaxed">
                <KatexProse
                  text={
                    'Here $\\alpha$ is the carbon $2p_z$ Coulomb integral, $\\beta < 0$ is the resonance integral ($x_k > 0$ denotes bonding), $q_r$ is atomic $\\pi$-density, and $p_{rs}$ is the Coulson $\\pi$-bond order.'
                  }
                />
              </p>
            </div>
          </div>

          {/* Right Stage: 3D Structure Orbital on Top + Energy Ladder & Coulson Metrics + KPI Grid */}
          <div className="lg:col-span-8 space-y-6">
            <Viewer3DErrorBoundary viewerName="3D Huckel pi-orbital viewer" resetKey={preset.label}>
              <PiOrbitalViewer3D
                moleculeName={preset.label}
                formulaTex={preset.formulaTex}
                levelLabelTex={`\\psi_{${safeMoIdx + 1}}`}
                energyTex={`E_{${safeMoIdx + 1}} = \\alpha ${
                  selectedMo.xVal >= 0 ? '+' : '-'
                } ${Math.abs(selectedMo.xVal).toFixed(3)}\\beta`}
                badgeText={selectedBadge}
                nodalCount={nodalFlipCount}
                atoms={huckel3D.atoms}
                bonds={huckel3D.bonds}
              />
            </Viewer3DErrorBoundary>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {/* Left Chart: Energy Diagram + Frost-Musulin Circle */}
              <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2.5 dark:border-slate-800">
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      MO Energy Ladder {showFrost ? '& Frost Circle' : ''}
                    </h3>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      Click any orbital bar to plot its <KatexInline tex="p_z" /> phases.
                    </p>
                  </div>
                  <span className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
                    <KatexProse text={solution.classification} />
                  </span>
                </div>

                <div className="relative mt-3 pl-8 pb-4">
                  <div className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 -rotate-90 text-xs font-medium text-slate-600 whitespace-nowrap dark:text-slate-400">
                    <KatexInline tex="(E - \alpha)/\beta" />
                  </div>

                  <svg
                    viewBox={`0 0 ${diagW} ${diagH}`}
                    className="w-full h-auto select-none"
                    role="img"
                    aria-label="Huckel molecular orbital energy diagram"
                  >
                    {/* Y-axis ticks (+2, +1, 0, -1, -2) */}
                    {[2, 1, 0, -1, -2].map((val) => {
                      const y = xToY(val);
                      const isZero = val === 0;
                      return (
                        <g key={`yt-${val}`}>
                          <line
                            x1={padL}
                            x2={diagW - padR}
                            y1={y}
                            y2={y}
                            stroke={isZero ? 'var(--diagram-faint)' : 'var(--diagram-grid)'}
                            strokeWidth={isZero ? 1.4 : 1}
                            strokeDasharray={isZero ? '4 4' : undefined}
                          />
                          <text
                            x={padL - 8}
                            y={y + 4}
                            textAnchor="end"
                            className="fill-slate-500 font-mono text-[10px] dark:fill-slate-400"
                          >
                            {val > 0 ? `+${val}` : `${val}`}
                          </text>
                        </g>
                      );
                    })}

                    {/* Non-bonding E = alpha tag */}
                    <text
                      x={diagW - padR}
                      y={xToY(0) - 5}
                      textAnchor="end"
                      className="fill-slate-500 font-mono text-[10px] dark:fill-slate-400"
                    >
                      E = {'\u03b1'} (NB)
                    </text>

                    {/* Frost-Musulin Circle overlay for monocyclic rings */}
                    {showFrost && (
                      <g opacity={0.38}>
                        <circle
                          cx={frostCx}
                          cy={frostCy}
                          r={frostR}
                          fill="none"
                          stroke="var(--diagram-blue)"
                          strokeWidth={1.3}
                          strokeDasharray="3 3"
                        />
                        {hParam === 0 && Math.abs(kAlt - 1) < 1e-3 && (
                          <polygon
                            points={Array.from({ length: preset.atoms.length }, (_, k) => {
                              const ang = Math.PI / 2 + (2 * Math.PI * k) / preset.atoms.length;
                              const px = frostCx + frostR * Math.cos(ang);
                              const py = frostCy + frostR * Math.sin(ang);
                              return `${px.toFixed(1)},${py.toFixed(1)}`;
                            }).join(' ')}
                            fill="none"
                            stroke="var(--diagram-blue)"
                            strokeWidth={1.2}
                          />
                        )}
                      </g>
                    )}

                    {/* Degenerate Energy Levels */}
                    {energyGroups.map((grp, gIdx) => {
                      const y = xToY(grp[0].xVal);
                      const count = grp.length;
                      const slotW = count === 1 ? 64 : count === 2 ? 48 : 36;
                      const gap = 14;
                      const totalW = count * slotW + (count - 1) * gap;
                      const startX = frostCx - totalW / 2;

                      return (
                        <g key={`grp-${gIdx}`}>
                          {grp.map((mo, mPos) => {
                            const lx = startX + mPos * (slotW + gap);
                            const rx = lx + slotW;
                            const midX = (lx + rx) / 2;
                            const isSel = mo.index === safeMoIdx;
                            const isHomo = mo.index === solution.homoIdx;
                            const isLumo = mo.index === solution.lumoIdx;

                            return (
                              <g
                                key={`lvl-${mo.index}`}
                                onClick={() => setSelectedMoIdx(mo.index)}
                                className="cursor-pointer"
                              >
                                <rect
                                  x={lx - 4}
                                  y={y - 12}
                                  width={slotW + 8}
                                  height={24}
                                  fill="transparent"
                                />
                                <line
                                  x1={lx}
                                  x2={rx}
                                  y1={y}
                                  y2={y}
                                  stroke={isSel ? 'var(--diagram-blue)' : mo.occupancy > 0 ? 'var(--diagram-ink)' : 'var(--diagram-muted)'}
                                  strokeWidth={isSel ? 3 : 2}
                                />

                                {/* Spin arrows */}
                                {mo.occupancy >= 1 && (
                                  <g transform={`translate(${midX - (mo.occupancy === 2 ? 5 : 0)}, ${y})`}>
                                    <line x1={0} y1={7} x2={0} y2={-7} stroke="var(--diagram-ink)" strokeWidth={1.6} />
                                    <polygon points="0,-9 -3,-4 3,-4" fill="var(--diagram-ink)" />
                                  </g>
                                )}
                                {mo.occupancy === 2 && (
                                  <g transform={`translate(${midX + 5}, ${y})`}>
                                    <line x1={0} y1={-7} x2={0} y2={7} stroke="var(--diagram-ink)" strokeWidth={1.6} />
                                    <polygon points="0,9 -3,4 3,4" fill="var(--diagram-ink)" />
                                  </g>
                                )}

                                {/* Label on outer side (collision-filtered) */}
                                {mPos === count - 1 && visibleGroupLabels.has(gIdx) && (
                                  <text
                                    x={rx + 8}
                                    y={y + 3.5}
                                    className={`font-mono text-[10px] ${
                                      isSel ? 'fill-blue-700 font-bold dark:fill-blue-400' : 'fill-slate-500 dark:fill-slate-400'
                                    }`}
                                  >
                                    {mo.xVal >= 0 ? `+${mo.xVal.toFixed(2)}` : mo.xVal.toFixed(2)}
                                    {isHomo ? ' H' : isLumo ? ' L' : ''}
                                  </text>
                                )}
                              </g>
                            );
                          })}
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </div>

              {/* Right Panel: Coulson Bond Orders & Atomic Populations */}
              <div className="rounded-xl border border-slate-200 bg-white p-4 flex flex-col justify-between dark:border-slate-800 dark:bg-slate-950">
                <div>
                  <div className="border-b border-slate-100 pb-2.5 dark:border-slate-800">
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      LCAO Coefficients (<KatexInline tex={`c_{r,${safeMoIdx + 1}}`} />), Bond Orders (<KatexInline tex="p_{rs}" />) &amp; <KatexInline tex="\delta_r" />
                    </h3>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      Numerical <KatexInline tex="\pi" />-density and Coulson bond orders across the conjugated frame.
                    </p>
                  </div>

                  <div className="mt-3 space-y-3">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-1.5 dark:text-slate-400">
                        Atomic Sites (<KatexInline tex={`c_{r,${safeMoIdx + 1}},\\; q_r,\\; \\delta_r`} />)
                      </p>
                      <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
                        {preset.atoms.map((atom, rIdx) => {
                          const coeff = selectedMo.coeffs[rIdx];
                          const delta = solution.deltaAtoms[rIdx];
                          return (
                            <div
                              key={`site-stat-${rIdx}`}
                              className="flex items-center justify-between rounded-md border border-slate-100 bg-slate-50 px-2 py-1.5 text-[11px] font-mono tabular-nums dark:border-slate-800 dark:bg-slate-900"
                            >
                              <span className="font-semibold text-slate-800 dark:text-slate-200">{atom.label}</span>
                              <span
                                className={
                                  Math.abs(coeff) < 1e-3
                                    ? 'text-slate-400 dark:text-slate-500'
                                    : coeff >= 0
                                      ? 'text-blue-700 font-semibold dark:text-blue-400'
                                      : 'text-rose-700 font-semibold dark:text-rose-400'
                                }
                                title={`Coefficient c_r = ${coeff.toFixed(3)}, formal charge delta_r = ${delta.toFixed(3)}`}
                              >
                                {coeff >= 0 ? `+${coeff.toFixed(2)}` : coeff.toFixed(2)}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-1.5 dark:text-slate-400">
                        Coulson <KatexInline tex="\pi" />-Bond Orders (<KatexInline tex="p_{rs}" />)
                      </p>
                      <div className="grid grid-cols-2 gap-1.5">
                        {preset.bonds.map((bond, bIdx) => {
                          const a1 = preset.atoms[bond.a];
                          const a2 = preset.atoms[bond.b];
                          const pVal = solution.bondOrders[bIdx];
                          const c1 = selectedMo.coeffs[bond.a];
                          const c2 = selectedMo.coeffs[bond.b];
                          const hasNode = c1 * c2 < -1e-4;
                          return (
                            <div
                              key={`bond-stat-${bIdx}`}
                              className="flex items-center justify-between rounded-md border border-slate-100 bg-slate-50 px-2.5 py-1.5 text-[11px] font-mono tabular-nums dark:border-slate-800 dark:bg-slate-900"
                            >
                              <span className="text-slate-700 dark:text-slate-300">
                                {a1.label}–{a2.label}
                              </span>
                              <span className="flex items-center gap-1.5 font-semibold text-slate-900 dark:text-slate-100">
                                {pVal.toFixed(3)}
                                {hasNode && (
                                  <span className="text-[10px] font-medium text-rose-600 dark:text-rose-400">node</span>
                                )}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-2 text-[11px] text-slate-500 dark:border-slate-800 dark:text-slate-400">
                  <span>
                    <KatexInline
                      tex={`q_r \\in [${Math.min(...solution.qAtoms).toFixed(2)},\\; ${Math.max(
                        ...solution.qAtoms
                      ).toFixed(2)}]`}
                    />
                  </span>
                  <span>
                    Max{' '}
                    <KatexInline
                      tex={`|\\delta_r| = ${Math.max(
                        ...solution.deltaAtoms.map((d) => Math.abs(d))
                      ).toFixed(3)}`}
                    />
                  </span>
                </div>
              </div>
            </div>

            {/* 4-Column Quantitative KPI Grid */}
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Total <KatexInline tex="E_\pi" />
                </p>
                <p className="mt-1 font-mono text-lg font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                  <KatexInline tex={`${nElectrons}\\alpha + ${solution.totalBetaCoeff.toFixed(3)}\\beta`} />
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Delocalization <KatexInline tex="\mathrm{DE}_\pi" />
                </p>
                <p className="mt-1 font-mono text-xl font-semibold text-blue-700 tabular-nums dark:text-blue-400">
                  <KatexInline tex={`${solution.delocBeta.toFixed(3)}|\\beta|`} />
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  <KatexInline tex="\mathrm{HOMO\text{–}LUMO}" /> Gap
                </p>
                <p className="mt-1 font-mono text-xl font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                  <KatexInline tex={`${solution.gapBeta.toFixed(3)}|\\beta|`} />
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Electronic Character
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">
                  <KatexProse text={solution.classification} />
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
