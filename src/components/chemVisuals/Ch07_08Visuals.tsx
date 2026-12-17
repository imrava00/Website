import { useState } from 'react';
import type { ChemistryVisualId } from '../../types/chemistryLectures';
import { KatexInline } from '../KatexInline';

function CftSplittingVisual() {
  const [dn, setDn] = useState(6);
  const [strongField, setStrongField] = useState(false);

  // Oh filling: first 3 into t2g
  let t2g = 0;
  let eg = 0;
  if (dn <= 3) {
    t2g = dn;
  } else if (dn <= 6 && strongField) {
    t2g = dn;
  } else if (dn === 7 && strongField) {
    t2g = 6;
    eg = 1;
  } else if (dn <= 5) {
    t2g = 3;
    eg = dn - 3;
  } else {
    eg = Math.min(2, dn - 6) + 2; // wait handle d6-d9 high spin cleanly:
    // High spin d6: t2g=4, eg=2; d7: t2g=5, eg=2; d8: t2g=6, eg=2; d9: t2g=6, eg=3
    t2g = dn - 2;
    eg = 2;
    if (dn === 9) {
      t2g = 6;
      eg = 3;
    }
  }
  const unpaired = Math.min(t2g, 6 - t2g) + Math.min(eg, 4 - eg);
  const cfse = -0.4 * t2g + 0.6 * eg;
  const mu = Math.sqrt(unpaired * (unpaired + 2));

  return (
    <div className="my-5 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-950/60">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[13.5px] font-semibold text-slate-900 dark:text-slate-100">
          Octahedral Crystal Field Configuration &amp; Spin Calculator (<KatexInline tex={String.raw`d^1\text{–}d^9`} />)
        </span>
        <div className="flex flex-wrap items-center gap-3 text-xs tabular-nums">
          <label className="flex items-center gap-2">
            <span>dⁿ count:</span>
            <input type="range" min={1} max={9} value={dn} onChange={(e) => setDn(Number(e.target.value))} className="w-24 accent-blue-700" />
            <span className="font-semibold">d^{dn}</span>
          </label>
          <button
            type="button"
            onClick={() => setStrongField((v) => !v)}
            className={`rounded-md px-2.5 py-1 font-semibold cursor-pointer ${
              strongField ? 'bg-blue-700 text-white' : 'border border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
            }`}
          >
            {strongField ? 'Low-Spin (Δo > P)' : 'High-Spin (Δo < P)'}
          </button>
        </div>
      </div>
      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3 rounded-lg border border-slate-200 bg-white p-4 text-xs dark:border-slate-800 dark:bg-slate-900 tabular-nums">
        <div>
          <p className="text-slate-500">Configuration</p>
          <p className="text-base font-bold text-slate-900 dark:text-slate-100">t₂g^{t2g} eg^{eg}</p>
        </div>
        <div>
          <p className="text-slate-500">CFSE (orbital energy)</p>
          <p className="text-base font-bold text-blue-700 dark:text-blue-400">{cfse.toFixed(1)} Δo</p>
        </div>
        <div>
          <p className="text-slate-500">Spin-Only Moment μ_so</p>
          <p className="text-base font-bold text-emerald-700 dark:text-emerald-400">{mu.toFixed(2)} μB ({unpaired} unpaired)</p>
        </div>
      </div>
    </div>
  );
}

function HsabFrontierVisual() {
  const [mode, setMode] = useState<'hard' | 'soft'>('hard');

  return (
    <div className="my-5 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-950/60">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[13.5px] font-semibold text-slate-900 dark:text-slate-100">
          Klopman–Salem Regioselectivity: Charge Control vs. Frontier Orbital Control
        </span>
        <div className="flex gap-1.5 text-xs">
          <button
            type="button"
            onClick={() => setMode('hard')}
            className={`rounded-md px-2.5 py-1 font-semibold cursor-pointer ${
              mode === 'hard' ? 'bg-blue-700 text-white' : 'border border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
            }`}
          >
            Hard Nucleophile (MeLi / LiAlH4)
          </button>
          <button
            type="button"
            onClick={() => setMode('soft')}
            className={`rounded-md px-2.5 py-1 font-semibold cursor-pointer ${
              mode === 'soft' ? 'bg-emerald-700 text-white' : 'border border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
            }`}
          >
            Soft Nucleophile (R₂CuLi / RS⁻)
          </button>
        </div>
      </div>
      <div className="mt-3 rounded-lg border border-slate-200 bg-white p-4 text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
        {mode === 'hard' ? (
          <p>
            <strong className="text-blue-700 dark:text-blue-400">Charge-Controlled 1,2-Addition:</strong> Large HOMO–LUMO energy gap suppresses covalent mixing; Coulomb term Q_N Q_E/(εR) directs attack onto the high partial positive charge at the carbonyl carbon C2.
          </p>
        ) : (
          <p>
            <strong className="text-emerald-700 dark:text-emerald-400">Orbital-Controlled 1,4-Conjugate Addition:</strong> High-lying polarizable HOMO mixes strongly with the enone π₃* LUMO, targeting the β-carbon C4 carrying the largest LUMO lobe coefficient |c_LUMO|².
          </p>
        )}
      </div>
    </div>
  );
}

