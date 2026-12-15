import { useState } from 'react';
import { ToolChapterKicker } from './ToolChapterKicker';
import { Flame, FlaskConical, Glasses, Wind } from 'lucide-react';
import { FlameTestViewer3D } from './FlameTestViewer3D';
import { KatexInline, KatexProse } from './KatexInline';
import { Viewer3DErrorBoundary } from './ErrorBoundary';

type CationId = 'li' | 'na' | 'k' | 'ca' | 'sr' | 'ba' | 'cu';

interface EmissionLine {
  nm: number;
  intensity: number; // 0.1 to 1.0
  hex: string;
  transitionTex: string;
}

interface CationSpec {
  id: CationId;
  symbol: string;
  tex: string;
  saltNameOnly: string;
  saltFormulaTex: string;
  flameName: string;
  flameHex: string;
  cobaltFilteredHex: string;
  dominantNm: number;
  lines: EmissionLine[];
  note: string;
}

const CATIONS: CationSpec[] = [
  {
    id: 'li',
    symbol: 'Li⁺',
    tex: '\\mathrm{Li^+}',
    saltNameOnly: 'Lithium Chloride',
    saltFormulaTex: '\\mathrm{LiCl}',
    flameName: 'Carmine Crimson',
    flameHex: '#dc2626',
    cobaltFilteredHex: '#9333ea',
    dominantNm: 670.8,
    lines: [
      { nm: 460.3, intensity: 0.25, hex: '#3b82f6', transitionTex: '4d \\rightarrow 2p' },
      { nm: 610.4, intensity: 0.42, hex: '#f97316', transitionTex: '3d \\rightarrow 2p' },
      { nm: 670.8, intensity: 1.0, hex: '#ef4444', transitionTex: '2p \\rightarrow 2s' },
    ],
    note: 'Resonance transition $2p \\rightarrow 2s$ emits sharp crimson radiation at $670.8\\;\\mathrm{nm}$.',
  },
  {
    id: 'na',
    symbol: 'Na⁺',
    tex: '\\mathrm{Na^+}',
    saltNameOnly: 'Sodium Chloride',
    saltFormulaTex: '\\mathrm{NaCl}',
    flameName: 'Intense Golden Yellow',
    flameHex: '#f59e0b',
    cobaltFilteredHex: '#1e3a8a',
    dominantNm: 589.0,
    lines: [
      { nm: 589.0, intensity: 1.0, hex: '#fbbf24', transitionTex: '3p_{3/2} \\rightarrow 3s_{1/2}\\;(D_2)' },
      { nm: 589.6, intensity: 0.85, hex: '#f59e0b', transitionTex: '3p_{1/2} \\rightarrow 3s_{1/2}\\;(D_1)' },
    ],
    note: 'Extremely intense $\\mathrm{Na}$ $D$-doublet ($589.0/589.6\\;\\mathrm{nm}$) is absorbed by cobalt blue glass.',
  },
  {
    id: 'k',
    symbol: 'K⁺',
    tex: '\\mathrm{K^+}',
    saltNameOnly: 'Potassium Chloride',
    saltFormulaTex: '\\mathrm{KCl}',
    flameName: 'Pale Lilac / Violet',
    flameHex: '#c084fc',
    cobaltFilteredHex: '#a855f7',
    dominantNm: 404.4,
    lines: [
      { nm: 404.4, intensity: 0.95, hex: '#8b5cf6', transitionTex: '5p \\rightarrow 4s' },
      { nm: 580.2, intensity: 0.22, hex: '#eab308', transitionTex: '7s \\rightarrow 4p' },
      { nm: 693.9, intensity: 0.48, hex: '#ef4444', transitionTex: '6s \\rightarrow 4p' },
    ],
    note: 'Violet $404.4\\;\\mathrm{nm}$ doublet remains visible through cobalt glass even when trace $\\mathrm{Na^+}$ is present.',
  },
  {
    id: 'ca',
    symbol: 'Ca²⁺',
    tex: '\\mathrm{Ca^{2+}}',
    saltNameOnly: 'Calcium Chloride',
    saltFormulaTex: '\\mathrm{CaCl_2}',
    flameName: 'Brick Orange-Red',
    flameHex: '#ea580c',
    cobaltFilteredHex: '#10b981',
    dominantNm: 616.2,
    lines: [
      { nm: 422.7, intensity: 0.72, hex: '#6366f1', transitionTex: '4s4p \\rightarrow 4s^2' },
      { nm: 558.9, intensity: 0.55, hex: '#84cc16', transitionTex: '\\mathrm{CaOH\\;band}' },
      { nm: 616.2, intensity: 1.0, hex: '#f97316', transitionTex: '5s \\rightarrow 4p' },
    ],
    note: 'Appears pale green through cobalt blue glass due to transmitted $559\\;\\mathrm{nm}$ emission.',
  },
  {
    id: 'sr',
    symbol: 'Sr²⁺',
    tex: '\\mathrm{Sr^{2+}}',
    saltNameOnly: 'Strontium Nitrate',
    saltFormulaTex: '\\mathrm{Sr(NO_3)_2}',
    flameName: 'Scarlet Red',
    flameHex: '#e11d48',
    cobaltFilteredHex: '#a855f7',
    dominantNm: 460.7,
    lines: [
      { nm: 460.7, intensity: 0.92, hex: '#38bdf8', transitionTex: '5s5p \\rightarrow 5s^2' },
      { nm: 640.8, intensity: 0.85, hex: '#f43f5e', transitionTex: '6s \\rightarrow 5p' },
      { nm: 687.8, intensity: 1.0, hex: '#e11d48', transitionTex: '\\mathrm{SrOH\\;band}' },
    ],
    note: 'Deep scarlet molecular $\\mathrm{SrOH}$ bands near $640\\text{–}688\\;\\mathrm{nm}$ paired with a $460.7\\;\\mathrm{nm}$ blue line.',
  },
  {
    id: 'ba',
    symbol: 'Ba²⁺',
    tex: '\\mathrm{Ba^{2+}}',
    saltNameOnly: 'Barium Chloride',
    saltFormulaTex: '\\mathrm{BaCl_2}',
    flameName: 'Apple Green',
    flameHex: '#10b981',
    cobaltFilteredHex: '#06b6d4',
    dominantNm: 553.5,
    lines: [
      { nm: 455.4, intensity: 0.55, hex: '#38bdf8', transitionTex: '\\mathrm{Ba^+}\\;6p \\rightarrow 6s' },
      { nm: 493.4, intensity: 0.65, hex: '#2dd4bf', transitionTex: '\\mathrm{Ba^+}\\;6p \\rightarrow 6s' },
      { nm: 553.5, intensity: 1.0, hex: '#22c55e', transitionTex: '6s6p \\rightarrow 6s^2' },
    ],
    note: 'Characteristic pale apple-green emission centered at $553.5\\;\\mathrm{nm}$.',
  },
  {
    id: 'cu',
    symbol: 'Cu²⁺',
    tex: '\\mathrm{Cu^{2+}}',
    saltNameOnly: 'Copper(II) Sulfate',
    saltFormulaTex: '\\mathrm{CuSO_4}',
    flameName: 'Emerald Blue-Green',
    flameHex: '#06b6d4',
    cobaltFilteredHex: '#2563eb',
    dominantNm: 510.5,
    lines: [
      { nm: 437.8, intensity: 0.55, hex: '#60a5fa', transitionTex: '\\mathrm{CuCl\\;band}' },
      { nm: 510.5, intensity: 1.0, hex: '#10b981', transitionTex: '4p \\rightarrow 4s' },
      { nm: 521.8, intensity: 0.9, hex: '#22c55e', transitionTex: '4d \\rightarrow 4p' },
    ],
    note: 'Vibrant blue-green flame with dense green $\\mathrm{Cu(I)}$ atomic lines near $510\\text{–}522\\;\\mathrm{nm}$.',
  },
];

