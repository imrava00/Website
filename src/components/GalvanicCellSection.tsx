import { useMemo, useState } from 'react';
import { ToolChapterKicker } from './ToolChapterKicker';
import { ArrowLeftRight, Unplug, Zap } from 'lucide-react';
import { GalvanicCellViewer3D } from './GalvanicCellViewer3D';
import { KatexInline } from './KatexInline';
import { Viewer3DErrorBoundary } from './ErrorBoundary';

type HalfCellId = 'mg' | 'zn' | 'fe' | 'pb' | 'cu' | 'ag';

interface HalfCellSpec {
  id: HalfCellId;
  symbol: string;
  ionTex: string;
  metalName: string;
  e0Volt: number; // standard reduction potential M^n+ + n e- -> M(s)
  electrons: number;
  metalHex: string;
  solutionHex: string;
}

const HALF_CELLS: HalfCellSpec[] = [
  {
    id: 'mg',
    symbol: 'Mg',
    ionTex: '\\mathrm{Mg^{2+}}',
    metalName: 'Magnesium',
    e0Volt: -2.372,
    electrons: 2,
    metalHex: '#cbd5e1',
    solutionHex: '#e0f2fe',
  },
  {
    id: 'zn',
    symbol: 'Zn',
    ionTex: '\\mathrm{Zn^{2+}}',
    metalName: 'Zinc',
    e0Volt: -0.762,
    electrons: 2,
    metalHex: '#94a3b8',
    solutionHex: '#e0f2fe',
  },
  {
    id: 'fe',
    symbol: 'Fe',
    ionTex: '\\mathrm{Fe^{2+}}',
    metalName: 'Iron',
    e0Volt: -0.447,
    electrons: 2,
    metalHex: '#64748b',
    solutionHex: '#86efac',
  },
  {
    id: 'pb',
    symbol: 'Pb',
    ionTex: '\\mathrm{Pb^{2+}}',
    metalName: 'Lead',
    e0Volt: -0.126,
    electrons: 2,
    metalHex: '#475569',
    solutionHex: '#e0f2fe',
  },
  {
    id: 'cu',
    symbol: 'Cu',
    ionTex: '\\mathrm{Cu^{2+}}',
    metalName: 'Copper',
    e0Volt: 0.342,
    electrons: 2,
    metalHex: '#d97706',
    solutionHex: '#0284c7',
  },
  {
    id: 'ag',
    symbol: 'Ag',
    ionTex: '\\mathrm{Ag^{+}}',
    metalName: 'Silver',
    e0Volt: 0.799,
    electrons: 1,
    metalHex: '#f1f5f9',
    solutionHex: '#e0f2fe',
  },
];

const R_GAS = 8.314462618;
const FARADAY = 96485.33212;

function gcdInt(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const t = x % y;
    x = y;
    y = t;
  }
  return x || 1;
}

function lcmInt(a: number, b: number): number {
  return (a * b) / gcdInt(a, b);
}

// Map slider [-3, 0.3] log10(M) -> molarity [0.001 M, 2.0 M]
function logToConc(logVal: number): number {
  return Math.pow(10, logVal);
}

function formatSci(val: number): string {
  if (!Number.isFinite(val)) return '∞';
  if (val >= 0.01 && val < 1000) return val.toFixed(3);
  return val.toExponential(2);
}

