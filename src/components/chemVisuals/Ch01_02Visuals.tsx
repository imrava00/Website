import { useMemo, useState } from 'react';
import type { ChemistryVisualId } from '../../types/chemistryLectures';
import { KatexInline } from '../KatexInline';

function BohrRydbergVisual() {
  const [nUpper, setNUpper] = useState(3);
  const [nLower, setNLower] = useState(2);
  const [zVal, setZVal] = useState(1);

  const safeLower = Math.min(nLower, nUpper - 1);
  const dE = 13.6057 * zVal * zVal * (1 / (safeLower * safeLower) - 1 / (nUpper * nUpper));
  const lambdaNm = 1239.84 / dE;
  const seriesName =
    safeLower === 1 ? 'Lyman (UV)' : safeLower === 2 ? 'Balmer (Vis)' : safeLower === 3 ? 'Paschen (IR)' : 'Brackett (IR)';

  const levels = [1, 2, 3, 4, 5, 6];
  const yOf = (n: number) => 228 - (1 - 1 / (n * n)) * 195;

  return (
    <div className="my-5 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-950/60">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="text-[13.5px] font-semibold text-slate-900 dark:text-slate-100">
          Hydrogenic Bohr Transitions &amp; Series Calculator (<KatexInline tex={String.raw`Z=${zVal}`} />)
        </div>
        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-700 dark:text-slate-300 tabular-nums">
          <label className="flex items-center gap-2">
            <span>Z:</span>
            <input type="range" min={1} max={3} value={zVal} onChange={(e) => setZVal(Number(e.target.value))} className="w-16 accent-blue-700" />
            <span className="font-semibold">{zVal}</span>
          </label>
          <label className="flex items-center gap-2">
            <span>Upper n_i:</span>
            <input type="range" min={2} max={6} value={nUpper} onChange={(e) => setNUpper(Number(e.target.value))} className="w-20 accent-blue-700" />
            <span className="font-semibold">{nUpper}</span>
          </label>
          <label className="flex items-center gap-2">
            <span>Lower n_f:</span>
            <input type="range" min={1} max={Math.max(1, nUpper - 1)} value={safeLower} onChange={(e) => setNLower(Number(e.target.value))} className="w-20 accent-emerald-700" />
            <span className="font-semibold">{safeLower}</span>
          </label>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-12 md:items-center">
        <svg viewBox="0 0 360 250" className="h-56 w-full md:col-span-7" role="img" aria-label="Hydrogenic energy level diagram">
          <line x1={38} y1={22} x2={342} y2={22} stroke="currentColor" strokeDasharray="4 4" className="text-slate-300 dark:text-slate-700" />
          <text x={342} y={16} textAnchor="end" className="fill-slate-500 text-[10px] dark:fill-slate-400">E = 0 eV (ionization)</text>
          {levels.map((n) => {
            const y = yOf(n);
            const active = n === nUpper || n === safeLower;
            return (
              <g key={n}>
                <line
                  x1={46}
                  y1={y}
                  x2={300}
                  y2={y}
                  stroke={active ? '#1d4ed8' : 'currentColor'}
                  strokeWidth={active ? 2.5 : 1.3}
                  className={active ? '' : 'text-slate-400 dark:text-slate-600'}
                />
                <text x={14} y={y + 3.5} className="fill-slate-600 text-[10.5px] font-mono dark:fill-slate-400">
                  n={n}
                </text>
                <text x={308} y={y + 3.5} className="fill-slate-500 text-[9.5px] tabular-nums dark:fill-slate-400">
                  {(-13.6 * zVal * zVal / (n * n)).toFixed(1)} eV
                </text>
              </g>
            );
          })}
          <line
            x1={170}
            y1={yOf(nUpper)}
            x2={170}
            y2={yOf(safeLower) - 4}
            stroke="#059669"
            strokeWidth={2.5}
          />
          <polygon
            points={`170,${yOf(safeLower)} 165,${yOf(safeLower) - 8} 175,${yOf(safeLower) - 8}`}
            fill="#059669"
          />
        </svg>

        <div className="space-y-2 rounded-lg border border-slate-200 bg-white p-3.5 text-xs text-slate-700 md:col-span-5 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 tabular-nums">
          <p className="font-semibold text-slate-900 dark:text-slate-100">
            Transition <KatexInline tex={String.raw`n=${nUpper}\to n=${safeLower}`} />
          </p>
          <p>Series (at Z=1): <span className="font-semibold text-blue-700 dark:text-blue-400">{seriesName}</span></p>
          <p>Photon Energy ΔE: <span className="font-semibold">{dE.toFixed(3)} eV</span> ({(dE * 96.485).toFixed(1)} kJ/mol)</p>
          <p>Wavelength λ: <span className="font-semibold text-emerald-700 dark:text-emerald-400">{lambdaNm.toFixed(1)} nm</span></p>
        </div>
      </div>
    </div>
  );
}

