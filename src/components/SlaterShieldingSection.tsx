import { useMemo, useState } from 'react';
import { Activity, Layers, TrendingUp } from 'lucide-react';
import { ELEMENTS } from '../data/elements';
import { ToolChapterKicker } from './ToolChapterKicker';
import { KatexInline, KatexProse } from './KatexInline';
import { SlaterShieldingViewer3D, type SlaterShell3D } from './SlaterShieldingViewer3D';
import { Viewer3DErrorBoundary } from './ErrorBoundary';

interface SlaterGroup {
  id: string;
  label: string;
  tex: string;
  n: number;
  nStar: number;
  kind: '1s' | 'sp' | 'd';
}

const SLATER_GROUPS: SlaterGroup[] = [
  { id: '1s', label: '1s', tex: '(1s)', n: 1, nStar: 1.0, kind: '1s' },
  { id: '2sp', label: '2s,2p', tex: '(2s,2p)', n: 2, nStar: 2.0, kind: 'sp' },
  { id: '3sp', label: '3s,3p', tex: '(3s,3p)', n: 3, nStar: 3.0, kind: 'sp' },
  { id: '3d', label: '3d', tex: '(3d)', n: 3, nStar: 3.0, kind: 'd' },
  { id: '4sp', label: '4s,4p', tex: '(4s,4p)', n: 4, nStar: 3.7, kind: 'sp' },
  { id: '4d', label: '4d', tex: '(4d)', n: 4, nStar: 3.7, kind: 'd' },
  { id: '5sp', label: '5s,5p', tex: '(5s,5p)', n: 5, nStar: 4.0, kind: 'sp' },
];

interface SubshellEntry {
  groupId: string;
  subshell: string;
  cap: number;
}

const AUFBAU_SUBSHELLS: SubshellEntry[] = [
  { groupId: '1s', subshell: '1s', cap: 2 },
  { groupId: '2sp', subshell: '2s', cap: 2 },
  { groupId: '2sp', subshell: '2p', cap: 6 },
  { groupId: '3sp', subshell: '3s', cap: 2 },
  { groupId: '3sp', subshell: '3p', cap: 6 },
  { groupId: '4sp', subshell: '4s', cap: 2 },
  { groupId: '3d', subshell: '3d', cap: 10 },
  { groupId: '4sp', subshell: '4p', cap: 6 },
  { groupId: '5sp', subshell: '5s', cap: 2 },
  { groupId: '4d', subshell: '4d', cap: 10 },
  { groupId: '5sp', subshell: '5p', cap: 6 },
];

const GROUND_OVERRIDES: Record<number, Record<string, number>> = {
  24: { '3d': 5, '4sp': 1 },
  29: { '3d': 10, '4sp': 1 },
  41: { '4d': 4, '5sp': 1 },
  42: { '4d': 5, '5sp': 1 },
  44: { '4d': 7, '5sp': 1 },
  45: { '4d': 8, '5sp': 1 },
  46: { '4d': 10, '5sp': 0 },
  47: { '4d': 10, '5sp': 1 },
};

function getGroupOccupancies(atomicNumber: number, charge: number): Record<string, number> {
  const counts: Record<string, number> = {
    '1s': 0,
    '2sp': 0,
    '3sp': 0,
    '3d': 0,
    '4sp': 0,
    '4d': 0,
    '5sp': 0,
  };

  if (charge === 0 && GROUND_OVERRIDES[atomicNumber]) {
    let rem = atomicNumber;
    for (const entry of AUFBAU_SUBSHELLS) {
      if (
        entry.groupId === '3d' ||
        entry.groupId === '4sp' ||
        entry.groupId === '4d' ||
        entry.groupId === '5sp'
      ) {
        if (atomicNumber <= 30 && (entry.groupId === '3d' || entry.groupId === '4sp')) continue;
        if (atomicNumber > 30 && (entry.groupId === '4d' || entry.groupId === '5sp')) continue;
      }
      const add = Math.min(rem, entry.cap);
      counts[entry.groupId] += add;
      rem -= add;
      if (rem <= 0) break;
    }
    const ov = GROUND_OVERRIDES[atomicNumber];
    for (const [gid, val] of Object.entries(ov)) {
      counts[gid] = val;
    }
    return counts;
  }

  const neutral = charge !== 0 ? getGroupOccupancies(atomicNumber, 0) : null;
  if (neutral && charge > 0) {
    let toRemove = charge;
    const removalOrder = ['5sp', '4d', '4sp', '3d', '3sp', '2sp', '1s'];
    for (const gid of removalOrder) {
      if (toRemove <= 0) break;
      const take = Math.min(neutral[gid], toRemove);
      neutral[gid] -= take;
      toRemove -= take;
    }
    return neutral;
  }

  let totalElectrons = Math.max(1, atomicNumber - charge);
  for (const entry of AUFBAU_SUBSHELLS) {
    const add = Math.min(totalElectrons, entry.cap);
    counts[entry.groupId] += add;
    totalElectrons -= add;
    if (totalElectrons <= 0) break;
  }
  return counts;
}

interface SlaterBreakdownRow {
  group: SlaterGroup;
  totalInGroup: number;
  shieldingCount: number;
  weight: number;
  contribution: number;
}

interface SlaterAnalysis {
  targetGroup: SlaterGroup;
  sigma: number;
  zEff: number;
  orbitalEnergyEv: number;
  bohrRadiusPm: number;
  rows: SlaterBreakdownRow[];
}

const BOHR_RADIUS_PM = 52.9177;

