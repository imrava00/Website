import { useMemo, useState } from 'react';
import type { ChemistryVisualId } from '../../types/chemistryLectures';
import { KatexInline } from '../KatexInline';

function RateOrdersVisual() {
  const [order, setOrder] = useState<0 | 1 | 2>(1);
  const [k, setK] = useState(0.5);

  const curveD = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 60; i += 1) {
      const t = (i / 60) * 6;
      const frac =
        order === 0
          ? Math.max(0, 1 - k * 0.3 * t)
          : order === 1
          ? Math.exp(-k * t)
          : 1 / (1 + k * t);
      const x = 40 + (t / 6) * 290;
      const y = 175 - frac * 140;
      pts.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return pts.join(' ');
  }, [order, k]);

  const halfLife = order === 0 ? (0.5 / (k * 0.3)).toFixed(2) : order === 1 ? (Math.LN2 / k).toFixed(2) : (1 / k).toFixed(2);

  return (
    <div className="my-5 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-950/60">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[13.5px] font-semibold text-slate-900 dark:text-slate-100">
          Integrated Rate Decays <KatexInline tex={String.raw`[A](t)/[A]_0`} /> (Order 0, 1, 2)
        </span>
        <div className="flex flex-wrap items-center gap-3 text-xs tabular-nums">
          <div className="flex gap-1">
            {([0, 1, 2] as const).map((o) => (
              <button
                key={o}
                type="button"
                onClick={() => setOrder(o)}
                className={`rounded-md px-2.5 py-1 font-semibold cursor-pointer ${
                  order === o ? 'bg-blue-700 text-white' : 'border border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                }`}
              >
                n={o}
              </button>
            ))}
          </div>
          <label className="flex items-center gap-2">
            <span>k:</span>
            <input type="range" min={0.2} max={1.5} step={0.1} value={k} onChange={(e) => setK(Number(e.target.value))} className="w-20 accent-emerald-700" />
            <span className="font-semibold">{k.toFixed(1)}</span>
          </label>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-12 md:items-center">
        <svg viewBox="0 0 360 195" className="h-44 w-full md:col-span-7" role="img" aria-label="Integrated rate decay curve">
          <line x1={40} y1={175} x2={335} y2={175} stroke="currentColor" className="text-slate-400" />
          <line x1={40} y1={25} x2={40} y2={175} stroke="currentColor" className="text-slate-400" />
          <line x1={40} y1={105} x2={335} y2={105} stroke="#94a3b8" strokeDasharray="3 3" />
          <path d={curveD} fill="none" stroke="#1d4ed8" strokeWidth={2.4} />
          <text x={332} y={100} textAnchor="end" className="fill-slate-500 text-[9.5px]">50% (t_1/2)</text>
        </svg>
        <div className="space-y-1.5 rounded-lg border border-slate-200 bg-white p-3.5 text-xs text-slate-700 md:col-span-5 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 tabular-nums">
          <p className="font-semibold text-slate-900 dark:text-slate-100">Order n = {order} Decay</p>
          <p>First half-life <KatexInline tex="t_{1/2}" />: <span className="font-semibold text-blue-700 dark:text-blue-400">{halfLife} s</span></p>
          <p className="text-slate-500 dark:text-slate-400">
            {order === 0 ? 'Half-life halves each generation.' : order === 1 ? 'Half-life is constant & independent of [A]₀.' : 'Each successive half-life doubles!'}
          </p>
        </div>
      </div>
    </div>
  );
}

function ConsecutiveKineticsVisual() {
  const [k1, setK1] = useState(1.2);
  const [k2, setK2] = useState(0.5);

  const tPeak = Math.abs(k1 - k2) < 1e-4 ? 1 / k1 : Math.log(k1 / k2) / (k1 - k2);
  const bMax = Math.abs(k1 - k2) < 1e-4 ? Math.exp(-1) : Math.pow(k2 / k1, k2 / (k1 - k2));

  return (
    <div className="my-5 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-950/60">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[13.5px] font-semibold text-slate-900 dark:text-slate-100">
          Bateman Consecutive Cascade (<KatexInline tex={String.raw`\ce{A ->[k_1] B ->[k_2] C}`} />)
        </span>
        <div className="flex flex-wrap gap-3 text-xs tabular-nums">
          <label className="flex items-center gap-2">
            <span>k₁:</span>
            <input type="range" min={0.2} max={2.5} step={0.1} value={k1} onChange={(e) => setK1(Number(e.target.value))} className="w-20 accent-blue-700" />
            <span className="font-semibold">{k1.toFixed(1)}</span>
          </label>
          <label className="flex items-center gap-2">
            <span>k₂:</span>
            <input type="range" min={0.2} max={2.5} step={0.1} value={k2} onChange={(e) => setK2(Number(e.target.value))} className="w-20 accent-emerald-700" />
            <span className="font-semibold">{k2.toFixed(1)}</span>
          </label>
        </div>
      </div>
      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3 rounded-lg border border-slate-200 bg-white p-4 text-xs dark:border-slate-800 dark:bg-slate-900 tabular-nums">
        <div>
          <p className="text-slate-500">Peak Intermediate Time t_max</p>
          <p className="text-base font-bold text-blue-700 dark:text-blue-400">{tPeak.toFixed(2)} s</p>
        </div>
        <div>
          <p className="text-slate-500">Peak Yield [B]_max / [A]₀</p>
          <p className="text-base font-bold text-emerald-700 dark:text-emerald-400">{(bMax * 100).toFixed(1)}%</p>
        </div>
        <div>
          <p className="text-slate-500">Kinetic Regime</p>
          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">{k2 > 4 * k1 ? 'Steady-state valid ([B] low)' : k1 > 4 * k2 ? 'B accumulates (k₂ rate-limiting)' : 'Comparable k₁, k₂'}</p>
        </div>
      </div>
    </div>
  );
}