function ParticleBoxVisual() {
  const [n, setN] = useState(2);
  const [cCount, setCCount] = useState(6);

  const pts = useMemo(() => {
    const psi: string[] = [];
    const prob: string[] = [];
    for (let i = 0; i <= 120; i += 1) {
      const u = i / 120;
      const x = 35 + u * 290;
      const s = Math.sin(n * Math.PI * u);
      const yPsi = 105 - s * 42;
      const yProb = 210 - s * s * 62;
      psi.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${yPsi.toFixed(1)}`);
      prob.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${yProb.toFixed(1)}`);
    }
    return { psi: psi.join(' '), prob: prob.join(' ') };
  }, [n]);

  const homo = cCount / 2;
  const lumo = homo + 1;
  const Lpm = (cCount + 1) * 139;
  const dEev = (37.60 * (2 * homo + 1)) / ((Lpm / 100) * (Lpm / 100));
  const lambdaNm = 1239.84 / dEev;

  return (
    <div className="my-5 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-950/60">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-[13.5px] font-semibold text-slate-900 dark:text-slate-100">
          1D Box Standing Waves (<KatexInline tex={String.raw`\psi_n,\;|\psi_n|^2`} />) &amp; Polyene FEMO
        </span>
        <div className="flex flex-wrap items-center gap-4 text-xs tabular-nums">
          <label className="flex items-center gap-2">
            <span>State n:</span>
            <input type="range" min={1} max={5} value={n} onChange={(e) => setN(Number(e.target.value))} className="w-20 accent-blue-700" />
            <span className="font-semibold">{n}</span>
          </label>
          <label className="flex items-center gap-2">
            <span>Polyene C-atoms N:</span>
            <input type="range" min={4} max={12} step={2} value={cCount} onChange={(e) => setCCount(Number(e.target.value))} className="w-20 accent-emerald-700" />
            <span className="font-semibold">{cCount}</span>
          </label>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-12 md:items-center">
        <svg viewBox="0 0 360 230" className="h-52 w-full md:col-span-7" role="img" aria-label="Particle in a box wavefunction and probability density">
          <line x1={35} y1={22} x2={35} y2={215} stroke="currentColor" strokeWidth={2} className="text-slate-500" />
          <line x1={325} y1={22} x2={325} y2={215} stroke="currentColor" strokeWidth={2} className="text-slate-500" />
          <line x1={35} y1={105} x2={325} y2={105} stroke="currentColor" strokeDasharray="3 3" className="text-slate-300 dark:text-slate-700" />
          <line x1={35} y1={210} x2={325} y2={210} stroke="currentColor" className="text-slate-300 dark:text-slate-700" />
          <path d={pts.psi} fill="none" stroke="#1d4ed8" strokeWidth={2.2} />
          <path d={pts.prob} fill="none" stroke="#059669" strokeWidth={2.2} />
          <text x={42} y={40} className="fill-blue-700 text-[10.5px] font-semibold dark:fill-blue-400">Wavefunction ψ_{n}(x) ({n - 1} internal nodes)</text>
          <text x={42} y={144} className="fill-emerald-700 text-[10.5px] font-semibold dark:fill-emerald-400">Probability Density |ψ_{n}(x)|²</text>
        </svg>
        <div className="space-y-2 rounded-lg border border-slate-200 bg-white p-3.5 text-xs text-slate-700 md:col-span-5 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 tabular-nums">
          <p className="font-semibold text-slate-900 dark:text-slate-100">Conjugated Polyene C{cCount} (FEMO)</p>
          <p>Box length <KatexInline tex={String.raw`L \approx ${cCount + 1}\times 139\;\mathrm{pm}`} /> = <span className="font-semibold">{Lpm} pm</span></p>
          <p>HOMO → LUMO: <span className="font-semibold">n={homo} → n={lumo}</span></p>
          <p>Predicted <KatexInline tex={String.raw`\lambda_{\max}`} />: <span className="font-semibold text-emerald-700 dark:text-emerald-400">{lambdaNm.toFixed(0)} nm</span></p>
        </div>
      </div>
    </div>
  );
}

