import { useEffect, useMemo, useState } from 'react';
import { ToolChapterKicker } from './ToolChapterKicker';
import { Eye, EyeOff, Pause, Play, Plus, RotateCcw, Trash2 } from 'lucide-react';
import { KatexInline, KatexProse } from './KatexInline';
import { SpectrophotometerViewer3D } from './SpectrophotometerViewer3D';
import { Viewer3DErrorBoundary } from './ErrorBoundary';

type AnalyteId = 'kmno4' | 'cuso4' | 'cr2o7' | 'fescn' | 'cocl2';

interface GaussianBand {
  centerNm: number;
  widthNm: number;
  epsPeak: number;
}

interface AnalyteSpec {
  id: AnalyteId;
  name: string;
  formula: string;
  tex: string;
  solutionHex: string;
  lambdaMaxNm: number;
  maxConcM: number; // upper concentration slider limit in mol/L
  defaultConcM: number;
  concUnit: 'mM' | 'M';
  bands: GaussianBand[];
  transitionNote: string;
}

const ANALYTES: AnalyteSpec[] = [
  {
    id: 'kmno4',
    name: 'Potassium Permanganate',
    formula: 'KMnO4',
    tex: '\\mathrm{MnO_4^-\\,(aq)}',
    solutionHex: '#a21caf',
    lambdaMaxNm: 525,
    maxConcM: 0.0008, // 0.80 mM
    defaultConcM: 0.00035,
    concUnit: 'mM',
    bands: [
      { centerNm: 507, widthNm: 16, epsPeak: 1750 },
      { centerNm: 525, widthNm: 14, epsPeak: 2420 },
      { centerNm: 546, widthNm: 15, epsPeak: 1920 },
      { centerNm: 568, widthNm: 18, epsPeak: 680 },
    ],
    transitionNote:
      'Ligand-to-metal charge transfer ($\\mathrm{O}\\,2p \\rightarrow \\mathrm{Mn}\\,3d$) with vibronic progression.',
  },
  {
    id: 'fescn',
    name: 'Iron(III) Thiocyanate',
    formula: '[Fe(SCN)]2+',
    tex: '[\\mathrm{Fe(SCN)(H_2O)_5}]^{2+}',
    solutionHex: '#b91c1c',
    lambdaMaxNm: 458,
    maxConcM: 0.0004, // 0.40 mM
    defaultConcM: 0.00018,
    concUnit: 'mM',
    bands: [
      { centerNm: 458, widthNm: 52, epsPeak: 4750 },
      { centerNm: 412, widthNm: 38, epsPeak: 1950 },
    ],
    transitionNote: 'Intense LMCT absorption in the blue-violet region yielding blood-red color.',
  },
  {
    id: 'cr2o7',
    name: 'Potassium Dichromate',
    formula: 'K2Cr2O7',
    tex: '\\mathrm{Cr_2O_7^{2-}\\,(aq)}',
    solutionHex: '#ea580c',
    lambdaMaxNm: 440,
    maxConcM: 0.004, // 4.0 mM
    defaultConcM: 0.0018,
    concUnit: 'mM',
    bands: [
      { centerNm: 382, widthNm: 34, epsPeak: 1450 },
      { centerNm: 440, widthNm: 36, epsPeak: 375 },
    ],
    transitionNote:
      '$\\mathrm{O} \\rightarrow \\mathrm{Cr(VI)}$ charge-transfer tail extending into blue-violet wavelengths.',
  },
  {
    id: 'cuso4',
    name: 'Copper(II) Sulfate',
    formula: 'CuSO4',
    tex: '[\\mathrm{Cu(H_2O)_6}]^{2+}',
    solutionHex: '#0284c7',
    lambdaMaxNm: 740,
    maxConcM: 0.16, // 0.16 M
    defaultConcM: 0.08,
    concUnit: 'M',
    bands: [{ centerNm: 795, widthNm: 98, epsPeak: 12.4 }],
    transitionNote:
      'Laporte-forbidden $d\\text{–}d$ transition (${}^2E_g \\rightarrow {}^2T_{2g}$) absorbing orange-red light.',
  },
  {
    id: 'cocl2',
    name: 'Cobalt(II) Chloride',
    formula: 'CoCl2',
    tex: '[\\mathrm{Co(H_2O)_6}]^{2+}',
    solutionHex: '#ec4899',
    lambdaMaxNm: 510,
    maxConcM: 0.3, // 0.30 M
    defaultConcM: 0.15,
    concUnit: 'M',
    bands: [
      { centerNm: 510, widthNm: 38, epsPeak: 4.9 },
      { centerNm: 468, widthNm: 26, epsPeak: 2.1 },
    ],
    transitionNote:
      'Spin-allowed octahedral $d\\text{–}d$ transition (${}^4T_{1g}(F) \\rightarrow {}^4T_{1g}(P)$) in green.',
  },
];

