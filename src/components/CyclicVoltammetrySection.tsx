import { useEffect, useMemo, useState } from 'react';
import { Activity, Layers, Pause, Play, RotateCcw, Wind } from 'lucide-react';
import { ToolChapterKicker } from './ToolChapterKicker';
import { KatexInline, KatexProse } from './KatexInline';
import { CyclicVoltammetryViewer3D } from './CyclicVoltammetryViewer3D';
import { Viewer3DErrorBoundary } from './ErrorBoundary';

type AnalyteId = 'ferrocyanide' | 'ferrocene' | 'ruthenium' | 'dopamine';

interface RedoxAnalyteSpec {
  id: AnalyteId;
  name: string;
  coupleTex: string;
  e0PrimeV: number; // V vs Ag/AgCl
  nElectrons: number;
  diffusionCm2s: number; // cm^2/s
  defaultK0Cms: number; // cm/s
  eMinV: number;
  eMaxV: number;
  bulkHex: string;
  reducedHex: string;
  oxidizedHex: string;
  note: string;
}

const ANALYTES: RedoxAnalyteSpec[] = [
  {
    id: 'ferrocyanide',
    name: 'Potassium Ferrocyanide',
    coupleTex: '\\mathrm{[Fe(CN)_6]^{3-/4-}}',
    e0PrimeV: 0.235,
    nElectrons: 1,
    diffusionCm2s: 7.2e-6,
    defaultK0Cms: 2.2e-2,
    eMinV: -0.55,
    eMaxV: 0.65,
    bulkHex: '#fef08a',
    reducedHex: '#eab308',
    oxidizedHex: '#f97316',
    note: 'Inner-sphere $1e^-$ benchmark in $0.1\\;\\mathrm{M\\;KCl}$; reversible $\\Delta E_p \\approx 59.2\\;\\mathrm{mV}$ on polished glassy carbon.',
  },
  {
    id: 'ferrocene',
    name: 'Ferrocene / Ferrocenium',
    coupleTex: '\\mathrm{Fc/Fc^+}',
    e0PrimeV: 0.4,
    nElectrons: 1,
    diffusionCm2s: 2.4e-5,
    defaultK0Cms: 8.5e-2,
    eMinV: -0.45,
    eMaxV: 0.78,
    bulkHex: '#fdba74',
    reducedHex: '#f59e0b',
    oxidizedHex: '#2563eb',
    note: 'Outer-sphere IUPAC reference couple in $\\mathrm{MeCN}$ ($0.1\\;\\mathrm{M\\;TBAPF_6}$); rapid transfer ($k^0 \\approx 8.5\\times 10^{-2}\\;\\mathrm{cm\\,s^{-1}}$) turns deep blue on oxidation.',
  },
  {
    id: 'ruthenium',
    name: 'Hexaammineruthenium(III/II)',
    coupleTex: '\\mathrm{[Ru(NH_3)_6]^{3+/2+}}',
    e0PrimeV: -0.18,
    nElectrons: 1,
    diffusionCm2s: 8.4e-6,
    defaultK0Cms: 4.5e-2,
    eMinV: -0.58,
    eMaxV: 0.22,
    bulkHex: '#bae6fd',
    reducedHex: '#0284c7',
    oxidizedHex: '#a5f3fc',
    note: 'Outer-sphere probe insensitive to electrode oxide films; cathodic reduction near $-0.21\\;\\mathrm{V}$ overlaps $\\mathrm{O_2}$ unless purged with $\\mathrm{N_2}$.',
  },
  {
    id: 'dopamine',
    name: 'Dopamine / Dopamine-o-Quinone',
    coupleTex: '\\mathrm{DA/DQ}',
    e0PrimeV: 0.185,
    nElectrons: 2,
    diffusionCm2s: 6.0e-6,
    defaultK0Cms: 3.5e-4,
    eMinV: -0.48,
    eMaxV: 0.65,
    bulkHex: '#e2e8f0',
    reducedHex: '#94a3b8',
    oxidizedHex: '#db2777',
    note: 'Sluggish $2e^-/2\\mathrm{H^+}$ neurochemical couple ($k^0 \\approx 3.5\\times 10^{-4}\\;\\mathrm{cm\\,s^{-1}}$) showing pronounced quasi-reversible $\\Delta E_p$ splitting.',
  },
];

const FARADAY = 96485.33212;
const R_GAS = 8.314462618;
const TEMP_K = 298.15;
const ELECTRODE_AREA_CM2 = 0.0707; // 3.0 mm diameter glassy carbon disk
const CDL_F_CM2 = 24e-6; // 24 uF/cm^2 double-layer capacitance

function formatSciTex(val: number): string {
  if (val === 0) return '0';
  const exp = Math.floor(Math.log10(Math.abs(val)));
  const mant = val / Math.pow(10, exp);
  return `${mant.toFixed(1)} \\times 10^{${exp}}`;
}

interface ConcentrationSample {
  xUm: number;
  redFrac: number;
  oxFrac: number;
}

interface CvPoint {
  tau: number;
  potentialV: number;
  effectivePotentialV: number;
  currentUa: number;
  faradaicUa: number;
  surfaceOxFrac: number;
  isForward: boolean;
  concProfile: ConcentrationSample[];
}

interface CvSimulationResult {
  points: CvPoint[];
  epaV: number;
  epcV: number;
  ipaUa: number;
  ipcUa: number;
  deltaEpMv: number;
  eHalfV: number;
  lambdaParam: number;
  randlesPeakUa: number;
  diffusionLayerUm: number;
}

