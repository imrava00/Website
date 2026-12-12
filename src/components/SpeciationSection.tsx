import { useMemo, useRef, useState } from 'react';
import { ToolChapterKicker } from './ToolChapterKicker';
import { RotateCcw } from 'lucide-react';
import { KatexInline, KatexProse } from './KatexInline';

interface AcidSystemPreset {
  id: string;
  shortName: string;
  fullName: string;
  formulaTex: string;
  pkas: number[];
  speciesTex: string[];
  defaultPh: number;
  note: string;
}

const SPECIES_COLORS = [
  'var(--diagram-blue)',
  '#14b8a6',
  'var(--diagram-amber)',
  'var(--diagram-rose)',
  'var(--diagram-violet)',
  '#0ea5e9',
  'var(--diagram-emerald)',
];

const ACID_SYSTEMS: AcidSystemPreset[] = [
  {
    id: 'phosphoric',
    shortName: 'Phosphoric',
    fullName: 'Phosphoric Acid',
    formulaTex: '\\mathrm{H_3PO_4}',
    pkas: [2.15, 7.2, 12.35],
    speciesTex: [
      '\\mathrm{H_3PO_4}',
      '\\mathrm{H_2PO_4^-}',
      '\\mathrm{HPO_4^{2-}}',
      '\\mathrm{PO_4^{3-}}',
    ],
    defaultPh: 7.2,
    note: 'Widely separated $\\mathrm{p}K_a$ values make $\\mathrm{H_2PO_4^- / HPO_4^{2-}}$ an ideal physiological buffer near $\\mathrm{pH}\\;7.2$.',
  },
  {
    id: 'carbonate',
    shortName: 'Carbonic',
    fullName: 'Carbonic Acid',
    formulaTex: '\\mathrm{H_2CO_3}',
    pkas: [6.35, 10.33],
    speciesTex: ['\\mathrm{H_2CO_3^*}', '\\mathrm{HCO_3^-}', '\\mathrm{CO_3^{2-}}'],
    defaultPh: 8.1,
    note: 'Governs ocean carbonate chemistry and blood buffering; $\\mathrm{HCO_3^-}$ exceeds $95\\%$ around $\\mathrm{pH}\\;8.3$.',
  },
  {
    id: 'citric',
    shortName: 'Citric',
    fullName: 'Citric Acid',
    formulaTex: '\\mathrm{H_3Cit}',
    pkas: [3.13, 4.76, 6.4],
    speciesTex: ['\\mathrm{H_3Cit}', '\\mathrm{H_2Cit^-}', '\\mathrm{HCit^{2-}}', '\\mathrm{Cit^{3-}}'],
    defaultPh: 4.8,
    note: 'Closely spaced carboxylic $\\mathrm{p}K_a$ steps overlap strongly, creating a broad continuous buffer plateau from $\\mathrm{pH}\\;2.5$ to $7.0$.',
  },
  {
    id: 'glycine',
    shortName: 'Glycine',
    fullName: 'Glycine (Zwitterion)',
    formulaTex: '\\mathrm{H_2Gly^+}',
    pkas: [2.34, 9.6],
    speciesTex: ['\\mathrm{H_2Gly^+}', '\\mathrm{HGly^{\\pm}}', '\\mathrm{Gly^-}'],
    defaultPh: 5.97,
    note: 'Amphoteric amino acid whose neutral zwitterion reaches $99.9\\%$ abundance at the isoelectric point $\\mathrm{pI} = 5.97$.',
  },
  {
    id: 'edta',
    shortName: 'EDTA',
    fullName: 'EDTA (Hexaprotic)',
    formulaTex: '\\mathrm{H_6Y^{2+}}',
    pkas: [0.0, 1.5, 2.0, 2.69, 6.13, 10.37],
    speciesTex: [
      '\\mathrm{H_6Y^{2+}}',
      '\\mathrm{H_5Y^+}',
      '\\mathrm{H_4Y}',
      '\\mathrm{H_3Y^-}',
      '\\mathrm{H_2Y^{2-}}',
      '\\mathrm{HY^{3-}}',
      '\\mathrm{Y^{4-}}',
    ],
    defaultPh: 10.0,
    note: 'Complexometric titrations typically buffer at $\\mathrm{pH}\\;10$ so the fully deprotonated chelating ligand $\\mathrm{Y^{4-}}$ becomes significant.',
  },
  {
    id: 'acetic',
    shortName: 'Acetic',
    fullName: 'Acetic Acid',
    formulaTex: '\\mathrm{CH_3COOH}',
    pkas: [4.76],
    speciesTex: ['\\mathrm{CH_3COOH}', '\\mathrm{CH_3COO^-}'],
    defaultPh: 4.76,
    note: 'Classic monoprotic weak acid with maximum buffer capacity at $\\mathrm{pH} = \\mathrm{p}K_a = 4.76$.',
  },
  {
    id: 'custom',
    shortName: 'Custom',
    fullName: 'Custom Polyprotic Acid',
    formulaTex: '\\mathrm{H}_n\\mathrm{A}',
    pkas: [2.8, 6.5, 10.2],
    speciesTex: ['\\mathrm{H_3A}', '\\mathrm{H_2A^-}', '\\mathrm{HA^{2-}}', '\\mathrm{A^{3-}}'],
    defaultPh: 6.5,
    note: 'Adjust the proton count $n$ and individual $\\mathrm{p}K_a$ sliders below to explore overlapping versus separated equilibria.',
  },
];