interface CalibrationPoint {
  id: number;
  concM: number;
  absorbance: number;
}

function evalMolarAbsorptivity(analyte: AnalyteSpec, wavelengthNm: number): number {
  let eps = 0;
  for (const band of analyte.bands) {
    const z = (wavelengthNm - band.centerNm) / band.widthNm;
    eps += band.epsPeak * Math.exp(-0.5 * z * z);
  }
  return eps;
}

function wavelengthToHex(nm: number): string {
  let r = 0;
  let g = 0;
  let b = 0;
  if (nm >= 380 && nm < 440) {
    r = -(nm - 440) / (440 - 380);
    g = 0;
    b = 1;
  } else if (nm >= 440 && nm < 490) {
    r = 0;
    g = (nm - 440) / (490 - 440);
    b = 1;
  } else if (nm >= 490 && nm < 510) {
    r = 0;
    g = 1;
    b = -(nm - 510) / (510 - 490);
  } else if (nm >= 510 && nm < 580) {
    r = (nm - 510) / (580 - 510);
    g = 1;
    b = 0;
  } else if (nm >= 580 && nm < 645) {
    r = 1;
    g = -(nm - 645) / (645 - 580);
    b = 0;
  } else if (nm >= 645 && nm <= 750) {
    r = 1;
    g = 0;
    b = 0;
  }

  let factor = 1.0;
  if (nm >= 380 && nm < 420) {
    factor = 0.35 + (0.65 * (nm - 380)) / (420 - 380);
  } else if (nm > 700 && nm <= 750) {
    factor = 0.35 + (0.65 * (750 - nm)) / (750 - 700);
  }

  const toChannel = (c: number) =>
    Math.round(255 * Math.pow(Math.max(0, c * factor), 0.8))
      .toString(16)
      .padStart(2, '0');
  return `#${toChannel(r)}${toChannel(g)}${toChannel(b)}`;
}

function formatConcentration(concM: number, unit: 'mM' | 'M'): string {
  if (unit === 'mM') {
    return `${(concM * 1000).toFixed(2)} mM`;
  }
  return `${concM.toFixed(3)} M`;
}

