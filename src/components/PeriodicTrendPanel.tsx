import { useMemo, useState } from 'react';
import { ELEMENTS, type ChemicalElement } from '../data/elements';
import { getAtomicRadiusPm, getElectronAffinity } from '../data/periodicProperties';
import { KatexInline } from './KatexInline';

type TrendMetric = 'radius' | 'electronAffinity' | 'ionization' | 'electronegativity';
type TrendAxis = 'period' | 'group';

interface PeriodicTrendPanelProps {
  element: ChemicalElement;
  onSelectElement: (atomicNumber: number) => void;
}

const METRIC_META: Record<
  TrendMetric,
  { label: string; unitTex: string; color: string; stroke: string; fill: string }
> = {
  radius: {
    label: 'Atomic Radius',
    unitTex: '\\mathrm{pm}',
    color: '#0f766e',
    stroke: '#0f766e',
    fill: '#ccfbf1',
  },
  electronAffinity: {
    label: 'Electron Affinity',
    unitTex: '\\mathrm{kJ/mol}',
    color: '#d97706',
    stroke: '#b45309',
    fill: '#fef3c7',
  },
  ionization: {
    label: '1st Ionization',
    unitTex: '\\mathrm{kJ/mol}',
    color: '#4338ca',
    stroke: '#4338ca',
    fill: '#e0e7ff',
  },
  electronegativity: {
    label: 'Electronegativity',
    unitTex: '\\text{Pauling}',
    color: '#1d4ed8',
    stroke: '#1d4ed8',
    fill: '#dbeafe',
  },
};

function readMetricValue(el: ChemicalElement, metric: TrendMetric): { val: number | null; unbound?: boolean } {
  if (metric === 'radius') {
    return { val: getAtomicRadiusPm(el.number) };
  }
  if (metric === 'electronAffinity') {
    const ea = getElectronAffinity(el.number);
    if (!ea) return { val: null };
    return { val: ea.kjMol, unbound: ea.unbound };
  }
  if (metric === 'ionization') {
    return { val: el.ionizationEnergy };
  }
  return { val: el.electronegativity };
}