function computeAlphas(ph: number, pkas: number[]): number[] {
  const n = pkas.length;
  const logs: number[] = [0];
  let acc = 0;
  for (let k = 1; k <= n; k += 1) {
    acc += ph - pkas[k - 1];
    logs.push(acc);
  }
  const maxLog = Math.max(...logs);
  const weights = logs.map((l) => Math.pow(10, l - maxLog));
  const sum = weights.reduce((a, b) => a + b, 0);
  return weights.map((w) => w / sum);
}

function computeBufferCapacity(ph: number, totalConcM: number, alphas: number[]): number {
  const hPlus = Math.pow(10, -ph);
  const ohMinus = Math.pow(10, ph - 14);
  let kMean = 0;
  let kSqMean = 0;
  for (let k = 0; k < alphas.length; k += 1) {
    kMean += k * alphas[k];
    kSqMean += k * k * alphas[k];
  }
  const varianceK = Math.max(0, kSqMean - kMean * kMean);
  return Math.LN10 * (hPlus + ohMinus + totalConcM * varianceK);
}

function computeBaseEquivalents(ph: number, totalConcM: number, alphas: number[]): number {
  const hPlus = Math.pow(10, -ph);
  const ohMinus = Math.pow(10, ph - 14);
  let kMean = 0;
  for (let k = 0; k < alphas.length; k += 1) {
    kMean += k * alphas[k];
  }
  return kMean + (ohMinus - hPlus) / Math.max(1e-6, totalConcM);
}

