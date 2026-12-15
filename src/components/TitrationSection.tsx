import { useEffect, useMemo, useState } from 'react';
import { ToolChapterKicker } from './ToolChapterKicker';
import { Droplets, Pause, Play, RotateCcw } from 'lucide-react';
import { KatexInline, KatexProse } from './KatexInline';
import { TitrationViewer3D } from './TitrationViewer3D';
import { Viewer3DErrorBoundary } from './ErrorBoundary';

type TitrationSystemId = 'hcl-naoh' | 'acetic-naoh' | 'nh3-hcl' | 'malonic-naoh';
type IndicatorId = 'phenolphthalein' | 'bromothymol' | 'methyl-orange' | 'universal';

interface TitrationSystem {
  id: TitrationSystemId;
  labelTex: string;
  analyteName: string;
  analyteFormula: string;
  analyteTex: string;
  titrantName: string;
  titrantFormula: string;
  titrantTex: string;
  equationTex: string;
  pKa1?: number;
  pKa2?: number;
  kind: 'strong-acid' | 'weak-acid' | 'weak-base' | 'diprotic-acid';
}

const TITRATION_SYSTEMS: TitrationSystem[] = [
  {
    id: 'hcl-naoh',
    labelTex: '\\mathrm{HCl} + \\mathrm{NaOH}',
    analyteName: 'Hydrochloric Acid',
    analyteFormula: 'HCl',
    analyteTex: '\\mathrm{HCl}',
    titrantName: 'Sodium Hydroxide',
    titrantFormula: 'NaOH',
    titrantTex: '\\mathrm{NaOH}',
    equationTex: '\\mathrm{HCl} + \\mathrm{NaOH} \\rightarrow \\mathrm{NaCl} + \\mathrm{H_2O}',
    kind: 'strong-acid',
  },
  {
    id: 'acetic-naoh',
    labelTex: '\\mathrm{CH_3COOH} + \\mathrm{NaOH}',
    analyteName: 'Acetic Acid',
    analyteFormula: 'CH₃COOH',
    analyteTex: '\\mathrm{CH_3COOH}',
    titrantName: 'Sodium Hydroxide',
    titrantFormula: 'NaOH',
    titrantTex: '\\mathrm{NaOH}',
    equationTex: '\\mathrm{CH_3COOH} + \\mathrm{OH^-} \\rightleftharpoons \\mathrm{CH_3COO^-} + \\mathrm{H_2O}',
    pKa1: 4.76,
    kind: 'weak-acid',
  },
  {
    id: 'nh3-hcl',
    labelTex: '\\mathrm{NH_3} + \\mathrm{HCl}',
    analyteName: 'Aqueous Ammonia',
    analyteFormula: 'NH₃',
    analyteTex: '\\mathrm{NH_3}',
    titrantName: 'Hydrochloric Acid',
    titrantFormula: 'HCl',
    titrantTex: '\\mathrm{HCl}',
    equationTex: '\\mathrm{NH_3} + \\mathrm{H_3O^+} \\rightleftharpoons \\mathrm{NH_4^+} + \\mathrm{H_2O}',
    pKa1: 9.25, // pKa of conjugate acid NH4+
    kind: 'weak-base',
  },
  {
    id: 'malonic-naoh',
    labelTex: '\\mathrm{H_2A\\;(Malonic)} + \\mathrm{NaOH}',
    analyteName: 'Malonic Acid',
    analyteFormula: 'H₂C₃H₂O₄',
    analyteTex: '\\mathrm{H_2C_3H_2O_4}',
    titrantName: 'Sodium Hydroxide',
    titrantFormula: 'NaOH',
    titrantTex: '\\mathrm{NaOH}',
    equationTex: '\\mathrm{H_2A} \\xrightarrow{\\mathrm{p}K_{a1}=2.85} \\mathrm{HA^-} \\xrightarrow{\\mathrm{p}K_{a2}=5.70} \\mathrm{A^{2-}}',
    pKa1: 2.85,
    pKa2: 5.7,
    kind: 'diprotic-acid',
  },
];

interface IndicatorSpec {
  id: IndicatorId;
  name: string;
  rangeMin: number;
  rangeMax: number;
  rangeTex: string;
  bandColor: string;
}