function MichaelisMentenVisual() {
  const [sub, setSub] = useState(12);
  const km = 10;
  const vmax = 100;
  const v = (vmax * sub) / (km + sub);

  return (
    <div className="my-5 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-950/60">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[13.5px] font-semibold text-slate-900 dark:text-slate-100">
          Michaelis–Menten Enzyme Saturation (<KatexInline tex={String.raw`K_M = 10\;\mathrm{mM},\; V_{\max} = 100`} />)
        </span>
        <label className="flex items-center gap-2 text-xs tabular-nums">
          <span>[S] (mM):</span>
          <input type="range" min={0.5} max={80} step={0.5} value={sub} onChange={(e) => setSub(Number(e.target.value))} className="w-28 accent-blue-700" />
          <span className="font-semibold">{sub.toFixed(1)} mM</span>
        </label>
      </div>
      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3 rounded-lg border border-slate-200 bg-white p-4 text-xs dark:border-slate-800 dark:bg-slate-900 tabular-nums">
        <div>
          <p className="text-slate-500">Reaction Rate v₀</p>
          <p className="text-base font-bold text-blue-700 dark:text-blue-400">{v.toFixed(1)} μM/s</p>
        </div>
        <div>
          <p className="text-slate-500">Fraction of V_max</p>
          <p className="text-base font-bold text-emerald-700 dark:text-emerald-400">{((v / vmax) * 100).toFixed(1)}%</p>
        </div>
        <div>
          <p className="text-slate-500">Apparent Order in [S]</p>
          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">{sub < 2 ? 'First-order (k_cat/K_M)' : sub > 50 ? 'Zero-order saturated' : 'Mixed hyperbolic'}</p>
        </div>
      </div>
    </div>
  );
}

function EyringArrheniusVisual() {
  const [ea, setEa] = useState(55);
  const [tC, setTC] = useState(25);
  const tK = tC + 273.15;
  const factorVs25 = Math.exp(((ea * 1000) / 8.3145) * (1 / 298.15 - 1 / tK));

  return (
    <div className="my-5 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-950/60">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[13.5px] font-semibold text-slate-900 dark:text-slate-100">
          Arrhenius Temperature Acceleration Relative to 25 °C
        </span>
        <div className="flex flex-wrap gap-3 text-xs tabular-nums">
          <label className="flex items-center gap-2">
            <span>E_a:</span>
            <input type="range" min={20} max={120} step={5} value={ea} onChange={(e) => setEa(Number(e.target.value))} className="w-24 accent-blue-700" />
            <span className="font-semibold">{ea} kJ/mol</span>
          </label>
          <label className="flex items-center gap-2">
            <span>T:</span>
            <input type="range" min={0} max={100} step={5} value={tC} onChange={(e) => setTC(Number(e.target.value))} className="w-24 accent-emerald-700" />
            <span className="font-semibold">{tC} °C</span>
          </label>
        </div>
      </div>
      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 rounded-lg border border-slate-200 bg-white p-4 text-xs dark:border-slate-800 dark:bg-slate-900 tabular-nums">
        <div>
          <p className="text-slate-500">Speedup Factor k(T) / k(25 °C)</p>
          <p className="text-base font-bold text-blue-700 dark:text-blue-400">{factorVs25 >= 100 ? factorVs25.toExponential(2) : factorVs25.toFixed(2)}×</p>
        </div>
        <div>
          <p className="text-slate-500">10 °C Rule Check (+10 K from 25 °C)</p>
          <p className="text-base font-bold text-emerald-700 dark:text-emerald-400">{Math.exp(((ea * 1000) / 8.3145) * (1 / 298.15 - 1 / 308.15)).toFixed(2)}× per +10 K</p>
        </div>
      </div>
    </div>
  );
}