function computeSlaterAnalysis(
  z: number,
  occupancies: Record<string, number>,
  targetGroupId: string
): SlaterAnalysis {
  const targetIdx = SLATER_GROUPS.findIndex((g) => g.id === targetGroupId);
  const targetGroup = SLATER_GROUPS[Math.max(0, targetIdx)];

  let sigma = 0;
  const rows: SlaterBreakdownRow[] = [];

  for (let i = 0; i < SLATER_GROUPS.length; i += 1) {
    const grp = SLATER_GROUPS[i];
    const occ = occupancies[grp.id] ?? 0;
    if (occ === 0) continue;

    let weight = 0;
    let shieldingCount = occ;

    if (i > targetIdx) {
      weight = 0;
      shieldingCount = occ;
    } else if (i === targetIdx) {
      shieldingCount = Math.max(0, occ - 1);
      weight = targetGroup.kind === '1s' ? 0.3 : 0.35;
    } else if (targetGroup.kind === 'd') {
      weight = 1.0;
    } else {
      if (grp.n === targetGroup.n - 1) {
        weight = 0.85;
      } else if (grp.n <= targetGroup.n - 2) {
        weight = 1.0;
      } else {
        weight = 0.35;
      }
    }

    const contribution = shieldingCount * weight;
    sigma += contribution;
    rows.push({
      group: grp,
      totalInGroup: occ,
      shieldingCount,
      weight,
      contribution,
    });
  }

  const zEff = Math.max(0.1, z - sigma);
  const orbitalEnergyEv = -13.6057 * Math.pow(zEff / targetGroup.nStar, 2);
  const bohrRadiusPm = ((targetGroup.nStar * targetGroup.nStar) / zEff) * BOHR_RADIUS_PM;

  return {
    targetGroup,
    sigma,
    zEff,
    orbitalEnergyEv,
    bohrRadiusPm,
    rows,
  };
}

function getOutermostGroupId(occupancies: Record<string, number>): string {
  for (let i = SLATER_GROUPS.length - 1; i >= 0; i -= 1) {
    if ((occupancies[SLATER_GROUPS[i].id] ?? 0) > 0) {
      return SLATER_GROUPS[i].id;
    }
  }
  return '1s';
}

function formatIonTex(symbol: string, charge: number): string {
  if (charge === 0) return `\\mathrm{${symbol}}`;
  const mag = Math.abs(charge) === 1 ? '' : String(Math.abs(charge));
  const sign = charge > 0 ? '+' : '-';
  return `\\mathrm{${symbol}^{${mag}${sign}}}`;
}

const CHARGE_OPTIONS = [
  { value: -3, label: '-3 (Trianion)' },
  { value: -2, label: '-2 (Dianion)' },
  { value: -1, label: '-1 (Anion)' },
  { value: 0, label: '0 (Neutral Atom)' },
  { value: 1, label: '+1 (Monocation)' },
  { value: 2, label: '+2 (Dication)' },
  { value: 3, label: '+3 (Trication)' },
];

const ISO_10_SPECIES = [
  { z: 7, q: -3, symbol: 'N' },
  { z: 8, q: -2, symbol: 'O' },
  { z: 9, q: -1, symbol: 'F' },
  { z: 10, q: 0, symbol: 'Ne' },
  { z: 11, q: 1, symbol: 'Na' },
  { z: 12, q: 2, symbol: 'Mg' },
  { z: 13, q: 3, symbol: 'Al' },
];

