import { useMemo, useState } from 'react';
import { ToolChapterKicker } from './ToolChapterKicker';
import { Gauge } from 'lucide-react';
import { GasLawsViewer3D } from './GasLawsViewer3D';
import { KatexInline, KatexProse } from './KatexInline';
import { Viewer3DErrorBoundary } from './ErrorBoundary';

type GasId = 'he' | 'n2' | 'co2' | 'nh3';

interface GasSpec {
  id: GasId;
  formula: string;
  tex: string;
  name: string;
  molarMassG: number;
  vdwA: number; // L^2 atm / mol^2
  vdwB: number; // L / mol
  hex: string;
  note: string;
}

const GASES: GasSpec[] = [
  {
    id: 'he',
    formula: 'He',
    tex: '\\mathrm{He}',
    name: 'Helium',
    molarMassG: 4.0026,
    vdwA: 0.0346,
    vdwB: 0.0238,
    hex: '#38bdf8',
    note: 'Monatomic noble gas with minimal London dispersion ($Z \\approx 1$ across wide $P$).',
  },
  {
    id: 'n2',
    formula: 'N₂',
    tex: '\\mathrm{N_2}',
    name: 'Nitrogen',
    molarMassG: 28.014,
    vdwA: 1.37,
    vdwB: 0.0387,
    hex: '#60a5fa',
    note: 'Diatomic reference gas; excluded volume $b$ dominates at high compression.',
  },
  {
    id: 'co2',
    formula: 'CO₂',
    tex: '\\mathrm{CO_2}',
    name: 'Carbon Dioxide',
    molarMassG: 44.01,
    vdwA: 3.658,
    vdwB: 0.0429,
    hex: '#a78bfa',
    note: 'Strong quadrupole attractions yield $Z < 1$ at moderate pressures and low $T$.',
  },
  {
    id: 'nh3',
    formula: 'NH₃',
    tex: '\\mathrm{NH_3}',
    name: 'Ammonia',
    molarMassG: 17.031,
    vdwA: 4.225,
    vdwB: 0.0371,
    hex: '#34d399',
    note: 'Hydrogen-bonding dipolar interactions create pronounced negative deviation from ideality.',
  },
];

const R_L_ATM = 0.082057366;
const R_SI = 8.314462618;