function solveThomas(
  a: Float64Array,
  b: Float64Array,
  c: Float64Array,
  d: Float64Array,
  out: Float64Array
) {
  const n = d.length;
  const cPrime = new Float64Array(n);
  const dPrime = new Float64Array(n);
  cPrime[0] = c[0] / b[0];
  dPrime[0] = d[0] / b[0];
  for (let i = 1; i < n; i += 1) {
    const denom = b[i] - a[i] * cPrime[i - 1];
    cPrime[i] = i < n - 1 ? c[i] / denom : 0;
    dPrime[i] = (d[i] - a[i] * dPrime[i - 1]) / denom;
  }
  out[n - 1] = dPrime[n - 1];
  for (let i = n - 2; i >= 0; i -= 1) {
    out[i] = dPrime[i] - cPrime[i] * out[i + 1];
  }
}

function computeOxygenReductionUa(
  eEffV: number,
  isForward: boolean,
  nuVs: number,
  degassing: boolean
): number {
  if (degassing) return 0;
  // Air-saturated aqueous [O2] ~ 0.25 mM irreversible 2e- reduction wave near -0.38 V
  const ePeakO2 = -0.38;
  const width = 0.105;
  const arg = (eEffV - ePeakO2) / width;
  const ampUa = 24 * Math.sqrt(nuVs / 0.1);
  const wave = -ampUa * Math.exp(-0.5 * arg * arg) * (1 / (1 + Math.exp((eEffV + 0.18) * 14)));
  const diffusionTail =
    eEffV < ePeakO2
      ? -ampUa * 0.42 * (1 - Math.exp((eEffV - ePeakO2) * 5.5))
      : 0;
  return (wave + diffusionTail) * (isForward ? 0.65 : 1.0);
}

function simulateCyclicVoltammogram(
  analyte: RedoxAnalyteSpec,
  scanRateMvs: number,
  concMm: number,
  k0Cms: number,
  ruOhm: number,
  degassing: boolean
): CvSimulationResult {
  const n = analyte.nElectrons;
  const alpha = 0.5;
  const fOverRT = FARADAY / (R_GAS * TEMP_K);
  const d = analyte.diffusionCm2s;
  const nuVs = scanRateMvs / 1000;
  const eSpan = analyte.eMaxV - analyte.eMinV;
  const tHalf = eSpan / nuVs;
  const cBulkMolCm3 = concMm * 1e-6;

  // True Matsuda-Ayabe kinetic reversibility parameter Lambda = k0 / sqrt(n F nu D / RT)
  const lambdaParam = k0Cms / Math.sqrt((n * FARADAY * nuVs * d) / (R_GAS * TEMP_K));
  const kappaHalf = k0Cms * Math.sqrt(tHalf / d);
  const currentScaleUa =
    n * FARADAY * ELECTRODE_AREA_CM2 * cBulkMolCm3 * Math.sqrt(d / tHalf) * 1e6;

  // Capacitive background current I_dl = +- C_dl * A * nu (in uA)
  const capUa = CDL_F_CM2 * ELECTRODE_AREA_CM2 * nuVs * 1e6;

  // Backward Euler 1D planar Fickian grid on x_tilde = x / sqrt(D * tHalf)
  const nStepsHalf = 150;
  const nStepsTotal = nStepsHalf * 2;
  const dTau = 2.0 / nStepsTotal;
  const nX = 85;
  const dx = 0.085;
  const diffRatio = dTau / (dx * dx);
  const diffScaleUm = Math.sqrt(d * tHalf) * 1e4;

  const u = new Float64Array(nX);
  const uNext = new Float64Array(nX);
  const etaInit = n * fOverRT * (analyte.eMinV - analyte.e0PrimeV);
  const uBulk = 1 / (1 + Math.exp(Math.min(40, Math.max(-40, etaInit))));
  u.fill(uBulk);

  const a = new Float64Array(nX);
  const b = new Float64Array(nX);
  const c = new Float64Array(nX);
  const rhs = new Float64Array(nX);

  const points: CvPoint[] = [];
  let prevCurrentUa = 0;

  // Sample spatial concentration indices up to ~150 um
  const sampleIndices = [0, 1, 2, 3, 5, 7, 10, 14, 18, 24, 32, 42, 54, 68, 84];

  for (let step = 0; step <= nStepsTotal; step += 1) {
    const tau = (step / nStepsTotal) * 2;
    const isForward = step <= nStepsHalf;
    const frac = isForward ? step / nStepsHalf : (step - nStepsHalf) / nStepsHalf;
    const potentialV = isForward
      ? analyte.eMinV + frac * eSpan
      : analyte.eMaxV - frac * eSpan;

    // Effective interfacial potential corrected for uncompensated resistance iR_u
    const effectivePotentialV = potentialV - prevCurrentUa * 1e-6 * ruOhm;

    const eta = n * fOverRT * (effectivePotentialV - analyte.e0PrimeV);
    const kfDim = kappaHalf * Math.exp(Math.min(32, Math.max(-32, (1 - alpha) * eta)));
    const kbDim = kappaHalf * Math.exp(Math.min(32, Math.max(-32, -alpha * eta)));

    if (step > 0) {
      a[0] = 0;
      b[0] = 1 + 2 * diffRatio + (2 * dTau * (kfDim + kbDim)) / dx;
      c[0] = -2 * diffRatio;
      rhs[0] = u[0] + (2 * dTau * kbDim) / dx;

      for (let i = 1; i < nX - 1; i += 1) {
        a[i] = -diffRatio;
        b[i] = 1 + 2 * diffRatio;
        c[i] = -diffRatio;
        rhs[i] = u[i];
      }

      a[nX - 1] = 0;
      b[nX - 1] = 1;
      c[nX - 1] = 0;
      rhs[nX - 1] = uBulk;

      solveThomas(a, b, c, rhs, uNext);
      u.set(uNext);
    }

    const dimFlux = kfDim * u[0] - kbDim * (1 - u[0]);
    const faradaicUa = currentScaleUa * dimFlux;
    const capTermUa = isForward ? capUa : -capUa;
    const o2TermUa = computeOxygenReductionUa(effectivePotentialV, isForward, nuVs, degassing);
    const currentUa = faradaicUa + capTermUa + o2TermUa;
    prevCurrentUa = prevCurrentUa * 0.35 + currentUa * 0.65;

    const concProfile: ConcentrationSample[] = sampleIndices.map((idx) => ({
      xUm: idx * dx * diffScaleUm,
      redFrac: u[idx],
      oxFrac: 1 - u[idx],
    }));

    points.push({
      tau,
      potentialV,
      effectivePotentialV,
      currentUa,
      faradaicUa,
      surfaceOxFrac: 1 - u[0],
      isForward,
      concProfile,
    });
  }

  let epaV = analyte.e0PrimeV;
  let ipaUa = -Infinity;
  let epcV = analyte.e0PrimeV;
  let ipcUa = Infinity;

  for (const pt of points) {
    if (pt.isForward && pt.faradaicUa > ipaUa) {
      ipaUa = pt.currentUa;
      epaV = pt.potentialV;
    }
    if (!pt.isForward && pt.faradaicUa < ipcUa) {
      ipcUa = pt.currentUa;
      epcV = pt.potentialV;
    }
  }

  const deltaEpMv = Math.abs(epaV - epcV) * 1000;
  const eHalfV = 0.5 * (epaV + epcV);
  const randlesPeakUa =
    0.4463 *
    n *
    FARADAY *
    ELECTRODE_AREA_CM2 *
    cBulkMolCm3 *
    Math.sqrt(n * fOverRT * nuVs * d) *
    1e6;

  const diffusionLayerUm = Math.sqrt(2 * d * tHalf) * 1e4;

  return {
    points,
    epaV,
    epcV,
    ipaUa,
    ipcUa,
    deltaEpMv,
    eHalfV,
    lambdaParam,
    randlesPeakUa,
    diffusionLayerUm,
  };
}