function NernstCellVisual() {
  const [ratio, setRatio] = useState(1); // [Zn2+]/[Cu2+]
  const e0 = 1.103;
  const eCell = e0 - (0.05916 / 2) * Math.log10(ratio);

  return (
    <div className="my-5 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-950/60">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[13.5px] font-semibold text-slate-900 dark:text-slate-100">
          Daniell Cell Nernst Potential (<KatexInline tex={String.raw`E_{\mathrm{cell}}^\circ = 1.103\;\mathrm{V},\; n=2`} />)
        </span>
        <label className="flex items-center gap-2 text-xs tabular-nums">
          <span>log₁₀ Q:</span>
          <input type="range" min={-6} max={6} step={0.5} value={Math.log10(ratio)} onChange={(e) => setRatio(Math.pow(10, Number(e.target.value)))} className="w-28 accent-blue-700" />
          <span className="font-semibold">Q = {ratio < 0.01 || ratio > 100 ? ratio.toExponential(0) : ratio.toFixed(1)}</span>
        </label>
      </div>
      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3 rounded-lg border border-slate-200 bg-white p-4 text-xs dark:border-slate-800 dark:bg-slate-900 tabular-nums">
        <div>
          <p className="text-slate-500">Cell Potential E_cell</p>
          <p className="text-base font-bold text-blue-700 dark:text-blue-400">{eCell.toFixed(3)} V</p>
        </div>
        <div>
          <p className="text-slate-500">Reaction Free Energy ΔG</p>
          <p className="text-base font-bold text-emerald-700 dark:text-emerald-400">{((-2 * 96485 * eCell) / 1000).toFixed(1)} kJ/mol</p>
        </div>
        <div>
          <p className="text-slate-500">Voltage Shift per Decade Q</p>
          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">−29.58 mV per ×10 Q</p>
        </div>
      </div>
    </div>
  );
}

function FaradayElectrolysisVisual() {
  const [amps, setAmps] = useState(2.5);
  const [mins, setMins] = useState(30);
  const charge = amps * mins * 60;
  const molE = charge / 96485;
  const massCu = (molE / 2) * 63.55;
  const massAg = molE * 107.87;

  return (
    <div className="my-5 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-950/60">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[13.5px] font-semibold text-slate-900 dark:text-slate-100">
          Faraday Electroplating Coulometer (<KatexInline tex={String.raw`Q = I t`} />)
        </span>
        <div className="flex flex-wrap gap-3 text-xs tabular-nums">
          <label className="flex items-center gap-2">
            <span>I (A):</span>
            <input type="range" min={0.5} max={10} step={0.5} value={amps} onChange={(e) => setAmps(Number(e.target.value))} className="w-20 accent-blue-700" />
            <span className="font-semibold">{amps.toFixed(1)} A</span>
          </label>
          <label className="flex items-center gap-2">
            <span>t (min):</span>
            <input type="range" min={5} max={90} step={5} value={mins} onChange={(e) => setMins(Number(e.target.value))} className="w-20 accent-emerald-700" />
            <span className="font-semibold">{mins} min</span>
          </label>
        </div>
      </div>
      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3 rounded-lg border border-slate-200 bg-white p-4 text-xs dark:border-slate-800 dark:bg-slate-900 tabular-nums">
        <div>
          <p className="text-slate-500">Total Charge Passed</p>
          <p className="text-base font-bold text-slate-900 dark:text-slate-100">{charge.toLocaleString()} C ({molE.toFixed(4)} mol e⁻)</p>
        </div>
        <div>
          <p className="text-slate-500">Plated Cu (z = 2)</p>
          <p className="text-base font-bold text-blue-700 dark:text-blue-400">{massCu.toFixed(2)} g</p>
        </div>
        <div>
          <p className="text-slate-500">Plated Ag (z = 1)</p>
          <p className="text-base font-bold text-emerald-700 dark:text-emerald-400">{massAg.toFixed(2)} g</p>
        </div>
      </div>
    </div>
  );
}