const INDICATORS: IndicatorSpec[] = [
  {
    id: 'phenolphthalein',
    name: 'Phenolphthalein',
    rangeMin: 8.2,
    rangeMax: 10.0,
    rangeTex: '8.2\\text{–}10.0\\;(\\text{Colorless} \\rightarrow \\text{Pink})',
    bandColor: '#ec4899',
  },
  {
    id: 'bromothymol',
    name: 'Bromothymol Blue',
    rangeMin: 6.0,
    rangeMax: 7.6,
    rangeTex: '6.0\\text{–}7.6\\;(\\text{Yellow} \\rightarrow \\text{Blue})',
    bandColor: '#10b981',
  },
  {
    id: 'methyl-orange',
    name: 'Methyl Orange',
    rangeMin: 3.1,
    rangeMax: 4.4,
    rangeTex: '3.1\\text{–}4.4\\;(\\text{Red} \\rightarrow \\text{Yellow})',
    bandColor: '#f59e0b',
  },
  {
    id: 'universal',
    name: 'Universal Indicator',
    rangeMin: 1.0,
    rangeMax: 13.0,
    rangeTex: '1.0\\text{–}13.0\\;(\\text{Full Spectrum})',
    bandColor: '#3b82f6',
  },
];

const KW = 1.0e-14;

// Exact charge-balance solver via bisection over pH in [0, 14]
function solveExactPh(
  system: TitrationSystem,
  ca: number,
  vaMl: number,
  cb: number,
  vbMl: number
): number {
  const vTot = Math.max(0.1, vaMl + vbMl);
  const caDil = (ca * vaMl) / vTot;
  const cbDil = (cb * vbMl) / vTot;

  const ka1 = system.pKa1 !== undefined ? Math.pow(10, -system.pKa1) : 1;
  const ka2 = system.pKa2 !== undefined ? Math.pow(10, -system.pKa2) : 0;

  const residual = (ph: number): number => {
    const h = Math.pow(10, -ph);
    const oh = KW / h;
    if (system.kind === 'strong-acid') {
      return h + cbDil - oh - caDil;
    }
    if (system.kind === 'weak-acid') {
      return h + cbDil - oh - caDil * (ka1 / (h + ka1));
    }
    if (system.kind === 'weak-base') {
      // NH4+ + H+ = OH- + Cl-
      return h + caDil * (h / (h + ka1)) - oh - cbDil;
    }
    // diprotic weak acid
    const denom = h * h + ka1 * h + ka1 * ka2;
    const negCharge = caDil * ((ka1 * h + 2 * ka1 * ka2) / denom);
    return h + cbDil - oh - negCharge;
  };

  let low = 0.0;
  let high = 14.0;
  for (let i = 0; i < 54; i += 1) {
    const mid = (low + high) * 0.5;
    if (residual(mid) > 0) {
      low = mid;
    } else {
      high = mid;
    }
  }
  return (low + high) * 0.5;
}

function lerpRgb(c1: [number, number, number], c2: [number, number, number], t: number): string {
  const u = Math.max(0, Math.min(1, t));
  const r = Math.round(c1[0] + (c2[0] - c1[0]) * u);
  const g = Math.round(c1[1] + (c2[1] - c1[1]) * u);
  const b = Math.round(c1[2] + (c2[2] - c1[2]) * u);
  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
}

