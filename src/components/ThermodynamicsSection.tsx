import { useMemo, useRef, useState } from 'react';
import { ToolChapterKicker } from './ToolChapterKicker';
import { RotateCcw } from 'lucide-react';
import { KatexInline, KatexProse } from './KatexInline';
import { LatexSelect } from './LatexSelect';

interface ThermoPreset {
  id: string;
  title: string;
  reactantsTex: string;
  productsTex: string;
  deltaHKj: number;
  deltaSJ: number;
  deltaCpJ: number;
  deltaNGas: number;
  defaultTempK: number;
  note: string;
}

const THERMO_PRESETS: ThermoPreset[] = [
  {
    id: 'haber',
    title: 'Haber-Bosch',
    reactantsTex: '\\mathrm{N_2(g) + 3H_2(g)}',
    productsTex: '\\mathrm{2NH_3(g)}',
    deltaHKj: -92.2,
    deltaSJ: -198.8,
    deltaCpJ: -22.5,
    deltaNGas: -2,
    defaultTempK: 420,
    note: 'Exothermic with $\\Delta n_{\\mathrm{gas}} = -2$; low temperatures favor yield thermodynamically, while high pressure lowers $Q_p \\propto P^{-2}$.',
  },
  {
    id: 'calcination',
    title: 'Limestone Calcination',
    reactantsTex: '\\mathrm{CaCO_3(s)}',
    productsTex: '\\mathrm{CaO(s) + CO_2(g)}',
    deltaHKj: 178.3,
    deltaSJ: 160.4,
    deltaCpJ: 9.2,
    deltaNGas: 1,
    defaultTempK: 1180,
    note: 'Endothermic decomposition ($\\Delta n_{\\mathrm{gas}} = +1$) driven by gas evolution; becomes spontaneous only above $T^* \\approx 1112\\text{ K}$.',
  },
  {
    id: 'boudouard',
    title: 'Boudouard Equilibrium',
    reactantsTex: '\\mathrm{C(s) + CO_2(g)}',
    productsTex: '\\mathrm{2CO(g)}',
    deltaHKj: 172.5,
    deltaSJ: 175.9,
    deltaCpJ: 11.4,
    deltaNGas: 1,
    defaultTempK: 1050,
    note: 'Governs $\\mathrm{CO/CO_2}$ partitioning in metallurgical reduction; high temperature and low pressure shift equilibrium toward $\\mathrm{CO}$.',
  },
  {
    id: 'ozone',
    title: 'Ozone Decomposition',
    reactantsTex: '\\mathrm{2O_3(g)}',
    productsTex: '\\mathrm{3O_2(g)}',
    deltaHKj: -284.6,
    deltaSJ: 137.4,
    deltaCpJ: 8.6,
    deltaNGas: 1,
    defaultTempK: 298,
    note: 'Both enthalpically and entropically favorable ($\\Delta_r H^\\circ < 0,\\; \\Delta_r S^\\circ > 0$), giving $\\Delta_r G^\\circ < 0$ at all temperatures.',
  },
  {
    id: 'hydration',
    title: 'Ethene Hydration',
    reactantsTex: '\\mathrm{C_2H_4(g) + H_2O(g)}',
    productsTex: '\\mathrm{C_2H_5OH(g)}',
    deltaHKj: -45.5,
    deltaSJ: -126.0,
    deltaCpJ: -12.0,
    deltaNGas: -1,
    defaultTempK: 340,
    note: 'Exothermic vapor-phase addition ($\\Delta n_{\\mathrm{gas}} = -1$); heating sharply drops $K_{\\mathrm{eq}}$, requiring elevated pressure in industry.',
  },
];

const R_GAS = 8.314462618; // J / (mol K)
const T_REF = 298.15;

function formatSci(val: number): string {
  if (!Number.isFinite(val)) return '∞';
  if (val >= 0.01 && val < 1000) return val.toPrecision(3);
  return val.toExponential(2);
}

function niceTicks(minVal: number, maxVal: number, targetCount = 5): number[] {
  const span = maxVal - minVal;
  if (span <= 0) return [minVal];
  const rawStep = span / Math.max(2, targetCount - 1);
  const mag = Math.pow(10, Math.floor(Math.log10(rawStep)));
  const norm = rawStep / mag;
  const step =
    norm <= 1.2 ? 1 * mag : norm <= 2.5 ? 2 * mag : norm <= 5.5 ? 5 * mag : 10 * mag;
  const start = Math.ceil(minVal / step) * step;
  const ticks: number[] = [];
  for (let v = start; v <= maxVal + step * 1e-6; v += step) {
    ticks.push(Math.abs(v) < step * 1e-6 ? 0 : v);
  }
  return ticks;
}