export function GalvanicCellSection() {
  const [leftId, setLeftId] = useState<HalfCellId>('zn');
  const [rightId, setRightId] = useState<HalfCellId>('cu');
  const [leftLogConc, setLeftLogConc] = useState<number>(0); // 1.00 M
  const [rightLogConc, setRightLogConc] = useState<number>(0); // 1.00 M
  const [tempK, setTempK] = useState<number>(298.15);
  const [saltBridgeConnected, setSaltBridgeConnected] = useState<boolean>(true);

  const leftCell = HALF_CELLS.find((h) => h.id === leftId) ?? HALF_CELLS[1];
  const rightCell = HALF_CELLS.find((h) => h.id === rightId) ?? HALF_CELLS[4];

  const leftConcM = logToConc(leftLogConc);
  const rightConcM = logToConc(rightLogConc);

  // Cell reaction: Left oxidized -> Right reduced (E_cell = E_right - E_left)
  const nCell = lcmInt(leftCell.electrons, rightCell.electrons);
  const leftCoeff = nCell / leftCell.electrons;
  const rightCoeff = nCell / rightCell.electrons;

  const e0CellV = rightCell.e0Volt - leftCell.e0Volt;
  const qQuotient =
    Math.pow(leftConcM, leftCoeff) / Math.pow(rightConcM, rightCoeff);
  const log10Q = Math.log10(qQuotient);
  const nernstFactor = (R_GAS * tempK) / (nCell * FARADAY);
  const eCellV = e0CellV - nernstFactor * Math.log(qQuotient);
  const deltaGKj = (-nCell * FARADAY * eCellV) / 1000;
  const lnK = (nCell * FARADAY * e0CellV) / (R_GAS * tempK);
  const log10K = lnK / Math.LN10;

  const swapHalfCells = () => {
    setLeftId(rightId);
    setRightId(leftId);
    setLeftLogConc(rightLogConc);
    setRightLogConc(leftLogConc);
  };

  const applyPreset = (l: HalfCellId, r: HalfCellId, lLog = 0, rLog = 0) => {
    setLeftId(l);
    setRightId(r);
    setLeftLogConc(lLog);
    setRightLogConc(rLog);
    setSaltBridgeConnected(true);
  };

  const eqTex = useMemo(() => {
    const cL = leftCoeff === 1 ? '' : `${leftCoeff}\\,`;
    const cR = rightCoeff === 1 ? '' : `${rightCoeff}\\,`;
    return `${cL}\\mathrm{${leftCell.symbol}(s)} + ${cR}${rightCell.ionTex} \\rightleftharpoons ${cL}${leftCell.ionTex} + ${cR}\\mathrm{${rightCell.symbol}(s)}`;
  }, [leftCell, rightCell, leftCoeff, rightCoeff]);

  // Nernst E vs log10(Q) plot across [-6, +6]
  const svgW = 540;
  const svgH = 215;
  const padL = 48;
  const padR = 16;
  const padT = 16;
  const padB = 32;
  const plotW = svgW - padL - padR;
  const plotH = svgH - padT - padB;

  const logMin = -6;
  const logMax = 6;
  const eAtMin = e0CellV - nernstFactor * Math.LN10 * logMin;
  const eAtMax = e0CellV - nernstFactor * Math.LN10 * logMax;
  const yMin = Math.min(-0.4, eAtMin, eAtMax, eCellV) - 0.2;
  const yMax = Math.max(0.4, eAtMin, eAtMax, eCellV) + 0.2;

  const mapX = (lq: number) =>
    padL + ((Math.max(logMin, Math.min(logMax, lq)) - logMin) / (logMax - logMin)) * plotW;
  const mapY = (v: number) => padT + plotH - ((v - yMin) / (yMax - yMin)) * plotH;

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="border-b border-slate-200 dark:border-slate-800 pb-6">
        <ToolChapterKicker toolId="galvanic-cell" />
        <h1 className="mt-1.5 font-serif text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-100 sm:text-4xl">
          Galvanic Cell &amp; Nernst Potentiometer
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          Assemble two half-cells connected by an aqueous <KatexInline tex="\mathrm{KNO_3}" /> salt
          bridge, observe directional electron flow and ion migration in 3D, and measure non-standard
          cell potentials via the Nernst equation{' '}
          <KatexInline tex="E_{\text{cell}} = E^\circ_{\text{cell}} - \dfrac{RT}{nF}\ln Q" />.
        </p>
      </div>

      {/* Main Two-Column Workbench */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Left Controls */}
        <div className="space-y-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 lg:col-span-4">
          {/* Quick Presets */}
          <div>
            <label htmlFor="gal-preset-select" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
              1. Preset Electrochemical Cells
            </label>
            <select
              id="gal-preset-select"
              value={
                leftId === 'zn' && rightId === 'cu' && leftLogConc === 0 && rightLogConc === 0
                  ? 'daniell'
                  : leftId === 'zn' && rightId === 'ag' && leftLogConc === 0 && rightLogConc === 0
                    ? 'zn-ag'
                    : leftId === 'cu' && rightId === 'cu' && leftLogConc === -2 && rightLogConc === 0
                      ? 'cu-conc'
                      : leftId === 'mg' && rightId === 'cu' && leftLogConc === 0 && rightLogConc === 0
                        ? 'mg-cu'
                        : 'custom'
              }
              onChange={(e) => {
                const v = e.target.value;
                if (v === 'daniell') applyPreset('zn', 'cu', 0, 0);
                else if (v === 'zn-ag') applyPreset('zn', 'ag', 0, 0);
                else if (v === 'cu-conc') applyPreset('cu', 'cu', -2, 0);
                else if (v === 'mg-cu') applyPreset('mg', 'cu', 0, 0);
              }}
              className="mt-2 w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs sm:text-sm font-medium text-slate-900 dark:text-slate-100 shadow-xs focus:border-blue-600 dark:focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-600/20 cursor-pointer"
            >
              <option value="daniell">Daniell Cell (Zn | Cu)</option>
              <option value="zn-ag">Zn | Ag⁺ High Voltage</option>
              <option value="cu-conc">Cu Concentration Cell (0.01 M | 1.0 M)</option>
              <option value="mg-cu">Mg | Cu²⁺ Cell</option>
              <option value="custom" disabled>
                Custom Half-Cell Configuration
              </option>
            </select>
          </div>

          {/* Left & Right Half-Cell Selectors */}
          <div className="border-t border-slate-100 dark:border-slate-800 pt-4 space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">2. Half-Cell Electrodes</p>
              <button
                type="button"
                onClick={swapHalfCells}
                className="inline-flex items-center gap-1 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-2 py-1 text-[11px] font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer whitespace-nowrap shrink-0"
              >
                <ArrowLeftRight className="h-3 w-3" aria-hidden="true" />
                Swap L/R
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label htmlFor="left-half-cell" className="block text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  Left (COM −)
                </label>
                <select
                  id="left-half-cell"
                  value={leftId}
                  onChange={(e) => setLeftId(e.target.value as HalfCellId)}
                  className="mt-1 w-full rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-2.5 py-1.5 text-xs font-semibold text-slate-800 dark:text-slate-100 focus:border-blue-600 dark:focus:border-blue-400 focus:outline-none cursor-pointer"
                >
                  {HALF_CELLS.map((h) => (
                    <option key={h.id} value={h.id}>
                      {h.symbol} ({h.e0Volt >= 0 ? '+' : ''}
                      {h.e0Volt.toFixed(2)} V)
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="right-half-cell" className="block text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  Right (V +)
                </label>
                <select
                  id="right-half-cell"
                  value={rightId}
                  onChange={(e) => setRightId(e.target.value as HalfCellId)}
                  className="mt-1 w-full rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-2.5 py-1.5 text-xs font-semibold text-slate-800 dark:text-slate-100 focus:border-blue-600 dark:focus:border-blue-400 focus:outline-none cursor-pointer"
                >
                  {HALF_CELLS.map((h) => (
                    <option key={h.id} value={h.id}>
                      {h.symbol} ({h.e0Volt >= 0 ? '+' : ''}
                      {h.e0Volt.toFixed(2)} V)
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="rounded-md border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 px-3 py-2 text-xs text-slate-800 dark:text-slate-200">
              <KatexInline tex={eqTex} />
            </div>
          </div>

          {/* Electrolyte Molarity & Temperature */}
          <div className="border-t border-slate-100 dark:border-slate-800 pt-4 space-y-3">
            <div>
              <div className="flex items-center justify-between text-xs text-slate-700 dark:text-slate-300">
                <span className="font-semibold">
                  Left [<KatexInline tex={leftCell.ionTex} />]
                </span>
                <span className="font-mono font-semibold text-blue-700 dark:text-blue-400 tabular-nums">
                  {leftConcM >= 0.1 ? leftConcM.toFixed(2) : leftConcM.toFixed(3)} M
                </span>
              </div>
              <input
                type="range"
                min={-3}
                max={0.3}
                step={0.1}
                value={leftLogConc}
                onChange={(e) => setLeftLogConc(Number(e.target.value))}
                aria-label="Left half-cell ion concentration"
                className="mt-1 w-full accent-blue-700 dark:accent-blue-400 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-xs text-slate-700 dark:text-slate-300">
                <span className="font-semibold">
                  Right [<KatexInline tex={rightCell.ionTex} />]
                </span>
                <span className="font-mono font-semibold text-blue-700 dark:text-blue-400 tabular-nums">
                  {rightConcM >= 0.1 ? rightConcM.toFixed(2) : rightConcM.toFixed(3)} M
                </span>
              </div>
              <input
                type="range"
                min={-3}
                max={0.3}
                step={0.1}
                value={rightLogConc}
                onChange={(e) => setRightLogConc(Number(e.target.value))}
                aria-label="Right half-cell ion concentration"
                className="mt-1 w-full accent-blue-700 dark:accent-blue-400 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-xs text-slate-700 dark:text-slate-300">
                <span className="font-semibold">
                  Temperature (<KatexInline tex="T" />)
                </span>
                <span className="font-mono font-semibold text-slate-800 dark:text-slate-200 tabular-nums">
                  {tempK.toFixed(1)} K ({(tempK - 273.15).toFixed(1)} °C)
                </span>
              </div>
              <input
                type="range"
                min={273.15}
                max={353.15}
                step={2}
                value={tempK}
                onChange={(e) => setTempK(Number(e.target.value))}
                aria-label="Cell temperature in Kelvin"
                className="mt-1 w-full accent-blue-700 dark:accent-blue-400 cursor-pointer"
              />
            </div>

            <div className="pt-1">
              <button
                type="button"
                onClick={() => setSaltBridgeConnected((v) => !v)}
                className={`inline-flex w-full items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  saltBridgeConnected
                    ? 'border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/50'
                    : 'border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/50 text-amber-900 dark:text-amber-300 hover:bg-amber-100 dark:hover:bg-amber-900/50'
                }`}
              >
                {saltBridgeConnected ? (
                  <>
                    <Zap className="h-3.5 w-3.5" aria-hidden="true" />
                    Remove <KatexInline tex="\mathrm{KNO_3}" /> Salt Bridge (Open Circuit)
                  </>
                ) : (
                  <>
                    <Unplug className="h-3.5 w-3.5" aria-hidden="true" />
                    Insert <KatexInline tex="\mathrm{KNO_3}" /> Salt Bridge (Close Circuit)
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Right 3D Viewer & Nernst Plot */}
        <div className="space-y-5 lg:col-span-8">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
            <Viewer3DErrorBoundary viewerName="3D galvanic cell viewer">
              <GalvanicCellViewer3D
                leftSymbol={leftCell.symbol}
                leftMetalHex={leftCell.metalHex}
                leftSolutionHex={leftCell.solutionHex}
                leftConcM={leftConcM}
                rightSymbol={rightCell.symbol}
                rightMetalHex={rightCell.metalHex}
                rightSolutionHex={rightCell.solutionHex}
                rightConcM={rightConcM}
                cellPotentialV={eCellV}
                saltBridgeConnected={saltBridgeConnected}
              />
            </Viewer3DErrorBoundary>
          </div>

          {/* Nernst Equation Curve */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-2.5">
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                Nernst Potential vs. Reaction Quotient (<KatexInline tex="E_{\text{cell}}" /> vs.{' '}
                <KatexInline tex="\log_{10} Q" />)
              </span>
              <span className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                <KatexInline
                  tex={`n = ${nCell}\\,e^- \\cdot \\log_{10} K_{\\mathrm{eq}} = ${log10K.toFixed(1)}`}
                />
              </span>
            </div>

            <div className="relative mt-2 pl-7 pb-6">
              <div className="pointer-events-none absolute left-0.5 top-1/2 -translate-y-1/2 -rotate-90 text-[10px] font-medium text-slate-600 dark:text-slate-400 whitespace-nowrap">
                <KatexInline tex="E_{\text{cell}}\;(\mathrm{V})" />
              </div>
              <svg
                viewBox={`0 0 ${svgW} ${svgH}`}
                className="w-full"
                role="img"
                aria-label="Nernst potential versus log10 Q plot"
              >
              {/* Zero-potential baseline */}
              <line
                x1={padL}
                x2={svgW - padR}
                y1={mapY(0)}
                y2={mapY(0)}
                stroke="var(--diagram-faint)"
                strokeWidth="1.25"
                strokeDasharray="4 4"
              />
              {/* Standard state vertical line log10(Q)=0 */}
              <line
                x1={mapX(0)}
                x2={mapX(0)}
                y1={padT}
                y2={svgH - padB}
                stroke="var(--diagram-border)"
                strokeWidth="1.25"
                strokeDasharray="3 3"
              />

              {/* Horizontal grid */}
              {[-0.5, 0, 0.5, 1.0, 1.5, 2.0, 2.5, 3.0].map((v) => {
                if (v < yMin || v > yMax) return null;
                const y = mapY(v);
                return (
                  <g key={v}>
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
                      {v.toFixed(1)}V
                    </text>
                  </g>
                );
              })}

              {[-6, -3, 0, 3, 6].map((lq) => (
                <text
                  key={lq}
                  x={mapX(lq)}
                  y={svgH - 8}
                  textAnchor="middle"
                  fontSize="10"
                  fill="var(--diagram-muted)"
                >
                  {lq}
                </text>
              ))}

              {/* Nernst line */}
              <line
                x1={mapX(logMin)}
                y1={mapY(eAtMin)}
                x2={mapX(logMax)}
                y2={mapY(eAtMax)}
                stroke="var(--diagram-blue)"
                strokeWidth="2.5"
              />

              {/* Standard E0 point */}
              <circle cx={mapX(0)} cy={mapY(e0CellV)} r="3.5" fill="var(--diagram-muted)" />

              {/* Live cell operating point */}
              <circle
                cx={mapX(log10Q)}
                cy={mapY(eCellV)}
                r="5"
                fill={eCellV >= 0 ? '#10b981' : '#e11d48'}
                stroke="var(--diagram-surface)"
                strokeWidth="1.5"
              />
            </svg>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 pl-7 text-center text-[10px] font-medium text-slate-600 dark:text-slate-400">
                <KatexInline tex="\log_{10} Q" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Fixed-Height Quantitative Readout Box */}
      <div className="mt-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Cell Potential</p>
            <p
              className={`mt-1 font-mono text-xl font-semibold tabular-nums ${
                !saltBridgeConnected
                  ? 'text-amber-600 dark:text-amber-400'
                  : eCellV >= 0
                    ? 'text-emerald-700 dark:text-emerald-400'
                    : 'text-rose-700 dark:text-rose-400'
              }`}
            >
              {saltBridgeConnected
                ? `${eCellV >= 0 ? '+' : ''}${eCellV.toFixed(3)} V`
                : 'Open Circuit'}
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              <KatexInline
                tex={`E^\\circ_{\\text{cell}} = ${e0CellV >= 0 ? '+' : ''}${e0CellV.toFixed(3)}\\;\\text{V}`}
              />
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Reaction Quotient</p>
            <p className="mt-1 font-mono text-xl font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
              {formatSci(qQuotient)}
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              <KatexInline tex={`\\log_{10} Q = ${log10Q.toFixed(2)}`} />
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Gibbs Free Energy</p>
            <p className="mt-1 font-mono text-xl font-semibold text-blue-700 dark:text-blue-400 tabular-nums">
              {deltaGKj.toFixed(1)} <KatexInline tex="\mathrm{kJ/mol}" />
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              <KatexInline tex="\Delta G = -nFE_{\text{cell}}" />
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Spontaneous Direction</p>
            <p className="mt-1 text-xl font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
              {Math.abs(eCellV) < 0.004 ? (
                'Equilibrium'
              ) : eCellV > 0 ? (
                <KatexInline tex={`\\mathrm{${leftCell.symbol}} \\rightarrow \\mathrm{${rightCell.symbol}}`} />
              ) : (
                <KatexInline tex={`\\mathrm{${rightCell.symbol}} \\rightarrow \\mathrm{${leftCell.symbol}}`} />
              )}
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Anode oxidation · Cathode reduction
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