export function SpectrophotometrySection() {
  const [analyteId, setAnalyteId] = useState<AnalyteId>('kmno4');
  const analyte = ANALYTES.find((a) => a.id === analyteId) ?? ANALYTES[0];

  const [wavelengthNm, setWavelengthNm] = useState<number>(analyte.lambdaMaxNm);
  const [concentrationM, setConcentrationM] = useState<number>(analyte.defaultConcM);
  const [pathLengthCm, setPathLengthCm] = useState<number>(1.0);
  const [lidOpen, setLidOpen] = useState<boolean>(true);
  const [isScanning, setIsScanning] = useState<boolean>(false);
  const [calibrationPoints, setCalibrationPoints] = useState<CalibrationPoint[]>([]);

  // Auto-scan wavelength sweep animation
  useEffect(() => {
    if (!isScanning) return;
    const timer = window.setInterval(() => {
      setWavelengthNm((prev) => {
        if (prev >= 750) {
          setIsScanning(false);
          return 750;
        }
        return Math.min(750, prev + 4);
      });
    }, 65);
    return () => window.clearInterval(timer);
  }, [isScanning]);

  const handleSelectAnalyte = (nextId: AnalyteId) => {
    const next = ANALYTES.find((a) => a.id === nextId) ?? ANALYTES[0];
    setAnalyteId(nextId);
    setWavelengthNm(next.lambdaMaxNm);
    setConcentrationM(next.defaultConcM);
    setCalibrationPoints([]);
    setIsScanning(false);
  };

  const eps = evalMolarAbsorptivity(analyte, wavelengthNm);
  const rawAbsorbance = eps * pathLengthCm * concentrationM;
  const absorbance = Math.min(3.2, rawAbsorbance);
  const transmittancePct = 100 * Math.pow(10, -absorbance);
  const beamHex = wavelengthToHex(wavelengthNm);
  const concLabel = formatConcentration(concentrationM, analyte.concUnit);

  // Compute full spectrum curve [380..750]
  const spectrumData = useMemo(() => {
    const pts: Array<{ nm: number; abs: number }> = [];
    let peakAbs = 0.25;
    for (let nm = 380; nm <= 750; nm += 4) {
      const a = Math.min(3.2, evalMolarAbsorptivity(analyte, nm) * pathLengthCm * concentrationM);
      if (a > peakAbs) peakAbs = a;
      pts.push({ nm, abs: a });
    }
    return { pts, yMax: Math.max(1.2, Math.ceil(peakAbs * 1.15 * 4) / 4) };
  }, [analyte, pathLengthCm, concentrationM]);

  // OLS linear regression on calibration curve
  const regression = useMemo(() => {
    if (calibrationPoints.length < 2) return null;
    const n = calibrationPoints.length;
    let sumX = 0;
    let sumY = 0;
    let sumXX = 0;
    let sumXY = 0;
    for (const pt of calibrationPoints) {
      sumX += pt.concM;
      sumY += pt.absorbance;
      sumXX += pt.concM * pt.concM;
      sumXY += pt.concM * pt.absorbance;
    }
    const denom = n * sumXX - sumX * sumX;
    if (Math.abs(denom) < 1e-18) return null;
    const slope = (n * sumXY - sumX * sumY) / denom;
    const intercept = (sumY - slope * sumX) / n;

    const meanY = sumY / n;
    let ssTot = 0;
    let ssRes = 0;
    for (const pt of calibrationPoints) {
      const pred = slope * pt.concM + intercept;
      ssTot += (pt.absorbance - meanY) ** 2;
      ssRes += (pt.absorbance - pred) ** 2;
    }
    const r2 = ssTot > 1e-12 ? Math.max(0, 1 - ssRes / ssTot) : 1;
    return { slope, intercept, r2 };
  }, [calibrationPoints]);

  const handleLogCalibrationPoint = () => {
    setCalibrationPoints((prev) => [
      ...prev,
      {
        id: Date.now(),
        concM: concentrationM,
        absorbance,
      },
    ]);
  };

  // Spectrum SVG coordinates
  const specW = 460;
  const specH = 195;
  const padL = 42;
  const padR = 14;
  const padT = 16;
  const padB = 30;
  const plotW = specW - padL - padR;
  const plotH = specH - padT - padB;
  const mapSpecX = (nm: number) => padL + ((nm - 380) / (750 - 380)) * plotW;
  const mapSpecY = (a: number) => padT + plotH - (Math.min(spectrumData.yMax, a) / spectrumData.yMax) * plotH;

  const specPath = spectrumData.pts
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${mapSpecX(p.nm).toFixed(1)} ${mapSpecY(p.abs).toFixed(1)}`)
    .join(' ');

  // Calibration SVG coordinates
  const calMaxY = Math.max(
    1.5,
    ...calibrationPoints.map((p) => p.absorbance * 1.15)
  );
  const mapCalX = (c: number) => padL + (c / analyte.maxConcM) * plotW;
  const mapCalY = (a: number) => padT + plotH - (Math.min(calMaxY, a) / calMaxY) * plotH;

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="border-b border-slate-200 pb-6 dark:border-slate-800">
        <ToolChapterKicker toolId="spectrophotometry" />
        <h1 className="mt-1.5 font-serif text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-100 sm:text-4xl">
          UV-Vis Spectrophotometry &amp; Beer-Lambert Law
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          Rotate the diffraction grating monochromator to select visible wavelengths, pass
          monochromatic light through a 3D quartz cuvette, and verify{' '}
          <KatexInline tex="A = \varepsilon(\lambda)\,b\,c" /> by scanning absorption spectra and
          building a linear Beer-Lambert calibration curve.
        </p>
      </div>

      {/* Main Two-Column Workbench */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Left Controls */}
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 lg:col-span-4">
          {/* Analyte Solution Selector */}
          <div>
            <label htmlFor="spec-analyte-select" className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
              1. Aqueous Sample Solution
            </label>
            <select
              id="spec-analyte-select"
              value={analyteId}
              onChange={(e) => handleSelectAnalyte(e.target.value as AnalyteId)}
              className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm font-medium text-slate-900 shadow-xs focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 cursor-pointer"
            >
              {ANALYTES.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
            <div className="mt-2 flex items-center gap-2 rounded-md border border-slate-100 bg-slate-50 px-2.5 py-1.5 text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-300">
              <span
                className="h-3 w-3 rounded-sm border border-black/15 dark:border-white/20 shrink-0"
                style={{ backgroundColor: analyte.solutionHex }}
              />
              <KatexInline tex={analyte.tex} />
              <span className="ml-auto font-mono text-[11px] text-slate-500 dark:text-slate-400">
                <KatexInline tex={`\\lambda_{\\max} = ${analyte.lambdaMaxNm}\\;\\mathrm{nm}`} />
              </span>
            </div>
            <p className="mt-1.5 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
              <KatexProse text={analyte.transitionNote} />
            </p>
          </div>

          {/* Monochromator Wavelength */}
          <div className="border-t border-slate-100 pt-4 dark:border-slate-800">
            <div className="flex items-center justify-between text-xs text-slate-700 dark:text-slate-300">
              <span className="font-semibold">2. Monochromator Wavelength</span>
              <span className="inline-flex items-center gap-1.5 font-mono font-semibold tabular-nums">
                <span
                  className="inline-block h-2.5 w-2.5 rounded-sm border border-black/15 dark:border-white/20"
                  style={{ backgroundColor: beamHex }}
                />
                {wavelengthNm} nm
              </span>
            </div>
            <input
              type="range"
              min={380}
              max={750}
              step={1}
              value={wavelengthNm}
              onChange={(e) => {
                setIsScanning(false);
                setWavelengthNm(Number(e.target.value));
              }}
              aria-label="Monochromator wavelength in nanometers"
              className="mt-2 w-full accent-blue-700 dark:accent-blue-400 cursor-pointer"
            />
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  if (isScanning) {
                    setIsScanning(false);
                  } else {
                    if (wavelengthNm >= 750) setWavelengthNm(380);
                    setIsScanning(true);
                  }
                }}
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-900 bg-slate-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-800 dark:border-blue-600 dark:bg-blue-600 dark:hover:bg-blue-500 cursor-pointer whitespace-nowrap shrink-0"
              >
                {isScanning ? (
                  <>
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                    Stop Scan
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                    Scan Spectrum
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsScanning(false);
                  setWavelengthNm(Math.min(750, analyte.lambdaMaxNm));
                }}
                className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 cursor-pointer whitespace-nowrap shrink-0"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                Jump to <KatexInline tex="\lambda_{\max}" />
              </button>
            </div>
          </div>

          {/* Concentration & Path Length */}
          <div className="border-t border-slate-100 pt-4 space-y-3 dark:border-slate-800">
            <div>
              <div className="flex items-center justify-between text-xs text-slate-700 dark:text-slate-300">
                <span className="font-semibold">
                  3. Concentration (<KatexInline tex="c" />)
                </span>
                <span className="font-mono font-semibold text-blue-700 dark:text-blue-400 tabular-nums">
                  {concLabel}
                </span>
              </div>
              <input
                type="range"
                min={analyte.maxConcM * 0.05}
                max={analyte.maxConcM}
                step={analyte.maxConcM / 40}
                value={concentrationM}
                onChange={(e) => setConcentrationM(Number(e.target.value))}
                aria-label="Solution molar concentration"
                className="mt-1.5 w-full accent-blue-700 dark:accent-blue-400 cursor-pointer"
              />
            </div>

            <div>
              <label htmlFor="spec-pathlength-select" className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
                Cuvette Path Length (<KatexInline tex="b" />)
              </label>
              <select
                id="spec-pathlength-select"
                value={pathLengthCm}
                onChange={(e) => setPathLengthCm(Number(e.target.value))}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-xs sm:text-sm font-medium text-slate-900 shadow-xs focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 cursor-pointer"
              >
                {[0.5, 1.0, 2.0].map((bVal) => (
                  <option key={bVal} value={bVal}>
                    {bVal.toFixed(1)} cm
                  </option>
                ))}
              </select>
            </div>

            <div className="pt-1">
              <button
                type="button"
                onClick={() => setLidOpen((v) => !v)}
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 cursor-pointer whitespace-nowrap shrink-0"
              >
                {lidOpen ? (
                  <>
                    <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                    Close Sample Compartment Lid
                  </>
                ) : (
                  <>
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    Open Lid to Inspect Optics
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Right 3D Viewer & Spectral Plots */}
        <div className="space-y-5 lg:col-span-8">
          <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <Viewer3DErrorBoundary viewerName="3D spectrophotometer viewer">
              <SpectrophotometerViewer3D
                wavelengthNm={wavelengthNm}
                beamHex={beamHex}
                solutionHex={analyte.solutionHex}
                absorbance={absorbance}
                transmittancePct={transmittancePct}
                concentrationLabel={concLabel}
                sampleFormula={analyte.formula}
                pathLengthCm={pathLengthCm}
                lidOpen={lidOpen}
              />
            </Viewer3DErrorBoundary>
          </div>

          {/* Dual SVG Analytical Plots */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {/* Plot 1: Absorption Spectrum A(lambda) */}
            <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2 dark:border-slate-800">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                  Absorption Spectrum <KatexInline tex="A(\lambda)" />
                </span>
                <span className="text-[11px] text-slate-500 dark:text-slate-400">
                  <KatexInline tex={analyte.tex} />
                </span>
              </div>
              <div className="relative mt-2 pl-6 pb-5">
                <div className="pointer-events-none absolute left-0.5 top-1/2 -translate-y-1/2 -rotate-90 text-[10px] font-medium text-slate-600 dark:text-slate-400 whitespace-nowrap">
                  <KatexInline tex="A(\lambda)" />
                </div>
                <svg
                  viewBox={`0 0 ${specW} ${specH}`}
                  className="w-full"
                  role="img"
                  aria-label="Absorption spectrum plot"
                >
                <defs>
                  <linearGradient id="vis-spectrum-bar" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#7e22ce" />
                    <stop offset="22%" stopColor="#2563eb" />
                    <stop offset="38%" stopColor="#06b6d4" />
                    <stop offset="52%" stopColor="#22c55e" />
                    <stop offset="68%" stopColor="#eab308" />
                    <stop offset="85%" stopColor="#f97316" />
                    <stop offset="100%" stopColor="#dc2626" />
                  </linearGradient>
                </defs>
                {/* Horizontal grid */}
                {[0, 0.25, 0.5, 0.75, 1].map((frac) => {
                  const val = frac * spectrumData.yMax;
                  const y = mapSpecY(val);
                  return (
                    <g key={frac}>
                      <line
                        x1={padL}
                        x2={specW - padR}
                        y1={y}
                        y2={y}
                        stroke="var(--diagram-grid)"
                        strokeWidth="1"
                      />
                      <text
                        x={padL - 6}
                        y={y + 3}
                        textAnchor="end"
                        fontSize="10"
                        fill="var(--diagram-muted)"
                      >
                        {val.toFixed(1)}
                      </text>
                    </g>
                  );
                })}
                {/* Rainbow baseline bar */}
                <rect
                  x={padL}
                  y={specH - padB + 2}
                  width={plotW}
                  height={4}
                  rx={2}
                  fill="url(#vis-spectrum-bar)"
                  opacity={0.75}
                />
                {/* Wavelength ticks */}
                {[400, 480, 560, 640, 720].map((nm) => (
                  <text
                    key={nm}
                    x={mapSpecX(nm)}
                    y={specH - 8}
                    textAnchor="middle"
                    fontSize="10"
                    fill="var(--diagram-muted)"
                  >
                    {nm}
                  </text>
                ))}
                {/* Spectrum curve */}
                <path
                  d={specPath}
                  fill="none"
                  stroke={analyte.solutionHex}
                  strokeWidth="2.5"
                />
                {/* Active wavelength cursor */}
                <line
                  x1={mapSpecX(wavelengthNm)}
                  x2={mapSpecX(wavelengthNm)}
                  y1={padT}
                  y2={specH - padB}
                  stroke={beamHex}
                  strokeWidth="1.75"
                  strokeDasharray="4 3"
                />
                <circle
                  cx={mapSpecX(wavelengthNm)}
                  cy={mapSpecY(absorbance)}
                  r="4.5"
                  fill={beamHex}
                  stroke="var(--diagram-ink)"
                  strokeWidth="1.5"
                />
              </svg>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 pl-6 text-center text-[10px] font-medium text-slate-600 dark:text-slate-400">
                  <KatexInline tex="\lambda\;(\mathrm{nm})" />
                </div>
              </div>
            </div>

            {/* Plot 2: Beer-Lambert Calibration Curve */}
            <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2 dark:border-slate-800">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                  Beer-Lambert Curve (<KatexInline tex="A" /> vs <KatexInline tex="c" />)
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handleLogCalibrationPoint}
                    className="inline-flex items-center gap-1 rounded border border-blue-200 bg-blue-50 px-2 py-0.5 text-[11px] font-semibold text-blue-800 hover:bg-blue-100 dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-300 dark:hover:bg-blue-900/60 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Plus className="h-3 w-3" aria-hidden="true" />
                    Log Point
                  </button>
                  {calibrationPoints.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setCalibrationPoints([])}
                      title="Clear calibration points"
                      className="inline-flex items-center rounded border border-slate-200 bg-slate-50 p-1 text-slate-500 hover:text-rose-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400 dark:hover:text-rose-400 cursor-pointer"
                    >
                      <Trash2 className="h-3 w-3" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>

              <div className="relative mt-2 pl-6 pb-5">
                <div className="pointer-events-none absolute left-1 top-1/2 -translate-y-1/2 -rotate-90 text-[10px] font-medium text-slate-600 dark:text-slate-400 whitespace-nowrap">
                  <KatexInline tex="A" />
                </div>
                <svg
                  viewBox={`0 0 ${specW} ${specH}`}
                  className="w-full"
                  role="img"
                  aria-label="Beer-Lambert calibration curve plot"
                >
                {[0, 0.25, 0.5, 0.75, 1].map((frac) => {
                  const val = frac * calMaxY;
                  const y = mapCalY(val);
                  return (
                    <g key={frac}>
                      <line
                        x1={padL}
                        x2={specW - padR}
                        y1={y}
                        y2={y}
                        stroke="var(--diagram-grid)"
                        strokeWidth="1"
                      />
                      <text
                        x={padL - 6}
                        y={y + 3}
                        textAnchor="end"
                        fontSize="10"
                        fill="var(--diagram-muted)"
                      >
                        {val.toFixed(1)}
                      </text>
                    </g>
                  );
                })}
                {/* Reference theoretical line at current lambda */}
                <line
                  x1={mapCalX(0)}
                  y1={mapCalY(0)}
                  x2={mapCalX(analyte.maxConcM)}
                  y2={mapCalY(eps * pathLengthCm * analyte.maxConcM)}
                  stroke="var(--diagram-border)"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
                {/* OLS Fit line */}
                {regression && (
                  <line
                    x1={mapCalX(0)}
                    y1={mapCalY(regression.intercept)}
                    x2={mapCalX(analyte.maxConcM)}
                    y2={mapCalY(regression.slope * analyte.maxConcM + regression.intercept)}
                    stroke="var(--diagram-blue)"
                    strokeWidth="2"
                  />
                )}
                {/* Logged points */}
                {calibrationPoints.map((pt) => (
                  <circle
                    key={pt.id}
                    cx={mapCalX(pt.concM)}
                    cy={mapCalY(pt.absorbance)}
                    r="4"
                    fill="var(--diagram-blue)"
                    stroke="var(--diagram-surface)"
                    strokeWidth="1.5"
                  />
                ))}
                {/* Live probe dot */}
                <circle
                  cx={mapCalX(concentrationM)}
                  cy={mapCalY(absorbance)}
                  r="4.5"
                  fill={beamHex}
                  stroke="var(--diagram-ink)"
                  strokeWidth="1.5"
                />
              </svg>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 pl-6 text-center text-[10px] font-medium text-slate-600 dark:text-slate-400">
                  <KatexInline tex={`c\\;(\\mathrm{${analyte.concUnit}})`} /> ·{' '}
                  {regression ? (
                    <KatexInline tex={`R^2 = ${regression.r2.toFixed(4)}`} />
                  ) : (
                    'Click Log Point to fit'
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Fixed-Height Quantitative Readout Box */}
      <div className="mt-6 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Selected Wavelength</p>
            <p className="mt-1 font-mono text-xl font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
              {wavelengthNm} nm
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              <KatexInline tex={`\\lambda_{\\max} = ${analyte.lambdaMaxNm}\\;\\text{nm}`} />
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Molar Absorptivity</p>
            <p className="mt-1 font-mono text-xl font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
              {eps >= 100 ? eps.toFixed(0) : eps.toFixed(2)}
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              <KatexInline tex="\varepsilon(\lambda)\;(\text{L}\cdot\text{mol}^{-1}\cdot\text{cm}^{-1})" />
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Absorbance</p>
            <p className="mt-1 font-mono text-xl font-semibold text-blue-700 dark:text-blue-400 tabular-nums">
              {absorbance.toFixed(3)}
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {rawAbsorbance > 3.0 ? 'Detector near saturation (> 3.0)' : <KatexInline tex="A = -\log_{10}(I/I_0)" />}
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Transmittance</p>
            <p className="mt-1 font-mono text-xl font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums">
              {transmittancePct.toFixed(2)}%
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              <KatexInline tex="\%T = 100 \times 10^{-A}" />
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