function DcdBackbondingVisual() {
  const [charge, setCharge] = useState<-2 | -1 | 0 | 1>(0);
  const nu = { '-2': 1748, '-1': 1859, 0: 2000, 1: 2090 }[String(charge) as '-2' | '-1' | '0' | '1'];

  return (
    <div className="my-5 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-950/60">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[13.5px] font-semibold text-slate-900 dark:text-slate-100">
          Isoelectronic Hexacarbonyl Backbonding &amp; <KatexInline tex={String.raw`\nu_{\ce{CO}}`} /> Shift
        </span>
        <div className="flex flex-wrap gap-1.5 text-xs">
          {(
            [
              [-2, '[Ti(CO)₆]²⁻'],
              [-1, '[V(CO)₆]⁻'],
              [0, 'Cr(CO)₆'],
              [1, '[Mn(CO)₆]⁺'],
            ] as const
          ).map(([q, label]) => (
            <button
              key={q}
              type="button"
              onClick={() => setCharge(q)}
              className={`rounded-md px-2.5 py-1 font-semibold cursor-pointer ${
                charge === q ? 'bg-blue-700 text-white' : 'border border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 rounded-lg border border-slate-200 bg-white p-4 text-xs dark:border-slate-800 dark:bg-slate-900 tabular-nums">
        <div>
          <p className="text-slate-500">Observed IR Stretching Frequency ν_CO</p>
          <p className="text-base font-bold text-blue-700 dark:text-blue-400">{nu} cm⁻¹ <span className="text-[11px] font-normal text-slate-500">(free CO = 2143 cm⁻¹)</span></p>
        </div>
        <div>
          <p className="text-slate-500">d_π → 2π* Backbonding Extent</p>
          <p className="text-base font-bold text-emerald-700 dark:text-emerald-400">
            {charge <= -1 ? 'Strong π-backbonding (weakened C≡O)' : charge === 0 ? 'Balanced neutral backbonding' : 'Minimal backbonding (mostly σ-donation)'}
          </p>
        </div>
      </div>
    </div>
  );
}

function OrganometallicCycleVisual() {
  const [stepIdx, setStepIdx] = useState(0);
  const steps = [
    { name: 'Pd(0)L₂ Active Catalyst', tec: '14 e⁻', os: 'Pd(0) d¹⁰', desc: 'Coordinatively unsaturated electron-rich catalyst enters cycle.' },
    { name: '1. Oxidative Addition (R¹–X)', tec: '16 e⁻', os: 'Pd(II) d⁸', desc: 'ΔTEC = +2, ΔOS = +2, ΔCN = +2 → R¹–Pd(II)(X)L₂.' },
    { name: '2. Transmetallation (R²–[B/Sn])', tec: '16 e⁻', os: 'Pd(II) d⁸', desc: 'ΔTEC = 0, ΔOS = 0 → transfers R² onto Pd(II), isomerizes to cis.' },
    { name: '3. Reductive Elimination (R¹–R²)', tec: '14 e⁻', os: 'Pd(0) d¹⁰', desc: 'ΔTEC = −2, ΔOS = −2, ΔCN = −2 → forms C–C bond & regenerates catalyst!' },
  ];
  const cur = steps[stepIdx];

  return (
    <div className="my-5 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-950/60">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[13.5px] font-semibold text-slate-900 dark:text-slate-100">
          Pd(0)/Pd(II) Cross-Coupling Catalytic Cycle Stepper
        </span>
        <div className="flex flex-wrap gap-1.5 text-xs">
          {steps.map((st, idx) => (
            <button
              key={st.name}
              type="button"
              onClick={() => setStepIdx(idx)}
              className={`rounded-md px-2.5 py-1 font-semibold cursor-pointer ${
                stepIdx === idx ? 'bg-blue-700 text-white' : 'border border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              Step {idx}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3 rounded-lg border border-slate-200 bg-white p-4 text-xs dark:border-slate-800 dark:bg-slate-900 tabular-nums">
        <div>
          <p className="text-slate-500">State</p>
          <p className="font-bold text-slate-900 dark:text-slate-100">{cur.name}</p>
        </div>
        <div>
          <p className="text-slate-500">Electron Count &amp; OS</p>
          <p className="font-bold text-blue-700 dark:text-blue-400">{cur.tec} · {cur.os}</p>
        </div>
        <div>
          <p className="text-slate-500">Accounting</p>
          <p className="text-emerald-700 dark:text-emerald-400 font-medium">{cur.desc}</p>
        </div>
      </div>
    </div>
  );
}

function ChairConformersVisual() {
  const [aVal, setAVal] = useState(7.3); // kJ/mol
  const kEq = Math.exp((aVal * 1000) / (8.3145 * 298.15));
  const pctEq = (kEq / (1 + kEq)) * 100;

  return (
    <div className="my-5 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-950/60">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[13.5px] font-semibold text-slate-900 dark:text-slate-100">
          Cyclohexane Chair Equilibrium (<KatexInline tex={String.raw`A\text{-value} = \Delta G^\circ_{\mathrm{eq}\to\mathrm{ax}}`} />, 298 K)
        </span>
        <div className="flex flex-wrap gap-1.5 text-xs">
          {[
            { label: 'F (1.0)', v: 1.0 },
            { label: 'Me (7.3)', v: 7.3 },
            { label: 'i-Pr (9.2)', v: 9.2 },
            { label: 't-Bu (20)', v: 20.0 },
          ].map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => setAVal(item.v)}
              className={`rounded-md px-2.5 py-1 font-semibold cursor-pointer ${
                Math.abs(aVal - item.v) < 0.2 ? 'bg-blue-700 text-white' : 'border border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 rounded-lg border border-slate-200 bg-white p-4 text-xs dark:border-slate-800 dark:bg-slate-900 tabular-nums">
        <div>
          <p className="text-slate-500">Equilibrium Ratio [Eq] / [Ax]</p>
          <p className="text-base font-bold text-blue-700 dark:text-blue-400">{kEq > 100 ? kEq.toFixed(0) : kEq.toFixed(1)} : 1</p>
        </div>
        <div>
          <p className="text-slate-500">Equatorial Population (298 K)</p>
          <p className="text-base font-bold text-emerald-700 dark:text-emerald-400">{pctEq.toFixed(2)}%</p>
        </div>
      </div>
    </div>
  );
}

function Sn1Sn2ProfileVisual() {
  const [pathway, setPathway] = useState<'sn2' | 'sn1'>('sn2');

  return (
    <div className="my-5 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-950/60">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[13.5px] font-semibold text-slate-900 dark:text-slate-100">
          Substitution Free-Energy Coordinate Profile
        </span>
        <div className="flex gap-1.5 text-xs">
          <button
            type="button"
            onClick={() => setPathway('sn2')}
            className={`rounded-md px-2.5 py-1 font-semibold cursor-pointer ${
              pathway === 'sn2' ? 'bg-blue-700 text-white' : 'border border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
            }`}
          >
            SN2 (Concerted, 1 TS)
          </button>
          <button
            type="button"
            onClick={() => setPathway('sn1')}
            className={`rounded-md px-2.5 py-1 font-semibold cursor-pointer ${
              pathway === 'sn1' ? 'bg-emerald-700 text-white' : 'border border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
            }`}
          >
            SN1 (Stepwise R⁺ Intermediate)
          </button>
        </div>
      </div>
      <div className="mt-3 rounded-lg border border-slate-200 bg-white p-4 text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
        {pathway === 'sn2' ? (
          <p>
            <strong className="text-blue-700 dark:text-blue-400">Single-step concerted coordinate:</strong> Second-order rate v = k₂[RX][Nu], strict 100% Walden inversion, fastest on unhindered primary/methyl centers in polar aprotic solvents.
          </p>
        ) : (
          <p>
            <strong className="text-emerald-700 dark:text-emerald-400">Two-step double-peak profile:</strong> Rate-limiting C–X ionization (TS1) leads to a planar sp² carbocation well followed by rapid capture (TS2), giving first-order v = k₁[RX] and racemization / rearrangements.
          </p>
        )}
      </div>
    </div>
  );
}

function FelkinAnhVisual() {
  const [model, setModel] = useState<'felkin' | 'chelate'>('felkin');

  return (
    <div className="my-5 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-950/60">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[13.5px] font-semibold text-slate-900 dark:text-slate-100">
          Carbonyl α-Chiral Addition Stereoselectivity Control
        </span>
        <div className="flex gap-1.5 text-xs">
          <button
            type="button"
            onClick={() => setModel('felkin')}
            className={`rounded-md px-2.5 py-1 font-semibold cursor-pointer ${
              model === 'felkin' ? 'bg-blue-700 text-white' : 'border border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
            }`}
          >
            Felkin–Anh (Non-Chelating)
          </button>
          <button
            type="button"
            onClick={() => setModel('chelate')}
            className={`rounded-md px-2.5 py-1 font-semibold cursor-pointer ${
              model === 'chelate' ? 'bg-emerald-700 text-white' : 'border border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
            }`}
          >
            Cram Chelate (TiCl4 / Mg²⁺)
          </button>
        </div>
      </div>
      <div className="mt-3 rounded-lg border border-slate-200 bg-white p-4 text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
        {model === 'felkin' ? (
          <p>
            <strong className="text-blue-700 dark:text-blue-400">Open-chain polar/steric alignment:</strong> Electronegative α-heteroatom (or largest group L) sits perpendicular (90°) to C=O to maximize π*–σ* mixing; nucleophile attacks at 107° past S → predominantly <em>anti</em> diastereomer.
          </p>
        ) : (
          <p>
            <strong className="text-emerald-700 dark:text-emerald-400">Bidentate 5-membered ring lock:</strong> Lewis acid chelates C=O and α-OR syn-coplanar; nucleophile sweeps across the smaller α-substituent (H over R) → selectively reverses toward the <em>syn</em> chelation adduct!
          </p>
        )}
      </div>
    </div>
  );
}

function HammettLferVisual() {
  const [rho, setRho] = useState(-3.2);
  const subs = [
    { name: 'p-OMe', s: -0.27 },
    { name: 'p-Me', s: -0.17 },
    { name: 'H', s: 0.0 },
    { name: 'p-Cl', s: 0.23 },
    { name: 'm-NO₂', s: 0.71 },
    { name: 'p-NO₂', s: 0.78 },
  ];

  return (
    <div className="my-5 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-950/60">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[13.5px] font-semibold text-slate-900 dark:text-slate-100">
          Hammett Linear Free-Energy Relationship (<KatexInline tex={String.raw`\log_{10}(k_X/k_H) = \rho\sigma`} />)
        </span>
        <label className="flex items-center gap-2 text-xs tabular-nums">
          <span>Reaction constant ρ:</span>
          <input type="range" min={-4.5} max={3.5} step={0.1} value={rho} onChange={(e) => setRho(Number(e.target.value))} className="w-24 accent-blue-700" />
          <span className="font-semibold">{rho > 0 ? `+${rho.toFixed(1)}` : rho.toFixed(1)}</span>
        </label>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-6 rounded-lg border border-slate-200 bg-white p-3 text-center text-xs dark:border-slate-800 dark:bg-slate-900 tabular-nums">
        {subs.map((sub) => {
          const ratio = Math.pow(10, rho * sub.s);
          return (
            <div key={sub.name} className="rounded-md bg-slate-50 p-2 dark:bg-slate-950">
              <p className="font-semibold text-slate-900 dark:text-slate-100">{sub.name}</p>
              <p className="text-[10.5px] text-slate-500">σ={sub.s.toFixed(2)}</p>
              <p className="mt-0.5 font-bold text-blue-700 dark:text-blue-400">
                {ratio >= 100 || ratio < 0.01 ? ratio.toExponential(1) : ratio.toFixed(2)}×
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function Ch07_08Visuals({ visualId }: { visualId: ChemistryVisualId }) {
  switch (visualId) {
    case 'chem-cft-splitting':
      return <CftSplittingVisual />;
    case 'chem-hsab-frontier':
      return <HsabFrontierVisual />;
    case 'chem-dcd-backbonding':
      return <DcdBackbondingVisual />;
    case 'chem-organometallic-cycle':
      return <OrganometallicCycleVisual />;
    case 'chem-chair-conformers':
      return <ChairConformersVisual />;
    case 'chem-sn1-sn2-profile':
      return <Sn1Sn2ProfileVisual />;
    case 'chem-felkin-anh':
      return <FelkinAnhVisual />;
    case 'chem-hammett-lfer':
      return <HammettLferVisual />;
    default:
      return null;
  }
}