export function CyclicVoltammetrySection() {
  const [analyteId, setAnalyteId] = useState<AnalyteId>('ferrocyanide');
  const [scanRateMvs, setScanRateMvs] = useState<number>(100);
  const [concMm, setConcMm] = useState<number>(2.0);
  const [logK0, setLogK0] = useState<number>(Math.log10(2.2e-2));
  const [ruOhm, setRuOhm] = useState<number>(25);
  const [degassing, setDegassing] = useState<boolean>(true);
  const [sweepProgress, setSweepProgress] = useState<number>(0.42);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [secondaryTab, setSecondaryTab] = useState<'profile' | 'randles'>('profile');

  const analyte = ANALYTES.find((a) => a.id === analyteId) ?? ANALYTES[0];
  const k0Cms = Math.pow(10, logK0);

  const sim = useMemo(
    () =>
      simulateCyclicVoltammogram(analyte, scanRateMvs, concMm, k0Cms, ruOhm, degassing),
    [analyte, scanRateMvs, concMm, k0Cms, ruOhm, degassing]
  );

  const randlesSeries = useMemo(() => {
    const rates = [10, 25, 50, 100, 200, 350, 500];
    return rates.map((r) => {
      const res = simulateCyclicVoltammogram(analyte, r, concMm, k0Cms, ruOhm, degassing);
      return {
        rateMvs: r,
        sqrtRate: Math.sqrt(r),
        ipaUa: res.ipaUa,
        idealUa: res.randlesPeakUa,
      };
    });
  }, [analyte, concMm, k0Cms, ruOhm, degassing]);

  useEffect(() => {
    if (!isPlaying) return;
    const id = window.setInterval(() => {
      setSweepProgress((prev) => {
        const next = prev + 0.0085;
        return next >= 1 ? 0 : next;
      });
    }, 45);
    return () => window.clearInterval(id);
  }, [isPlaying]);

  const handleSelectAnalyte = (nextId: AnalyteId) => {
    setAnalyteId(nextId);
    const next = ANALYTES.find((a) => a.id === nextId) ?? ANALYTES[0];
    setLogK0(Math.log10(next.defaultK0Cms));
  };

  const cursorIndex = Math.min(
    sim.points.length - 1,
    Math.max(0, Math.round(sweepProgress * (sim.points.length - 1)))
  );
  const cursorPt = sim.points[cursorIndex];
  const peakAbsUa = Math.max(
    1e-3,
    ...sim.points.map((pt) => Math.abs(pt.currentUa))
  );

  const reversibilityLabel =
    sim.lambdaParam >= 15
      ? 'Reversible (Nernstian)'
      : sim.lambdaParam >= 0.1
      ? 'Quasi-Reversible'
      : 'Irreversible';

  // Cyclic Voltammogram SVG coordinates (IUPAC: +E right, +I_a up)
  const cvW = 580;
  const cvH = 264;
  const padL = 56;
  const padR = 22;
  const padT = 20;
  const padB = 34;
  const plotW = cvW - padL - padR;
  const plotH = cvH - padT - padB;
  const maxYUa = Math.max(18, peakAbsUa * 1.24);
  const mapX = (eV: number) =>
    padL + ((eV - analyte.eMinV) / (analyte.eMaxV - analyte.eMinV)) * plotW;
  const mapY = (iUa: number) =>
    padT + ((maxYUa - iUa) / (2 * maxYUa)) * plotH;

  const fullPathD = sim.points
    .map((pt, i) => `${i === 0 ? 'M' : 'L'}${mapX(pt.potentialV).toFixed(1)},${mapY(pt.currentUa).toFixed(1)}`)
    .join(' ');
  const tracedPathD = sim.points
    .slice(0, cursorIndex + 1)
    .map((pt, i) => `${i === 0 ? 'M' : 'L'}${mapX(pt.potentialV).toFixed(1)},${mapY(pt.currentUa).toFixed(1)}`)
    .join(' ');

  // Concentration Profile C(x,t) SVG coordinates
  const cpW = 460;
  const cpH = 264;
  const cpPadL = 46;
  const cpPadR = 18;
  const cpPadT = 20;
  const cpPadB = 34;
  const cpPlotW = cpW - cpPadL - cpPadR;
  const cpPlotH = cpH - cpPadT - cpPadB;
  const maxProfileXUm = Math.max(
    60,
    Math.min(240, cursorPt.concProfile[cursorPt.concProfile.length - 1]?.xUm ?? 120)
  );
  const mapCpX = (xUm: number) => cpPadL + Math.min(1, xUm / maxProfileXUm) * cpPlotW;
  const mapCpY = (frac: number) => cpPadT + (1 - Math.max(0, Math.min(1, frac))) * cpPlotH;

  const oxPathD = cursorPt.concProfile
    .filter((s) => s.xUm <= maxProfileXUm * 1.05)
    .map(
      (s, i) =>
        `${i === 0 ? 'M' : 'L'}${mapCpX(s.xUm).toFixed(1)},${mapCpY(s.oxFrac).toFixed(1)}`
    )
    .join(' ');
  const redPathD = cursorPt.concProfile
    .filter((s) => s.xUm <= maxProfileXUm * 1.05)
    .map(
      (s, i) =>
        `${i === 0 ? 'M' : 'L'}${mapCpX(s.xUm).toFixed(1)},${mapCpY(s.redFrac).toFixed(1)}`
    )
    .join(' ');

  // Randles-Sevcik SVG coordinates
  const rsW = 460;
  const rsH = 264;
  const rsPadL = 52;
  const rsPadR = 20;
  const rsPadT = 20;
  const rsPadB = 34;
  const rsPlotW = rsW - rsPadL - rsPadR;
  const rsPlotH = rsH - rsPadT - rsPadB;
  const maxRsUa = Math.max(20, randlesSeries[randlesSeries.length - 1].idealUa * 1.15);
  const mapRsX = (sqrtNu: number) => rsPadL + (sqrtNu / Math.sqrt(500)) * rsPlotW;
  const mapRsY = (iUa: number) => rsPadT + (1 - iUa / maxRsUa) * rsPlotH;

  const idealNernstDeltaEpMv = 59.16 / analyte.nElectrons;
  const peakRatio = Math.abs(sim.ipaUa / (Math.abs(sim.ipcUa) > 1e-3 ? sim.ipcUa : 1e-3));

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Editorial Header */}
      <div className="border-b border-slate-200 pb-6 dark:border-slate-800">
        <ToolChapterKicker toolId="cyclic-voltammetry" />
        <h1 className="mt-1.5 font-serif text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-100 sm:text-4xl">
          3-Electrode Potentiostat &amp; Cyclic Voltammetry Lab
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          Sweep potential across a glassy carbon Working Electrode (<KatexInline tex="\mathrm{WE}" />)
          against an <KatexInline tex="\mathrm{Ag/AgCl}" /> Reference (<KatexInline tex="\mathrm{RE}" />)
          and helical <KatexInline tex="\mathrm{Pt}" /> Counter (<KatexInline tex="\mathrm{CE}" />),
          observe live planar Nernst diffusion layers, and analyze Randles–Ševčík scaling (
          <KatexInline tex="I_p \propto \nu^{1/2}" />), Butler–Volmer <KatexInline tex="k^0" />{' '}
          reversibility, and uncompensated resistance <KatexInline tex="I R_u" />.
        </p>
      </div>

      {/* Main Two-Zone Workbench */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Left Control Panel */}
        <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 lg:col-span-4">
          <div>
            <label
              htmlFor="cv-analyte-select"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              1. Redox Analyte Couple
            </label>
            <select
              id="cv-analyte-select"
              value={analyteId}
              onChange={(e) => handleSelectAnalyte(e.target.value as AnalyteId)}
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm font-medium text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 cursor-pointer"
            >
              {ANALYTES.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.name} ({a.e0PrimeV >= 0 ? '+' : ''}
                  {a.e0PrimeV.toFixed(2)} V)
                </option>
              ))}
            </select>

            <div className="mt-2 flex items-center justify-between border-b border-slate-100 pb-2 text-xs text-slate-700 dark:border-slate-800 dark:text-slate-300">
              <KatexInline tex={analyte.coupleTex} />
              <span className="text-[11px] text-slate-500 dark:text-slate-400">
                <KatexInline tex={`n = ${analyte.nElectrons}`} /> ·{' '}
                <KatexInline
                  tex={`E^{\\circ\\prime} = ${analyte.e0PrimeV >= 0 ? '+' : ''}${analyte.e0PrimeV.toFixed(
                    3
                  )}\\;\\mathrm{V}`}
                />
              </span>
            </div>
            <p className="mt-1.5 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
              <KatexProse text={analyte.note} />
            </p>
          </div>

          <div className="space-y-3 border-t border-slate-100 pt-3.5 dark:border-slate-800">
            <div>
              <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
                <label htmlFor="cv-scan-slider">
                  2. Scan Rate <KatexInline tex="\nu" />
                </label>
                <span className="font-mono text-blue-700 dark:text-blue-400 tabular-nums">
                  <KatexInline tex={`${scanRateMvs.toFixed(0)}\\;\\mathrm{mV\\,s^{-1}}`} />
                </span>
              </div>
              <input
                id="cv-scan-slider"
                type="range"
                min={10}
                max={500}
                step={5}
                value={scanRateMvs}
                onChange={(e) => setScanRateMvs(Number(e.target.value))}
                className="mt-1 w-full accent-blue-700 dark:accent-blue-500 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
                <label htmlFor="cv-conc-slider">
                  3. Bulk Concentration <KatexInline tex="C^*" />
                </label>
                <span className="font-mono text-slate-800 dark:text-slate-200 tabular-nums">
                  <KatexInline tex={`${concMm.toFixed(1)}\\;\\mathrm{mM}`} />
                </span>
              </div>
              <input
                id="cv-conc-slider"
                type="range"
                min={0.5}
                max={5.0}
                step={0.1}
                value={concMm}
                onChange={(e) => setConcMm(Number(e.target.value))}
                className="mt-1 w-full accent-slate-800 dark:accent-slate-400 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
                <label htmlFor="cv-k0-slider">
                  4. Heterogeneous Rate <KatexInline tex="k^0" />
                </label>
                <span className="font-mono text-emerald-700 dark:text-emerald-400 tabular-nums">
                  <KatexInline tex={`${formatSciTex(k0Cms)}\\;\\mathrm{cm\\,s^{-1}}`} />
                </span>
              </div>
              <input
                id="cv-k0-slider"
                type="range"
                min={-4.5}
                max={-0.5}
                step={0.05}
                value={logK0}
                onChange={(e) => setLogK0(Number(e.target.value))}
                className="mt-1 w-full accent-emerald-700 dark:accent-emerald-500 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
                <label htmlFor="cv-ru-slider">
                  5. Solution Resistance <KatexInline tex="R_u" />
                </label>
                <span className="font-mono text-amber-700 dark:text-amber-400 tabular-nums">
                  <KatexInline tex={`${ruOhm.toFixed(0)}\\;\\Omega`} />
                </span>
              </div>
              <input
                id="cv-ru-slider"
                type="range"
                min={0}
                max={250}
                step={5}
                value={ruOhm}
                onChange={(e) => setRuOhm(Number(e.target.value))}
                className="mt-1 w-full accent-amber-600 dark:accent-amber-500 cursor-pointer"
              />
            </div>
          </div>

          <div className="space-y-2.5 border-t border-slate-100 pt-3.5 dark:border-slate-800">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
              <span>6. Triangular Sweep Cycle</span>
              <span className="font-mono text-slate-600 dark:text-slate-400 tabular-nums">
                <KatexInline
                  tex={`E = ${cursorPt.potentialV >= 0 ? '+' : ''}${cursorPt.potentialV.toFixed(
                    3
                  )}\\;\\mathrm{V}`}
                />
              </span>
            </div>
            <input
              aria-label="Sweep potential cycle progress"
              type="range"
              min={0}
              max={1}
              step={0.005}
              value={sweepProgress}
              onChange={(e) => {
                setIsPlaying(false);
                setSweepProgress(Number(e.target.value));
              }}
              className="w-full accent-blue-700 dark:accent-blue-500 cursor-pointer"
            />
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setIsPlaying((v) => !v)}
                className={`inline-flex items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  isPlaying
                    ? 'border-slate-900 bg-slate-900 text-white hover:bg-slate-800 dark:border-slate-100 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-200'
                    : 'border-blue-700 bg-blue-700 text-white hover:bg-blue-800 dark:border-blue-600 dark:bg-blue-600 dark:hover:bg-blue-500'
                }`}
              >
                {isPlaying ? (
                  <>
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                    Pause Sweep
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                    Run Sweep
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  setSweepProgress(0);
                  setIsPlaying(true);
                }}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Restart Cycle
              </button>
            </div>

            <button
              type="button"
              onClick={() => setDegassing((v) => !v)}
              className={`inline-flex w-full items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                degassing
                  ? 'border-sky-200 bg-sky-50 text-sky-900 hover:bg-sky-100 dark:border-sky-800 dark:bg-sky-950/50 dark:text-sky-200 dark:hover:bg-sky-900/60'
                  : 'border-amber-200 bg-amber-50 text-amber-900 hover:bg-amber-100 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-200 dark:hover:bg-amber-900/60'
              }`}
            >
              <Wind className="h-3.5 w-3.5" aria-hidden="true" />
              {degassing ? (
                <span>
                  <KatexInline tex="\mathrm{N_2}" /> Sparging Active (<KatexInline tex="\mathrm{O_2}" /> Purged)
                </span>
              ) : (
                <span>
                  <KatexInline tex="\mathrm{N_2}" /> Off — Air-Saturated (<KatexInline tex="\mathrm{O_2}" /> Wave)
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Right 3D Electrochemical Bench */}
        <div className="space-y-2.5 lg:col-span-8">
          <Viewer3DErrorBoundary viewerName="3D electrochemical bench viewer" resetKey={analyte.id}>
            <CyclicVoltammetryViewer3D
              bulkColorHex={analyte.bulkHex}
              oxidizedColorHex={analyte.oxidizedHex}
              reducedColorHex={analyte.reducedHex}
              surfaceOxFrac={cursorPt.surfaceOxFrac}
              normalizedCurrent={cursorPt.currentUa / peakAbsUa}
              diffusionLayerUm={sim.diffusionLayerUm}
              degassing={degassing}
              potentialV={cursorPt.potentialV}
              effectivePotentialV={cursorPt.effectivePotentialV}
              currentUa={cursorPt.currentUa}
              scanRateMvs={scanRateMvs}
              analyteLabel={analyte.name.split(' ')[0]}
              e0PrimeV={analyte.e0PrimeV}
              epaV={sim.epaV}
              ipaUa={sim.ipaUa}
              epcV={sim.epcV}
              ipcUa={sim.ipcUa}
              cvTrace={sim.points.map((pt) => ({ eV: pt.potentialV, iUa: pt.currentUa }))}
              cursorIndex={cursorIndex}
              eMinV={analyte.eMinV}
              eMaxV={analyte.eMaxV}
              peakAbsUa={peakAbsUa}
            />
          </Viewer3DErrorBoundary>
          <p className="px-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
            <KatexProse
              text={`Electron pulses flow along the $\\mathrm{WE}$ (green) and $\\mathrm{CE}$ (red) leads at rates proportional to $|I|$, while the 3-layer plume below the glassy carbon disk tracks the shifting surface $[\\mathrm{Ox}]/[\\mathrm{Red}]$ ratio across $\\delta_D \\approx ${sim.diffusionLayerUm.toFixed(
                0
              )}\\;\\mu\\mathrm{m}$.`}
            />
          </p>
        </div>
      </div>

      {/* Full-Width 4-Column Quantitative KPI Strip */}
      <div className="mt-6 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-slate-100 dark:lg:divide-slate-800">
          <div className="lg:pr-6">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Peak Splitting <KatexInline tex="\Delta E_p" />
            </p>
            <p className="mt-1 font-mono text-2xl font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
              <KatexInline tex={`${sim.deltaEpMv.toFixed(1)}\\;\\mathrm{mV}`} />
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Nernst limit:{' '}
              <KatexInline tex={`${idealNernstDeltaEpMv.toFixed(1)}\\;\\mathrm{mV}`} /> (
              <KatexInline tex={`n=${analyte.nElectrons}`} />)
            </p>
          </div>

          <div className="lg:px-6">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Half-Wave Potential <KatexInline tex="E_{1/2}" />
            </p>
            <p className="mt-1 font-mono text-2xl font-semibold text-blue-700 dark:text-blue-400 tabular-nums">
              <KatexInline
                tex={`${sim.eHalfV >= 0 ? '+' : ''}${sim.eHalfV.toFixed(3)}\\;\\mathrm{V}`}
              />
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              <KatexInline
                tex={`E_{p,a}=${sim.epaV.toFixed(3)}\\;\\mathrm{V},\\;E_{p,c}=${sim.epcV.toFixed(
                  3
                )}\\;\\mathrm{V}`}
              />
            </p>
          </div>

          <div className="lg:px-6">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Anodic Peak Current <KatexInline tex="I_{p,a}" />
            </p>
            <p className="mt-1 font-mono text-2xl font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums">
              <KatexInline tex={`+${sim.ipaUa.toFixed(1)}\\;\\mu\\mathrm{A}`} />
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              <KatexInline tex={`|I_{p,a}/I_{p,c}| = ${peakRatio.toFixed(2)}`} />
            </p>
          </div>

          <div className="lg:pl-6">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Matsuda–Ayabe <KatexInline tex="\Lambda" />
            </p>
            <p className="mt-1 font-mono text-2xl font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
              <KatexInline
                tex={`\\Lambda = ${
                  sim.lambdaParam >= 10
                    ? sim.lambdaParam.toFixed(1)
                    : sim.lambdaParam.toFixed(2)
                }`}
              />
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{reversibilityLabel}</p>
          </div>
        </div>
      </div>

      {/* Synchronized Dual-Plot Diagnostic Row */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Cyclic Voltammogram (IUPAC Convention) */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2.5 dark:border-slate-800">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-800 dark:text-slate-200">
              <Activity className="h-3.5 w-3.5 text-blue-700 dark:text-blue-400" aria-hidden="true" />
              Cyclic Voltammogram (IUPAC: <KatexInline tex="+E" /> right, Anodic{' '}
              <KatexInline tex="+I" /> up)
            </span>
            <span className="text-[11px] text-slate-500 dark:text-slate-400">
              <KatexInline
                tex={`E^{\\circ\\prime} = ${analyte.e0PrimeV >= 0 ? '+' : ''}${analyte.e0PrimeV.toFixed(
                  3
                )}\\;\\mathrm{V}`}
              />{' '}
              · {cursorPt.isForward ? 'Anodic Forward' : 'Cathodic Reverse'}
            </span>
          </div>

          <div className="relative mt-3 pb-5 pl-6">
            <svg
              viewBox={`0 0 ${cvW} ${cvH}`}
              className="w-full rounded-lg border border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-950/60"
              role="img"
              aria-label="Cyclic voltammogram current versus applied potential curve"
            >
              <line
                x1={padL}
                x2={cvW - padR}
                y1={mapY(0)}
                y2={mapY(0)}
                stroke="var(--diagram-faint)"
                strokeWidth="1"
                strokeDasharray="4 3"
              />

              <line
                x1={mapX(analyte.e0PrimeV)}
                x2={mapX(analyte.e0PrimeV)}
                y1={padT}
                y2={cvH - padB}
                stroke="#f59e0b"
                strokeWidth="1.1"
                strokeDasharray="3 3"
                strokeOpacity="0.65"
              />

              {[-0.8, -0.4, 0, 0.4, 0.8].map((frac) => {
                const yVal = frac * maxYUa;
                const y = mapY(yVal);
                return (
                  <g key={frac}>
                    <line
                      x1={padL}
                      x2={cvW - padR}
                      y1={y}
                      y2={y}
                      stroke="var(--diagram-grid)"
                      strokeWidth="1"
                    />
                    <text
                      x={padL - 6}
                      y={y + 3}
                      textAnchor="end"
                      fontSize="9.5"
                      fill="var(--diagram-muted)"
                      fontFamily='"CMU Serif", "KaTeX_Main", Georgia, serif'
                    >
                      {yVal.toFixed(0)}
                    </text>
                  </g>
                );
              })}

              {[0, 0.25, 0.5, 0.75, 1].map((t) => {
                const eVal = analyte.eMinV + t * (analyte.eMaxV - analyte.eMinV);
                const x = mapX(eVal);
                return (
                  <g key={t}>
                    <line
                      x1={x}
                      x2={x}
                      y1={padT}
                      y2={cvH - padB}
                      stroke="var(--diagram-grid)"
                      strokeWidth="1"
                    />
                    <text
                      x={x}
                      y={cvH - padB + 14}
                      textAnchor="middle"
                      fontSize="9.5"
                      fill="var(--diagram-muted)"
                      fontFamily='"CMU Serif", "KaTeX_Main", Georgia, serif'
                    >
                      {eVal.toFixed(2)}
                    </text>
                  </g>
                );
              })}

              <path
                d={fullPathD}
                fill="none"
                stroke="var(--diagram-faint)"
                strokeWidth="1.4"
                strokeOpacity="0.45"
              />
              <path
                d={tracedPathD}
                fill="none"
                stroke="var(--diagram-blue)"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              <circle cx={mapX(sim.epaV)} cy={mapY(sim.ipaUa)} r={3.8} fill="#10b981" />
              <circle cx={mapX(sim.epcV)} cy={mapY(sim.ipcUa)} r={3.8} fill="#f43f5e" />

              <circle
                cx={mapX(cursorPt.potentialV)}
                cy={mapY(cursorPt.currentUa)}
                r={5.5}
                fill="#f59e0b"
                stroke="var(--diagram-ink)"
                strokeWidth="1.5"
              />
            </svg>

            <div className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 -rotate-90 text-[10px] font-medium text-slate-600 dark:text-slate-400">
              <KatexInline tex="I\;(\mu\mathrm{A})" />
            </div>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 text-center text-[10px] font-medium text-slate-600 dark:text-slate-400">
              <KatexInline tex="E\;(\mathrm{V\;\text{vs.}\;Ag/AgCl})" />
            </div>
          </div>
        </div>

        {/* Right: Tabbed Live Concentration Profile C(x,t) & Randles-Sevcik Check */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 lg:col-span-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2.5 dark:border-slate-800">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-800 dark:text-slate-200">
              <Layers className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
              {secondaryTab === 'profile' ? (
                <span>
                  Diffusion Profile <KatexInline tex="C(x,t)/C^*" />
                </span>
              ) : (
                <span>
                  Randles–Ševčík (<KatexInline tex="I_{p,a}" /> vs.{' '}
                  <KatexInline tex="\nu^{1/2}" />)
                </span>
              )}
            </span>

            <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-0.5 dark:bg-slate-800">
              <button
                type="button"
                onClick={() => setSecondaryTab('profile')}
                className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  secondaryTab === 'profile'
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                <KatexInline tex="C(x,t)" /> Layer
              </button>
              <button
                type="button"
                onClick={() => setSecondaryTab('randles')}
                className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  secondaryTab === 'randles'
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                <KatexInline tex="I_p \propto \nu^{1/2}" />
              </button>
            </div>
          </div>

          {secondaryTab === 'profile' ? (
            <div className="relative mt-3 pb-5 pl-6">
              <svg
                viewBox={`0 0 ${cpW} ${cpH}`}
                className="w-full rounded-lg border border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-950/60"
                role="img"
                aria-label="Live oxidized and reduced concentration gradient from electrode surface into bulk solution"
              >
                {[0, 0.25, 0.5, 0.75, 1].map((f) => (
                  <g key={f}>
                    <line
                      x1={cpPadL}
                      x2={cpW - cpPadR}
                      y1={mapCpY(f)}
                      y2={mapCpY(f)}
                      stroke="var(--diagram-grid)"
                    />
                    <text
                      x={cpPadL - 6}
                      y={mapCpY(f) + 3}
                      textAnchor="end"
                      fontSize="9.5"
                      fill="var(--diagram-muted)"
                      fontFamily='"CMU Serif", "KaTeX_Main", Georgia, serif'
                    >
                      {f.toFixed(2)}
                    </text>
                  </g>
                ))}

                {[0, 0.25, 0.5, 0.75, 1].map((frac) => {
                  const xVal = frac * maxProfileXUm;
                  return (
                    <text
                      key={frac}
                      x={mapCpX(xVal)}
                      y={cpH - cpPadB + 14}
                      textAnchor="middle"
                      fontSize="9.5"
                      fill="var(--diagram-muted)"
                      fontFamily='"CMU Serif", "KaTeX_Main", Georgia, serif'
                    >
                      {xVal.toFixed(0)}
                    </text>
                  );
                })}

                {sim.diffusionLayerUm <= maxProfileXUm && (
                  <line
                    x1={mapCpX(sim.diffusionLayerUm)}
                    x2={mapCpX(sim.diffusionLayerUm)}
                    y1={cpPadT}
                    y2={cpH - cpPadB}
                    stroke="#0ea5e9"
                    strokeDasharray="3 3"
                    strokeOpacity="0.65"
                  />
                )}

                <path d={redPathD} fill="none" stroke="var(--diagram-amber)" strokeWidth="2.3" />
                <path d={oxPathD} fill="none" stroke="var(--diagram-blue)" strokeWidth="2.3" />

                <circle cx={mapCpX(0)} cy={mapCpY(1 - cursorPt.surfaceOxFrac)} r={4} fill="var(--diagram-amber)" />
                <circle cx={mapCpX(0)} cy={mapCpY(cursorPt.surfaceOxFrac)} r={4} fill="var(--diagram-blue)" />
              </svg>

              <div className="pointer-events-none absolute right-5 top-2 flex items-center gap-3 rounded bg-white/90 px-2 py-0.5 text-[10px] text-slate-700 dark:bg-slate-900/90 dark:text-slate-200">
                <span className="inline-flex items-center gap-1">
                  <span className="h-2 w-2.5 rounded-xs bg-amber-600 dark:bg-amber-400" />
                  <KatexInline tex="[\mathrm{Red}]" />
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-2 w-2.5 rounded-xs bg-blue-700 dark:bg-blue-400" />
                  <KatexInline tex="[\mathrm{Ox}]" />
                </span>
              </div>
              <div className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 -rotate-90 text-[10px] font-medium text-slate-600 dark:text-slate-400">
                <KatexInline tex="C(x)/C^*" />
              </div>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 text-center text-[10px] font-medium text-slate-600 dark:text-slate-400">
                <KatexInline tex="x\;(\mu\mathrm{m}\;\text{from WE surface})" />
              </div>
            </div>
          ) : (
            <div className="relative mt-3 pb-5 pl-6">
              <svg
                viewBox={`0 0 ${rsW} ${rsH}`}
                className="w-full rounded-lg border border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-950/60"
                role="img"
                aria-label="Randles-Sevcik peak current versus square root of scan rate"
              >
                <line
                  x1={rsPadL}
                  x2={rsW - rsPadR}
                  y1={rsH - rsPadB}
                  y2={rsH - rsPadB}
                  stroke="var(--diagram-border)"
                  strokeWidth="1"
                />
                <line
                  x1={rsPadL}
                  x2={rsPadL}
                  y1={rsPadT}
                  y2={rsH - rsPadB}
                  stroke="var(--diagram-border)"
                  strokeWidth="1"
                />

                {[0, 0.5, 1].map((frac) => {
                  const iVal = frac * maxRsUa;
                  return (
                    <text
                      key={frac}
                      x={rsPadL - 6}
                      y={mapRsY(iVal) + 3}
                      textAnchor="end"
                      fontSize="9.5"
                      fill="var(--diagram-muted)"
                      fontFamily='"CMU Serif", "KaTeX_Main", Georgia, serif'
                    >
                      {iVal.toFixed(0)}
                    </text>
                  );
                })}

                {[10, 100, 250, 500].map((rate) => (
                  <text
                    key={rate}
                    x={mapRsX(Math.sqrt(rate))}
                    y={rsH - rsPadB + 14}
                    textAnchor="middle"
                    fontSize="9.5"
                    fill="var(--diagram-muted)"
                    fontFamily='"CMU Serif", "KaTeX_Main", Georgia, serif'
                  >
                    {Math.sqrt(rate).toFixed(1)}
                  </text>
                ))}

                <line
                  x1={mapRsX(0)}
                  y1={mapRsY(0)}
                  x2={mapRsX(Math.sqrt(500))}
                  y2={mapRsY(randlesSeries[randlesSeries.length - 1].idealUa)}
                  stroke="var(--diagram-faint)"
                  strokeWidth="1.6"
                  strokeDasharray="4 4"
                />

                <path
                  d={randlesSeries
                    .map(
                      (pt, idx) =>
                        `${idx === 0 ? 'M' : 'L'}${mapRsX(pt.sqrtRate).toFixed(1)},${mapRsY(
                          pt.ipaUa
                        ).toFixed(1)}`
                    )
                    .join(' ')}
                  fill="none"
                  stroke="var(--diagram-emerald)"
                  strokeWidth="2.2"
                />

                {randlesSeries.map((pt) => (
                  <circle
                    key={pt.rateMvs}
                    cx={mapRsX(pt.sqrtRate)}
                    cy={mapRsY(pt.ipaUa)}
                    r={3.2}
                    fill="var(--diagram-emerald)"
                  />
                ))}

                <circle
                  cx={mapRsX(Math.sqrt(scanRateMvs))}
                  cy={mapRsY(sim.ipaUa)}
                  r={5.2}
                  fill="var(--diagram-blue)"
                  stroke="var(--diagram-surface)"
                  strokeWidth="1.5"
                />
              </svg>

              <div className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 -rotate-90 text-[10px] font-medium text-slate-600 dark:text-slate-400">
                <KatexInline tex="I_{p,a}\;(\mu\mathrm{A})" />
              </div>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 text-center text-[10px] font-medium text-slate-600 dark:text-slate-400">
                <KatexInline tex="\nu^{1/2}\;(\mathrm{mV^{1/2}\,s^{-1/2}})" />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