function getIndicatorAppearance(
  indicatorId: IndicatorId,
  ph: number
): { hex: string; opacity: number; colorName: string } {
  if (indicatorId === 'phenolphthalein') {
    const t = Math.max(0, Math.min(1, (ph - 8.2) / 1.8));
    if (t <= 0.02) {
      return { hex: '#e0f2fe', opacity: 0.22, colorName: 'Colorless' };
    }
    const hex = lerpRgb([244, 210, 232], [219, 39, 119], t);
    return {
      hex,
      opacity: 0.25 + t * 0.45,
      colorName: t < 0.35 ? 'Faint Pink (Endpoint)' : 'Deep Magenta-Pink',
    };
  }

  if (indicatorId === 'bromothymol') {
    if (ph < 6.0) return { hex: '#eab308', opacity: 0.62, colorName: 'Yellow' };
    if (ph > 7.6) return { hex: '#2563eb', opacity: 0.66, colorName: 'Blue' };
    const t = (ph - 6.0) / 1.6;
    const hex =
      t < 0.5
        ? lerpRgb([234, 179, 8], [16, 185, 129], t * 2)
        : lerpRgb([16, 185, 129], [37, 99, 235], (t - 0.5) * 2);
    return {
      hex,
      opacity: 0.64,
      colorName: t < 0.35 ? 'Yellow-Green' : t > 0.65 ? 'Teal-Blue' : 'Emerald Green',
    };
  }

  if (indicatorId === 'methyl-orange') {
    const t = Math.max(0, Math.min(1, (ph - 3.1) / 1.3));
    const hex =
      t < 0.5
        ? lerpRgb([220, 38, 38], [249, 115, 22], t * 2)
        : lerpRgb([249, 115, 22], [250, 204, 21], (t - 0.5) * 2);
    return {
      hex,
      opacity: 0.64,
      colorName: t < 0.25 ? 'Red' : t > 0.75 ? 'Yellow' : 'Amber-Orange',
    };
  }

  // Universal indicator spectrum pH 1..13
  const stops: Array<{ ph: number; rgb: [number, number, number]; label: string }> = [
    { ph: 1, rgb: [220, 38, 38], label: 'Crimson Red' },
    { ph: 3.5, rgb: [249, 115, 22], label: 'Orange' },
    { ph: 5.5, rgb: [234, 179, 8], label: 'Yellow' },
    { ph: 7.0, rgb: [16, 185, 129], label: 'Neutral Green' },
    { ph: 9.0, rgb: [6, 182, 212], label: 'Teal' },
    { ph: 11.0, rgb: [59, 130, 246], label: 'Blue' },
    { ph: 13.0, rgb: [124, 58, 237], label: 'Violet' },
  ];
  const clampedPh = Math.max(1, Math.min(13, ph));
  for (let i = 0; i < stops.length - 1; i += 1) {
    const a = stops[i];
    const b = stops[i + 1];
    if (clampedPh >= a.ph && clampedPh <= b.ph) {
      const t = (clampedPh - a.ph) / (b.ph - a.ph);
      return {
        hex: lerpRgb(a.rgb, b.rgb, t),
        opacity: 0.66,
        colorName: t < 0.5 ? a.label : b.label,
      };
    }
  }
  return { hex: '#7c3aed', opacity: 0.66, colorName: 'Violet' };
}