function RadialNodesVisual() {
  const [orb, setOrb] = useState<'1s' | '2s' | '2p' | '3s' | '3p' | '3d'>('2s');

  const meta = {
    '1s': { n: 1, l: 0, radNodes: 0, fn: (r: number) => 2 * Math.exp(-r) },
    '2s': { n: 2, l: 0, radNodes: 1, fn: (r: number) => (1 / Math.SQRT2) * (1 - r / 2) * Math.exp(-r / 2) },
    '2p': { n: 2, l: 1, radNodes: 0, fn: (r: number) => (1 / Math.sqrt(24)) * r * Math.exp(-r / 2) },
    '3s': { n: 3, l: 0, radNodes: 2, fn: (r: number) => (2 / (3 * Math.sqrt(3))) * (1 - (2 * r) / 3 + (2 * r * r) / 27) * Math.exp(-r / 3) },
    '3p': { n: 3, l: 1, radNodes: 1, fn: (r: number) => (8 / (27 * Math.sqrt(6))) * (1 - r / 6) * r * Math.exp(-r / 3) },
    '3d': { n: 3, l: 2, radNodes: 0, fn: (r: number) => (4 / (81 * Math.sqrt(30))) * r * r * Math.exp(-r / 3) },
  }[orb];

  const pathD = useMemo(() => {
    const rMax = 20;
    const pts: Array<{ r: number; p: number }> = [];
    let maxP = 1e-9;
    for (let i = 0; i <= 120; i += 1) {
      const r = (i / 120) * rMax;
      const val = meta.fn(r);
      const p = r * r * val * val;
      if (p > maxP) maxP = p;
      pts.push({ r, p });
    }
    return pts
      .map((pt, i) => {
        const x = 40 + (pt.r / rMax) * 295;
        const y = 185 - (pt.p / maxP) * 145;
        return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(' ');
  }, [meta]);

  return (
    <div className="my-5 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-950/60">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-[13.5px] font-semibold text-slate-900 dark:text-slate-100">
          Radial Distribution Function <KatexInline tex={String.raw`P_{nl}(r) = r^2|R_{nl}(r)|^2`} />
        </span>
        <div className="flex flex-wrap gap-1.5">
          {(['1s', '2s', '2p', '3s', '3p', '3d'] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setOrb(k)}
              className={`rounded-md px-2.5 py-1 text-xs font-semibold cursor-pointer ${
                orb === k
                  ? 'bg-blue-700 text-white'
                  : 'border border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              {k}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-12 md:items-center">
        <svg viewBox="0 0 360 215" className="h-48 w-full md:col-span-7" role="img" aria-label="Hydrogenic radial distribution curve">
          <line x1={40} y1={185} x2={338} y2={185} stroke="currentColor" className="text-slate-400" />
          <line x1={40} y1={25} x2={40} y2={185} stroke="currentColor" className="text-slate-400" />
          <path d={pathD} fill="none" stroke="#1d4ed8" strokeWidth={2.4} />
          <text x={188} y={205} textAnchor="middle" className="fill-slate-500 text-[10px]">Radius r (Bohr a_0, 0 → 20)</text>
        </svg>
        <div className="space-y-1.5 rounded-lg border border-slate-200 bg-white p-3.5 text-xs text-slate-700 md:col-span-5 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 tabular-nums">
          <p className="font-semibold text-slate-900 dark:text-slate-100">Orbital {orb} (n={meta.n}, l={meta.l})</p>
          <p>Radial nodes (n − l − 1): <span className="font-semibold text-blue-700 dark:text-blue-400">{meta.radNodes}</span></p>
          <p>Angular nodes (l): <span className="font-semibold">{meta.l}</span></p>
          <p>Total nodes (n − 1): <span className="font-semibold">{meta.n - 1}</span></p>
        </div>
      </div>
    </div>
  );
}

function SlaterZeffVisual() {
  const [z, setZ] = useState(6);
  const elements = [
    { z: 3, sym: 'Li', sigma: 1.7, zeff: 1.3 },
    { z: 4, sym: 'Be', sigma: 2.05, zeff: 1.95 },
    { z: 5, sym: 'B', sigma: 2.4, zeff: 2.6 },
    { z: 6, sym: 'C', sigma: 2.75, zeff: 3.25 },
    { z: 7, sym: 'N', sigma: 3.1, zeff: 3.9 },
    { z: 8, sym: 'O', sigma: 3.45, zeff: 4.55 },
    { z: 9, sym: 'F', sigma: 3.8, zeff: 5.2 },
    { z: 10, sym: 'Ne', sigma: 4.15, zeff: 5.85 },
  ];
  const sel = elements.find((e) => e.z === z) ?? elements[3];

  return (
    <div className="my-5 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-950/60">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-[13.5px] font-semibold text-slate-900 dark:text-slate-100">
          Period 2 Valence Slater Screening (<KatexInline tex={String.raw`Z_{\mathrm{eff}} = Z - \sigma`} />)
        </span>
        <label className="flex items-center gap-2 text-xs tabular-nums">
          <span>Element:</span>
          <input type="range" min={3} max={10} value={z} onChange={(e) => setZ(Number(e.target.value))} className="w-28 accent-blue-700" />
          <span className="font-semibold">{sel.sym} (Z={sel.z})</span>
        </label>
      </div>
      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-12 md:items-center">
        <svg viewBox="0 0 360 190" className="h-44 w-full md:col-span-7" role="img" aria-label="Period 2 Zeff trend">
          <line x1={38} y1={160} x2={335} y2={160} stroke="currentColor" className="text-slate-400" />
          {elements.map((el, i) => {
            const x = 52 + i * 36;
            const h = (el.zeff / 6.5) * 125;
            const active = el.z === z;
            return (
              <g key={el.z}>
                <rect x={x - 10} y={160 - h} width={20} height={h} rx={3} fill={active ? '#1d4ed8' : '#94a3b8'} />
                <text x={x} y={175} textAnchor="middle" className="fill-slate-600 text-[10px] font-semibold dark:fill-slate-400">{el.sym}</text>
              </g>
            );
          })}
        </svg>
        <div className="space-y-1.5 rounded-lg border border-slate-200 bg-white p-3.5 text-xs text-slate-700 md:col-span-5 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 tabular-nums">
          <p className="font-semibold text-slate-900 dark:text-slate-100">{sel.sym} (Z = {sel.z})</p>
          <p>Shielding σ: <span className="font-semibold">{sel.sigma.toFixed(2)}</span></p>
          <p>Effective Charge <KatexInline tex="Z_{\mathrm{eff}}" />: <span className="font-semibold text-blue-700 dark:text-blue-400">{sel.zeff.toFixed(2)}</span></p>
          <p className="text-slate-500 dark:text-slate-400">Across a period, each proton adds +1.00 to Z while a same-shell electron adds only +0.35 to σ.</p>
        </div>
      </div>
    </div>
  );
}

function VseprDipolesVisual() {
  const [geom, setGeom] = useState<'linear' | 'trigonal' | 'tetrahedral' | 'bent-lone'>('bent-lone');
  const info = {
    linear: { name: 'AX2 (180°, e.g. CO2)', net: '0.00 D (dipoles cancel)', angles: [-1, 1] },
    trigonal: { name: 'AX3 (120°, e.g. BF3)', net: '0.00 D (D3h cancel)', angles: [90, 210, 330] },
    tetrahedral: { name: 'AX4 (109.5°, e.g. CCl4)', net: '0.00 D (Td cancel)', angles: [90, 200, 340] },
    'bent-lone': { name: 'AX2E2 (104.5°, e.g. H2O)', net: '1.85 D (net μ nonzero)', angles: [218, 322] },
  }[geom];

  return (
    <div className="my-5 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-950/60">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[13.5px] font-semibold text-slate-900 dark:text-slate-100">
          VSEPR Geometry &amp; Vector Dipole Cancellation (<KatexInline tex={String.raw`\vec{\mu}_{\mathrm{net}} = \sum \vec{\mu}_i`} />)
        </span>
        <div className="flex flex-wrap gap-1.5 text-xs">
          {(
            [
              ['linear', 'AX2 (CO2)'],
              ['trigonal', 'AX3 (BF3)'],
              ['tetrahedral', 'AX4 (CH4)'],
              ['bent-lone', 'AX2E2 (H2O)'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setGeom(id)}
              className={`rounded-md px-2.5 py-1 font-semibold cursor-pointer ${
                geom === id
                  ? 'bg-blue-700 text-white'
                  : 'border border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-lg border border-slate-200 bg-white p-4 text-xs dark:border-slate-800 dark:bg-slate-900">
        <div>
          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">{info.name}</p>
          <p className="mt-1 text-slate-600 dark:text-slate-400">
            Net Molecular Dipole: <span className="font-semibold text-emerald-700 dark:text-emerald-400">{info.net}</span>
          </p>
        </div>
        <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">Symmetry group governs whether Σμ_i = 0</span>
      </div>
    </div>
  );
}

function LcaoMoVisual() {
  const [species, setSpecies] = useState<'B2' | 'N2' | 'O2' | 'CO'>('N2');
  const data = {
    B2: { bo: '1.0', mag: 'Paramagnetic (2 unpaired in π_2p)', order: 'σ_2s < σ*_2s < π_2p (HOMO, 2e) < σ_2p' },
    N2: { bo: '3.0', mag: 'Diamagnetic (0 unpaired)', order: 'σ_2s < σ*_2s < π_2p < σ_2p (HOMO) < π*_2p (LUMO)' },
    O2: { bo: '2.0', mag: 'Paramagnetic (2 unpaired in π*_2p)', order: 'σ_2s < σ*_2s < σ_2p < π_2p < π*_2p (HOMO, 2e)' },
    CO: { bo: '3.0', mag: 'Diamagnetic (5σ HOMO on C, 2π* LUMO)', order: '2s–2p sp-mixing puts carbon-weighted 5σ as HOMO' },
  }[species];

  return (
    <div className="my-5 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-950/60">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[13.5px] font-semibold text-slate-900 dark:text-slate-100">
          Diatomic LCAO-MO Ordering &amp; s–p Mixing Switch
        </span>
        <div className="flex flex-wrap gap-1.5 text-xs">
          {(['B2', 'N2', 'O2', 'CO'] as const).map((sp) => (
            <button
              key={sp}
              type="button"
              onClick={() => setSpecies(sp)}
              className={`rounded-md px-2.5 py-1 font-semibold cursor-pointer ${
                species === sp ? 'bg-blue-700 text-white' : 'border border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              {sp}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-3 rounded-lg border border-slate-200 bg-white p-4 text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 space-y-1.5">
        <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">{species} · Bond Order = <span className="text-blue-700 dark:text-blue-400">{data.bo}</span></p>
        <p>Magnetism: <span className="font-semibold text-emerald-700 dark:text-emerald-400">{data.mag}</span></p>
        <p>Level Order: <span className="font-mono text-[11px]">{data.order}</span></p>
      </div>
    </div>
  );
}

function MorseAnharmonicVisual() {
  const [xe, setXe] = useState(0.025);
  const pathMorse = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 100; i += 1) {
      const dr = -0.5 + (i / 100) * 2.3;
      const v = Math.min(1.6, Math.pow(1 - Math.exp(-1.5 * dr), 2));
      const x = 45 + ((dr + 0.5) / 2.3) * 290;
      const y = 185 - (v / 1.6) * 145;
      pts.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return pts.join(' ');
  }, []);

  const pathHarm = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 100; i += 1) {
      const dr = -0.5 + (i / 100) * 2.3;
      const v = Math.min(1.6, 2.25 * dr * dr);
      const x = 45 + ((dr + 0.5) / 2.3) * 290;
      const y = 185 - (v / 1.6) * 145;
      pts.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return pts.join(' ');
  }, []);

  return (
    <div className="my-5 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-950/60">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[13.5px] font-semibold text-slate-900 dark:text-slate-100">
          Harmonic Parabola vs. Anharmonic Morse Potential
        </span>
        <label className="flex items-center gap-2 text-xs tabular-nums">
          <span>Anharmonicity x_e:</span>
          <input type="range" min={0.01} max={0.06} step={0.005} value={xe} onChange={(e) => setXe(Number(e.target.value))} className="w-24 accent-blue-700" />
          <span className="font-semibold">{xe.toFixed(3)}</span>
        </label>
      </div>
      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-12 md:items-center">
        <svg viewBox="0 0 360 205" className="h-44 w-full md:col-span-7" role="img" aria-label="Harmonic vs Morse potential curves">
          <path d={pathHarm} fill="none" stroke="#94a3b8" strokeDasharray="4 4" strokeWidth={1.8} />
          <path d={pathMorse} fill="none" stroke="#1d4ed8" strokeWidth={2.4} />
          <line x1={45} y1={94} x2={335} y2={94} stroke="#059669" strokeDasharray="3 3" strokeWidth={1.5} />
          <text x={332} y={88} textAnchor="end" className="fill-emerald-700 text-[10px] font-semibold dark:fill-emerald-400">Dissociation limit D_e</text>
        </svg>
        <div className="space-y-1.5 rounded-lg border border-slate-200 bg-white p-3.5 text-xs text-slate-700 md:col-span-5 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 tabular-nums">
          <p className="font-semibold text-slate-900 dark:text-slate-100">Birge–Sponer Spacing</p>
          <p>Bound states converge to <KatexInline tex={String.raw`D_e = \dfrac{\tilde{\nu}_e}{4x_e}`} />.</p>
          <p>Maximum bound index: <span className="font-semibold text-blue-700 dark:text-blue-400">v_max ≈ {Math.floor(1 / (2 * xe) - 0.5)}</span></p>
        </div>
      </div>
    </div>
  );
}

function HuckelFrostVisual() {
  const [nRing, setNRing] = useState(6);
  const aromatic = (nRing - 2) % 4 === 0 || nRing === 2;
  const levels = useMemo(() => {
    const arr: Array<{ k: number; e: number }> = [];
    for (let k = 0; k < nRing; k += 1) {
      arr.push({ k, e: 2 * Math.cos((2 * Math.PI * k) / nRing) });
    }
    return arr;
  }, [nRing]);

  return (
    <div className="my-5 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-950/60">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[13.5px] font-semibold text-slate-900 dark:text-slate-100">
          Frost Inscribed Polygon &amp; Hückel <KatexInline tex={String.raw`E_k = \alpha + 2\beta\cos(2\pi k/N)`} />
        </span>
        <div className="flex flex-wrap gap-1.5 text-xs">
          {[3, 4, 5, 6, 7, 8].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setNRing(n)}
              className={`rounded-md px-2.5 py-1 font-semibold cursor-pointer ${
                nRing === n ? 'bg-blue-700 text-white' : 'border border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              {n}-ring
            </button>
          ))}
        </div>
      </div>
      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-12 md:items-center">
        <svg viewBox="0 0 360 190" className="h-44 w-full md:col-span-6" role="img" aria-label="Frost circle construction">
          <circle cx={180} cy={95} r={65} fill="none" stroke="currentColor" strokeDasharray="3 3" className="text-slate-300 dark:text-slate-700" />
          <line x1={80} y1={95} x2={280} y2={95} stroke="#94a3b8" strokeDasharray="2 2" />
          <text x={286} y={98} className="fill-slate-500 text-[10px]">E = α</text>
          {levels.map((lv) => {
            const theta = (2 * Math.PI * lv.k) / nRing;
            const cx = 180 + 65 * Math.sin(theta);
            const cy = 95 + 65 * Math.cos(theta);
            return <circle key={lv.k} cx={cx} cy={cy} r={5} fill="#1d4ed8" />;
          })}
        </svg>
        <div className="space-y-1.5 rounded-lg border border-slate-200 bg-white p-3.5 text-xs text-slate-700 md:col-span-6 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 tabular-nums">
          <p className="font-semibold text-slate-900 dark:text-slate-100">Neutral C{nRing} Annulene Ring</p>
          <p>
            Rule check:{' '}
            <span className={`font-semibold ${aromatic ? 'text-emerald-700 dark:text-emerald-400' : 'text-amber-700 dark:text-amber-400'}`}>
              {nRing === 4 || nRing === 8 ? '4n (antiaromatic if planar!)' : aromatic ? '4n+2 aromatic (closed shell)' : 'Odd radical, ionic 4n+2 stable (e.g. Cp− or C7H7+)'}
            </span>
          </p>
          <p className="text-slate-500 dark:text-slate-400">Vertex down guarantees non-degenerate lowest bonding π-orbital α + 2β.</p>
        </div>
      </div>
    </div>
  );
}

export default function Ch01_02Visuals({ visualId }: { visualId: ChemistryVisualId }) {
  switch (visualId) {
    case 'chem-bohr-rydberg':
      return <BohrRydbergVisual />;
    case 'chem-particle-box':
      return <ParticleBoxVisual />;
    case 'chem-radial-nodes':
      return <RadialNodesVisual />;
    case 'chem-slater-zeff':
      return <SlaterZeffVisual />;
    case 'chem-vsepr-dipoles':
      return <VseprDipolesVisual />;
    case 'chem-lcao-mo':
      return <LcaoMoVisual />;
    case 'chem-morse-anharmonic':
      return <MorseAnharmonicVisual />;
    case 'chem-huckel-frost':
      return <HuckelFrostVisual />;
    default:
      return null;
  }
}