function PourbaixMapVisual() {
  const [ph, setPh] = useState(7.0);
  const [eShe, setEShe] = useState(0.2);
  const eO2 = 1.229 - 0.0592 * ph;
  const eH2 = -0.0592 * ph;
  // Simplified Fe immunity below -0.62, passivation Fe(OH)3/Fe2O3 above pH 3.15 & E > 1.33 - 0.1775*pH
  const zone =
    eShe < -0.62
      ? 'Immunity: Metallic Fe(s) thermodynamically stable'
      : ph >= 4.0 && eShe >= -0.62 && eShe >= 0.45 - 0.0592 * ph
      ? 'Passivation: Protective Fe₂O₃ / Fe(OH)₃ oxide domain'
      : 'Corrosion: Soluble Fe²⁺ / Fe³⁺ ions favored';

  return (
    <div className="my-5 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-950/60">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[13.5px] font-semibold text-slate-900 dark:text-slate-100">
          Iron Pourbaix (<KatexInline tex={String.raw`E_{\mathrm{SHE}}\text{–}\mathrm{pH}`} />) &amp; Water Stability Window Probe
        </span>
        <div className="flex flex-wrap gap-3 text-xs tabular-nums">
          <label className="flex items-center gap-2">
            <span>pH:</span>
            <input type="range" min={0} max={14} step={0.5} value={ph} onChange={(e) => setPh(Number(e.target.value))} className="w-20 accent-blue-700" />
            <span className="font-semibold">{ph.toFixed(1)}</span>
          </label>
          <label className="flex items-center gap-2">
            <span>E_SHE (V):</span>
            <input type="range" min={-1.2} max={1.6} step={0.1} value={eShe} onChange={(e) => setEShe(Number(e.target.value))} className="w-24 accent-emerald-700" />
            <span className="font-semibold">{eShe.toFixed(1)} V</span>
          </label>
        </div>
      </div>
      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 rounded-lg border border-slate-200 bg-white p-4 text-xs dark:border-slate-800 dark:bg-slate-900 tabular-nums">
        <div>
          <p className="text-slate-500">Water Stability Limits at pH {ph.toFixed(1)}</p>
          <p className="mt-0.5 font-semibold text-slate-900 dark:text-slate-100">
            [{eH2.toFixed(2)} V, +{eO2.toFixed(2)} V] · {eShe > eO2 ? 'Oxidizes H₂O → O₂' : eShe < eH2 ? 'Reduces H₂O → H₂' : 'Inside water window'}
          </p>
        </div>
        <div>
          <p className="text-slate-500">Iron Stability Diagnosis</p>
          <p className="mt-0.5 font-semibold text-blue-700 dark:text-blue-400">{zone}</p>
        </div>
      </div>
    </div>
  );
}

function CvRandlesVisual() {
  const [scanMv, setScanMv] = useState(100);
  const ipBase = 25; // uA at 100 mV/s
  const ipDiff = ipBase * Math.sqrt(scanMv / 100);
  const ipAds = ipBase * (scanMv / 100);

  return (
    <div className="my-5 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-950/60">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[13.5px] font-semibold text-slate-900 dark:text-slate-100">
          Cyclic Voltammetry Scan-Rate Scaling (<KatexInline tex={String.raw`\nu^{1/2}`} /> Diffusion vs. <KatexInline tex={String.raw`\nu^1`} /> Adsorbed)
        </span>
        <label className="flex items-center gap-2 text-xs tabular-nums">
          <span>Scan Rate ν:</span>
          <input type="range" min={25} max={400} step={25} value={scanMv} onChange={(e) => setScanMv(Number(e.target.value))} className="w-28 accent-blue-700" />
          <span className="font-semibold">{scanMv} mV/s</span>
        </label>
      </div>
      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3 rounded-lg border border-slate-200 bg-white p-4 text-xs dark:border-slate-800 dark:bg-slate-900 tabular-nums">
        <div>
          <p className="text-slate-500">Randles–Ševčík Diffusion Peak</p>
          <p className="text-base font-bold text-blue-700 dark:text-blue-400">{ipDiff.toFixed(1)} μA</p>
        </div>
        <div>
          <p className="text-slate-500">Surface-Adsorbed Monolayer</p>
          <p className="text-base font-bold text-emerald-700 dark:text-emerald-400">{ipAds.toFixed(1)} μA</p>
        </div>
        <div>
          <p className="text-slate-500">Reversible Separation (n=1)</p>
          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">ΔE_p ≈ 59 mV</p>
        </div>
      </div>
    </div>
  );
}

export default function Ch05_06Visuals({ visualId }: { visualId: ChemistryVisualId }) {
  switch (visualId) {
    case 'chem-rate-orders':
      return <RateOrdersVisual />;
    case 'chem-consecutive-kinetics':
      return <ConsecutiveKineticsVisual />;
    case 'chem-michaelis-menten':
      return <MichaelisMentenVisual />;
    case 'chem-eyring-arrhenius':
      return <EyringArrheniusVisual />;
    case 'chem-nernst-cell':
      return <NernstCellVisual />;
    case 'chem-faraday-electrolysis':
      return <FaradayElectrolysisVisual />;
    case 'chem-pourbaix-map':
      return <PourbaixMapVisual />;
    case 'chem-cv-randles':
      return <CvRandlesVisual />;
    default:
      return null;
  }
}