export function TitrationSection() {
  const [systemId, setSystemId] = useState<TitrationSystemId>('acetic-naoh');
  const [indicatorId, setIndicatorId] = useState<IndicatorId>('phenolphthalein');
  const [analyteConc, setAnalyteConc] = useState<number>(0.1); // M
  const [titrantConc, setTitrantConc] = useState<number>(0.1); // M
  const [analyteVolMl] = useState<number>(25.0); // mL
  const [addedVolumeMl, setAddedVolumeMl] = useState<number>(0.0);
  const [autoTitrate, setAutoTitrate] = useState<boolean>(false);
  const [dropTriggerCount, setDropTriggerCount] = useState<number>(0);

  const system = TITRATION_SYSTEMS.find((s) => s.id === systemId) ?? TITRATION_SYSTEMS[0];
  const indicator = INDICATORS.find((ind) => ind.id === indicatorId) ?? INDICATORS[0];

  const eqVol1 = (analyteConc * analyteVolMl) / titrantConc;
  const eqVol2 = system.kind === 'diprotic-acid' ? eqVol1 * 2 : null;

  const currentPh = useMemo(
    () => solveExactPh(system, analyteConc, analyteVolMl, titrantConc, addedVolumeMl),
    [system, analyteConc, analyteVolMl, titrantConc, addedVolumeMl]
  );

  const eqPh1 = useMemo(
    () => solveExactPh(system, analyteConc, analyteVolMl, titrantConc, eqVol1),
    [system, analyteConc, analyteVolMl, titrantConc, eqVol1]
  );

  const appearance = useMemo(
    () => getIndicatorAppearance(indicatorId, currentPh),
    [indicatorId, currentPh]
  );

  // Auto-titrate loop: drips faster far from equivalence, slows to single-drop precision near equivalence
  useEffect(() => {
    if (!autoTitrate) return;
    const timer = window.setInterval(() => {
      setAddedVolumeMl((prev) => {
        if (prev >= 50) {
          setAutoTitrate(false);
          return 50;
        }
        const distToEq1 = Math.abs(prev - eqVol1);
        const distToEq2 = eqVol2 !== null ? Math.abs(prev - eqVol2) : 999;
        const nearEq = Math.min(distToEq1, distToEq2) < 2.2;
        const step = nearEq ? 0.1 : 0.4;
        const next = Math.min(50, Number((prev + step).toFixed(2)));
        if (next >= 50) {
          setAutoTitrate(false);
        }
        return next;
      });
    }, 120);
    return () => window.clearInterval(timer);
  }, [autoTitrate, eqVol1, eqVol2]);

  const dispenseVolume = (deltaMl: number) => {
    setAutoTitrate(false);
    setAddedVolumeMl((prev) => Math.min(50, Math.max(0, Number((prev + deltaMl).toFixed(2)))));
    setDropTriggerCount((c) => c + 1);
  };

  const handleReset = () => {
    setAutoTitrate(false);
    setAddedVolumeMl(0);
  };

  // Precompute titration curve polyline up to 50.0 mL
  const curveData = useMemo(() => {
    const plotLeft = 44;
    const plotRight = 564;
    const plotTop = 16;
    const plotBottom = 164;
    const w = plotRight - plotLeft;
    const h = plotBottom - plotTop;

    const toX = (v: number) => plotLeft + (v / 50) * w;
    const toY = (ph: number) => plotBottom - (ph / 14) * h;

    const fullPts: string[] = [];
    const activePts: string[] = [];
    const samples = 125;
    for (let i = 0; i <= samples; i += 1) {
      const v = (i / samples) * 50;
      const ph = solveExactPh(system, analyteConc, analyteVolMl, titrantConc, v);
      const x = toX(v).toFixed(1);
      const y = toY(ph).toFixed(1);
      fullPts.push(`${x},${y}`);
      if (v <= addedVolumeMl + 0.01) {
        activePts.push(`${x},${y}`);
      }
    }
    if (addedVolumeMl > 0) {
      activePts.push(`${toX(addedVolumeMl).toFixed(1)},${toY(currentPh).toFixed(1)}`);
    }

    return {
      plotLeft,
      plotRight,
      plotTop,
      plotBottom,
      toX,
      toY,
      fullPolyline: fullPts.join(' '),
      activePolyline: activePts.join(' '),
    };
  }, [system, analyteConc, analyteVolMl, titrantConc, addedVolumeMl, currentPh]);

  // Qualitative chemical regime label
  const regimeLabel = useMemo(() => {
    if (addedVolumeMl < 0.05) return `Initial $${system.analyteTex}$ Solution`;
    if (Math.abs(addedVolumeMl - eqVol1) < 0.15) return 'First Equivalence Point';
    if (eqVol2 !== null && Math.abs(addedVolumeMl - eqVol2) < 0.15) {
      return 'Second Equivalence Point';
    }
    if (system.kind === 'weak-acid' || system.kind === 'weak-base') {
      if (addedVolumeMl < eqVol1) {
        if (Math.abs(addedVolumeMl - eqVol1 * 0.5) < 0.35) {
          return 'Half-Equivalence ($\\mathrm{pH} = \\mathrm{p}K_a$)';
        }
        return 'Buffer Region';
      }
      return `Excess $${system.titrantTex}$`;
    }
    if (system.kind === 'diprotic-acid') {
      if (addedVolumeMl < eqVol1) return 'Buffer Region 1 ($\\mathrm{H_2A} / \\mathrm{HA^-}$)';
      if (eqVol2 !== null && addedVolumeMl < eqVol2) return 'Buffer Region 2 ($\\mathrm{HA^-} / \\mathrm{A^{2-}}$)';
      return `Excess $${system.titrantTex}$`;
    }
    return addedVolumeMl < eqVol1 ? `Excess $${system.analyteTex}$` : `Excess $${system.titrantTex}$`;
  }, [addedVolumeMl, eqVol1, eqVol2, system]);

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="border-b border-slate-200 pb-6 dark:border-slate-800">
        <ToolChapterKicker toolId="titration" />
        <h1 className="mt-1.5 font-serif text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-100 sm:text-4xl">
          Acid-Base Titration
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          Dispense titrant from a graduated 50 mL burette into a stirred analyte flask with live
          digital <KatexInline tex="\mathrm{pH}" /> monitoring, exact charge-balance equilibrium curves, and authentic indicator
          color transitions.
        </p>
      </div>

      {/* Main Two-Zone Workbench */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Left Controls */}
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 lg:col-span-4">
          <div>
            <label htmlFor="tit-system-select" className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
              Titration System (25.0 mL Analyte)
            </label>
            <select
              id="tit-system-select"
              value={systemId}
              onChange={(e) => {
                setSystemId(e.target.value as TitrationSystemId);
                handleReset();
              }}
              className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm font-medium text-slate-900 shadow-xs focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 cursor-pointer"
            >
              {TITRATION_SYSTEMS.map((sys) => (
                <option key={sys.id} value={sys.id}>
                  {sys.analyteFormula} + {sys.titrantFormula} ({sys.analyteName})
                </option>
              ))}
            </select>
            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
              <KatexInline tex={system.equationTex} />
            </p>
          </div>

          <div className="border-t border-slate-100 pt-4 dark:border-slate-800">
            <label htmlFor="tit-indicator-select" className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
              Colorimetric Indicator
            </label>
            <select
              id="tit-indicator-select"
              value={indicatorId}
              onChange={(e) => setIndicatorId(e.target.value as IndicatorId)}
              className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm font-medium text-slate-900 shadow-xs focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 cursor-pointer"
            >
              {INDICATORS.map((ind) => (
                <option key={ind.id} value={ind.id}>
                  {ind.name} (pH {ind.rangeMin.toFixed(1)}–{ind.rangeMax.toFixed(1)})
                </option>
              ))}
            </select>
            <p className="mt-1.5 text-[11px] text-slate-500 dark:text-slate-400">
              Transition <KatexInline tex="\mathrm{pH}" /> <KatexInline tex={indicator.rangeTex} />
            </p>
          </div>

          <div className="space-y-3 border-t border-slate-100 pt-4 dark:border-slate-800">
            <div>
              <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
                <label htmlFor="tit-ca">
                  Analyte Molarity (<KatexInline tex={system.analyteTex} />)
                </label>
                <span className="font-mono text-blue-700 dark:text-blue-400 tabular-nums">
                  {analyteConc.toFixed(2)} M
                </span>
              </div>
              <input
                id="tit-ca"
                type="range"
                min={0.05}
                max={0.18}
                step={0.01}
                value={analyteConc}
                onChange={(e) => setAnalyteConc(Number(e.target.value))}
                className="mt-1.5 w-full accent-blue-700 dark:accent-blue-400"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
                <label htmlFor="tit-cb">
                  Titrant Molarity (<KatexInline tex={system.titrantTex} />)
                </label>
                <span className="font-mono text-blue-700 dark:text-blue-400 tabular-nums">
                  {titrantConc.toFixed(2)} M
                </span>
              </div>
              <input
                id="tit-cb"
                type="range"
                min={0.05}
                max={0.2}
                step={0.01}
                value={titrantConc}
                onChange={(e) => setTitrantConc(Number(e.target.value))}
                className="mt-1.5 w-full accent-blue-700 dark:accent-blue-400"
              />
            </div>
          </div>

          <div className="border-t border-slate-100 pt-4 dark:border-slate-800">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
              <label htmlFor="tit-vol">Burette Volume Added</label>
              <span className="font-mono text-blue-700 dark:text-blue-400 tabular-nums">
                {addedVolumeMl.toFixed(2)} / 50.00 mL
              </span>
            </div>
            <input
              id="tit-vol"
              type="range"
              min={0}
              max={50}
              step={0.05}
              value={addedVolumeMl}
              onChange={(e) => {
                setAutoTitrate(false);
                setAddedVolumeMl(Number(e.target.value));
              }}
              className="mt-2 w-full accent-blue-700 dark:accent-blue-400"
            />
            <div className="mt-2.5 grid grid-cols-3 gap-1.5">
              <button
                type="button"
                disabled={addedVolumeMl >= 50}
                onClick={() => dispenseVolume(0.05)}
                className="inline-flex items-center justify-center gap-1 rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Droplets className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                +0.05 mL
              </button>
              <button
                type="button"
                disabled={addedVolumeMl >= 50}
                onClick={() => dispenseVolume(0.5)}
                className="rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 whitespace-nowrap shrink-0 cursor-pointer"
              >
                +0.50 mL
              </button>
              <button
                type="button"
                disabled={addedVolumeMl >= 50}
                onClick={() => dispenseVolume(1.0)}
                className="rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 whitespace-nowrap shrink-0 cursor-pointer"
              >
                +1.00 mL
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4 dark:border-slate-800">
            <button
              type="button"
              onClick={() => {
                if (addedVolumeMl >= 50) setAddedVolumeMl(0);
                setAutoTitrate((v) => !v);
              }}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-blue-700 px-3 py-2 text-xs font-semibold text-white hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {autoTitrate ? (
                <>
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  Stop Stopcock
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  Auto-Titrate
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset Flask
            </button>
          </div>
        </div>

        {/* Right 3D Apparatus + Live Titration Curve */}
        <div className="space-y-5 lg:col-span-8">
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                3D Burette Stand, Magnetic Stirrer &amp; Digital <KatexInline tex="\mathrm{pH}" />{' '}
                Meter
              </span>
              <span className="font-mono text-xs text-slate-600 dark:text-slate-400 tabular-nums">
                {appearance.colorName} · <KatexInline tex={`\\mathrm{pH}\\;${currentPh.toFixed(2)}`} />
              </span>
            </div>

            <Viewer3DErrorBoundary viewerName="3D titration burette viewer">
              <TitrationViewer3D
                addedVolumeMl={addedVolumeMl}
                analyteVolumeMl={analyteVolMl}
                currentPh={currentPh}
                indicatorHex={appearance.hex}
                indicatorOpacity={appearance.opacity}
                isDripping={autoTitrate}
                dropTriggerCount={dropTriggerCount}
              />
            </Viewer3DErrorBoundary>
          </div>

          {/* Live pH vs. Volume Titration Curve */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2.5 dark:border-slate-800">
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                Real-Time Titration Curve (<KatexInline tex="\mathrm{pH}" /> vs.{' '}
                <KatexInline tex={system.titrantTex} /> Added)
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                <KatexProse text={regimeLabel} />
              </span>
            </div>

            <div className="relative mt-3 pl-7 pb-6">
              <div className="pointer-events-none absolute left-1 top-1/2 -translate-y-1/2 -rotate-90 text-[11px] font-medium text-slate-600 dark:text-slate-400 whitespace-nowrap">
                <KatexInline tex="\mathrm{pH}" />
              </div>
              <svg
                viewBox="0 0 580 192"
                className="h-auto w-full"
                role="img"
                aria-label="Titration pH curve showing equivalence point and indicator transition band"
              >
                {/* Indicator Transition Band */}
                {indicatorId !== 'universal' && (
                  <rect
                    x={curveData.plotLeft}
                    y={curveData.toY(indicator.rangeMax)}
                    width={curveData.plotRight - curveData.plotLeft}
                    height={
                      curveData.toY(indicator.rangeMin) - curveData.toY(indicator.rangeMax)
                    }
                    fill={indicator.bandColor}
                    fillOpacity={0.14}
                  />
                )}

                {/* Grid Lines (pH 0, 7, 14) */}
                {[0, 7, 14].map((phTick) => {
                  const y = curveData.toY(phTick);
                  return (
                    <g key={phTick}>
                      <line
                        x1={curveData.plotLeft}
                        y1={y}
                        x2={curveData.plotRight}
                        y2={y}
                        stroke={phTick === 7 ? 'var(--diagram-faint)' : 'var(--diagram-grid)'}
                        strokeDasharray={phTick === 7 ? '4 4' : undefined}
                        strokeWidth={1}
                      />
                      <text
                        x={curveData.plotLeft - 8}
                        y={y + 3.5}
                        textAnchor="end"
                        fill="var(--diagram-muted)"
                        fontSize="10"
                      >
                        {phTick}
                      </text>
                    </g>
                  );
                })}

                {/* X-axis Volume Ticks (0..50 mL) */}
                {[0, 10, 20, 30, 40, 50].map((vTick) => {
                  const x = curveData.toX(vTick);
                  return (
                    <g key={vTick}>
                      <line
                        x1={x}
                        y1={curveData.plotTop}
                        x2={x}
                        y2={curveData.plotBottom}
                        stroke="var(--diagram-grid)"
                        strokeWidth={1}
                      />
                      <text
                        x={x}
                        y={curveData.plotBottom + 16}
                        textAnchor="middle"
                        fill="var(--diagram-muted)"
                        fontSize="10"
                      >
                        {vTick} mL
                      </text>
                    </g>
                  );
                })}

                {/* Axes Frame */}
                <line
                  x1={curveData.plotLeft}
                  y1={curveData.plotTop}
                  x2={curveData.plotLeft}
                  y2={curveData.plotBottom}
                  stroke="var(--diagram-faint)"
                  strokeWidth={1.2}
                />
                <line
                  x1={curveData.plotLeft}
                  y1={curveData.plotBottom}
                  x2={curveData.plotRight}
                  y2={curveData.plotBottom}
                  stroke="var(--diagram-faint)"
                  strokeWidth={1.2}
                />

                {/* Full Reference Curve (faint dashed) */}
                <polyline
                  points={curveData.fullPolyline}
                  fill="none"
                  stroke="var(--diagram-border)"
                  strokeDasharray="4 3"
                  strokeWidth={1.6}
                />

                {/* Active Swept Titration Curve */}
                {curveData.activePolyline && (
                  <polyline
                    points={curveData.activePolyline}
                    fill="none"
                    stroke="var(--diagram-blue)"
                    strokeWidth={2.5}
                    strokeLinecap="round"
                  />
                )}

                {/* Equivalence Volume Vertical Reference(s) */}
                {eqVol1 <= 50 && (
                  <line
                    x1={curveData.toX(eqVol1)}
                    y1={curveData.plotTop}
                    x2={curveData.toX(eqVol1)}
                    y2={curveData.plotBottom}
                    stroke="var(--diagram-emerald)"
                    strokeDasharray="3 3"
                    strokeWidth={1.2}
                  />
                )}
                {eqVol2 !== null && eqVol2 <= 50 && (
                  <line
                    x1={curveData.toX(eqVol2)}
                    y1={curveData.plotTop}
                    x2={curveData.toX(eqVol2)}
                    y2={curveData.plotBottom}
                    stroke="var(--diagram-emerald)"
                    strokeDasharray="3 3"
                    strokeWidth={1.2}
                  />
                )}

                {/* Current Operating Marker */}
                <circle
                  cx={curveData.toX(addedVolumeMl)}
                  cy={curveData.toY(currentPh)}
                  r={5.5}
                  fill="var(--diagram-blue)"
                  stroke="var(--diagram-surface)"
                  strokeWidth={2}
                />
              </svg>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 pl-7 text-center text-[11px] font-medium text-slate-600 dark:text-slate-400">
                <KatexInline tex="V_b\;(\mathrm{mL})" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Fixed-Height Quantitative Readout Box */}
      <div className="mt-6 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Live Flask <KatexInline tex="\mathrm{pH}" />
            </p>
            <p className="mt-1 font-mono text-xl font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
              {currentPh.toFixed(2)}
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              <KatexInline tex="\mathrm{pH} = -\log_{10}[\mathrm{H_3O^+}]" />
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Equivalence Volume</p>
            <p className="mt-1 font-mono text-xl font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
              {eqVol2 !== null
                ? `${eqVol1.toFixed(1)} / ${eqVol2.toFixed(1)} mL`
                : `${eqVol1.toFixed(2)} mL`}
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              <KatexInline tex="V_{\mathrm{eq}} = \dfrac{C_a V_a}{C_b}" />
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Equivalence <KatexInline tex="\mathrm{pH}" />
            </p>
            <p className="mt-1 font-mono text-xl font-semibold text-blue-700 dark:text-blue-400 tabular-nums">
              {eqPh1.toFixed(2)}
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {system.pKa1 !== undefined ? (
                <KatexInline
                  tex={
                    system.pKa2 !== undefined
                      ? `\\mathrm{p}K_{a1}=${system.pKa1.toFixed(2)},\\;\\mathrm{p}K_{a2}=${system.pKa2.toFixed(2)}`
                      : `\\mathrm{p}K_a = ${system.pKa1.toFixed(2)}`
                  }
                />
              ) : (
                'Complete neutralization'
              )}
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Total Flask Volume</p>
            <p className="mt-1 font-mono text-xl font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
              {(analyteVolMl + addedVolumeMl).toFixed(2)} mL
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              <KatexInline tex="V_{\mathrm{tot}} = V_a + V_b" />
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