export function PeriodicTrendPanel({ element, onSelectElement }: PeriodicTrendPanelProps) {
  const [metric, setMetric] = useState<TrendMetric>('radius');
  const [axis, setAxis] = useState<TrendAxis>('period');

  // If element lacks a group (f-block lanthanides/actinides), gracefully fall back to period
  const effectiveAxis: TrendAxis = axis === 'group' && element.group === null ? 'period' : axis;

  const seriesElements = useMemo(() => {
    if (effectiveAxis === 'group' && element.group !== null) {
      return ELEMENTS.filter((e) => e.group === element.group).sort((a, b) => a.period - b.period);
    }
    // Same period main grid elements (or same f-block series if lanthanide/actinide)
    if (element.category === 'lanthanide' || element.category === 'actinide') {
      return ELEMENTS.filter((e) => e.category === element.category).sort((a, b) => a.number - b.number);
    }
    return ELEMENTS.filter(
      (e) => e.period === element.period && e.category !== 'lanthanide' && e.category !== 'actinide'
    ).sort((a, b) => a.number - b.number);
  }, [element, effectiveAxis]);

  const points = useMemo(() => {
    return seriesElements.map((el) => {
      const { val, unbound } = readMetricValue(el, metric);
      return { el, val, unbound };
    });
  }, [seriesElements, metric]);

  const validValues = points.map((p) => p.val).filter((v): v is number => v !== null);
  const maxVal = validValues.length > 0 ? Math.max(...validValues, 1) : 1;

  const W = 760;
  const H = 176;
  const padL = 48;
  const padR = 20;
  const padT = 22;
  const padB = 34;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const toX = (idx: number) =>
    points.length <= 1 ? padL + plotW / 2 : padL + (idx / (points.length - 1)) * plotW;
  const toY = (v: number) => padT + plotH - (v / (maxVal * 1.12)) * plotH;

  // Build connected segments over contiguous non-null points
  const segmentPaths = useMemo(() => {
    const paths: string[] = [];
    let current: string[] = [];
    points.forEach((pt, idx) => {
      if (pt.val !== null) {
        const prefix = current.length === 0 ? 'M' : 'L';
        current.push(`${prefix}${toX(idx).toFixed(1)},${toY(pt.val).toFixed(1)}`);
      } else if (current.length > 0) {
        if (current.length > 1) paths.push(current.join(' '));
        current = [];
      }
    });
    if (current.length > 1) paths.push(current.join(' '));
    return paths;
  }, [points, maxVal]);

  const meta = METRIC_META[metric];
  const scopeLabel =
    effectiveAxis === 'group' && element.group !== null
      ? `Group ${element.group}`
      : element.category === 'lanthanide'
        ? 'Lanthanide Series'
        : element.category === 'actinide'
          ? 'Actinide Series'
          : `Period ${element.period}`;

  return (
    <div className="mt-6 border-t border-slate-200 pt-6">
      <div className="flex flex-col justify-between gap-3 lg:flex-row lg:items-end">
        <div>
          <h4 className="text-sm font-semibold text-slate-900">
            Periodic Trend Explorer ({scopeLabel})
          </h4>
          <p className="mt-0.5 text-xs text-slate-500">
            Compare {meta.label.toLowerCase()} (<KatexInline tex={meta.unitTex} />) across{' '}
            {scopeLabel.toLowerCase()}. Click any node to inspect that element.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Metric Switcher */}
          <div className="flex items-center gap-1.5">
            <label htmlFor="trend-metric-select" className="text-[11px] font-medium text-slate-500">
              Property
            </label>
            <select
              id="trend-metric-select"
              value={metric}
              onChange={(e) => setMetric(e.target.value as TrendMetric)}
              className="rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-800 focus:border-blue-600 focus:outline-none cursor-pointer"
            >
              {(Object.keys(METRIC_META) as TrendMetric[]).map((key) => (
                <option key={key} value={key}>
                  {METRIC_META[key].label}
                </option>
              ))}
            </select>
          </div>

          {/* Period vs Group Dropdown */}
          <div className="flex items-center gap-1.5">
            <label htmlFor="trend-axis-select" className="text-[11px] font-medium text-slate-500">
              Slice
            </label>
            <select
              id="trend-axis-select"
              value={effectiveAxis}
              onChange={(e) => setAxis(e.target.value as TrendAxis)}
              className="rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-800 focus:border-blue-600 focus:outline-none cursor-pointer"
            >
              <option value="period">Period</option>
              <option value="group" disabled={element.group === null}>
                Group
              </option>
            </select>
          </div>
        </div>
      </div>

      {/* Interactive Trend SVG */}
      <div className="relative mt-3 rounded-xl border border-slate-200 bg-slate-50 p-3 pl-7">
        <div className="pointer-events-none absolute left-2 top-1/2 -translate-y-1/2 -rotate-90 text-[10px] font-medium text-slate-500 whitespace-nowrap">
          <KatexInline tex={meta.unitTex} />
        </div>
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="h-auto w-full select-none"
          role="img"
          aria-label={`${meta.label} trend across ${scopeLabel}`}
        >
          {/* Baseline & Midline */}
          <line x1={padL} y1={toY(0)} x2={W - padR} y2={toY(0)} stroke="#cbd5e1" strokeWidth="1.2" />
          <line
            x1={padL}
            y1={toY(maxVal * 0.5)}
            x2={W - padR}
            y2={toY(maxVal * 0.5)}
            stroke="#e2e8f0"
            strokeWidth="1"
            strokeDasharray="3 3"
          />
          <text x={padL - 8} y={toY(maxVal) + 4} textAnchor="end" className="fill-slate-400 text-[10px] tabular-nums">
            {metric === 'electronegativity' ? maxVal.toFixed(1) : Math.round(maxVal)}
          </text>
          <text x={padL - 8} y={toY(0) + 3} textAnchor="end" className="fill-slate-400 text-[10px] tabular-nums">
            0
          </text>

          {/* Trend Curve */}
          {segmentPaths.map((d, i) => (
            <path
              key={i}
              d={d}
              fill="none"
              stroke={meta.stroke}
              strokeWidth="2.2"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          ))}

          {/* Data Points */}
          {points.map((pt, idx) => {
            const cx = toX(idx);
            const isSelected = pt.el.number === element.number;
            const cy = pt.val !== null ? toY(pt.val) : toY(0);

            return (
              <g
                key={pt.el.number}
                onClick={() => onSelectElement(pt.el.number)}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                aria-label={`Select ${pt.el.name}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectElement(pt.el.number);
                  }
                }}
              >
                <rect x={cx - 16} y={padT - 8} width={32} height={H - padT + 4} fill="transparent" />

                {isSelected && (
                  <line
                    x1={cx}
                    y1={padT - 4}
                    x2={cx}
                    y2={toY(0)}
                    stroke={meta.stroke}
                    strokeWidth="1.1"
                    strokeDasharray="3 3"
                    strokeOpacity="0.55"
                  />
                )}

                {pt.val !== null ? (
                  <>
                    {isSelected && (
                      <circle cx={cx} cy={cy} r={8.5} fill={meta.fill} stroke={meta.stroke} strokeWidth="1" />
                    )}
                    <circle
                      cx={cx}
                      cy={cy}
                      r={isSelected ? 4.8 : 3.6}
                      fill={isSelected ? meta.stroke : '#ffffff'}
                      stroke={meta.stroke}
                      strokeWidth="1.8"
                    />
                    {(isSelected || points.length <= 10) && (
                      <text
                        x={cx}
                        y={cy - 10}
                        textAnchor="middle"
                        className={`text-[9.5px] font-semibold tabular-nums ${
                          isSelected ? 'fill-slate-900' : 'fill-slate-500'
                        }`}
                      >
                        {pt.unbound
                          ? '<0'
                          : metric === 'electronegativity'
                            ? pt.val.toFixed(2)
                            : Math.round(pt.val)}
                      </text>
                    )}
                  </>
                ) : (
                  <circle cx={cx} cy={toY(0)} r={2.5} fill="#cbd5e1" />
                )}

                <text
                  x={cx}
                  y={H - 10}
                  textAnchor="middle"
                  className={`text-[10px] font-semibold ${
                    isSelected ? 'fill-blue-700' : 'fill-slate-600'
                  }`}
                >
                  {pt.el.symbol}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