// Photon energy E = hc / lambda in eV
function nmToEv(nm: number): number {
  return 1239.84193 / nm;
}

export function FlameTestSection() {
  const [cationId, setCationId] = useState<CationId>('cu');
  const [airCollarOpen, setAirCollarOpen] = useState<boolean>(true);
  const [loopInFlame, setLoopInFlame] = useState<boolean>(true);
  const [cobaltFilterOn, setCobaltFilterOn] = useState<boolean>(false);

  const cation = CATIONS.find((c) => c.id === cationId) ?? CATIONS[0];
  const displayHex = cobaltFilterOn ? cation.cobaltFilteredHex : cation.flameHex;
  const photonEnergyEv = nmToEv(cation.dominantNm);

  // Filter emission lines if cobalt glass is active (blocks ~540-630 nm yellow-orange Na region)
  const isLineTransmitted = (nm: number) => {
    if (!cobaltFilterOn) return true;
    return nm < 545 || nm > 635;
  };

  // Spectroscope SVG coordinates
  const svgW = 540;
  const svgH = 148;
  const padL = 24;
  const padR = 24;
  const plotW = svgW - padL - padR;
  const mapNmX = (nm: number) => padL + ((nm - 380) / (750 - 380)) * plotW;

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="border-b border-slate-200 pb-6 dark:border-slate-800">
        <ToolChapterKicker toolId="flame-test" />
        <h1 className="mt-1.5 font-serif text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-100 sm:text-4xl">
          Flame Test &amp; Atomic Emission Spectroscope
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          Excite metal chloride salts on a platinum wire loop in an oxidizing Bunsen flame, inspect
          discrete atomic emission lines (<KatexInline tex="\Delta E = hc/\lambda" />), and test
          interference filtering using cobalt blue glass.
        </p>
      </div>

      {/* Main Two-Column Workbench */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Left Controls */}
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 lg:col-span-4">
          <div>
            <label htmlFor="ft-cation-select" className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
              1. Metal Salt Sample
            </label>
            <select
              id="ft-cation-select"
              value={cationId}
              onChange={(e) => setCationId(e.target.value as CationId)}
              className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm font-medium text-slate-900 shadow-xs focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 cursor-pointer"
            >
              {CATIONS.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.saltNameOnly} ({item.symbol} · {item.dominantNm.toFixed(0)} nm)
                </option>
              ))}
            </select>
            <div className="mt-2 flex items-center gap-2 rounded-md border border-slate-100 bg-slate-50 px-2.5 py-1.5 text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-300">
              <span
                className="h-3 w-3 rounded-sm border border-black/15 dark:border-white/20 shrink-0"
                style={{ backgroundColor: cation.flameHex }}
              />
              <KatexInline tex={cation.saltFormulaTex} />
              <span className="text-slate-500 dark:text-slate-400">· {cation.flameName}</span>
            </div>
            <p className="mt-1.5 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
              <KatexProse text={cation.note} />
            </p>
          </div>

          <div className="border-t border-slate-100 pt-4 space-y-2.5 dark:border-slate-800">
            <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">2. Apparatus Controls</p>

            <button
              type="button"
              onClick={() => setLoopInFlame((v) => !v)}
              className={`inline-flex w-full items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                loopInFlame
                  ? 'border-slate-900 bg-slate-900 text-white hover:bg-slate-800 dark:border-blue-600 dark:bg-blue-600 dark:hover:bg-blue-500'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              <Flame className="h-3.5 w-3.5" aria-hidden="true" />
              {loopInFlame ? 'Withdraw Pt Loop from Flame' : 'Insert Pt Loop into Flame'}
            </button>

            <button
              type="button"
              onClick={() => setAirCollarOpen((v) => !v)}
              className={`inline-flex w-full items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                airCollarOpen
                  ? 'border-sky-200 bg-sky-50 text-sky-900 hover:bg-sky-100 dark:border-sky-800 dark:bg-sky-950/60 dark:text-sky-200 dark:hover:bg-sky-900/60'
                  : 'border-amber-200 bg-amber-50 text-amber-900 hover:bg-amber-100 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-200 dark:hover:bg-amber-900/60'
              }`}
            >
              <Wind className="h-3.5 w-3.5" aria-hidden="true" />
              {airCollarOpen
                ? 'Air Collar Open (Blue Oxidizing Flame)'
                : 'Air Collar Closed (Yellow Luminous Flame)'}
            </button>

            <button
              type="button"
              onClick={() => setCobaltFilterOn((v) => !v)}
              className={`inline-flex w-full items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                cobaltFilterOn
                  ? 'border-blue-700 bg-blue-700 text-white hover:bg-blue-800 dark:border-blue-600 dark:bg-blue-600 dark:hover:bg-blue-500'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              <Glasses className="h-3.5 w-3.5" aria-hidden="true" />
              {cobaltFilterOn ? 'Remove Cobalt Blue Glass Filter' : 'Place Cobalt Blue Glass Filter'}
            </button>
          </div>
        </div>

        {/* Right 3D Viewer & Line Emission Spectroscope */}
        <div className="space-y-5 lg:col-span-8">
          <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <Viewer3DErrorBoundary viewerName="3D flame test burner viewer">
              <FlameTestViewer3D
                ionSymbol={cation.symbol}
                flameHex={displayHex}
                airCollarOpen={airCollarOpen}
                loopInFlame={loopInFlame}
                cobaltFilterOn={cobaltFilterOn}
                dominantNm={cation.dominantNm}
              />
            </Viewer3DErrorBoundary>
          </div>

          {/* Atomic Emission Line Spectroscope */}
          <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2.5 dark:border-slate-800">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200">
                <FlaskConical className="h-3.5 w-3.5 text-blue-700 dark:text-blue-400" aria-hidden="true" />
                Atomic Emission Line Spectrum (<KatexInline tex={cation.tex} />)
              </span>
              <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                {cobaltFilterOn
                  ? 'Cobalt glass active (545-635 nm blocked)'
                  : '380-750 nm optical grating view'}
              </span>
            </div>

            <div className="relative mt-3 pb-5">
              <svg
                viewBox={`0 0 ${svgW} ${svgH}`}
                className="w-full rounded-lg border border-slate-800 bg-slate-950"
                role="img"
                aria-label="Atomic emission line spectrum"
              >
                {/* Cobalt filter absorption band indicator */}
                {cobaltFilterOn && (
                  <rect
                    x={mapNmX(545)}
                    y={14}
                    width={mapNmX(635) - mapNmX(545)}
                    height={98}
                    fill="rgba(30, 58, 138, 0.25)"
                    stroke="rgba(96, 165, 250, 0.35)"
                    strokeDasharray="3 3"
                  />
                )}

                {/* Wavelength axis scale */}
                {[400, 450, 500, 550, 600, 650, 700, 750].map((nm) => (
                  <g key={nm}>
                    <line
                      x1={mapNmX(nm)}
                      x2={mapNmX(nm)}
                      y1={16}
                      y2={114}
                      stroke="rgba(148, 163, 184, 0.14)"
                      strokeWidth="1"
                    />
                    <text
                      x={mapNmX(nm)}
                      y={132}
                      textAnchor="middle"
                      fontSize="10"
                      fill="#94a3b8"
                    >
                      {nm}
                    </text>
                  </g>
                ))}

                {/* Discrete emission lines */}
                {loopInFlame &&
                  cation.lines.map((line, idx) => {
                    const visible = isLineTransmitted(line.nm);
                    const x = mapNmX(line.nm);
                    return (
                      <g key={`${line.nm}-${idx}`} opacity={visible ? 1 : 0.14}>
                        <line
                          x1={x}
                          x2={x}
                          y1={16}
                          y2={112}
                          stroke={line.hex}
                          strokeWidth={2 + line.intensity * 3}
                        />
                        <text
                          x={x}
                          y={28 + (idx % 2) * 14}
                          textAnchor="middle"
                          fontSize="9.5"
                          fill={line.hex}
                          fontFamily='"CMU Serif", "KaTeX_Main", Georgia, serif'
                        >
                          {line.nm.toFixed(1)}
                        </text>
                      </g>
                    );
                  })}
              </svg>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 text-center text-[10px] font-medium text-slate-600 dark:text-slate-400">
                <KatexInline tex="\lambda\;(\mathrm{nm})" />
              </div>
            </div>

            <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
              {cation.lines.map((line, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between rounded-md border border-slate-100 bg-slate-50 px-2.5 py-1.5 text-xs tabular-nums dark:border-slate-800 dark:bg-slate-800/60"
                >
                  <span className="flex items-center gap-1.5 font-mono font-semibold text-slate-800 dark:text-slate-200">
                    <span
                      className="h-2.5 w-2.5 rounded-sm"
                      style={{ backgroundColor: line.hex }}
                    />
                    {line.nm.toFixed(1)} nm
                  </span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400">
                    <KatexInline tex={line.transitionTex} />
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Fixed-Height Quantitative Readout Box */}
      <div className="mt-6 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Analyte Cation</p>
            <p className="mt-1 text-xl font-semibold text-slate-900 dark:text-slate-100">
              <KatexInline tex={cation.tex} />
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {cation.saltNameOnly} (<KatexInline tex={cation.saltFormulaTex} />)
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Observed Flame Color</p>
            <p className="mt-1 font-mono text-xl font-semibold text-slate-900 dark:text-slate-100">
              {cobaltFilterOn ? 'Filtered View' : cation.flameName}
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {airCollarOpen ? 'Non-luminous oxidizing cone' : 'Luminous yellow carbon soot'}
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Dominant Emission Line</p>
            <p className="mt-1 font-mono text-xl font-semibold text-blue-700 dark:text-blue-400 tabular-nums">
              {cation.dominantNm.toFixed(1)} nm
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              <KatexInline tex="\lambda_{\text{emit}}" /> in visible spectrum
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Photon Transition Energy</p>
            <p className="mt-1 font-mono text-xl font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums">
              {photonEnergyEv.toFixed(2)} eV
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              <KatexInline tex="\Delta E = hc/\lambda" />
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
