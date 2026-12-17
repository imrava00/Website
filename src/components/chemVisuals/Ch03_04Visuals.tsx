import { useMemo, useState } from 'react';
import type { ChemistryVisualId } from '../../types/chemistryLectures';
import { KatexInline } from '../KatexInline';

function CalorimetryCpCvVisual() {
  const [fDeg, setFDeg] = useState<'mono' | 'diatomic' | 'nonlinear'>('diatomic');
  const data = {
    mono: { label: 'Monatomic (He, Ar)', cv: '1.5 R', cp: '2.5 R', gamma: 5 / 3 },
    diatomic: { label: 'Linear / Diatomic (N2, CO)', cv: '2.5 R', cp: '3.5 R', gamma: 7 / 5 },
    nonlinear: { label: 'Nonlinear Polyatomic (H2O, CH4)', cv: '3.0 R', cp: '4.0 R', gamma: 4 / 3 },
  }[fDeg];

  return (
    <div className="my-5 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-950/60">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[13.5px] font-semibold text-slate-900 dark:text-slate-100">
          Equipartition Heat Capacities &amp; Adiabatic Ratio <KatexInline tex={String.raw`\gamma = C_{p,m}/C_{V,m}`} />
        </span>
        <div className="flex flex-wrap gap-1.5 text-xs">
          {(['mono', 'diatomic', 'nonlinear'] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setFDeg(k)}
              className={`rounded-md px-2.5 py-1 font-semibold cursor-pointer ${
                fDeg === k ? 'bg-blue-700 text-white' : 'border border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              {k === 'mono' ? 'Monatomic' : k === 'diatomic' ? 'Diatomic' : 'Polyatomic'}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3 rounded-lg border border-slate-200 bg-white p-4 text-xs dark:border-slate-800 dark:bg-slate-900 tabular-nums">
        <div>
          <p className="text-slate-500 dark:text-slate-400">Gas Class</p>
          <p className="mt-0.5 font-semibold text-slate-900 dark:text-slate-100">{data.label}</p>
        </div>
        <div>
          <p className="text-slate-500 dark:text-slate-400">Molar Capacities (298 K)</p>
          <p className="mt-0.5 font-semibold text-blue-700 dark:text-blue-400">C_V,m = {data.cv} · C_p,m = {data.cp}</p>
        </div>
        <div>
          <p className="text-slate-500 dark:text-slate-400">Adiabatic Index γ</p>
          <p className="mt-0.5 font-semibold text-emerald-700 dark:text-emerald-400">{data.gamma.toFixed(3)}</p>
        </div>
      </div>
    </div>
  );
}

function BoltzmannEntropyVisual() {
  const [tempK, setTempK] = useState(400);
  const gapK = 500; // ΔE/kB in K
  const ratio = Math.exp(-gapK / tempK);
  const p0 = 1 / (1 + ratio);
  const p1 = ratio / (1 + ratio);
  const sDimless = -(p0 * Math.log(p0) + (p1 > 1e-12 ? p1 * Math.log(p1) : 0));

  return (
    <div className="my-5 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-950/60">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[13.5px] font-semibold text-slate-900 dark:text-slate-100">
          Two-Level Boltzmann Population &amp; Gibbs Entropy (<KatexInline tex={String.raw`\Delta E/k_B = 500\;\mathrm{K}`} />)
        </span>
        <label className="flex items-center gap-2 text-xs tabular-nums">
          <span>T:</span>
          <input type="range" min={80} max={2500} step={20} value={tempK} onChange={(e) => setTempK(Number(e.target.value))} className="w-28 accent-blue-700" />
          <span className="font-semibold">{tempK} K</span>
        </label>
      </div>
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3 rounded-lg border border-slate-200 bg-white p-4 text-xs dark:border-slate-800 dark:bg-slate-900 tabular-nums">
        <div>
          <p className="text-slate-500">Ground fraction p₀</p>
          <p className="text-base font-bold text-blue-700 dark:text-blue-400">{(p0 * 100).toFixed(1)}%</p>
        </div>
        <div>
          <p className="text-slate-500">Excited fraction p₁</p>
          <p className="text-base font-bold text-emerald-700 dark:text-emerald-400">{(p1 * 100).toFixed(1)}%</p>
        </div>
        <div>
          <p className="text-slate-500">Dimensionless Entropy S / (N k_B)</p>
          <p className="text-base font-bold text-slate-900 dark:text-slate-100">{sDimless.toFixed(3)} <span className="text-[11px] font-normal text-slate-500">(max ln 2 = 0.693)</span></p>
        </div>
      </div>
    </div>
  );
}

function VantHoffVisual() {
  const [dHkJ, setDHkJ] = useState(-45);
  const [tK, setTK] = useState(350);
  const k298 = 10;
  const lnK = Math.log(k298) - ((dHkJ * 1000) / 8.3145) * (1 / tK - 1 / 298.15);
  const kAtT = Math.exp(lnK);

  const curveD = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 40; i += 1) {
      const invT = 0.0018 + (i / 40) * (0.0038 - 0.0018);
      const yVal = Math.log(k298) - ((dHkJ * 1000) / 8.3145) * (invT - 1 / 298.15);
      const x = 42 + (i / 40) * 290;
      const clampedY = Math.max(-8, Math.min(12, yVal));
      const y = 175 - ((clampedY + 8) / 20) * 140;
      pts.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return pts.join(' ');
  }, [dHkJ]);

  return (
    <div className="my-5 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-950/60">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[13.5px] font-semibold text-slate-900 dark:text-slate-100">
          Van’t Hoff Plot (<KatexInline tex={String.raw`\ln K_{\mathrm{eq}}`} /> vs. <KatexInline tex={String.raw`1/T`} />)
        </span>
        <div className="flex flex-wrap gap-3 text-xs tabular-nums">
          <label className="flex items-center gap-2">
            <span>ΔH° (kJ/mol):</span>
            <input type="range" min={-80} max={80} step={5} value={dHkJ} onChange={(e) => setDHkJ(Number(e.target.value))} className="w-24 accent-blue-700" />
            <span className="font-semibold">{dHkJ > 0 ? `+${dHkJ}` : dHkJ}</span>
          </label>
          <label className="flex items-center gap-2">
            <span>T:</span>
            <input type="range" min={260} max={500} step={10} value={tK} onChange={(e) => setTK(Number(e.target.value))} className="w-24 accent-emerald-700" />
            <span className="font-semibold">{tK} K</span>
          </label>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-12 md:items-center">
        <svg viewBox="0 0 360 195" className="h-44 w-full md:col-span-7" role="img" aria-label="van't Hoff linear plot">
          <line x1={42} y1={175} x2={335} y2={175} stroke="currentColor" className="text-slate-400" />
          <line x1={42} y1={25} x2={42} y2={175} stroke="currentColor" className="text-slate-400" />
          <path d={curveD} fill="none" stroke="#1d4ed8" strokeWidth={2.4} />
          <text x={188} y={190} textAnchor="middle" className="fill-slate-500 text-[10px]">Reciprocal Temperature 1/T → (cooler right)</text>
        </svg>
        <div className="space-y-1.5 rounded-lg border border-slate-200 bg-white p-3.5 text-xs text-slate-700 md:col-span-5 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 tabular-nums">
          <p className="font-semibold text-slate-900 dark:text-slate-100">{dHkJ < 0 ? 'Exothermic (slope > 0)' : dHkJ > 0 ? 'Endothermic (slope < 0)' : 'Thermoneutral'}</p>
          <p>Reference K(298 K) = 10.0</p>
          <p>At {tK} K: <span className="font-semibold text-emerald-700 dark:text-emerald-400">K = {kAtT < 0.01 || kAtT > 1e4 ? kAtT.toExponential(2) : kAtT.toFixed(2)}</span></p>
        </div>
      </div>
    </div>
  );
}

function VleRaoultVisual() {
  const [xA, setXA] = useState(0.4);
  const pStarA = 120;
  const pStarB = 50;
  const pTot = xA * pStarA + (1 - xA) * pStarB;
  const yA = (xA * pStarA) / pTot;

  return (
    <div className="my-5 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-950/60">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[13.5px] font-semibold text-slate-900 dark:text-slate-100">
          Ideal Raoult–Dalton Vapor Enrichment (<KatexInline tex={String.raw`P_A^* = 120,\; P_B^* = 50\;\mathrm{kPa}`} />)
        </span>
        <label className="flex items-center gap-2 text-xs tabular-nums">
          <span>Liquid x_A:</span>
          <input type="range" min={0} max={1} step={0.05} value={xA} onChange={(e) => setXA(Number(e.target.value))} className="w-28 accent-blue-700" />
          <span className="font-semibold">{xA.toFixed(2)}</span>
        </label>
      </div>
      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3 rounded-lg border border-slate-200 bg-white p-4 text-xs dark:border-slate-800 dark:bg-slate-900 tabular-nums">
        <div>
          <p className="text-slate-500">Total Pressure P_tot</p>
          <p className="text-base font-bold text-slate-900 dark:text-slate-100">{pTot.toFixed(1)} kPa</p>
        </div>
        <div>
          <p className="text-slate-500">Vapor Mole Fraction y_A</p>
          <p className="text-base font-bold text-emerald-700 dark:text-emerald-400">{yA.toFixed(3)}</p>
        </div>
        <div>
          <p className="text-slate-500">Relative Volatility α_AB</p>
          <p className="text-base font-bold text-blue-700 dark:text-blue-400">{(pStarA / pStarB).toFixed(2)}</p>
        </div>
      </div>
    </div>
  );
}

function GibbsExtentVisual() {
  const [xi, setXi] = useState(0.75);
  const dG0 = -5.4; // kJ/mol, K = exp(5400/(8.3145*298)) ≈ 8.8
  const q = xi / Math.max(1e-4, 1 - xi);
  const dGSlope = dG0 + (8.3145 * 298.15 * Math.log(Math.max(1e-4, q))) / 1000;

  return (
    <div className="my-5 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-950/60">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[13.5px] font-semibold text-slate-900 dark:text-slate-100">
          Reaction Gibbs Well <KatexInline tex={String.raw`G(\xi)`} /> &amp; Slope <KatexInline tex={String.raw`\Delta_{\mathrm{r}}G = (\partial G/\partial \xi)_{T,P}`} />
        </span>
        <label className="flex items-center gap-2 text-xs tabular-nums">
          <span>Extent ξ:</span>
          <input type="range" min={0.05} max={0.95} step={0.02} value={xi} onChange={(e) => setXi(Number(e.target.value))} className="w-28 accent-blue-700" />
          <span className="font-semibold">{xi.toFixed(2)}</span>
        </label>
      </div>
      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3 rounded-lg border border-slate-200 bg-white p-4 text-xs dark:border-slate-800 dark:bg-slate-900 tabular-nums">
        <div>
          <p className="text-slate-500">Reaction Quotient Q = ξ/(1−ξ)</p>
          <p className="text-base font-bold text-slate-900 dark:text-slate-100">{q.toFixed(2)}</p>
        </div>
        <div>
          <p className="text-slate-500">Instantaneous Δ_r G</p>
          <p className="text-base font-bold text-blue-700 dark:text-blue-400">{dGSlope.toFixed(2)} kJ/mol</p>
        </div>
        <div>
          <p className="text-slate-500">Spontaneous Direction</p>
          <p className="text-base font-bold text-emerald-700 dark:text-emerald-400">{Math.abs(dGSlope) < 0.4 ? 'At Equilibrium (ξ_eq ≈ 0.90)' : dGSlope < 0 ? 'Forward →' : '← Reverse'}</p>
        </div>
      </div>
    </div>
  );
}

function TitrationCurveVisual() {
  const [pka, setPka] = useState(4.76);
  const [vBase, setVBase] = useState(12.5); // out of 25 mL equivalence
  const approxPh =
    vBase < 24.5
      ? pka + Math.log10(Math.max(0.02, vBase / (25 - vBase)))
      : vBase <= 25.5
      ? 0.5 * (pka + 14 - Math.log10(1 / 0.05))
      : 14 + Math.log10((0.1 * (vBase - 25)) / (25 + vBase));

  return (
    <div className="my-5 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-950/60">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[13.5px] font-semibold text-slate-900 dark:text-slate-100">
          Weak Acid (<KatexInline tex="25\;\mathrm{mL},\;0.10\;\mathrm{M}" />) + Strong Base Titration
        </span>
        <div className="flex flex-wrap gap-3 text-xs tabular-nums">
          <label className="flex items-center gap-2">
            <span>pK_a:</span>
            <input type="range" min={3.0} max={9.2} step={0.1} value={pka} onChange={(e) => setPka(Number(e.target.value))} className="w-20 accent-blue-700" />
            <span className="font-semibold">{pka.toFixed(1)}</span>
          </label>
          <label className="flex items-center gap-2">
            <span>V_NaOH:</span>
            <input type="range" min={1} max={40} step={0.5} value={vBase} onChange={(e) => setVBase(Number(e.target.value))} className="w-24 accent-emerald-700" />
            <span className="font-semibold">{vBase.toFixed(1)} mL</span>
          </label>
        </div>
      </div>
      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3 rounded-lg border border-slate-200 bg-white p-4 text-xs dark:border-slate-800 dark:bg-slate-900 tabular-nums">
        <div>
          <p className="text-slate-500">Buffer Half-Equivalence</p>
          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">V = 12.5 mL → pH = pK_a = {pka.toFixed(2)}</p>
        </div>
        <div>
          <p className="text-slate-500">Live Titration pH</p>
          <p className="text-base font-bold text-blue-700 dark:text-blue-400">pH {approxPh.toFixed(2)}</p>
        </div>
        <div>
          <p className="text-slate-500">Active Regime</p>
          <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">{vBase < 24.5 ? 'Buffer Zone' : vBase <= 25.5 ? 'Equivalence Point (pH > 7)' : 'Excess Strong Base'}</p>
        </div>
      </div>
    </div>
  );
}

function PolyproticAlphaVisual() {
  const [ph, setPh] = useState(7.0);
  // H2CO3 model: pKa1 = 6.35, pKa2 = 10.33
  const h = Math.pow(10, -ph);
  const k1 = Math.pow(10, -6.35);
  const k2 = Math.pow(10, -10.33);
  const denom = h * h + h * k1 + k1 * k2;
  const a0 = (h * h) / denom;
  const a1 = (h * k1) / denom;
  const a2 = (k1 * k2) / denom;

  return (
    <div className="my-5 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-950/60">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[13.5px] font-semibold text-slate-900 dark:text-slate-100">
          Carbonate Speciation Fractions (<KatexInline tex={String.raw`\mathrm{p}K_{a1}=6.35,\;\mathrm{p}K_{a2}=10.33`} />)
        </span>
        <label className="flex items-center gap-2 text-xs tabular-nums">
          <span>pH:</span>
          <input type="range" min={2} max={13} step={0.2} value={ph} onChange={(e) => setPh(Number(e.target.value))} className="w-28 accent-blue-700" />
          <span className="font-semibold">{ph.toFixed(1)}</span>
        </label>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-3 rounded-lg border border-slate-200 bg-white p-4 text-xs dark:border-slate-800 dark:bg-slate-900 tabular-nums">
        <div>
          <p className="text-slate-500">α₀ (H₂CO₃*)</p>
          <p className="text-base font-bold text-slate-900 dark:text-slate-100">{(a0 * 100).toFixed(1)}%</p>
        </div>
        <div>
          <p className="text-slate-500">α₁ (HCO₃⁻)</p>
          <p className="text-base font-bold text-blue-700 dark:text-blue-400">{(a1 * 100).toFixed(1)}%</p>
        </div>
        <div>
          <p className="text-slate-500">α₂ (CO₃²⁻)</p>
          <p className="text-base font-bold text-emerald-700 dark:text-emerald-400">{(a2 * 100).toFixed(1)}%</p>
        </div>
      </div>
    </div>
  );
}

function KspSolubilityVisual() {
  const [commonI, setCommonI] = useState(0.01);
  // AgCl Ksp = 1.8e-10
  const ksp = 1.8e-10;
  const sPure = Math.sqrt(ksp);
  const sCommon = ksp / commonI;

  return (
    <div className="my-5 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-950/60">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[13.5px] font-semibold text-slate-900 dark:text-slate-100">
          Common-Ion Suppression on <KatexInline tex={String.raw`\ce{AgCl}`} /> (<KatexInline tex={String.raw`K_{\mathrm{sp}} = 1.8\times 10^{-10}`} />)
        </span>
        <label className="flex items-center gap-2 text-xs tabular-nums">
          <span>[NaCl] (M):</span>
          <input type="range" min={0.001} max={0.2} step={0.005} value={commonI} onChange={(e) => setCommonI(Number(e.target.value))} className="w-28 accent-blue-700" />
          <span className="font-semibold">{commonI.toFixed(3)} M</span>
        </label>
      </div>
      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3 rounded-lg border border-slate-200 bg-white p-4 text-xs dark:border-slate-800 dark:bg-slate-900 tabular-nums">
        <div>
          <p className="text-slate-500">Pure Water Solubility s₀</p>
          <p className="text-base font-bold text-slate-900 dark:text-slate-100">{sPure.toExponential(2)} M</p>
        </div>
        <div>
          <p className="text-slate-500">In {commonI.toFixed(3)} M NaCl</p>
          <p className="text-base font-bold text-blue-700 dark:text-blue-400">{sCommon.toExponential(2)} M</p>
        </div>
        <div>
          <p className="text-slate-500">Suppression Factor</p>
          <p className="text-base font-bold text-emerald-700 dark:text-emerald-400">{Math.round(sPure / sCommon).toLocaleString()}× lower</p>
        </div>
      </div>
    </div>
  );
}

export default function Ch03_04Visuals({ visualId }: { visualId: ChemistryVisualId }) {
  switch (visualId) {
    case 'chem-calorimetry-cpcv':
      return <CalorimetryCpCvVisual />;
    case 'chem-boltzmann-entropy':
      return <BoltzmannEntropyVisual />;
    case 'chem-vant-hoff':
      return <VantHoffVisual />;
    case 'chem-vle-raoult':
      return <VleRaoultVisual />;
    case 'chem-gibbs-extent':
      return <GibbsExtentVisual />;
    case 'chem-titration-curve':
      return <TitrationCurveVisual />;
    case 'chem-polyprotic-alpha':
      return <PolyproticAlphaVisual />;
    case 'chem-ksp-solubility':
      return <KspSolubilityVisual />;
    default:
      return null;
  }
}