export function ThermodynamicsSection() {
  const [presetId, setPresetId] = useState<string>('haber');
  const [deltaHKj298, setDeltaHKj298] = useState<number>(-92.2);
  const [deltaSJ298, setDeltaSJ298] = useState<number>(-198.8);
  const [deltaCpJ, setDeltaCpJ] = useState<number>(-22.5);
  const [deltaNGas, setDeltaNGas] = useState<number>(-2);
  const [tempK, setTempK] = useState<number>(420);
  const [pressureBar, setPressureBar] = useState<number>(1.0);
  const [logQRef, setLogQRef] = useState<number>(-1.5);
  const [useKirchhoff, setUseKirchhoff] = useState<boolean>(false);
  const [topChartTab, setTopChartTab] = useState<'dg' | 'vanthoff'>('dg');

  const dgSvgRef = useRef<SVGSVGElement | null>(null);
  const vhSvgRef = useRef<SVGSVGElement | null>(null);
  const xiSvgRef = useRef<SVGSVGElement | null>(null);
  const [dragTarget, setDragTarget] = useState<'dg' | 'vh' | 'xi' | null>(null);

  const activePreset = useMemo(
    () => THERMO_PRESETS.find((p) => p.id === presetId) ?? THERMO_PRESETS[0],
    [presetId]
  );

  const selectPreset = (preset: ThermoPreset) => {
    setPresetId(preset.id);
    setDeltaHKj298(preset.deltaHKj);
    setDeltaSJ298(preset.deltaSJ);
    setDeltaCpJ(preset.deltaCpJ);
    setDeltaNGas(preset.deltaNGas);
    setTempK(preset.defaultTempK);
    setPressureBar(1.0);
    setLogQRef(-1.5);
  };

  const evalAtTemp = (tK: number) => {
    const dH = useKirchhoff
      ? deltaHKj298 + (deltaCpJ * (tK - T_REF)) / 1000
      : deltaHKj298;
    const dS = useKirchhoff
      ? deltaSJ298 + deltaCpJ * Math.log(tK / T_REF)
      : deltaSJ298;
    const dGStd = dH - (tK * dS) / 1000;
    const lnK = (-dGStd * 1000) / (R_GAS * tK);
    return { dH, dS, dGStd, lnK };
  };

  const thermo = useMemo(() => {
    const { dH, dS, dGStd, lnK } = evalAtTemp(tempK);
    const rtKj = (R_GAS * tempK) / 1000;
    const kEq = Math.exp(Math.max(-80, Math.min(80, lnK)));

    const logQP = logQRef + deltaNGas * Math.log10(pressureBar);
    const qVal = Math.pow(10, logQP);
    const lnQ = logQP * Math.LN10;
    const deltaGKj = dGStd + rtKj * lnQ;

    let tStarK: number | null = null;
    if (!useKirchhoff) {
      if (Math.abs(deltaSJ298) > 1e-3 && deltaHKj298 * deltaSJ298 > 0) {
        tStarK = (deltaHKj298 * 1000) / deltaSJ298;
      }
    } else {
      let prev = evalAtTemp(50).dGStd;
      for (let tk = 60; tk <= 3000; tk += 10) {
        const cur = evalAtTemp(tk).dGStd;
        if (prev * cur <= 0) {
          const frac = Math.abs(prev) / (Math.abs(prev) + Math.abs(cur) + 1e-9);
          tStarK = tk - 10 + frac * 10;
          break;
        }
        prev = cur;
      }
    }

    const xiEq = kEq > 1e12 ? 0.9999 : kEq < 1e-12 ? 0.0001 : kEq / (1 + kEq);
    const xiQ = qVal > 1e12 ? 0.9999 : qVal < 1e-12 ? 0.0001 : qVal / (1 + qVal);

    let quadrantId: 'always-spont' | 'enthalpy' | 'entropy' | 'never-spont' = 'enthalpy';
    if (dH <= 0 && dS >= 0) quadrantId = 'always-spont';
    else if (dH >= 0 && dS <= 0) quadrantId = 'never-spont';
    else if (dH < 0 && dS < 0) quadrantId = 'enthalpy';
    else quadrantId = 'entropy';

    return {
      dHKj: dH,
      dSJ: dS,
      deltaGStdKj: dGStd,
      deltaGKj,
      lnK,
      kEq,
      logQP,
      lnQ,
      qVal,
      tStarK,
      xiEq,
      xiQ,
      rtKj,
      quadrantId,
    };
  }, [deltaHKj298, deltaSJ298, deltaCpJ, deltaNGas, tempK, pressureBar, logQRef, useKirchhoff]);

  // --- Plot 1: Delta G(T) vs T (200 K - 1400 K), Full-Width ViewBox 680x310 ---
  const dgChart = useMemo(() => {
    const W = 680;
    const H = 310;
    const padL = 64;
    const padR = 24;
    const padT = 24;
    const padB = 48;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const tMin = 200;
    const tMax = 1400;

    const samples: Array<{ t: number; std: number; act: number }> = [];
    for (let i = 0; i <= 60; i += 1) {
      const t = tMin + ((tMax - tMin) * i) / 60;
      const { dGStd } = evalAtTemp(t);
      const act = dGStd + ((R_GAS * t) / 1000) * thermo.lnQ;
      samples.push({ t, std: dGStd, act });
    }

    const allY = samples.flatMap((s) => [s.std, s.act]).concat([0]);
    const rawMin = Math.min(...allY);
    const rawMax = Math.max(...allY);
    const padSpan = Math.max(40, (rawMax - rawMin) * 0.14);
    const yLo = rawMin - padSpan;
    const yHi = rawMax + padSpan;

    const toX = (t: number) => padL + ((t - tMin) / (tMax - tMin)) * plotW;
    const toY = (g: number) => padT + plotH - ((g - yLo) / (yHi - yLo)) * plotH;

    const stdPath = `M ${samples.map((s) => `${toX(s.t).toFixed(1)},${toY(s.std).toFixed(1)}`).join(' L ')}`;
    const actPath = `M ${samples.map((s) => `${toX(s.t).toFixed(1)},${toY(s.act).toFixed(1)}`).join(' L ')}`;

    const yTicks = niceTicks(yLo, yHi, 5);
    const xTicks = [200, 400, 600, 800, 1000, 1200, 1400];
    const zeroY = toY(0);
    const crossInRange = thermo.tStarK !== null && thermo.tStarK >= tMin && thermo.tStarK <= tMax;

    return {
      W,
      H,
      padL,
      padR,
      padT,
      padB,
      plotW,
      plotH,
      tMin,
      tMax,
      yTicks,
      xTicks,
      zeroY,
      stdPath,
      actPath,
      toX,
      toY,
      crossInRange,
    };
  }, [deltaHKj298, deltaSJ298, deltaCpJ, useKirchhoff, thermo.lnQ, thermo.tStarK]);

  // --- Plot 2: Van't Hoff Plot (ln K_eq vs 1000 / T), Full-Width ViewBox 680x310 ---
  const vhChart = useMemo(() => {
    const W = 680;
    const H = 310;
    const padL = 64;
    const padR = 24;
    const padT = 24;
    const padB = 48;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const invMin = 1000 / 1400; // ~0.714
    const invMax = 1000 / 200; // 5.0

    const samples: Array<{ invT: number; lnK: number }> = [];
    for (let i = 0; i <= 60; i += 1) {
      const invT = invMin + ((invMax - invMin) * i) / 60;
      const t = 1000 / invT;
      const { lnK } = evalAtTemp(t);
      samples.push({ invT, lnK });
    }

    const vals = samples.map((s) => s.lnK).concat([0, thermo.lnQ]);
    const rawMin = Math.min(...vals);
    const rawMax = Math.max(...vals);
    const span = Math.max(8, rawMax - rawMin);
    const yLo = rawMin - span * 0.12;
    const yHi = rawMax + span * 0.12;

    const toX = (invT: number) => padL + ((invT - invMin) / (invMax - invMin)) * plotW;
    const toY = (val: number) => padT + plotH - ((val - yLo) / (yHi - yLo)) * plotH;

    const pathD = `M ${samples.map((s) => `${toX(s.invT).toFixed(1)},${toY(s.lnK).toFixed(1)}`).join(' L ')}`;
    const yTicks = niceTicks(yLo, yHi, 5);
    const xTicks = [1.0, 2.0, 3.0, 4.0, 5.0];
    const curInvT = 1000 / tempK;

    return {
      W,
      H,
      padL,
      padR,
      padT,
      padB,
      plotW,
      plotH,
      invMin,
      invMax,
      yTicks,
      xTicks,
      zeroY: toY(0),
      pathD,
      curInvT,
      ptX: toX(curInvT),
      ptY: toY(thermo.lnK),
      qY: toY(thermo.lnQ),
      toX,
      toY,
    };
  }, [deltaHKj298, deltaSJ298, deltaCpJ, useKirchhoff, tempK, thermo.lnK, thermo.lnQ]);

  // --- Plot 3: Gibbs Well G(xi) with Instantaneous Tangent Slope dG/dxi ---
  const xiChart = useMemo(() => {
    const W = 680;
    const H = 260;
    const padL = 64;
    const padR = 24;
    const padT = 20;
    const padB = 46;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const evalG = (xi: number) => {
      const c = Math.max(1e-5, Math.min(1 - 1e-5, xi));
      return c * thermo.deltaGStdKj + thermo.rtKj * (c * Math.log(c) + (1 - c) * Math.log(1 - c));
    };

    const samples: Array<{ xi: number; g: number }> = [];
    for (let i = 0; i <= 120; i += 1) {
      const xi = i / 120;
      samples.push({ xi, g: evalG(xi) });
    }
    const gMin = Math.min(...samples.map((v) => v.g));
    const gMax = Math.max(...samples.map((v) => v.g));
    const span = Math.max(6, gMax - gMin);
    const yLo = gMin - span * 0.16;
    const yHi = gMax + span * 0.16;

    const toX = (xi: number) => padL + xi * plotW;
    const toY = (g: number) => padT + plotH - ((g - yLo) / (yHi - yLo)) * plotH;

    const pathD = `M ${samples.map((v) => `${toX(v.xi).toFixed(1)},${toY(v.g).toFixed(1)}`).join(' L ')}`;
    const refChordD = `M ${toX(0).toFixed(1)},${toY(0).toFixed(1)} L ${toX(1).toFixed(1)},${toY(thermo.deltaGStdKj).toFixed(1)}`;

    const eqX = toX(thermo.xiEq);
    const eqY = toY(evalG(thermo.xiEq));
    const qG = evalG(thermo.xiQ);
    const qX = toX(thermo.xiQ);
    const qY = toY(qG);

    const tangSpan = 0.16;
    const tX1 = Math.max(0.01, thermo.xiQ - tangSpan);
    const tX2 = Math.min(0.99, thermo.xiQ + tangSpan);
    const tY1 = qG + thermo.deltaGKj * (tX1 - thermo.xiQ);
    const tY2 = qG + thermo.deltaGKj * (tX2 - thermo.xiQ);

    const yTicks = niceTicks(yLo, yHi, 5);
    const xTicks = [0, 0.25, 0.5, 0.75, 1.0];

    return {
      W,
      H,
      padL,
      padR,
      padT,
      padB,
      plotW,
      plotH,
      pathD,
      refChordD,
      eqX,
      eqY,
      qX,
      qY,
      tangPath: `M ${toX(tX1).toFixed(1)},${toY(tY1).toFixed(1)} L ${toX(tX2).toFixed(1)},${toY(tY2).toFixed(1)}`,
      yTicks,
      xTicks,
      toX,
      toY,
    };
  }, [thermo]);

  const scrubDgTemp = (clientX: number) => {
    const svg = dgSvgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const xSvg = ((clientX - rect.left) / rect.width) * dgChart.W;
    const frac = Math.max(0, Math.min(1, (xSvg - dgChart.padL) / dgChart.plotW));
    const nextT = Math.round((200 + frac * 1200) / 5) * 5;
    setTempK(Math.max(200, Math.min(1400, nextT)));
  };

  const scrubVhTemp = (clientX: number) => {
    const svg = vhSvgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const xSvg = ((clientX - rect.left) / rect.width) * vhChart.W;
    const frac = Math.max(0, Math.min(1, (xSvg - vhChart.padL) / vhChart.plotW));
    const invT = vhChart.invMin + frac * (vhChart.invMax - vhChart.invMin);
    const nextT = Math.round(1000 / invT / 5) * 5;
    setTempK(Math.max(200, Math.min(1400, nextT)));
  };

  const scrubXiQ = (clientX: number) => {
    const svg = xiSvgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const xSvg = ((clientX - rect.left) / rect.width) * xiChart.W;
    const xi = Math.max(0.0005, Math.min(0.9995, (xSvg - xiChart.padL) / xiChart.plotW));
    const qTarget = xi / (1 - xi);
    const logQTarget = Math.log10(qTarget) - deltaNGas * Math.log10(pressureBar);
    setLogQRef(Math.max(-6, Math.min(6, Number(logQTarget.toFixed(2)))));
  };

  return (
    <section id="thermodynamics-phase" className="border-b border-slate-200 bg-white py-10 dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="border-b border-slate-200 pb-6 dark:border-slate-800">
          <ToolChapterKicker toolId="thermodynamics-phase" />
          <h1 className="mt-1.5 font-serif text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-100 sm:text-4xl">
            Gibbs Free Energy, Van&apos;t Hoff &amp; Reaction Extent
          </h1>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Examine temperature-driven spontaneity{' '}
            <KatexInline tex="\Delta_r G^\circ(T) = \Delta_r H^\circ - T\Delta_r S^\circ" />,
            extract enthalpic slope via the Van&apos;t Hoff equation{' '}
            <KatexInline tex="\ln K_{\mathrm{eq}} = -\dfrac{\Delta_r H^\circ}{RT} + \dfrac{\Delta_r S^\circ}{R}" />,
            and observe how the chemical slope{' '}
            <KatexInline tex="\left(\dfrac{\partial G}{\partial \xi}\right)_{T,P} = \Delta_r G" />{' '}
            vanishes at equilibrium.
          </p>
        </div>

        {/* Presets Dropdown & Reference Delta H Info Box */}
        <div className="mt-6 flex flex-col gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-900 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-1 flex-wrap items-center gap-3">
            <label
              htmlFor="thermo-preset-select"
              className="text-xs font-semibold text-slate-700 dark:text-slate-300 whitespace-nowrap"
            >
              Equilibrium System
            </label>
            <select
              id="thermo-preset-select"
              value={presetId}
              onChange={(e) => {
                const found = THERMO_PRESETS.find((p) => p.id === e.target.value);
                if (found) selectPreset(found);
              }}
              className="min-w-[220px] rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm font-medium text-slate-900 shadow-xs focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 cursor-pointer"
            >
              {THERMO_PRESETS.map((preset) => (
                <option key={preset.id} value={preset.id}>
                  {preset.title}
                </option>
              ))}
            </select>

            <div className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300">
              <span className="font-medium text-slate-600 dark:text-slate-400">
                Reference Standard Enthalpy (<KatexInline tex="\Delta_r H^\circ_{298}" />):
              </span>
              <span className="font-mono font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                {activePreset.deltaHKj > 0
                  ? `+${activePreset.deltaHKj.toFixed(1)}`
                  : activePreset.deltaHKj.toFixed(1)}{' '}
                <KatexInline tex="\mathrm{kJ\cdot mol^{-1}}" />
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => selectPreset(activePreset)}
            className="inline-flex items-center gap-1.5 self-start lg:self-auto rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset System
          </button>
        </div>

        {/* Main Split */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Controls Column */}
          <div className="flex flex-col gap-5 rounded-xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-900 lg:col-span-4">
            <div className="border-b border-slate-200 pb-3.5 dark:border-slate-800">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Active Reaction</p>
              <div className="mt-1.5 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-sm font-medium text-slate-900 dark:text-slate-100">
                <KatexInline tex={activePreset.reactantsTex} />
                <KatexInline tex="\rightleftharpoons" />
                <KatexInline tex={activePreset.productsTex} />
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600 dark:text-slate-400 tabular-nums">
                <span>
                  <KatexInline tex={`\\Delta n_{\\mathrm{gas}} = ${deltaNGas > 0 ? `+${deltaNGas}` : deltaNGas}`} />
                </span>
                <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">
                  ·
                </span>
                <span>
                  <KatexInline
                    tex={`\\Delta_r C_p^\\circ = ${deltaCpJ.toFixed(1)}\\;\\mathrm{J\\cdot mol^{-1}\\cdot K^{-1}}`}
                  />
                </span>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <div className="flex items-baseline justify-between text-xs">
                  <label htmlFor="thermo-temp" className="font-medium text-slate-700 dark:text-slate-300">
                    Temperature (<KatexInline tex="T" />)
                  </label>
                  <span className="font-mono font-semibold text-blue-700 dark:text-blue-400 tabular-nums">
                    {tempK} <KatexInline tex="\mathrm{K}" /> ({(tempK - 273.15).toFixed(0)}{' '}
                    <KatexInline tex="^\circ\mathrm{C}" />)
                  </span>
                </div>
                <input
                  id="thermo-temp"
                  type="range"
                  min={200}
                  max={1400}
                  step={5}
                  value={tempK}
                  onChange={(e) => setTempK(Number(e.target.value))}
                  className="mt-1.5 w-full accent-blue-700 dark:accent-blue-500 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex items-baseline justify-between text-xs">
                  <label htmlFor="thermo-press" className="font-medium text-slate-700 dark:text-slate-300">
                    Total Pressure (<KatexInline tex="P" />)
                  </label>
                  <span className="font-mono font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                    {pressureBar.toFixed(1)} <KatexInline tex="\mathrm{bar}" />
                  </span>
                </div>
                <input
                  id="thermo-press"
                  type="range"
                  min={0.2}
                  max={50}
                  step={0.2}
                  value={pressureBar}
                  onChange={(e) => setPressureBar(Number(e.target.value))}
                  className="mt-1.5 w-full accent-blue-700 dark:accent-blue-500 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex items-baseline justify-between text-xs">
                  <label htmlFor="thermo-dh" className="font-medium text-slate-700 dark:text-slate-300">
                    Standard Enthalpy (<KatexInline tex="\Delta_r H^\circ_{298}" />)
                  </label>
                  <span className="font-mono font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                    {deltaHKj298 > 0 ? `+${deltaHKj298.toFixed(1)}` : deltaHKj298.toFixed(1)}{' '}
                    <KatexInline tex="\mathrm{kJ\cdot mol^{-1}}" />
                  </span>
                </div>
                <input
                  id="thermo-dh"
                  type="range"
                  min={-300}
                  max={300}
                  step={1}
                  value={deltaHKj298}
                  onChange={(e) => setDeltaHKj298(Number(e.target.value))}
                  className="mt-1.5 w-full accent-blue-700 dark:accent-blue-500 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex items-baseline justify-between text-xs">
                  <label htmlFor="thermo-ds" className="font-medium text-slate-700 dark:text-slate-300">
                    Standard Entropy (<KatexInline tex="\Delta_r S^\circ_{298}" />)
                  </label>
                  <span className="font-mono font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                    {deltaSJ298 > 0 ? `+${deltaSJ298.toFixed(1)}` : deltaSJ298.toFixed(1)}{' '}
                    <KatexInline tex="\mathrm{J\cdot mol^{-1}\cdot K^{-1}}" />
                  </span>
                </div>
                <input
                  id="thermo-ds"
                  type="range"
                  min={-250}
                  max={250}
                  step={1}
                  value={deltaSJ298}
                  onChange={(e) => setDeltaSJ298(Number(e.target.value))}
                  className="mt-1.5 w-full accent-blue-700 dark:accent-blue-500 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex items-baseline justify-between text-xs">
                  <label htmlFor="thermo-q" className="font-medium text-slate-700 dark:text-slate-300">
                    Composition Quotient (<KatexInline tex="\log_{10} Q_{\mathrm{ref}}" />)
                  </label>
                  <span className="font-mono font-semibold text-amber-700 dark:text-amber-400 tabular-nums">
                    <KatexInline tex={`Q_p = ${formatSci(thermo.qVal)}`} />
                  </span>
                </div>
                <input
                  id="thermo-q"
                  type="range"
                  min={-6}
                  max={6}
                  step={0.1}
                  value={logQRef}
                  onChange={(e) => setLogQRef(Number(e.target.value))}
                  className="mt-1.5 w-full accent-amber-600 dark:accent-amber-500 cursor-pointer"
                />
              </div>
            </div>

            {/* Kirchhoff Heat Capacity Toggle */}
            <button
              type="button"
              onClick={() => setUseKirchhoff((v) => !v)}
              aria-pressed={useKirchhoff}
              className={`rounded-md border px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                useKirchhoff
                  ? 'border-blue-700 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-200'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              Kirchhoff <KatexInline tex="\Delta_r C_p^\circ(T)" /> Correction:{' '}
              {useKirchhoff ? 'On' : 'Off'}
            </button>

            {/* 2x2 Sign Quadrant Matrix */}
            <div className="rounded-lg border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
              <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">Thermodynamic Sign Quadrant</p>
              <div className="mt-2.5 grid grid-cols-2 gap-1.5 text-[11px]">
                <div
                  className={`rounded border p-2 ${
                    thermo.quadrantId === 'always-spont'
                      ? 'border-emerald-600 bg-emerald-50 font-semibold text-emerald-900 dark:border-emerald-500 dark:bg-emerald-950/50 dark:text-emerald-200'
                      : 'border-slate-200 bg-slate-50 text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400'
                  }`}
                >
                  <div>
                    <KatexInline tex="\Delta_r H^\circ < 0,\; \Delta_r S^\circ > 0" />
                  </div>
                  <div className="mt-0.5 text-[10px]">
                    Spontaneous at all <KatexInline tex="T" />
                  </div>
                </div>
                <div
                  className={`rounded border p-2 ${
                    thermo.quadrantId === 'entropy'
                      ? 'border-blue-600 bg-blue-50 font-semibold text-blue-900 dark:border-blue-500 dark:bg-blue-950/50 dark:text-blue-200'
                      : 'border-slate-200 bg-slate-50 text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400'
                  }`}
                >
                  <div>
                    <KatexInline tex="\Delta_r H^\circ > 0,\; \Delta_r S^\circ > 0" />
                  </div>
                  <div className="mt-0.5 text-[10px]">
                    Favorable for <KatexInline tex="T > T^*" />
                  </div>
                </div>
                <div
                  className={`rounded border p-2 ${
                    thermo.quadrantId === 'enthalpy'
                      ? 'border-blue-600 bg-blue-50 font-semibold text-blue-900 dark:border-blue-500 dark:bg-blue-950/50 dark:text-blue-200'
                      : 'border-slate-200 bg-slate-50 text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400'
                  }`}
                >
                  <div>
                    <KatexInline tex="\Delta_r H^\circ < 0,\; \Delta_r S^\circ < 0" />
                  </div>
                  <div className="mt-0.5 text-[10px]">
                    Favorable for <KatexInline tex="T < T^*" />
                  </div>
                </div>
                <div
                  className={`rounded border p-2 ${
                    thermo.quadrantId === 'never-spont'
                      ? 'border-rose-600 bg-rose-50 font-semibold text-rose-900 dark:border-rose-500 dark:bg-rose-950/50 dark:text-rose-200'
                      : 'border-slate-200 bg-slate-50 text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400'
                  }`}
                >
                  <div>
                    <KatexInline tex="\Delta_r H^\circ > 0,\; \Delta_r S^\circ < 0" />
                  </div>
                  <div className="mt-0.5 text-[10px]">
                    Non-spontaneous at all <KatexInline tex="T" />
                  </div>
                </div>
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                <KatexProse text={activePreset.note} />
              </p>
            </div>
          </div>

          {/* Right Stage: Spacious Full-Width Charts + 4 KPI Strip */}
          <div className="flex flex-col gap-5 lg:col-span-8">
            {/* Top Primary Plot Card (Switchable between Spontaneity Map and Van't Hoff Plot for full readability) */}
            <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 sm:p-5">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {topChartTab === 'dg' ? (
                      <>
                        <KatexInline tex="\Delta_r G(T)" /> Spontaneity &amp; Crossover Map
                      </>
                    ) : (
                      <>
                        Van&apos;t Hoff Linear Analysis (<KatexInline tex="\ln K_{\mathrm{eq}}" /> vs.{' '}
                        <KatexInline tex="1000 / T" />)
                      </>
                    )}
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    {topChartTab === 'dg' ? (
                      <>
                        Click or drag across the plot to sweep temperature · Active{' '}
                        <span className="font-mono font-semibold text-slate-800 dark:text-slate-200 tabular-nums">
                          <KatexInline tex={`T = ${tempK}\\;\\mathrm{K}`} />
                        </span>
                      </>
                    ) : (
                      <>
                        <KatexInline
                          tex={`\\text{Slope} = -\\dfrac{\\Delta_r H^\\circ}{R} = ${((-thermo.dHKj * 1000) / R_GAS / 1000).toFixed(2)}\\times 10^3\\;\\mathrm{K}`}
                        />{' '}
                        ·{' '}
                        <KatexInline
                          tex={`\\ln Q_p = ${thermo.lnQ.toFixed(2)}`}
                        />
                      </>
                    )}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <label htmlFor="thermo-chart-select" className="sr-only">
                    Thermodynamic temperature analysis view
                  </label>
                  <LatexSelect
                    id="thermo-chart-select"
                    ariaLabel="Thermodynamic temperature analysis view"
                    compact
                    value={topChartTab}
                    onChange={(val) => setTopChartTab(val)}
                    className="min-w-[210px]"
                    options={[
                      {
                        value: 'dg',
                        label: (
                          <span>
                            <KatexInline tex="\Delta_r G(T)" /> Spontaneity Map
                          </span>
                        ),
                      },
                      {
                        value: 'vanthoff',
                        label: (
                          <span>
                            Van&apos;t Hoff Plot (<KatexInline tex="\ln K_{\mathrm{eq}}" /> vs.{' '}
                            <KatexInline tex="1000/T" />)
                          </span>
                        ),
                      },
                    ]}
                  />
                </div>
              </div>

              {topChartTab === 'dg' ? (
                <div>
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-medium text-emerald-800 dark:text-emerald-400">
                      Spontaneous Region (<KatexInline tex="\Delta_r G < 0" />)
                    </span>
                    <div className="flex items-center gap-4 text-slate-700 dark:text-slate-300">
                      <span className="inline-flex items-center gap-1.5 font-medium">
                        <span className="inline-block h-0.5 w-4 bg-blue-700 dark:bg-blue-400" />
                        <KatexInline tex="\Delta_r G^\circ(T)" />
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-medium">
                        <span className="inline-block h-0.5 w-4 border-t-2 border-dashed border-amber-600 dark:border-amber-400" />
                        <KatexInline tex="\Delta_r G(Q)" />
                      </span>
                    </div>
                  </div>
                  <div className="relative pl-7 pb-6">
                    <span className="pointer-events-none absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2 -rotate-90 text-xs font-medium text-slate-700 dark:text-slate-300 whitespace-nowrap ml-3">
                      <KatexInline tex="\Delta_r G\;(\mathrm{kJ\cdot mol^{-1}})" />
                    </span>
                    <svg
                      ref={dgSvgRef}
                      viewBox={`0 0 ${dgChart.W} ${dgChart.H}`}
                      className="w-full h-auto select-none cursor-crosshair"
                      onPointerDown={(e) => {
                        e.currentTarget.setPointerCapture(e.pointerId);
                        setDragTarget('dg');
                        scrubDgTemp(e.clientX);
                      }}
                      onPointerMove={(e) => {
                        if (dragTarget === 'dg') scrubDgTemp(e.clientX);
                      }}
                      onPointerUp={() => setDragTarget(null)}
                      role="img"
                      aria-label="Standard and actual Gibbs free energy plotted against temperature"
                    >
                      {/* Spontaneous region shading */}
                      <rect
                        x={dgChart.padL}
                        y={Math.max(dgChart.padT, dgChart.zeroY)}
                        width={dgChart.plotW}
                        height={Math.max(0, dgChart.H - dgChart.padB - Math.max(dgChart.padT, dgChart.zeroY))}
                        fill="var(--diagram-emerald)"
                        opacity={0.11}
                      />

                      {/* Y Grid & Large Numeric Ticks */}
                      {dgChart.yTicks.map((tick) => {
                        const yPos = dgChart.toY(tick);
                        if (yPos < dgChart.padT - 2 || yPos > dgChart.H - dgChart.padB + 2) return null;
                        return (
                          <g key={tick}>
                            <line
                              x1={dgChart.padL}
                              y1={yPos}
                              x2={dgChart.W - dgChart.padR}
                              y2={yPos}
                              stroke={tick === 0 ? 'var(--diagram-muted)' : 'var(--diagram-grid)'}
                              strokeDasharray={tick === 0 ? '5 4' : undefined}
                              strokeWidth={tick === 0 ? 1.3 : 1}
                            />
                            <text
                              x={dgChart.padL - 10}
                              y={yPos + 4}
                              textAnchor="end"
                              fontSize={12}
                              className="fill-slate-600 dark:fill-slate-400 font-mono"
                            >
                              {tick.toFixed(0)}
                            </text>
                          </g>
                        );
                      })}

                      {/* X Grid & Large Temperature Ticks */}
                      {dgChart.xTicks.map((tTick) => {
                        const xPos = dgChart.toX(tTick);
                        return (
                          <g key={tTick}>
                            <line
                              x1={xPos}
                              y1={dgChart.padT}
                              x2={xPos}
                              y2={dgChart.H - dgChart.padB}
                              stroke="var(--diagram-grid)"
                              strokeWidth={1}
                            />
                            <text
                              x={xPos}
                              y={dgChart.H - dgChart.padB + 18}
                              textAnchor="middle"
                              fontSize={12}
                              className="fill-slate-600 dark:fill-slate-400 font-mono"
                            >
                              {tTick}
                            </text>
                          </g>
                        );
                      })}

                      {/* Axes */}
                      <line
                        x1={dgChart.padL}
                        y1={dgChart.padT}
                        x2={dgChart.padL}
                        y2={dgChart.H - dgChart.padB}
                        stroke="var(--diagram-faint)"
                        strokeWidth={1.3}
                      />
                      <line
                        x1={dgChart.padL}
                        y1={dgChart.H - dgChart.padB}
                        x2={dgChart.W - dgChart.padR}
                        y2={dgChart.H - dgChart.padB}
                        stroke="var(--diagram-faint)"
                        strokeWidth={1.3}
                      />

                      <path d={dgChart.actPath} fill="none" stroke="var(--diagram-amber)" strokeDasharray="6 4" strokeWidth={2} />
                      <path d={dgChart.stdPath} fill="none" stroke="var(--diagram-blue)" strokeWidth={2.6} />

                      {/* Crossover T* Marker */}
                      {dgChart.crossInRange && thermo.tStarK !== null && (
                        <g>
                          <circle cx={dgChart.toX(thermo.tStarK)} cy={dgChart.zeroY} r={5} fill="var(--diagram-ink)" />
                          <text
                            x={dgChart.toX(thermo.tStarK)}
                            y={dgChart.zeroY - 11}
                            textAnchor="middle"
                            fontSize={12}
                            style={{ paintOrder: 'stroke' }}
                            stroke="var(--diagram-surface)"
                            strokeWidth={4}
                            className="fill-slate-900 dark:fill-slate-100 font-mono font-semibold"
                          >
                            <tspan fontStyle="italic">T</tspan>* = {thermo.tStarK.toFixed(0)} K
                          </text>
                        </g>
                      )}

                      {/* Active Temperature Vertical Crosshair */}
                      <line
                        x1={dgChart.toX(tempK)}
                        y1={dgChart.padT}
                        x2={dgChart.toX(tempK)}
                        y2={dgChart.H - dgChart.padB}
                        stroke="var(--diagram-ink)"
                        strokeDasharray="3 3"
                        strokeWidth={1.2}
                      />
                      <circle
                        cx={dgChart.toX(tempK)}
                        cy={dgChart.toY(thermo.deltaGStdKj)}
                        r={5.5}
                        fill="var(--diagram-blue)"
                        stroke="var(--diagram-surface)"
                        strokeWidth={1.8}
                      />
                      <circle
                        cx={dgChart.toX(tempK)}
                        cy={dgChart.toY(thermo.deltaGKj)}
                        r={5}
                        fill="var(--diagram-amber)"
                        stroke="var(--diagram-surface)"
                        strokeWidth={1.6}
                      />
                    </svg>
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 pl-7 text-center text-xs font-medium text-slate-700 dark:text-slate-300">
                      Temperature <KatexInline tex="T\;(\mathrm{K})" />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="relative pl-7 pb-6">
                  <span className="pointer-events-none absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2 -rotate-90 text-xs font-medium text-slate-700 dark:text-slate-300 whitespace-nowrap ml-3">
                    <KatexInline tex="\ln K_{\mathrm{eq}}" />
                  </span>
                  <svg
                    ref={vhSvgRef}
                    viewBox={`0 0 ${vhChart.W} ${vhChart.H}`}
                    className="w-full h-auto select-none cursor-crosshair"
                    onPointerDown={(e) => {
                      e.currentTarget.setPointerCapture(e.pointerId);
                      setDragTarget('vh');
                      scrubVhTemp(e.clientX);
                    }}
                    onPointerMove={(e) => {
                      if (dragTarget === 'vh') scrubVhTemp(e.clientX);
                    }}
                    onPointerUp={() => setDragTarget(null)}
                    role="img"
                    aria-label="Van't Hoff plot of ln K_eq versus inverse temperature 1000/T"
                  >
                    {vhChart.yTicks.map((tick) => {
                      const yPos = vhChart.toY(tick);
                      if (yPos < vhChart.padT - 2 || yPos > vhChart.H - vhChart.padB + 2) return null;
                      return (
                        <g key={tick}>
                          <line
                            x1={vhChart.padL}
                            y1={yPos}
                            x2={vhChart.W - vhChart.padR}
                            y2={yPos}
                            stroke={tick === 0 ? 'var(--diagram-muted)' : 'var(--diagram-grid)'}
                            strokeDasharray={tick === 0 ? '5 4' : undefined}
                            strokeWidth={tick === 0 ? 1.3 : 1}
                          />
                          <text
                            x={vhChart.padL - 10}
                            y={yPos + 4}
                            textAnchor="end"
                            fontSize={12}
                            className="fill-slate-600 dark:fill-slate-400 font-mono"
                          >
                            {tick.toFixed(0)}
                          </text>
                        </g>
                      );
                    })}
                    {vhChart.xTicks.map((xTick) => {
                      const xPos = vhChart.toX(xTick);
                      return (
                        <g key={xTick}>
                          <line
                            x1={xPos}
                            y1={vhChart.padT}
                            x2={xPos}
                            y2={vhChart.H - vhChart.padB}
                            stroke="var(--diagram-grid)"
                            strokeWidth={1}
                          />
                          <text
                            x={xPos}
                            y={vhChart.H - vhChart.padB + 18}
                            textAnchor="middle"
                            fontSize={12}
                            className="fill-slate-600 dark:fill-slate-400 font-mono"
                          >
                            {xTick.toFixed(1)}
                          </text>
                        </g>
                      );
                    })}
                    <line
                      x1={vhChart.padL}
                      y1={vhChart.padT}
                      x2={vhChart.padL}
                      y2={vhChart.H - vhChart.padB}
                      stroke="var(--diagram-faint)"
                      strokeWidth={1.3}
                    />
                    <line
                      x1={vhChart.padL}
                      y1={vhChart.H - vhChart.padB}
                      x2={vhChart.W - vhChart.padR}
                      y2={vhChart.H - vhChart.padB}
                      stroke="var(--diagram-faint)"
                      strokeWidth={1.3}
                    />

                    <path d={vhChart.pathD} fill="none" stroke="var(--diagram-blue)" strokeWidth={2.6} />

                    {/* Gap between ln Q and ln K_eq */}
                    <line
                      x1={vhChart.ptX}
                      y1={vhChart.ptY}
                      x2={vhChart.ptX}
                      y2={vhChart.qY}
                      stroke="var(--diagram-amber)"
                      strokeDasharray="4 3"
                      strokeWidth={1.8}
                    />
                    <circle cx={vhChart.ptX} cy={vhChart.ptY} r={5.5} fill="var(--diagram-blue)" stroke="var(--diagram-surface)" strokeWidth={1.8} />
                    <circle cx={vhChart.ptX} cy={vhChart.qY} r={5} fill="var(--diagram-amber)" stroke="var(--diagram-surface)" strokeWidth={1.6} />
                  </svg>
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 pl-7 text-center text-xs font-medium text-slate-700 dark:text-slate-300">
                    Inverse Temperature{' '}
                    <KatexInline
                      tex={`1000 / T\\;(\\mathrm{K^{-1}}) \\cdot \\text{Current} = ${vhChart.curInvT.toFixed(2)}\\;\\mathrm{K^{-1}}`}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Plot 3: Gibbs Energy Well G(xi) with Interactive Tangent Slope */}
            <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 sm:p-5">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    Gibbs Free Energy Well vs. Extent (<KatexInline tex="\xi" />)
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    Click or drag horizontally to vary <KatexInline tex="Q_p" />; tangent slope equals{' '}
                    <KatexInline tex="\Delta_r G = RT\ln(Q_p/K_{\mathrm{eq}})" />
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-4 text-xs text-slate-700 dark:text-slate-300">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-2.5 w-2.5 rounded-xs bg-emerald-600 dark:bg-emerald-400" />
                    <KatexInline tex={`\\xi_{\\mathrm{eq}} = ${thermo.xiEq.toFixed(3)}`} />
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-2.5 w-2.5 rounded-xs bg-amber-600 dark:bg-amber-400" />
                    <KatexInline tex={`\\xi_Q = ${thermo.xiQ.toFixed(3)}`} />
                  </span>
                </div>
              </div>
              <div className="relative pl-7 pb-6">
                <span className="pointer-events-none absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2 -rotate-90 text-xs font-medium text-slate-700 dark:text-slate-300 whitespace-nowrap ml-3">
                  Relative <KatexInline tex="G(\xi)\;(\mathrm{kJ\cdot mol^{-1}})" />
                </span>
                <svg
                  ref={xiSvgRef}
                  viewBox={`0 0 ${xiChart.W} ${xiChart.H}`}
                  className="w-full h-auto select-none cursor-crosshair"
                  onPointerDown={(e) => {
                    e.currentTarget.setPointerCapture(e.pointerId);
                    setDragTarget('xi');
                    scrubXiQ(e.clientX);
                  }}
                  onPointerMove={(e) => {
                    if (dragTarget === 'xi') scrubXiQ(e.clientX);
                  }}
                  onPointerUp={() => setDragTarget(null)}
                  role="img"
                  aria-label="Convex Gibbs free energy well across reaction extent showing tangent slope and equilibrium minimum"
                >
                  {xiChart.yTicks.map((tick) => {
                    const yPos = xiChart.toY(tick);
                    if (yPos < xiChart.padT - 2 || yPos > xiChart.H - xiChart.padB + 2) return null;
                    return (
                      <g key={tick}>
                        <line
                          x1={xiChart.padL}
                          y1={yPos}
                          x2={xiChart.W - xiChart.padR}
                          y2={yPos}
                          stroke={tick === 0 ? 'var(--diagram-faint)' : 'var(--diagram-grid)'}
                          strokeDasharray={tick === 0 ? '4 4' : undefined}
                          strokeWidth={1}
                        />
                        <text
                          x={xiChart.padL - 10}
                          y={yPos + 4}
                          textAnchor="end"
                          fontSize={12}
                          className="fill-slate-600 dark:fill-slate-400 font-mono"
                        >
                          {tick.toFixed(0)}
                        </text>
                      </g>
                    );
                  })}
                  {xiChart.xTicks.map((xTick) => {
                    const xPos = xiChart.toX(xTick);
                    return (
                      <g key={xTick}>
                        <line
                          x1={xPos}
                          y1={xiChart.padT}
                          x2={xPos}
                          y2={xiChart.H - xiChart.padB}
                          stroke="var(--diagram-grid)"
                          strokeWidth={1}
                        />
                        <text
                          x={xPos}
                          y={xiChart.H - xiChart.padB + 18}
                          textAnchor="middle"
                          fontSize={12}
                          className="fill-slate-600 dark:fill-slate-400 font-mono"
                        >
                          {xTick.toFixed(2)}
                        </text>
                      </g>
                    );
                  })}
                  <line
                    x1={xiChart.padL}
                    y1={xiChart.padT}
                    x2={xiChart.padL}
                    y2={xiChart.H - xiChart.padB}
                    stroke="var(--diagram-faint)"
                    strokeWidth={1.3}
                  />
                  <line
                    x1={xiChart.padL}
                    y1={xiChart.H - xiChart.padB}
                    x2={xiChart.W - xiChart.padR}
                    y2={xiChart.H - xiChart.padB}
                    stroke="var(--diagram-faint)"
                    strokeWidth={1.3}
                  />

                  <path d={xiChart.refChordD} fill="none" stroke="var(--diagram-border)" strokeDasharray="5 4" strokeWidth={1.4} />
                  <path d={xiChart.pathD} fill="none" stroke="#14b8a6" strokeWidth={2.6} />
                  <path d={xiChart.tangPath} fill="none" stroke="var(--diagram-amber)" strokeWidth={2.4} />

                  <line
                    x1={xiChart.eqX}
                    y1={xiChart.eqY}
                    x2={xiChart.eqX}
                    y2={xiChart.H - xiChart.padB}
                    stroke="var(--diagram-emerald)"
                    strokeDasharray="3 3"
                    strokeWidth={1.4}
                  />
                  <circle cx={xiChart.eqX} cy={xiChart.eqY} r={5.5} fill="var(--diagram-emerald)" stroke="var(--diagram-surface)" strokeWidth={1.8} />
                  <circle cx={xiChart.qX} cy={xiChart.qY} r={5.5} fill="var(--diagram-amber)" stroke="var(--diagram-surface)" strokeWidth={1.8} />
                </svg>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 pl-7 text-center text-xs font-medium text-slate-700 dark:text-slate-300">
                  Normalized Reaction Extent <KatexInline tex="\xi" /> (0 = Pure Reactants · 1 = Pure Products)
                </div>
              </div>
            </div>

            {/* 4-Column Quantitative Readout */}
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Standard (<KatexInline tex="\Delta_r G^\circ" />)
                </p>
                <p className="mt-1 font-mono text-xl font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                  {thermo.deltaGStdKj.toFixed(2)}
                  <span className="ml-1 font-sans text-xs font-normal text-slate-500 dark:text-slate-400">
                    <KatexInline tex="\mathrm{kJ\cdot mol^{-1}}" />
                  </span>
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Driving Force (<KatexInline tex="\Delta_r G" />)
                </p>
                <p
                  className={`mt-1 font-mono text-xl font-semibold tabular-nums ${
                    thermo.deltaGKj < 0 ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400'
                  }`}
                >
                  {thermo.deltaGKj.toFixed(2)}
                  <span className="ml-1 font-sans text-xs font-normal text-slate-500 dark:text-slate-400">
                    <KatexInline tex="\mathrm{kJ\cdot mol^{-1}}" />
                  </span>
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Equilibrium (<KatexInline tex="K_{\mathrm{eq}}" />)
                </p>
                <p className="mt-1 font-mono text-xl font-semibold text-blue-700 dark:text-blue-400 tabular-nums">
                  {formatSci(thermo.kEq)}
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Crossover (<KatexInline tex="T^*" />)
                </p>
                <p className="mt-1 font-mono text-xl font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                  {thermo.tStarK !== null ? (
                    <KatexInline tex={`${thermo.tStarK.toFixed(0)}\\;\\mathrm{K}`} />
                  ) : (
                    'None'
                  )}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