export function GasLawsSection() {
  const [gasId, setGasId] = useState<GasId>('co2');
  const [modelMode, setModelMode] = useState<'vdw' | 'ideal'>('vdw');
  const [volumeL, setVolumeL] = useState<number>(1.8);
  const [temperatureK, setTemperatureK] = useState<number>(298);
  const [moles, setMoles] = useState<number>(1.2);

  const gas = GASES.find((g) => g.id === gasId) ?? GASES[0];

  const idealP = (moles * R_L_ATM * temperatureK) / volumeL;
  const effVol = Math.max(0.05, volumeL - moles * gas.vdwB);
  const vdwP = Math.max(
    0.05,
    (moles * R_L_ATM * temperatureK) / effVol - (gas.vdwA * moles * moles) / (volumeL * volumeL)
  );
  const activeP = modelMode === 'vdw' ? vdwP : idealP;
  const compressibilityZ = (activeP * volumeL) / (moles * R_L_ATM * temperatureK);
  const vRmsMs = Math.sqrt((3 * R_SI * temperatureK) / (gas.molarMassG * 1e-3));
  const avgKeKjMol = (1.5 * R_SI * temperatureK) / 1000;

  // Isotherm curves over V in [0.5, 5.0] L
  const isothermData = useMemo(() => {
    const idealPts: Array<{ v: number; p: number }> = [];
    const vdwPts: Array<{ v: number; p: number }> = [];
    let maxP = 20;
    for (let v = 0.5; v <= 5.01; v += 0.1) {
      const pi = (moles * R_L_ATM * temperatureK) / v;
      const ev = Math.max(0.06, v - moles * gas.vdwB);
      const pr = Math.max(
        0.05,
        (moles * R_L_ATM * temperatureK) / ev - (gas.vdwA * moles * moles) / (v * v)
      );
      idealPts.push({ v, p: pi });
      vdwPts.push({ v, p: pr });
      if (v >= 0.8) {
        maxP = Math.max(maxP, Math.min(80, Math.max(pi, pr)));
      }
    }
    return { idealPts, vdwPts, yMax: Math.ceil(maxP / 10) * 10 };
  }, [moles, temperatureK, gas]);

  const svgW = 540;
  const svgH = 215;
  const padL = 48;
  const padR = 16;
  const padT = 16;
  const padB = 32;
  const plotW = svgW - padL - padR;
  const plotH = svgH - padT - padB;
  const mapX = (v: number) => padL + ((v - 0.5) / 4.5) * plotW;
  const mapY = (p: number) => padT + plotH - (Math.min(isothermData.yMax, p) / isothermData.yMax) * plotH;

  const toPath = (pts: Array<{ v: number; p: number }>) =>
    pts
      .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${mapX(pt.v).toFixed(1)} ${mapY(pt.p).toFixed(1)}`)
      .join(' ');

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="border-b border-slate-200 dark:border-slate-800 pb-6">
        <ToolChapterKicker toolId="gas-laws" />
        <h1 className="mt-1.5 font-serif text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-100 sm:text-4xl">
          Gas Laws &amp; Piston Compression Apparatus
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          Compress real and ideal gases inside a 3D glass cylinder, monitor molecular velocity and
          wall collision pressure on the Bourdon gauge, and compare{' '}
          <KatexInline tex="PV = nRT" /> against the Van der Waals equation{' '}
          <KatexInline tex="\left(P + \dfrac{an^2}{V^2}\right)(V - nb) = nRT" />.
        </p>
      </div>

      {/* Main Two-Column Workbench */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Left Controls */}
        <div className="space-y-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 lg:col-span-4">
          <div>
            <label htmlFor="gas-species-select" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
              1. Gas Species
            </label>
            <select
              id="gas-species-select"
              value={gasId}
              onChange={(e) => setGasId(e.target.value as GasId)}
              className="mt-2 w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs sm:text-sm font-medium text-slate-900 dark:text-slate-100 shadow-xs focus:border-blue-600 dark:focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-600/20 cursor-pointer"
            >
              {GASES.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name} ({item.formula})
                </option>
              ))}
            </select>
            <div className="mt-2 flex items-center gap-2 rounded-md border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-2.5 py-1.5 text-xs text-slate-700 dark:text-slate-300">
              <span
                className="h-2.5 w-2.5 rounded-full border border-black/15 dark:border-white/20 shrink-0"
                style={{ backgroundColor: gas.hex }}
              />
              <KatexInline tex={gas.tex} />
              <span className="ml-auto font-mono text-[11px] text-slate-500 dark:text-slate-400">
                <KatexInline tex={`M = ${gas.molarMassG.toFixed(2)}\\;\\mathrm{g/mol}`} />
              </span>
            </div>
            <p className="mt-1.5 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
              <KatexProse text={gas.note} />
            </p>
          </div>

          <div className="border-t border-slate-100 dark:border-slate-800 pt-4">
            <label htmlFor="gas-eos-select" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
              2. Equation of State
            </label>
            <select
              id="gas-eos-select"
              value={modelMode}
              onChange={(e) => setModelMode(e.target.value as 'vdw' | 'ideal')}
              className="mt-2 w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs sm:text-sm font-medium text-slate-900 dark:text-slate-100 shadow-xs focus:border-blue-600 dark:focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-600/20 cursor-pointer"
            >
              <option value="vdw">Van der Waals (Real)</option>
              <option value="ideal">Ideal Gas Law</option>
            </select>
          </div>

          <div className="border-t border-slate-100 dark:border-slate-800 pt-4 space-y-3">
            <div>
              <div className="flex items-center justify-between text-xs text-slate-700 dark:text-slate-300">
                <span className="font-semibold">
                  Chamber Volume (<KatexInline tex="V" />)
                </span>
                <span className="font-mono font-semibold text-blue-700 dark:text-blue-400 tabular-nums">
                  {volumeL.toFixed(2)} L
                </span>
              </div>
              <input
                type="range"
                min={0.5}
                max={5.0}
                step={0.05}
                value={volumeL}
                onChange={(e) => setVolumeL(Number(e.target.value))}
                aria-label="Chamber volume in liters"
                className="mt-1 w-full accent-blue-700 dark:accent-blue-500 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-xs text-slate-700 dark:text-slate-300">
                <span className="font-semibold">
                  Temperature (<KatexInline tex="T" />)
                </span>
                <span className="font-mono font-semibold text-slate-800 dark:text-slate-200 tabular-nums">
                  {temperatureK} K ({(temperatureK - 273.15).toFixed(0)} °C)
                </span>
              </div>
              <input
                type="range"
                min={150}
                max={650}
                step={5}
                value={temperatureK}
                onChange={(e) => setTemperatureK(Number(e.target.value))}
                aria-label="Gas temperature in Kelvin"
                className="mt-1 w-full accent-blue-700 dark:accent-blue-500 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-xs text-slate-700 dark:text-slate-300">
                <span className="font-semibold">
                  Amount of Gas (<KatexInline tex="n" />)
                </span>
                <span className="font-mono font-semibold text-slate-800 dark:text-slate-200 tabular-nums">
                  {moles.toFixed(2)} mol
                </span>
              </div>
              <input
                type="range"
                min={0.2}
                max={2.0}
                step={0.05}
                value={moles}
                onChange={(e) => setMoles(Number(e.target.value))}
                aria-label="Gas amount in moles"
                className="mt-1 w-full accent-blue-700 dark:accent-blue-500 cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Right 3D Viewer & P-V Isotherm Plot */}
        <div className="space-y-5 lg:col-span-8">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
            <Viewer3DErrorBoundary viewerName="3D gas kinetic chamber viewer">
              <GasLawsViewer3D
                volumeL={volumeL}
                temperatureK={temperatureK}
                moles={moles}
                pressureAtm={activeP}
                gasHex={gas.hex}
                molarMassG={gas.molarMassG}
              />
            </Viewer3DErrorBoundary>
          </div>

          {/* P-V Isotherm Comparison Plot */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-2.5">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300">
                <Gauge className="h-3.5 w-3.5 text-blue-700 dark:text-blue-400" aria-hidden="true" />
                Isotherm Comparison (<KatexInline tex="P" /> vs. <KatexInline tex="V" /> at{' '}
                <KatexInline tex={`${temperatureK}\\;\\text{K}`} />)
              </span>
              <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                Solid: Van der Waals · Dashed: Ideal Gas
              </span>
            </div>

            <div className="relative mt-2 pl-7 pb-6">
              <div className="pointer-events-none absolute left-0.5 top-1/2 -translate-y-1/2 -rotate-90 text-[10px] font-medium text-slate-600 dark:text-slate-400 whitespace-nowrap">
                <KatexInline tex="P\;(\mathrm{atm})" />
              </div>
              <svg
                viewBox={`0 0 ${svgW} ${svgH}`}
                className="w-full"
                role="img"
                aria-label="Pressure versus volume isotherm plot"
              >
              {[0, 0.25, 0.5, 0.75, 1].map((frac) => {
                const pVal = frac * isothermData.yMax;
                const y = mapY(pVal);
                return (
                  <g key={frac}>
                    <line
                      x1={padL}
                      x2={svgW - padR}
                      y1={y}
                      y2={y}
                      stroke="var(--diagram-grid)"
                      strokeWidth="1"
                    />
                    <text
                      x={padL - 7}
                      y={y + 3}
                      textAnchor="end"
                      fontSize="10"
                      fill="var(--diagram-muted)"
                    >
                      {pVal.toFixed(0)}
                    </text>
                  </g>
                );
              })}

              {[0.5, 1.5, 2.5, 3.5, 4.5, 5.0].map((v) => (
                <text
                  key={v}
                  x={mapX(v)}
                  y={svgH - 8}
                  textAnchor="middle"
                  fontSize="10"
                  fill="var(--diagram-muted)"
                >
                  {v.toFixed(1)} L
                </text>
              ))}

              {/* Ideal curve */}
              <path
                d={toPath(isothermData.idealPts)}
                fill="none"
                stroke="var(--diagram-faint)"
                strokeWidth="1.75"
                strokeDasharray="5 4"
              />

              {/* Real VdW curve */}
              <path
                d={toPath(isothermData.vdwPts)}
                fill="none"
                stroke="var(--diagram-blue)"
                strokeWidth="2.5"
              />

              {/* Live state point */}
              <circle
                cx={mapX(volumeL)}
                cy={mapY(activeP)}
                r="4.5"
                fill={gas.hex}
                stroke="var(--diagram-ink)"
                strokeWidth="1.5"
              />
            </svg>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 pl-7 text-center text-[10px] font-medium text-slate-600 dark:text-slate-400">
                <KatexInline tex="V\;(\mathrm{L})" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Fixed-Height Quantitative Readout Box */}
      <div className="mt-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Chamber Pressure</p>
            <p className="mt-1 font-mono text-xl font-semibold text-blue-700 dark:text-blue-400 tabular-nums">
              {activeP.toFixed(2)} atm
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Ideal ref: {idealP.toFixed(2)} atm
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Compressibility Factor</p>
            <p className="mt-1 font-mono text-xl font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
              {compressibilityZ.toFixed(3)}
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              <KatexInline tex="Z = PV / (nRT)" />
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">RMS Molecular Speed</p>
            <p className="mt-1 font-mono text-xl font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums">
              {vRmsMs.toFixed(0)} <KatexInline tex="\mathrm{m/s}" />
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              <KatexInline tex="v_{\text{rms}} = \sqrt{3RT / M}" />
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Molar Kinetic Energy</p>
            <p className="mt-1 font-mono text-xl font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
              {avgKeKjMol.toFixed(2)} <KatexInline tex="\mathrm{kJ/mol}" />
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              <KatexInline tex="\bar{E}_k = \dfrac{3}{2}RT" />
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