export function SpeciationSection() {
  const [systemId, setSystemId] = useState<string>('phosphoric');
  const [ph, setPh] = useState<number>(7.2);
  const [totalConcM, setTotalConcM] = useState<number>(0.1);
  const [plotMode, setPlotMode] = useState<'alpha' | 'log'>('alpha');
  const [customCount, setCustomCount] = useState<number>(3);
  const [customPkas, setCustomPkas] = useState<[number, number, number]>([2.8, 6.5, 10.2]);

  const specSvgRef = useRef<SVGSVGElement | null>(null);
  const bufSvgRef = useRef<SVGSVGElement | null>(null);
  const [draggingPlot, setDraggingPlot] = useState<'spec' | 'buf' | null>(null);

  const basePreset = useMemo(
    () => ACID_SYSTEMS.find((s) => s.id === systemId) ?? ACID_SYSTEMS[0],
    [systemId]
  );

  const activeSystem = useMemo(() => {
    if (systemId !== 'custom') return basePreset;
    const sorted = [...customPkas.slice(0, customCount)].sort((a, b) => a - b);
    const texSets: Record<number, string[]> = {
      1: ['\\mathrm{HA}', '\\mathrm{A^-}'],
      2: ['\\mathrm{H_2A}', '\\mathrm{HA^-}', '\\mathrm{A^{2-}}'],
      3: ['\\mathrm{H_3A}', '\\mathrm{H_2A^-}', '\\mathrm{HA^{2-}}', '\\mathrm{A^{3-}}'],
    };
    return {
      ...basePreset,
      formulaTex: customCount === 1 ? '\\mathrm{HA}' : `\\mathrm{H_${customCount}A}`,
      pkas: sorted,
      speciesTex: texSets[customCount] ?? texSets[3],
    };
  }, [systemId, basePreset, customCount, customPkas]);

  const selectSystem = (sys: AcidSystemPreset) => {
    setSystemId(sys.id);
    setPh(sys.defaultPh);
    if (sys.id === 'custom') {
      setCustomCount(3);
      setCustomPkas([2.8, 6.5, 10.2]);
    }
  };

  const state = useMemo(() => {
    const alphas = computeAlphas(ph, activeSystem.pkas);
    const n = activeSystem.pkas.length;
    let avgProtons = 0;
    let domIdx = 0;
    for (let k = 0; k <= n; k += 1) {
      avgProtons += (n - k) * alphas[k];
      if (alphas[k] > alphas[domIdx]) domIdx = k;
    }
    const beta = computeBufferCapacity(ph, totalConcM, alphas);
    const equivF = computeBaseEquivalents(ph, totalConcM, alphas);
    const amphiproticPh =
      n >= 2 ? 0.5 * (activeSystem.pkas[0] + activeSystem.pkas[1]) : activeSystem.pkas[0];

    return {
      alphas,
      avgProtons,
      domIdx,
      beta,
      equivF,
      amphiproticPh,
    };
  }, [ph, totalConcM, activeSystem]);

  // --- SVG 1: Speciation Alpha or Sillen-Bjerrum Log C ---
  const specChart = useMemo(() => {
    const W = 680;
    const H = 330;
    const padL = 54;
    const padR = 22;
    const padT = 28;
    const padB = 34;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const toX = (p: number) => padL + (p / 14) * plotW;
    const toYAlpha = (a: number) => padT + plotH - a * plotH;
    const toYLog = (logC: number) => {
      const clamped = Math.max(-10, Math.min(0, logC));
      return padT + plotH - ((clamped + 10) / 10) * plotH;
    };

    const steps = 140;
    const seriesCount = activeSystem.pkas.length + 1;
    const paths: string[] = Array.from({ length: seriesCount }, () => '');
    const labelAnchors: Array<{
      idx: number;
      xPct: number;
      yPct: number;
      tex: string;
      color: string;
    }> = [];

    for (let k = 0; k < seriesCount; k += 1) {
      const pts: string[] = [];
      let bestPh = 7;
      let bestAlpha = -1;
      for (let i = 0; i <= steps; i += 1) {
        const pVal = (14 * i) / steps;
        const aList = computeAlphas(pVal, activeSystem.pkas);
        if (aList[k] > bestAlpha) {
          bestAlpha = aList[k];
          bestPh = pVal;
        }
        const y =
          plotMode === 'alpha'
            ? toYAlpha(aList[k])
            : toYLog(Math.log10(Math.max(1e-12, aList[k] * totalConcM)));
        pts.push(`${toX(pVal).toFixed(1)},${y.toFixed(1)}`);
      }
      paths[k] = `M ${pts.join(' L ')}`;

      if (bestAlpha > 0.16) {
        const labelX = Math.max(padL + 34, Math.min(W - padR - 34, toX(bestPh)));
        const rawY =
          plotMode === 'alpha'
            ? toYAlpha(bestAlpha) - 13
            : toYLog(Math.log10(Math.max(1e-12, bestAlpha * totalConcM))) - 13;
        const labelY = Math.max(padT + 14, rawY);
        labelAnchors.push({
          idx: k,
          xPct: (labelX / W) * 100,
          yPct: (labelY / H) * 100,
          tex: `\\alpha_{${k}}\\;(${activeSystem.speciesTex[k]})`,
          color: SPECIES_COLORS[k % SPECIES_COLORS.length],
        });
      }
    }

    const pkaMarkers = activeSystem.pkas
      .map((pka, idx) => ({ pka, idx }))
      .filter((item) => item.pka > 0 && item.pka < 14)
      .map((item, visibleIdx, arr) => {
        const closeToPrev =
          visibleIdx > 0 && Math.abs(item.pka - arr[visibleIdx - 1].pka) < 1.15;
        const yOffset = closeToPrev && visibleIdx % 2 === 1 ? padT - 20 : padT - 11;
        return {
          ...item,
          x: toX(item.pka),
          xPct: (toX(item.pka) / W) * 100,
          yPct: (yOffset / H) * 100,
        };
      });

    const hPlusPath = `M ${toX(0).toFixed(1)},${toYLog(0).toFixed(1)} L ${toX(10).toFixed(1)},${toYLog(-10).toFixed(1)}`;
    const ohMinusPath = `M ${toX(4).toFixed(1)},${toYLog(-10).toFixed(1)} L ${toX(14).toFixed(1)},${toYLog(0).toFixed(1)}`;
    const logCT = Math.log10(totalConcM);

    return {
      W,
      H,
      padL,
      padR,
      padT,
      padB,
      plotW,
      plotH,
      toX,
      toYAlpha,
      toYLog,
      paths,
      labelAnchors,
      pkaMarkers,
      hPlusPath,
      ohMinusPath,
      logCT,
    };
  }, [activeSystem, plotMode, totalConcM]);

  // --- SVG 2: Charge-Balance Titration Curve (pH vs Base Equivalents f) ---
  const titrationChart = useMemo(() => {
    const W = 440;
    const H = 225;
    const padL = 46;
    const padR = 16;
    const padT = 16;
    const padB = 30;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const n = activeSystem.pkas.length;
    const fMax = n + 0.5;

    const toX = (f: number) => padL + (Math.max(0, Math.min(fMax, f)) / fMax) * plotW;
    const toY = (p: number) => padT + plotH - (p / 14) * plotH;

    const pts: string[] = [];
    for (let i = 0; i <= 140; i += 1) {
      const pVal = 0.2 + (13.6 * i) / 140;
      const aList = computeAlphas(pVal, activeSystem.pkas);
      const fVal = computeBaseEquivalents(pVal, totalConcM, aList);
      if (fVal >= 0 && fVal <= fMax) {
        pts.push(`${toX(fVal).toFixed(1)},${toY(pVal).toFixed(1)}`);
      }
    }

    const eqTicks = Array.from({ length: n + 1 }, (_, i) => i);

    return {
      W,
      H,
      padL,
      padR,
      padT,
      padB,
      plotW,
      plotH,
      fMax,
      toX,
      toY,
      pathD: pts.length > 1 ? `M ${pts.join(' L ')}` : '',
      eqTicks,
    };
  }, [activeSystem, totalConcM]);

  // --- SVG 3: Van Slyke Buffer Capacity beta(pH) ---
  const bufferChart = useMemo(() => {
    const W = 440;
    const H = 225;
    const padL = 50;
    const padR = 16;
    const padT = 16;
    const padB = 30;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const samples: Array<{ p: number; b: number }> = [];
    for (let i = 0; i <= 140; i += 1) {
      const pVal = (14 * i) / 140;
      const aList = computeAlphas(pVal, activeSystem.pkas);
      samples.push({ p: pVal, b: computeBufferCapacity(pVal, totalConcM, aList) });
    }
    const maxPeak = Math.max(
      0.06,
      ...samples.filter((s) => s.p >= 1.5 && s.p <= 12.5).map((s) => s.b),
      totalConcM * 0.72
    );
    const yCeiling = maxPeak * 1.25;

    const toX = (p: number) => padL + (p / 14) * plotW;
    const toY = (b: number) => padT + plotH - Math.min(1.0, b / yCeiling) * plotH;

    const linePts = samples.map((s) => `${toX(s.p).toFixed(1)},${toY(s.b).toFixed(1)}`);
    const pathD = `M ${linePts.join(' L ')}`;
    const areaD = `M ${toX(0).toFixed(1)},${(padT + plotH).toFixed(1)} L ${linePts.join(' L ')} L ${toX(14).toFixed(1)},${(padT + plotH).toFixed(1)} Z`;

    const yTicks = [0, yCeiling * 0.4, yCeiling * 0.8];

    return {
      W,
      H,
      padL,
      padR,
      padT,
      padB,
      plotW,
      plotH,
      toX,
      toY,
      yTicks,
      pathD,
      areaD,
    };
  }, [activeSystem, totalConcM]);

  const scrubPhFromSvg = (clientX: number, svg: SVGSVGElement | null, W: number, padL: number, plotW: number) => {
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const xSvg = ((clientX - rect.left) / rect.width) * W;
    const frac = Math.max(0, Math.min(1, (xSvg - padL) / plotW));
    setPh(Number((frac * 14).toFixed(2)));
  };

  return (
    <section
      id="speciation-equilibria"
      className="border-b border-slate-200 bg-white py-10 dark:border-slate-800 dark:bg-slate-950"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="border-b border-slate-200 pb-6 dark:border-slate-800">
          <ToolChapterKicker toolId="speciation-equilibria" />
          <h1 className="mt-1.5 font-serif text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
            Polyprotic Acid–Base Speciation &amp; Bjerrum Diagrams
          </h1>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Explore exact ionization fractions{' '}
            <KatexInline tex="\alpha_k(\mathrm{pH}) = \dfrac{[\mathrm{H}_{n-k}\mathrm{A}]}{C_T}" />,
            logarithmic Sillén-Bjerrum curves with <KatexInline tex="\mathrm{p}K_a" /> system
            crossovers, charge-balance titration equivalents, and Van Slyke buffer capacity{' '}
            <KatexInline tex="\beta(\mathrm{pH})" />.
          </p>
        </div>

        {/* Acid System Selector Dropdown */}
        <div className="mt-6 flex flex-col gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-1 flex-wrap items-center gap-3">
            <label
              htmlFor="spec-system-select"
              className="text-xs font-semibold text-slate-800 whitespace-nowrap dark:text-slate-200"
            >
              Acid–Base System
            </label>
            <select
              id="spec-system-select"
              value={systemId}
              onChange={(e) => {
                const found = ACID_SYSTEMS.find((s) => s.id === e.target.value);
                if (found) selectSystem(found);
              }}
              className="min-w-[240px] rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm font-medium text-slate-900 shadow-xs focus:border-blue-600 focus:outline-none cursor-pointer dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            >
              {ACID_SYSTEMS.map((sys) => (
                <option key={sys.id} value={sys.id}>
                  {sys.fullName} ({sys.pkas.length} pKa{sys.pkas.length > 1 ? 's' : ''})
                </option>
              ))}
            </select>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              <KatexInline tex={activeSystem.formulaTex} />
            </span>
          </div>
          <button
            type="button"
            onClick={() => selectSystem(basePreset)}
            className="inline-flex items-center gap-1.5 self-start sm:self-auto rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 whitespace-nowrap shrink-0 cursor-pointer dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset System
          </button>
        </div>

        {/* Main Split */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Left Controls */}
          <div className="flex flex-col gap-5 rounded-xl border border-slate-200 bg-slate-50 p-6 lg:col-span-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="border-b border-slate-200 pb-3 dark:border-slate-800">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Stepwise Dissociation Constants
              </p>
              <div className="mt-1 text-xs font-medium text-slate-800 tabular-nums dark:text-slate-200">
                <KatexInline
                  tex={`\\mathrm{p}K_a = [${activeSystem.pkas.map((v) => v.toFixed(2)).join(',\\; ')}]`}
                />
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <div className="flex items-baseline justify-between text-xs">
                  <label htmlFor="spec-ph" className="font-medium text-slate-700 dark:text-slate-300">
                    Solution <KatexInline tex="\mathrm{pH}" />
                  </label>
                  <span className="font-mono font-semibold text-blue-700 tabular-nums dark:text-blue-400">
                    <KatexInline tex={`\\mathrm{pH}\\;${ph.toFixed(2)}`} />
                  </span>
                </div>
                <input
                  id="spec-ph"
                  type="range"
                  min={0}
                  max={14}
                  step={0.05}
                  value={ph}
                  onChange={(e) => setPh(Number(e.target.value))}
                  className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-500"
                />
              </div>

              <div>
                <div className="flex items-baseline justify-between text-xs">
                  <label htmlFor="spec-ct" className="font-medium text-slate-700 dark:text-slate-300">
                    Analytical Concentration (<KatexInline tex="C_T" />)
                  </label>
                  <span className="font-mono font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                    {totalConcM.toFixed(2)} <KatexInline tex="\mathrm{M}" />
                  </span>
                </div>
                <input
                  id="spec-ct"
                  type="range"
                  min={0.01}
                  max={0.5}
                  step={0.01}
                  value={totalConcM}
                  onChange={(e) => setTotalConcM(Number(e.target.value))}
                  className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-500"
                />
              </div>
            </div>

            {/* Custom Acid Editor */}
            {systemId === 'custom' && (
              <div className="rounded-lg border border-blue-200 bg-white p-3.5 space-y-3 dark:border-blue-800 dark:bg-slate-950/60">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="spec-proticity-select"
                    className="text-xs font-semibold text-slate-900 dark:text-slate-100"
                  >
                    Proticity (<KatexInline tex="n" />)
                  </label>
                  <select
                    id="spec-proticity-select"
                    value={String(customCount)}
                    onChange={(e) => setCustomCount(Number(e.target.value))}
                    className="rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-800 focus:border-blue-600 focus:outline-none cursor-pointer dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                  >
                    <option value="1">n = 1 (Monoprotic HA)</option>
                    <option value="2">n = 2 (Diprotic H₂A)</option>
                    <option value="3">n = 3 (Triprotic H₃A)</option>
                  </select>
                </div>
                {Array.from({ length: customCount }, (_, idx) => (
                  <div key={idx}>
                    <div className="flex justify-between text-[11px]">
                      <span className="font-medium text-slate-600 dark:text-slate-400">
                        <KatexInline tex={`\\mathrm{p}K_{a${idx + 1}}`} />
                      </span>
                      <span className="font-mono font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                        {customPkas[idx].toFixed(2)}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={0.5}
                      max={13.0}
                      step={0.1}
                      value={customPkas[idx]}
                      onChange={(e) => {
                        const next: [number, number, number] = [...customPkas] as [
                          number,
                          number,
                          number,
                        ];
                        next[idx] = Number(e.target.value);
                        setCustomPkas(next);
                      }}
                      className="mt-1 w-full accent-blue-700 cursor-pointer dark:accent-blue-500"
                    />
                  </div>
                ))}
              </div>
            )}

            {/* Fractional Breakdown */}
            <div className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950/60">
              <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                Fractional Speciation at <KatexInline tex={`\\mathrm{pH}\\;${ph.toFixed(2)}`} />
              </p>
              <div className="mt-3 space-y-2.5">
                {activeSystem.speciesTex.map((tex, idx) => {
                  const alphaVal = state.alphas[idx];
                  const pct = alphaVal * 100;
                  const concMm = alphaVal * totalConcM * 1000;
                  const col = SPECIES_COLORS[idx % SPECIES_COLORS.length];
                  return (
                    <div key={tex} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="inline-flex items-center gap-1.5 font-medium text-slate-800 dark:text-slate-200">
                          <span
                            className="inline-block h-2.5 w-2.5 rounded-xs shrink-0"
                            style={{ backgroundColor: col }}
                          />
                          <KatexInline tex={`\\alpha_{${idx}}`} />
                          <span className="text-slate-400 dark:text-slate-500">·</span>
                          <KatexInline tex={tex} />
                        </span>
                        <span className="font-mono text-slate-700 tabular-nums dark:text-slate-300">
                          {pct.toFixed(1)}% ({concMm.toFixed(1)} mM)
                        </span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-xs bg-slate-100 dark:bg-slate-800">
                        <div
                          className="h-full transition-all"
                          style={{ width: `${Math.max(1, pct)}%`, backgroundColor: col }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
              <p className="mt-3 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                <KatexProse text={activeSystem.note} />
              </p>
            </div>
          </div>

          {/* Right Stage: Main Bjerrum/Alpha Plot + Titration & Buffer Capacity Row */}
          <div className="flex flex-col gap-5 lg:col-span-8">
            {/* Main Interactive Speciation / Bjerrum Diagram */}
            <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {plotMode === 'alpha' ? (
                      <>
                        Fractional Speciation Diagram (<KatexInline tex="\alpha_k\text{ vs. }\mathrm{pH}" />)
                      </>
                    ) : (
                      <>
                        Sillén-Bjerrum Logarithmic Diagram (<KatexInline tex="\log_{10} C_i\text{ vs. }\mathrm{pH}" />)
                      </>
                    )}
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    Click or drag across the plot to sweep <KatexInline tex="\mathrm{pH}" /> · Open
                    dots mark <KatexInline tex="\mathrm{p}K_a" /> system intersections
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <label htmlFor="spec-plotmode-select" className="sr-only">
                    Speciation diagram mode
                  </label>
                  <select
                    id="spec-plotmode-select"
                    aria-label="Speciation diagram mode"
                    value={plotMode}
                    onChange={(e) => setPlotMode(e.target.value as 'alpha' | 'log')}
                    className="rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-800 focus:border-blue-600 focus:outline-none cursor-pointer dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                  >
                    <option value="alpha">Fraction αk vs. pH</option>
                    <option value="log">Sillén–Bjerrum (log₁₀ C)</option>
                  </select>
                </div>
              </div>

              {/* KaTeX Species Color Legend Strip */}
              <div className="mb-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-y border-slate-100 py-2 text-xs dark:border-slate-800">
                {activeSystem.speciesTex.map((tex, idx) => (
                  <span key={tex} className="inline-flex items-center gap-1.5 text-slate-800 dark:text-slate-200">
                    <span
                      className="inline-block h-2.5 w-2.5 rounded-xs shrink-0"
                      style={{ backgroundColor: SPECIES_COLORS[idx % SPECIES_COLORS.length] }}
                    />
                    <KatexInline tex={`\\alpha_{${idx}}\\;(${tex})`} />
                  </span>
                ))}
              </div>

              {/* SVG with exact pixel-aligned KaTeX HTML overlay for curve annotations */}
              <div className="relative pl-6 pb-6">
                {/* Y-axis KaTeX Title */}
                <div className="pointer-events-none absolute left-2 top-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-90 text-xs font-medium text-slate-700 whitespace-nowrap dark:text-slate-300">
                  {plotMode === 'alpha' ? (
                    <>
                      Ionization Fraction <KatexInline tex="\alpha_k" />
                    </>
                  ) : (
                    <KatexInline tex="\log_{10}([\mathrm{Species}] / \mathrm{M})" />
                  )}
                </div>

                {/* X-axis KaTeX Title */}
                <div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 text-xs font-medium text-slate-700 whitespace-nowrap dark:text-slate-300">
                  Solution <KatexInline tex="\mathrm{pH}" />
                </div>

                <div className="relative w-full">
                  <svg
                    ref={specSvgRef}
                    viewBox={`0 0 ${specChart.W} ${specChart.H}`}
                    className="block w-full h-auto select-none cursor-crosshair"
                    onPointerDown={(e) => {
                      e.currentTarget.setPointerCapture(e.pointerId);
                      setDraggingPlot('spec');
                      scrubPhFromSvg(e.clientX, specSvgRef.current, specChart.W, specChart.padL, specChart.plotW);
                    }}
                    onPointerMove={(e) => {
                      if (dragTargetCondition(draggingPlot, 'spec')) {
                        scrubPhFromSvg(e.clientX, specSvgRef.current, specChart.W, specChart.padL, specChart.plotW);
                      }
                    }}
                    onPointerUp={() => setDraggingPlot(null)}
                    role="img"
                    aria-label="Polyprotic acid speciation and Sillén-Bjerrum diagram across pH 0 to 14"
                  >
                    {/* Horizontal grid */}
                    {(plotMode === 'alpha' ? [0, 0.25, 0.5, 0.75, 1.0] : [-10, -8, -6, -4, -2, 0]).map((tick) => {
                      const yPos =
                        plotMode === 'alpha' ? specChart.toYAlpha(tick) : specChart.toYLog(tick);
                      return (
                        <g key={tick}>
                          <line
                            x1={specChart.padL}
                            y1={yPos}
                            x2={specChart.W - specChart.padR}
                            y2={yPos}
                            stroke="var(--diagram-grid)"
                            strokeWidth={1}
                          />
                          <text
                            x={specChart.padL - 8}
                            y={yPos + 4}
                            textAnchor="end"
                            fontSize={11.5}
                            className="fill-slate-600 font-mono dark:fill-slate-400"
                          >
                            {plotMode === 'alpha' ? tick.toFixed(2) : tick}
                          </text>
                        </g>
                      );
                    })}

                    {/* X-axis pH Ticks 0..14 */}
                    {[0, 2, 4, 6, 8, 10, 12, 14].map((pTick) => {
                      const xPos = specChart.toX(pTick);
                      return (
                        <g key={pTick}>
                          <line
                            x1={xPos}
                            y1={specChart.padT}
                            x2={xPos}
                            y2={specChart.H - specChart.padB}
                            stroke="var(--diagram-grid)"
                            strokeWidth={1}
                          />
                          <text
                            x={xPos}
                            y={specChart.H - specChart.padB + 16}
                            textAnchor="middle"
                            fontSize={11.5}
                            className="fill-slate-600 font-mono dark:fill-slate-400"
                          >
                            {pTick}
                          </text>
                        </g>
                      );
                    })}

                    {/* pKa Vertical Lines & System Crossover Dots */}
                    {specChart.pkaMarkers.map(({ pka, idx, x }) => {
                      const sysY =
                        plotMode === 'alpha'
                          ? specChart.toYAlpha(0.5)
                          : specChart.toYLog(specChart.logCT - Math.LN2 / Math.LN10);
                      return (
                        <g key={`${pka}-${idx}`}>
                          <line
                            x1={x}
                            y1={specChart.padT}
                            x2={x}
                            y2={specChart.H - specChart.padB}
                            stroke="var(--diagram-border)"
                            strokeDasharray="3 3"
                            strokeWidth={1.1}
                          />
                          <circle
                            cx={x}
                            cy={sysY}
                            r={3.8}
                            fill="var(--diagram-surface)"
                            stroke="var(--diagram-muted)"
                            strokeWidth={1.5}
                          />
                        </g>
                      );
                    })}

                    {/* Axes */}
                    <line
                      x1={specChart.padL}
                      y1={specChart.padT}
                      x2={specChart.padL}
                      y2={specChart.H - specChart.padB}
                      stroke="var(--diagram-faint)"
                      strokeWidth={1.3}
                    />
                    <line
                      x1={specChart.padL}
                      y1={specChart.H - specChart.padB}
                      x2={specChart.W - specChart.padR}
                      y2={specChart.H - specChart.padB}
                      stroke="var(--diagram-faint)"
                      strokeWidth={1.3}
                    />

                    {/* H+ and OH- lines in Sillen-Bjerrum mode */}
                    {plotMode === 'log' && (
                      <>
                        <path
                          d={specChart.hPlusPath}
                          fill="none"
                          stroke="var(--diagram-muted)"
                          strokeDasharray="4 3"
                          strokeWidth={1.5}
                        />
                        <path
                          d={specChart.ohMinusPath}
                          fill="none"
                          stroke="var(--diagram-muted)"
                          strokeDasharray="4 3"
                          strokeWidth={1.5}
                        />
                      </>
                    )}

                    {/* Species Curves */}
                    {specChart.paths.map((d, idx) => (
                      <path
                        key={idx}
                        d={d}
                        fill="none"
                        stroke={SPECIES_COLORS[idx % SPECIES_COLORS.length]}
                        strokeWidth={2.4}
                      />
                    ))}

                    {/* Active pH Crosshair */}
                    <line
                      x1={specChart.toX(ph)}
                      y1={specChart.padT}
                      x2={specChart.toX(ph)}
                      y2={specChart.H - specChart.padB}
                      stroke="var(--diagram-ink)"
                      strokeWidth={1.6}
                    />
                    {state.alphas.map((a, idx) => {
                      const yPt =
                        plotMode === 'alpha'
                          ? specChart.toYAlpha(a)
                          : specChart.toYLog(Math.log10(Math.max(1e-12, a * totalConcM)));
                      return (
                        <circle
                          key={idx}
                          cx={specChart.toX(ph)}
                          cy={yPt}
                          r={4.2}
                          fill={SPECIES_COLORS[idx % SPECIES_COLORS.length]}
                          stroke="var(--diagram-surface)"
                          strokeWidth={1.4}
                        />
                      );
                    })}
                  </svg>

                  {/* Authentic LaTeX KaTeX Overlay for pKa Markers, Species Curves, and [H+]/[OH-] */}
                  <div className="pointer-events-none absolute inset-0 overflow-hidden">
                    {specChart.pkaMarkers.map(({ idx, xPct, yPct }) => (
                      <span
                        key={`pka-lbl-${idx}`}
                        style={{
                          left: `${xPct}%`,
                          top: `${yPct}%`,
                          transform: 'translate(-50%, -50%)',
                        }}
                        className="absolute text-[10px] font-medium text-slate-600 sm:text-[11px] dark:text-slate-400"
                      >
                        <KatexInline tex={`\\mathrm{p}K_{a${idx + 1}}`} />
                      </span>
                    ))}

                    {specChart.labelAnchors.map((lbl) => (
                      <span
                        key={`sp-lbl-${lbl.idx}`}
                        style={{
                          left: `${lbl.xPct}%`,
                          top: `${lbl.yPct}%`,
                          transform: 'translate(-50%, -50%)',
                          color: lbl.color,
                        }}
                        className="absolute rounded bg-white/85 px-1 py-0.5 text-[10px] font-semibold leading-none sm:text-[11px] dark:bg-slate-900/90"
                      >
                        <KatexInline tex={lbl.tex} />
                      </span>
                    ))}

                    {plotMode === 'log' && (
                      <>
                        <span
                          style={{
                            left: `${(specChart.toX(1.3) / specChart.W) * 100}%`,
                            top: `${(specChart.toYLog(-1.1) / specChart.H) * 100}%`,
                            transform: 'translate(-50%, -50%)',
                          }}
                          className="absolute rounded bg-white/80 px-1 text-[10px] font-semibold text-slate-600 dark:bg-slate-900/85 dark:text-slate-300"
                        >
                          <KatexInline tex="[\mathrm{H^+}]" />
                        </span>
                        <span
                          style={{
                            left: `${(specChart.toX(12.6) / specChart.W) * 100}%`,
                            top: `${(specChart.toYLog(-1.1) / specChart.H) * 100}%`,
                            transform: 'translate(-50%, -50%)',
                          }}
                          className="absolute rounded bg-white/80 px-1 text-[10px] font-semibold text-slate-600 dark:bg-slate-900/85 dark:text-slate-300"
                        >
                          <KatexInline tex="[\mathrm{OH^-}]" />
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Companion Row: Charge-Balance Titration Curve & Van Slyke Buffer Capacity */}
            <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
              {/* Charge-Balance Titration Curve */}
              <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    Charge-Balance Titration Curve
                  </h3>
                  <span className="font-mono text-xs text-blue-700 tabular-nums dark:text-blue-400">
                    <KatexInline tex={`f = ${Math.max(0, state.equivF).toFixed(2)}\\;\\mathrm{eq}`} />
                  </span>
                </div>
                <div className="relative pl-6 pb-5">
                  <div className="pointer-events-none absolute left-2 top-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-90 text-[11px] font-medium text-slate-600 whitespace-nowrap dark:text-slate-400">
                    <KatexInline tex="\mathrm{pH}" />
                  </div>
                  <div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 text-[11px] font-medium text-slate-600 whitespace-nowrap dark:text-slate-400">
                    Base Equivalents <KatexInline tex="f = C_B / C_T" />
                  </div>
                  <svg
                    viewBox={`0 0 ${titrationChart.W} ${titrationChart.H}`}
                    className="block w-full h-auto select-none"
                    role="img"
                    aria-label="Titration curve of pH versus added strong base equivalents"
                  >
                    {[2, 4, 6, 8, 10, 12].map((pTick) => (
                      <g key={pTick}>
                        <line
                          x1={titrationChart.padL}
                          y1={titrationChart.toY(pTick)}
                          x2={titrationChart.W - titrationChart.padR}
                          y2={titrationChart.toY(pTick)}
                          stroke="var(--diagram-grid)"
                          strokeWidth={1}
                        />
                        <text
                          x={titrationChart.padL - 7}
                          y={titrationChart.toY(pTick) + 3.5}
                          textAnchor="end"
                          fontSize={11}
                          className="fill-slate-500 font-mono dark:fill-slate-400"
                        >
                          {pTick}
                        </text>
                      </g>
                    ))}
                    {titrationChart.eqTicks.map((eq) => (
                      <g key={eq}>
                        <line
                          x1={titrationChart.toX(eq)}
                          y1={titrationChart.padT}
                          x2={titrationChart.toX(eq)}
                          y2={titrationChart.H - titrationChart.padB}
                          stroke={eq > 0 ? 'var(--diagram-border)' : 'var(--diagram-faint)'}
                          strokeDasharray={eq > 0 ? '3 3' : undefined}
                          strokeWidth={1}
                        />
                        <text
                          x={titrationChart.toX(eq)}
                          y={titrationChart.H - titrationChart.padB + 15}
                          textAnchor="middle"
                          fontSize={11}
                          className="fill-slate-500 font-mono dark:fill-slate-400"
                        >
                          {eq}
                        </text>
                      </g>
                    ))}
                    <line
                      x1={titrationChart.padL}
                      y1={titrationChart.padT}
                      x2={titrationChart.padL}
                      y2={titrationChart.H - titrationChart.padB}
                      stroke="var(--diagram-faint)"
                      strokeWidth={1.2}
                    />
                    <line
                      x1={titrationChart.padL}
                      y1={titrationChart.H - titrationChart.padB}
                      x2={titrationChart.W - titrationChart.padR}
                      y2={titrationChart.H - titrationChart.padB}
                      stroke="var(--diagram-faint)"
                      strokeWidth={1.2}
                    />
                    {titrationChart.pathD && (
                      <path d={titrationChart.pathD} fill="none" stroke="var(--diagram-blue)" strokeWidth={2.2} />
                    )}
                    {state.equivF >= 0 && state.equivF <= titrationChart.fMax && (
                      <circle
                        cx={titrationChart.toX(state.equivF)}
                        cy={titrationChart.toY(ph)}
                        r={4.5}
                        fill="var(--diagram-blue)"
                        stroke="var(--diagram-surface)"
                        strokeWidth={1.5}
                      />
                    )}
                  </svg>
                </div>
              </div>

              {/* Van Slyke Buffer Capacity */}
              <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    Van Slyke Buffer Capacity (<KatexInline tex="\beta" />)
                  </h3>
                  <span className="font-mono text-xs text-teal-700 tabular-nums dark:text-teal-400">
                    <KatexInline tex={`\\beta = ${state.beta.toFixed(4)}\\;\\mathrm{M}`} />
                  </span>
                </div>
                <div className="relative pl-6 pb-5">
                  <div className="pointer-events-none absolute left-2 top-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-90 text-[11px] font-medium text-slate-600 whitespace-nowrap dark:text-slate-400">
                    <KatexInline tex="\beta\;(\mathrm{M / pH})" />
                  </div>
                  <div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 text-[11px] font-medium text-slate-600 whitespace-nowrap dark:text-slate-400">
                    Solution <KatexInline tex="\mathrm{pH}" /> (Drag to scrub)
                  </div>
                  <svg
                    ref={bufSvgRef}
                    viewBox={`0 0 ${bufferChart.W} ${bufferChart.H}`}
                    className="block w-full h-auto select-none cursor-crosshair"
                    onPointerDown={(e) => {
                      e.currentTarget.setPointerCapture(e.pointerId);
                      setDraggingPlot('buf');
                      scrubPhFromSvg(e.clientX, bufSvgRef.current, bufferChart.W, bufferChart.padL, bufferChart.plotW);
                    }}
                    onPointerMove={(e) => {
                      if (dragTargetCondition(draggingPlot, 'buf')) {
                        scrubPhFromSvg(e.clientX, bufSvgRef.current, bufferChart.W, bufferChart.padL, bufferChart.plotW);
                      }
                    }}
                    onPointerUp={() => setDraggingPlot(null)}
                    role="img"
                    aria-label="Van Slyke buffer capacity curve across pH 0 to 14"
                  >
                    {bufferChart.yTicks.map((tick, idx) => (
                      <g key={idx}>
                        <line
                          x1={bufferChart.padL}
                          y1={bufferChart.toY(tick)}
                          x2={bufferChart.W - bufferChart.padR}
                          y2={bufferChart.toY(tick)}
                          stroke="var(--diagram-grid)"
                          strokeWidth={1}
                        />
                        <text
                          x={bufferChart.padL - 7}
                          y={bufferChart.toY(tick) + 3.5}
                          textAnchor="end"
                          fontSize={11}
                          className="fill-slate-500 font-mono dark:fill-slate-400"
                        >
                          {tick.toFixed(2)}
                        </text>
                      </g>
                    ))}
                    {[0, 2, 4, 6, 8, 10, 12, 14].map((pTick) => (
                      <text
                        key={pTick}
                        x={bufferChart.toX(pTick)}
                        y={bufferChart.H - bufferChart.padB + 15}
                        textAnchor="middle"
                        fontSize={11}
                        className="fill-slate-500 font-mono dark:fill-slate-400"
                      >
                        {pTick}
                      </text>
                    ))}
                    <line
                      x1={bufferChart.padL}
                      y1={bufferChart.padT}
                      x2={bufferChart.padL}
                      y2={bufferChart.H - bufferChart.padB}
                      stroke="var(--diagram-faint)"
                      strokeWidth={1.2}
                    />
                    <line
                      x1={bufferChart.padL}
                      y1={bufferChart.H - bufferChart.padB}
                      x2={bufferChart.W - bufferChart.padR}
                      y2={bufferChart.H - bufferChart.padB}
                      stroke="var(--diagram-faint)"
                      strokeWidth={1.2}
                    />
                    <path d={bufferChart.areaD} fill="#14b8a6" opacity={0.14} />
                    <path d={bufferChart.pathD} fill="none" stroke="#14b8a6" strokeWidth={2.2} />
                    <line
                      x1={bufferChart.toX(ph)}
                      y1={bufferChart.padT}
                      x2={bufferChart.toX(ph)}
                      y2={bufferChart.H - bufferChart.padB}
                      stroke="var(--diagram-ink)"
                      strokeDasharray="3 3"
                      strokeWidth={1.2}
                    />
                    <circle
                      cx={bufferChart.toX(ph)}
                      cy={bufferChart.toY(state.beta)}
                      r={4.5}
                      fill="#14b8a6"
                      stroke="var(--diagram-surface)"
                      strokeWidth={1.5}
                    />
                  </svg>
                </div>
              </div>
            </div>

            {/* 4-Column Quantitative Readout */}
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Dominant Species
                </p>
                <p className="mt-1 font-serif text-lg font-semibold text-slate-900 dark:text-slate-100">
                  <KatexInline tex={activeSystem.speciesTex[state.domIdx]} />
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Bound Protons (<KatexInline tex="\bar{n}_{\mathrm{H}}" />)
                </p>
                <p className="mt-1 font-mono text-xl font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                  {state.avgProtons.toFixed(3)}
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Buffer Index (<KatexInline tex="\beta" />)
                </p>
                <p className="mt-1 font-mono text-xl font-semibold text-teal-700 tabular-nums dark:text-teal-400">
                  {state.beta.toFixed(4)}
                  <span className="ml-1 text-xs font-normal text-slate-500 dark:text-slate-400">M</span>
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {activeSystem.pkas.length >= 2 ? (
                    <>
                      First Amphiprotic <KatexInline tex="\mathrm{pH}" />
                    </>
                  ) : (
                    'Half-Equivalence'
                  )}
                </p>
                <p className="mt-1 font-mono text-xl font-semibold text-blue-700 tabular-nums dark:text-blue-400">
                  <KatexInline tex={`\\mathrm{pH}\\;${state.amphiproticPh.toFixed(2)}`} />
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function dragTargetCondition(current: 'spec' | 'buf' | null, target: 'spec' | 'buf'): boolean {
  return current === target;
}