export function SlaterShieldingSection() {
  const availableElements = useMemo(() => ELEMENTS.filter((e) => e.number <= 54), []);
  const [atomicNumber, setAtomicNumber] = useState<number>(17);
  const [charge, setCharge] = useState<number>(0);
  const [selectedGroupId, setSelectedGroupId] = useState<string>('3sp');
  const [rightAnalysisTab, setRightAnalysisTab] = useState<'ionization' | 'isoelectronic'>(
    'ionization'
  );

  const element = availableElements.find((e) => e.number === atomicNumber) ?? availableElements[0];

  const occupancies = useMemo(
    () => getGroupOccupancies(atomicNumber, charge),
    [atomicNumber, charge]
  );

  const activeGroupId =
    (occupancies[selectedGroupId] ?? 0) > 0
      ? selectedGroupId
      : getOutermostGroupId(occupancies);

  const analysis = useMemo(
    () => computeSlaterAnalysis(atomicNumber, occupancies, activeGroupId),
    [atomicNumber, occupancies, activeGroupId]
  );

  const occupiedGroups = useMemo(
    () => SLATER_GROUPS.filter((g) => (occupancies[g.id] ?? 0) > 0),
    [occupancies]
  );

  // Build 3D shell descriptors scaled physically by Bohr-Slater radius
  const viewerShells: SlaterShell3D[] = useMemo(() => {
    const raw = analysis.rows.map((row) => {
      const shellAnalysis = computeSlaterAnalysis(atomicNumber, occupancies, row.group.id);
      const bohrFactor = (row.group.nStar * row.group.nStar) / shellAnalysis.zEff;
      const radiusWorld =
        0.46 + Math.log1p(bohrFactor * 1.38) * 0.56 + (row.group.id === '3d' ? 0.14 : 0);
      return {
        nStar: row.group.nStar,
        count: row.totalInGroup,
        weight: row.weight,
        radiusWorld,
        isTarget: row.group.id === activeGroupId,
      };
    });
    for (let i = 1; i < raw.length; i += 1) {
      if (raw[i].radiusWorld <= raw[i - 1].radiusWorld + 0.24) {
        raw[i].radiusWorld = raw[i - 1].radiusWorld + 0.24;
      }
    }
    return raw;
  }, [analysis.rows, atomicNumber, occupancies, activeGroupId]);

  // STO radial distribution P(r) ~ r^(2n*) exp(-2 Z_eff r / n*) normalized to max=1
  const radialProfile = useMemo(() => {
    const nStar = analysis.targetGroup.nStar;
    const rPeakScreenedPm = analysis.bohrRadiusPm;
    const rPeakBarePm = ((nStar * nStar) / Math.max(1, atomicNumber)) * BOHR_RADIUS_PM;
    const rMaxPm = Math.max(rPeakScreenedPm * 2.45, rPeakBarePm * 2.45, 5);

    const evalNormSto = (rPm: number, zVal: number) => {
      if (rPm <= 0) return 0;
      const rBohr = Math.max(1e-5, rPm / BOHR_RADIUS_PM);
      const rPeak = (nStar * nStar) / zVal;
      const logRatio =
        2 * nStar * Math.log(rBohr / rPeak) - ((2 * zVal) / nStar) * (rBohr - rPeak);
      return Math.exp(Math.max(-40, Math.min(0, logRatio)));
    };

    const rValues: number[] = [];
    const samples = 140;
    for (let i = 0; i <= samples; i += 1) {
      rValues.push((i / samples) * rMaxPm);
    }
    if (rPeakBarePm > 0 && rPeakBarePm < rMaxPm) rValues.push(rPeakBarePm);
    if (rPeakScreenedPm > 0 && rPeakScreenedPm < rMaxPm) rValues.push(rPeakScreenedPm);
    rValues.sort((a, b) => a - b);

    const pts = rValues.map((rPm) => ({
      rPm,
      screened: evalNormSto(rPm, analysis.zEff),
      bare: evalNormSto(rPm, atomicNumber),
    }));

    return { pts, rMaxPm, rPeakScreenedPm, rPeakBarePm };
  }, [analysis.targetGroup.nStar, analysis.bohrRadiusPm, analysis.zEff, atomicNumber]);

  const successiveIonizations = useMemo(() => {
    const steps: Array<{
      step: number;
      removedGroupTex: string;
      zEffVal: number;
      ieKjMol: number;
      isCoreJump: boolean;
    }> = [];
    const maxSteps = Math.min(6, Math.max(1, atomicNumber - Math.max(0, charge)));
    let prevShellN = -1;
    for (let k = 0; k < maxSteps; k += 1) {
      const q = charge + k;
      const occ = getGroupOccupancies(atomicNumber, q);
      const outId = getOutermostGroupId(occ);
      const res = computeSlaterAnalysis(atomicNumber, occ, outId);
      const ieEv = Math.abs(res.orbitalEnergyEv);
      const ieKjMol = ieEv * 96.4853;
      const isCoreJump = prevShellN !== -1 && res.targetGroup.n < prevShellN;
      prevShellN = res.targetGroup.n;
      steps.push({
        step: k + 1,
        removedGroupTex: res.targetGroup.tex,
        zEffVal: res.zEff,
        ieKjMol,
        isCoreJump,
      });
    }
    return steps;
  }, [atomicNumber, charge]);

  const isoelectronicSeries = useMemo(() => {
    return ISO_10_SPECIES.map((sp) => {
      const occ = getGroupOccupancies(sp.z, sp.q);
      const res = computeSlaterAnalysis(sp.z, occ, '2sp');
      return {
        ...sp,
        ionTex: formatIonTex(sp.symbol, sp.q),
        sigma: res.sigma,
        zEff: res.zEff,
        radiusPm: res.bohrRadiusPm,
      };
    });
  }, []);

  const periodicitySeries = useMemo(() => {
    return ELEMENTS.filter((e) => e.number <= 36).map((el) => {
      const occ = getGroupOccupancies(el.number, 0);
      const outId = getOutermostGroupId(occ);
      const res = computeSlaterAnalysis(el.number, occ, outId);
      return {
        z: el.number,
        symbol: el.symbol,
        zEff: res.zEff,
        ie1Kj: el.ionizationEnergy ?? 0,
      };
    });
  }, []);

  const handleElementChange = (nextZ: number) => {
    setAtomicNumber(nextZ);
    const nextCharge = nextZ - charge < 1 ? 0 : charge;
    setCharge(nextCharge);
    const occ = getGroupOccupancies(nextZ, nextCharge);
    setSelectedGroupId(getOutermostGroupId(occ));
  };

  const handleChargeChange = (nextCharge: number) => {
    setCharge(nextCharge);
    const occ = getGroupOccupancies(atomicNumber, nextCharge);
    if ((occ[selectedGroupId] ?? 0) === 0) {
      setSelectedGroupId(getOutermostGroupId(occ));
    }
  };

  const ionLabelTex = formatIonTex(element.symbol, charge);

  // Radial STO SVG coordinates
  const radW = 500;
  const radH = 200;
  const radPadL = 42;
  const radPadR = 18;
  const radPadT = 20;
  const radPadB = 30;
  const radPlotW = radW - radPadL - radPadR;
  const radPlotH = radH - radPadT - radPadB;
  const mapRadX = (rPm: number) => radPadL + (rPm / radialProfile.rMaxPm) * radPlotW;
  const mapRadY = (val: number) => radPadT + (1 - val) * radPlotH;

  const screenedStoPath = radialProfile.pts
    .map(
      (pt, i) =>
        `${i === 0 ? 'M' : 'L'}${mapRadX(pt.rPm).toFixed(1)},${mapRadY(pt.screened).toFixed(1)}`
    )
    .join(' ');
  const screenedStoArea = `${screenedStoPath} L${mapRadX(radialProfile.rMaxPm).toFixed(
    1
  )},${mapRadY(0).toFixed(1)} L${mapRadX(0).toFixed(1)},${mapRadY(0).toFixed(1)} Z`;
  const bareStoPath = radialProfile.pts
    .map(
      (pt, i) =>
        `${i === 0 ? 'M' : 'L'}${mapRadX(pt.rPm).toFixed(1)},${mapRadY(pt.bare).toFixed(1)}`
    )
    .join(' ');

  // Periodicity dual-axis SVG coordinates
  const trW = 880;
  const trH = 228;
  const padL = 48;
  const padR = 54;
  const padT = 22;
  const padB = 32;
  const plotW = trW - padL - padR;
  const plotH = trH - padT - padB;
  const mapZ = (z: number) => padL + ((z - 1) / 35) * plotW;
  const mapZeffY = (zeff: number) => padT + (1 - zeff / 8.5) * plotH;
  const mapIeY = (ie: number) => padT + (1 - ie / 2500) * plotH;

  const zeffPath = periodicitySeries
    .map((pt, i) => `${i === 0 ? 'M' : 'L'}${mapZ(pt.z).toFixed(1)},${mapZeffY(pt.zEff).toFixed(1)}`)
    .join(' ');
  const iePath = periodicitySeries
    .map((pt, i) => `${i === 0 ? 'M' : 'L'}${mapZ(pt.z).toFixed(1)},${mapIeY(pt.ie1Kj).toFixed(1)}`)
    .join(' ');

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Editorial Header */}
      <div className="border-b border-slate-200 pb-6 dark:border-slate-800">
        <ToolChapterKicker toolId="slater-shielding" />
        <h1 className="mt-1.5 font-serif text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-100 sm:text-4xl">
          Slater’s Rules, Effective Nuclear Charge &amp; Electrostatic Screening
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          Probe how core and same-group electrons screen nuclear attraction via{' '}
          <KatexInline tex="Z_{\mathrm{eff}} = Z - \sigma" />, compare the screened{' '}
          <KatexInline tex="-\dfrac{Z_{\mathrm{eff}}}{r}" /> potential funnel against the bare{' '}
          <KatexInline tex="-\dfrac{Z}{r}" /> Coulomb well in 3D, and link Slater orbital energies{' '}
          <KatexInline tex="E_{nl} = -13.61\left(\dfrac{Z_{\mathrm{eff}}}{n^*}\right)^2\;\mathrm{eV}" />{' '}
          to periodic trends and core-shell ionization jumps.
        </p>
      </div>

      {/* Primary Two-Zone Workbench */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Left Dropdown Control Rail & Breakdown Table */}
        <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-950 lg:col-span-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="sl-element-select"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                1. Element
              </label>
              <select
                id="sl-element-select"
                value={atomicNumber}
                onChange={(e) => handleElementChange(Number(e.target.value))}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs font-medium text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 cursor-pointer dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              >
                {availableElements.map((el) => (
                  <option key={el.number} value={el.number}>
                    {el.name} ({el.symbol})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
                <label htmlFor="sl-charge-select">2. Ion Charge</label>
                <span className="text-blue-700 dark:text-blue-400">
                  <KatexInline tex={ionLabelTex} />
                </span>
              </div>
              <select
                id="sl-charge-select"
                value={charge}
                onChange={(e) => handleChargeChange(Number(e.target.value))}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs font-medium text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 cursor-pointer dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              >
                {CHARGE_OPTIONS.filter((opt) => atomicNumber - opt.value >= 1).map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="border-t border-slate-100 pt-3.5 dark:border-slate-800">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
              <span>3. Probed Slater Electron Group</span>
              <span className="text-blue-700 dark:text-blue-400">
                <KatexInline tex={analysis.targetGroup.tex} />
              </span>
            </div>
            <div
              role="group"
              aria-label="Probed Slater orbital group"
              className="mt-2 flex flex-wrap gap-1.5"
            >
              {occupiedGroups.map((grp) => {
                const isSelected = grp.id === activeGroupId;
                return (
                  <button
                    key={grp.id}
                    type="button"
                    onClick={() => setSelectedGroupId(grp.id)}
                    aria-pressed={isSelected}
                    className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      isSelected
                        ? 'border-blue-700 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-200'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-white dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-slate-600 dark:hover:bg-slate-800'
                    }`}
                  >
                    <KatexInline tex={grp.tex} />
                  </button>
                );
              })}
            </div>

            <div className="mt-2.5 border-t border-slate-100 pt-2 text-xs text-slate-700 dark:border-slate-800 dark:text-slate-300">
              <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                Slater Configuration:{' '}
              </span>
              <span className="inline-flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                {occupiedGroups.map((grp) => (
                  <span
                    key={grp.id}
                    className={
                      grp.id === activeGroupId
                        ? 'font-semibold text-blue-700 underline underline-offset-4 dark:text-blue-400'
                        : 'text-slate-700 dark:text-slate-300'
                    }
                  >
                    <KatexInline tex={`${grp.tex}^{${occupancies[grp.id]}}`} />
                  </span>
                ))}
              </span>
            </div>
          </div>

          {/* Slater Rule Step-by-Step Breakdown Table */}
          <div className="border-t border-slate-100 pt-3.5 dark:border-slate-800">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                4. Screening Sum <KatexInline tex="\sigma = \sum N_i s_i" />
              </p>
              <span className="text-[11px] text-slate-500 dark:text-slate-400">
                <KatexInline tex={`n^* = ${analysis.targetGroup.nStar.toFixed(1)}`} />
              </span>
            </div>
            <div className="mt-2 overflow-hidden border-t border-b border-slate-200 dark:border-slate-800">
              <table className="w-full text-left text-[11px] tabular-nums">
                <thead className="bg-slate-50 text-slate-500 dark:bg-slate-900 dark:text-slate-400">
                  <tr>
                    <th className="py-1.5 pr-2 font-semibold">Group</th>
                    <th className="px-2 py-1.5 font-semibold text-right">
                      <KatexInline tex="N_i" />
                    </th>
                    <th className="px-2 py-1.5 font-semibold text-right">
                      <KatexInline tex="s_i" />
                    </th>
                    <th className="py-1.5 pl-2 font-semibold text-right">
                      <KatexInline tex="\Delta\sigma_i" />
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {analysis.rows.map((row) => (
                    <tr
                      key={row.group.id}
                      className={
                        row.group.id === activeGroupId ? 'bg-blue-50/70 font-semibold dark:bg-blue-950/40' : ''
                      }
                    >
                      <td className="py-1.5 pr-2 text-slate-800 dark:text-slate-200">
                        <KatexInline tex={row.group.tex} />
                      </td>
                      <td className="px-2 py-1.5 text-right font-mono text-slate-600 dark:text-slate-400">
                        {row.shieldingCount}
                      </td>
                      <td className="px-2 py-1.5 text-right font-mono text-slate-600 dark:text-slate-400">
                        {row.weight.toFixed(2)}
                      </td>
                      <td className="py-1.5 pl-2 text-right font-mono text-slate-900 dark:text-slate-100">
                        {row.contribution.toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="border-t border-slate-200 bg-slate-50 font-semibold text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100">
                  <tr>
                    <td colSpan={3} className="py-1.5 pr-2">
                      Total Screening <KatexInline tex="\sigma" />
                    </td>
                    <td className="py-1.5 pl-2 text-right font-mono text-blue-700 dark:text-blue-400">
                      {analysis.sigma.toFixed(2)}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>
        </div>

        {/* Right 3D Electrostatic Screening Chamber */}
        <div className="space-y-2.5 lg:col-span-8">
          <Viewer3DErrorBoundary viewerName="3D electrostatic screening viewer" resetKey={`${atomicNumber}-${charge}`}>
            <SlaterShieldingViewer3D
              atomicNumber={atomicNumber}
              charge={charge}
              symbol={element.symbol}
              targetLabel={analysis.targetGroup.label}
              zEff={analysis.zEff}
              sigma={analysis.sigma}
              targetRadiusPm={analysis.bohrRadiusPm}
              shells={viewerShells}
            />
          </Viewer3DErrorBoundary>
          <p className="px-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
            <KatexProse
              text={`The $250^\\circ$ cutaway plots the revolved Slater radial probability ridges $P_{n^*}(r)$ above ($y > 0$) and the Coulomb potential well below ($y < 0$). Core screening density (amber) shifts the probed $${analysis.targetGroup.tex}$ peak outward from the unscreened bare-$Z$ wireframe ($r_{\\mathrm{bare}}$) to $r_{\\max} = ${analysis.bohrRadiusPm.toFixed(
                0
              )}\\;\\mathrm{pm}$ above the shallower $V_{\\mathrm{eff}}(r) = -\\dfrac{Z_{\\mathrm{eff}}}{r}$ surface.`}
            />
          </p>
        </div>
      </div>

      {/* Full-Width 4-Column Quantitative KPI Strip */}
      <div className="mt-6 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-950">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-slate-100 dark:lg:divide-slate-800">
          <div className="lg:pr-6">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Effective Nuclear Charge <KatexInline tex="Z_{\mathrm{eff}}" />
            </p>
            <p className="mt-1 font-mono text-2xl font-semibold text-blue-700 tabular-nums dark:text-blue-400">
              {analysis.zEff.toFixed(2)}
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              <KatexInline
                tex={`Z - \\sigma = ${atomicNumber} - ${analysis.sigma.toFixed(2)}`}
              />{' '}
              ({((analysis.zEff / atomicNumber) * 100).toFixed(1)}%)
            </p>
          </div>

          <div className="lg:px-6">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Screening Constant <KatexInline tex="\sigma" />
            </p>
            <p className="mt-1 font-mono text-2xl font-semibold text-slate-900 tabular-nums dark:text-slate-100">
              {analysis.sigma.toFixed(2)}
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Felt by <KatexInline tex={analysis.targetGroup.tex} /> (
              <KatexInline tex={`n^*=${analysis.targetGroup.nStar.toFixed(1)}`} />)
            </p>
          </div>

          <div className="lg:px-6">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Slater Orbital Energy <KatexInline tex="E_{nl}" />
            </p>
            <p className="mt-1 font-mono text-2xl font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
              <KatexInline tex={`${analysis.orbitalEnergyEv.toFixed(2)}\\;\\mathrm{eV}`} />
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              <KatexInline
                tex={`-13.61\\left(\\dfrac{Z_{\\mathrm{eff}}}{n^*}\\right)^2 \\;(${Math.round(
                  Math.abs(analysis.orbitalEnergyEv) * 96.4853
                ).toLocaleString()}\\;\\mathrm{kJ\\,mol^{-1}})`}
              />
            </p>
          </div>

          <div className="lg:pl-6">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Slater Mean Radius <KatexInline tex="\langle r \rangle" /> &amp;{' '}
              <KatexInline tex="IE_1" />
            </p>
            <p className="mt-1 font-mono text-2xl font-semibold text-slate-900 tabular-nums dark:text-slate-100">
              <KatexInline tex={`${analysis.bohrRadiusPm.toFixed(1)}\\;\\mathrm{pm}`} />
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Exp. <KatexInline tex="IE_1" />:{' '}
              {element.ionizationEnergy !== null ? (
                <KatexInline tex={`${element.ionizationEnergy}\\;\\mathrm{kJ\\,mol^{-1}}`} />
              ) : (
                '—'
              )}
            </p>
          </div>
        </div>
      </div>

      {/* Lower Analytical Suite: Radial STO Profile + Ionization/Isoelectronic */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Radial Probability Density P(r) */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-950 lg:col-span-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2.5 dark:border-slate-800">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-800 dark:text-slate-100">
              <Activity className="h-3.5 w-3.5 text-blue-700 dark:text-blue-400" aria-hidden="true" />
              Radial Probability <KatexInline tex="P_{n^*}(r) \propto r^{2n^*} e^{-2 Z_{\mathrm{eff}} r / n^*}" />
            </span>
            <div className="flex items-center gap-3 text-[11px] text-slate-500 dark:text-slate-400">
              <span className="inline-flex items-center gap-1">
                <span className="h-2 w-3 rounded-xs bg-blue-700 dark:bg-blue-500" />
                Screened <KatexInline tex="Z_{\mathrm{eff}}" />
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="h-0.5 w-3 border-t-2 border-dashed border-amber-500" />
                Unscreened <KatexInline tex="Z" />
              </span>
            </div>
          </div>

          <div className="mt-3">
            <div className="flex items-stretch gap-1.5">
              <div className="flex w-8 shrink-0 items-center justify-center">
                <div className="-rotate-90 whitespace-nowrap text-[10px] font-medium text-slate-600 dark:text-slate-400">
                  <KatexInline tex="\dfrac{P(r)}{P_{\max}}" />
                </div>
              </div>
              <svg
                viewBox={`0 0 ${radW} ${radH}`}
                className="min-w-0 flex-1 rounded-lg border border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-900/70"
                role="img"
                aria-label="Slater orbital radial probability density curve comparing screened and bare nuclear charge"
              >
              {[0, 0.5, 1].map((yVal) => (
                <g key={yVal}>
                  <line
                    x1={radPadL}
                    x2={radW - radPadR}
                    y1={mapRadY(yVal)}
                    y2={mapRadY(yVal)}
                    stroke={yVal === 0 ? 'var(--diagram-border)' : 'var(--diagram-grid)'}
                  />
                  <text
                    x={radPadL - 6}
                    y={mapRadY(yVal) + 3}
                    textAnchor="end"
                    fontSize="9.5"
                    fill="var(--diagram-muted)"
                    fontFamily='"CMU Serif", "KaTeX_Main", Georgia, serif'
                  >
                    {yVal.toFixed(1)}
                  </text>
                </g>
              ))}
              {[0, 0.25, 0.5, 0.75, 1].map((frac) => {
                const rVal = frac * radialProfile.rMaxPm;
                const x = mapRadX(rVal);
                return (
                  <text
                    key={frac}
                    x={x}
                    y={radH - 10}
                    textAnchor="middle"
                    fontSize="9.5"
                    fill="var(--diagram-muted)"
                    fontFamily='"CMU Serif", "KaTeX_Main", Georgia, serif'
                  >
                    {radialProfile.rMaxPm < 25 ? rVal.toFixed(1) : rVal.toFixed(0)}
                  </text>
                );
              })}

              <path d={screenedStoArea} fill="rgba(59, 130, 246, 0.16)" />
              <path
                d={bareStoPath}
                fill="none"
                stroke="#f59e0b"
                strokeWidth="1.75"
                strokeDasharray="4 3"
              />
              <path d={screenedStoPath} fill="none" stroke="var(--diagram-blue)" strokeWidth="2.3" />

              {/* Peak vertical markers */}
              <line
                x1={mapRadX(radialProfile.rPeakBarePm)}
                x2={mapRadX(radialProfile.rPeakBarePm)}
                y1={radPadT}
                y2={mapRadY(0)}
                stroke="#f59e0b"
                strokeDasharray="3 3"
                strokeOpacity="0.65"
              />
              <line
                x1={mapRadX(radialProfile.rPeakScreenedPm)}
                x2={mapRadX(radialProfile.rPeakScreenedPm)}
                y1={radPadT}
                y2={mapRadY(0)}
                stroke="var(--diagram-blue)"
                strokeDasharray="3 3"
                strokeOpacity="0.65"
              />
              <circle
                cx={mapRadX(radialProfile.rPeakBarePm)}
                cy={mapRadY(1)}
                r={3.8}
                fill="#f59e0b"
                stroke="var(--diagram-surface)"
                strokeWidth="1.2"
              />
              <circle
                cx={mapRadX(radialProfile.rPeakScreenedPm)}
                cy={mapRadY(1)}
                r={4.2}
                fill="var(--diagram-blue)"
                stroke="var(--diagram-surface)"
                strokeWidth="1.5"
              />
            </svg>
            </div>
            <div className="mt-1.5 pl-9 text-center text-[10px] font-medium text-slate-600 dark:text-slate-400">
              <KatexInline tex="r\;(\mathrm{pm})" />
            </div>
          </div>

          <p className="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            <KatexProse
              text={`Inner shielding expands the radial probability peak from $r_{\\mathrm{bare}} = ${radialProfile.rPeakBarePm.toFixed(
                1
              )}\\;\\mathrm{pm}$ outward to $r_{\\max} = \\dfrac{(n^*)^2}{Z_{\\mathrm{eff}}} a_0 = ${radialProfile.rPeakScreenedPm.toFixed(
                1
              )}\\;\\mathrm{pm}$.`}
            />
          </p>
        </div>

        {/* Tabbed Ionization Ladder / Isoelectronic Contraction */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-950 lg:col-span-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2.5 dark:border-slate-800">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-800 dark:text-slate-100">
              <Layers className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
              {rightAnalysisTab === 'ionization' ? (
                <span>
                  Successive Ionization (<KatexInline tex="I_1 \to I_6" />)
                </span>
              ) : (
                <span>
                  Isoelectronic Contraction (<KatexInline tex="10e^-\;\text{Series}" />)
                </span>
              )}
            </span>

            <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-0.5 dark:bg-slate-900">
              <button
                type="button"
                onClick={() => setRightAnalysisTab('ionization')}
                className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  rightAnalysisTab === 'ionization'
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-slate-100'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                Core Jumps (<KatexInline tex="I_k" />)
              </button>
              <button
                type="button"
                onClick={() => setRightAnalysisTab('isoelectronic')}
                className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  rightAnalysisTab === 'isoelectronic'
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-slate-100'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                <KatexInline tex="10e^-" /> Series
              </button>
            </div>
          </div>

          {rightAnalysisTab === 'ionization' ? (
            <div className="mt-3 space-y-2.5">
              {successiveIonizations.map((st) => {
                const maxIe = Math.max(
                  ...successiveIonizations.map((s) => s.ieKjMol),
                  2500
                );
                const pct = Math.min(100, (st.ieKjMol / maxIe) * 100);
                return (
                  <div key={st.step} className="space-y-1">
                    <div className="flex items-center justify-between text-xs tabular-nums">
                      <span className="font-medium text-slate-700 dark:text-slate-300">
                        <KatexInline tex={`I_${st.step}`} />{' '}
                        <KatexInline tex={st.removedGroupTex} />{' '}
                        <span className="text-[11px] text-slate-500 dark:text-slate-400">
                          (<KatexInline tex={`Z_{\\mathrm{eff}} = ${st.zEffVal.toFixed(2)}`} />)
                        </span>
                        {st.isCoreJump && (
                          <span className="ml-2 font-semibold text-rose-700 dark:text-rose-400">Core Jump</span>
                        )}
                      </span>
                      <span className="font-mono font-semibold text-slate-900 dark:text-slate-100">
                        <KatexInline
                          tex={`${Math.round(st.ieKjMol).toLocaleString()}\\;\\mathrm{kJ\\,mol^{-1}}`}
                        />
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                      <div
                        className={`h-full rounded-full transition-all ${
                          st.isCoreJump ? 'bg-rose-600 dark:bg-rose-500' : 'bg-emerald-600 dark:bg-emerald-500'
                        }`}
                        style={{ width: `${Math.max(4, pct)}%` }}
                      />
                    </div>
                  </div>
                );
              })}
              <p className="pt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                <KatexProse
                  text={`Crossing from valence into an $(n-1)$ core shell causes $\\sigma$ to drop sharply, driving a steep jump in $Z_{\\mathrm{eff}}$ and fixing $\\mathrm{${element.symbol}}$’s preferred ionic stoichiometry.`}
                />
              </p>
            </div>
          ) : (
            <div className="mt-3">
              <div className="overflow-x-auto border-t border-b border-slate-200 dark:border-slate-800">
                <table className="w-full text-left text-xs tabular-nums">
                  <thead className="bg-slate-50 text-slate-500 dark:bg-slate-900 dark:text-slate-400">
                    <tr>
                      <th className="py-1.5 pr-2 font-semibold">Ion</th>
                      <th className="px-2 py-1.5 font-semibold text-right">
                        <KatexInline tex="Z" />
                      </th>
                      <th className="px-2 py-1.5 font-semibold text-right">
                        <KatexInline tex="\sigma" />
                      </th>
                      <th className="px-2 py-1.5 font-semibold text-right">
                        <KatexInline tex="Z_{\mathrm{eff}}" />
                      </th>
                      <th className="py-1.5 pl-2 font-semibold text-right">
                        <KatexInline tex="\langle r \rangle\;(\mathrm{pm})" />
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {isoelectronicSeries.map((row) => {
                      const isActive = row.z === atomicNumber && row.q === charge;
                      return (
                        <tr
                          key={row.z}
                          onClick={() => {
                            setAtomicNumber(row.z);
                            setCharge(row.q);
                            setSelectedGroupId('2sp');
                          }}
                          className={`cursor-pointer transition-colors ${
                            isActive ? 'bg-blue-50 font-semibold dark:bg-blue-950/40' : 'hover:bg-slate-50 dark:hover:bg-slate-900'
                          }`}
                        >
                          <td className="py-1.5 pr-2 text-slate-900 dark:text-slate-100">
                            <KatexInline tex={row.ionTex} />
                          </td>
                          <td className="px-2 py-1.5 text-right font-mono text-slate-600 dark:text-slate-400">
                            {row.z}
                          </td>
                          <td className="px-2 py-1.5 text-right font-mono text-slate-600 dark:text-slate-400">
                            {row.sigma.toFixed(2)}
                          </td>
                          <td className="px-2 py-1.5 text-right font-mono text-blue-700 dark:text-blue-400">
                            {row.zEff.toFixed(2)}
                          </td>
                          <td className="py-1.5 pl-2 text-right font-mono text-emerald-700 dark:text-emerald-400">
                            {row.radiusPm.toFixed(1)}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                <KatexProse
                  text={`Click any row to load it in 3D. Across $(1s)^2(2s,2p)^8$, $\\sigma = 4.15$ stays identical while $Z$ climbs from $7 \\to 13$, raising $Z_{\\mathrm{eff}}$ by $+1.00$ per proton and contracting $\\langle r \\rangle$ from $74.3\\;\\mathrm{pm}$ to $23.9\\;\\mathrm{pm}$.`}
                />
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Periodicity Curve + Dynamic Conclusion */}
      <div className="mt-6 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2.5 dark:border-slate-800">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-800 dark:text-slate-100">
            <TrendingUp className="h-3.5 w-3.5 text-blue-700 dark:text-blue-400" aria-hidden="true" />
            Periodic Alignment (<KatexInline tex="Z = 1\text{–}36" />):{' '}
            <KatexInline tex="Z_{\mathrm{eff}}" /> vs. Experimental{' '}
            <KatexInline tex="IE_1" />
          </span>
          <div className="flex items-center gap-4 text-[11px] text-slate-500 dark:text-slate-400">
            <span className="inline-flex items-center gap-1">
              <span className="h-2 w-3 rounded-xs bg-blue-700 dark:bg-blue-500" />
              <KatexInline tex="Z_{\mathrm{eff}}" />
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="h-2 w-3 rounded-xs bg-emerald-600 dark:bg-emerald-500" />
              <KatexInline tex="IE_1\;(\mathrm{kJ\,mol^{-1}})" />
            </span>
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-stretch gap-1.5">
            <div className="flex w-7 shrink-0 items-center justify-center">
              <div className="-rotate-90 whitespace-nowrap text-[10px] font-medium text-blue-700 dark:text-blue-400">
                <KatexInline tex="Z_{\mathrm{eff}}" />
              </div>
            </div>
            <svg
              viewBox={`0 0 ${trW} ${trH}`}
              className="min-w-0 flex-1 rounded-lg border border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-900/70"
              role="img"
              aria-label="Periodic trend of Slater effective nuclear charge and first ionization energy"
            >
            {[2, 10, 18, 36].map((ng) => (
              <g key={ng}>
                <line
                  x1={mapZ(ng)}
                  x2={mapZ(ng)}
                  y1={padT}
                  y2={trH - padB}
                  stroke="var(--diagram-border)"
                  strokeDasharray="3 3"
                />
                <text
                  x={mapZ(ng)}
                  y={padT - 6}
                  textAnchor="middle"
                  fontSize="10.5"
                  fill="var(--diagram-ink-soft)"
                  fontFamily='"CMU Serif", "KaTeX_Main", Georgia, serif'
                >
                  {ELEMENTS[ng - 1]?.symbol}
                </text>
              </g>
            ))}

            {[0, 2, 4, 6, 8].map((v) => (
              <g key={v}>
                <line
                  x1={padL}
                  x2={trW - padR}
                  y1={mapZeffY(v)}
                  y2={mapZeffY(v)}
                  stroke="var(--diagram-grid)"
                />
                <text
                  x={padL - 8}
                  y={mapZeffY(v) + 3.5}
                  textAnchor="end"
                  fontSize="10.5"
                  fill="var(--diagram-blue)"
                  fontFamily='"CMU Serif", "KaTeX_Main", Georgia, serif'
                >
                  {v}
                </text>
              </g>
            ))}

            {[500, 1000, 1500, 2000, 2500].map((ie) => (
              <text
                key={ie}
                x={trW - padR + 8}
                y={mapIeY(ie) + 3.5}
                fontSize="10.5"
                fill="var(--diagram-emerald)"
                fontFamily='"CMU Serif", "KaTeX_Main", Georgia, serif'
              >
                {ie}
              </text>
            ))}

            {[1, 4, 6, 10, 14, 18, 21, 24, 29, 36].map((z) => (
              <text
                key={z}
                x={mapZ(z)}
                y={trH - 10}
                textAnchor="middle"
                fontSize="10.5"
                fill="var(--diagram-muted)"
                fontFamily='"CMU Serif", "KaTeX_Main", Georgia, serif'
              >
                {z}
              </text>
            ))}

            <path d={iePath} fill="none" stroke="var(--diagram-emerald)" strokeWidth="2.0" />
            <path d={zeffPath} fill="none" stroke="var(--diagram-blue)" strokeWidth="2.4" />

            {atomicNumber <= 36 && (
              <g>
                <line
                  x1={mapZ(atomicNumber)}
                  x2={mapZ(atomicNumber)}
                  y1={padT}
                  y2={trH - padB}
                  stroke="#f59e0b"
                  strokeWidth="1.5"
                />
                <circle
                  cx={mapZ(atomicNumber)}
                  cy={mapZeffY(periodicitySeries[atomicNumber - 1].zEff)}
                  r={5}
                  fill="var(--diagram-blue)"
                  stroke="var(--diagram-surface)"
                  strokeWidth="1.6"
                />
                <circle
                  cx={mapZ(atomicNumber)}
                  cy={mapIeY(periodicitySeries[atomicNumber - 1].ie1Kj)}
                  r={5}
                  fill="var(--diagram-emerald)"
                  stroke="var(--diagram-surface)"
                  strokeWidth="1.6"
                />
              </g>
            )}
            </svg>
            <div className="flex w-7 shrink-0 items-center justify-center">
              <div className="rotate-90 whitespace-nowrap text-[10px] font-medium text-emerald-700 dark:text-emerald-400">
                <KatexInline tex="IE_1\;(\mathrm{kJ\,mol^{-1}})" />
              </div>
            </div>
          </div>
          <div className="mt-1.5 px-8 text-center text-[10px] font-medium text-slate-600 dark:text-slate-400">
            <KatexInline tex="\text{Atomic Number }Z" />
          </div>
        </div>
      </div>
    </section>
  );
}
