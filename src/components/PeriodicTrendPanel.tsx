import { useMemo, useState } from 'react';
import { ELEMENTS, type ChemicalElement } from '../data/elements';
import { getAtomicRadiusPm, getElectronAffinity } from '../data/periodicProperties';
import { KatexInline, KatexProse } from './KatexInline';

type TrendMetric = 'radius' | 'electronAffinity' | 'ionization' | 'electronegativity';
type TrendAxis = 'period' | 'group';

interface PeriodicTrendPanelProps {
  element: ChemicalElement;
  onSelectElement: (atomicNumber: number) => void;
}

interface MetricMeta {
  label: string;
  symbolTex: string;
  unitTex: string;
  color: string;
  stroke: string;
  fill: string;
  periodMechanism: string;
  groupMechanism: string;
  fBlockMechanism: string;
  anomalyNote: string;
}

const METRIC_META: Record<TrendMetric, MetricMeta> = {
  radius: {
    label: 'Atomic Radius',
    symbolTex: 'r_{\\mathrm{cov}}',
    unitTex: '\\mathrm{pm}',
    color: '#0f766e',
    stroke: '#0f766e',
    fill: '#ccfbf1',
    periodMechanism:
      'Across a period from left to right, protons are added to the nucleus while valence electrons enter the same principal shell $n$. Core shielding rises less than nuclear charge $Z$, so effective nuclear charge $Z_{\\mathrm{eff}} = Z - \\sigma$ increases and pulls the valence orbitals closer, decreasing $r_{\\mathrm{cov}}$.',
    groupMechanism:
      'Down a group, each step adds a new principal energy shell ($n \\to n + 1$). Increased radial extent and inner-shell electron shielding outweigh the higher nuclear charge, expanding atomic radius.',
    fBlockMechanism:
      'Across the $4f$ lanthanides (and $5f$ actinides), poor shielding by diffuse $f$ orbitals causes $Z_{\\mathrm{eff}}$ to climb steadily, producing the gradual lanthanide contraction (with localized peaks at $\\mathrm{Eu}$ and $\\mathrm{Yb}$ due to divalent $4f^7 6s^2$ and $4f^{14} 6s^2$ metallic radii).',
    anomalyNote:
      'In the $d$-block, radii level off or rise slightly near the end of each row ($\\mathrm{Cu},\\;\\mathrm{Zn}$) as filled $d^{10}$ subshells add inter-electronic repulsion; noble-gas values reflect van der Waals/covalent radii.',
  },
  electronAffinity: {
    label: 'Electron Affinity',
    symbolTex: '\\mathrm{EA}_1',
    unitTex: '\\mathrm{kJ/mol}',
    color: '#d97706',
    stroke: '#b45309',
    fill: '#fef3c7',
    periodMechanism:
      'Across a period, increasing $Z_{\\mathrm{eff}}$ and shrinking atomic radius stabilize an incoming electron, making $\\mathrm{EA}_1$ (energy released upon $X(\\mathrm{g}) + e^- \\to X^-(\\mathrm{g})$) generally more exothermic toward the halogens.',
    groupMechanism:
      'Down a group, an added electron occupies a larger, higher-$n$ orbital farther from the nucleus, so $\\mathrm{EA}_1$ typically becomes less exothermic, except from Period 2 to Period 3, where compact $2p$ orbitals suffer strong electron–electron repulsion (making $\\mathrm{Cl} > \\mathrm{F}$ and $\\mathrm{S} > \\mathrm{O}$).',
    fBlockMechanism:
      'Lanthanide and actinide electron affinities stay relatively small because added electrons enter shielded $5d/6s$ or $4f/5f$ levels with weak net stabilization; half-filled $f^7$ and closed $f^{14}$ configurations resist electron attachment.',
    anomalyNote:
      'Unbound species ($\\mathrm{EA}_1 < 0$) occur at closed-subshell configurations ($ns^2$ alkaline earths, $ns^2 np^6$ noble gases, $d^{10} s^2$ Group 12) and half-filled $np^3$ nitrogen, where pairing or promoting an electron into a higher shell is unfavorable.',
  },
  ionization: {
    label: '1st Ionization Energy',
    symbolTex: '\\mathrm{IE}_1',
    unitTex: '\\mathrm{kJ/mol}',
    color: '#4338ca',
    stroke: '#4338ca',
    fill: '#e0e7ff',
    periodMechanism:
      'Across a period, higher $Z_{\\mathrm{eff}}$ and smaller radius bind the outermost electron more tightly, raising $\\mathrm{IE}_1$ from alkali metals to a peak at the noble gas.',
    groupMechanism:
      'Down a group, valence electrons sit at larger principal quantum numbers $n$ and are screened by additional core shells, reducing Coulombic attraction and lowering $\\mathrm{IE}_1$.',
    fBlockMechanism:
      'Across the $f$-block, $\\mathrm{IE}_1$ increases gradually due to rising $Z_{\\mathrm{eff}}$ and lanthanide contraction, because outer $6s$ (or $7s$) electrons remain tightly held while $4f$ electrons screen poorly.',
    anomalyNote:
      'Two classic period dips break monotonicity: Group $2 \\to 13$ ($ns^2 \\to np^1$, where the higher-energy $p$ electron is better shielded by $ns^2$) and Group $15 \\to 16$ ($np^3 \\to np^4$, where spin-pairing repulsion in one $p$ orbital eases removal).',
  },
  electronegativity: {
    label: 'Electronegativity',
    symbolTex: '\\chi_{\\mathrm{P}}',
    unitTex: '\\text{Pauling}',
    color: '#1d4ed8',
    stroke: '#1d4ed8',
    fill: '#dbeafe',
    periodMechanism:
      'Across a period, rising $Z_{\\mathrm{eff}}$ and decreasing covalent radius strengthen a nucleus’s pull on shared bonding electrons, increasing Pauling electronegativity $\\chi_{\\mathrm{P}}$ toward $\\mathrm{F} = 3.98$.',
    groupMechanism:
      'Down a group, larger valence shell radius places bonding electron density farther from the nucleus with greater core screening, decreasing $\\chi_{\\mathrm{P}}$ (with minor $d$-block/relativistic plateaus such as $\\mathrm{Au} = 2.54$).',
    fBlockMechanism:
      'Lanthanides and actinides exhibit low, narrowly clustered Pauling values ($\\chi_{\\mathrm{P}} \\approx 1.1\\text{–}1.5$) because valence $6s/5d$ bonding electrons are well shielded from the core.',
    anomalyNote:
      'Most noble gases lack standard Pauling values because they rarely form covalent bonds (except heavy $\\mathrm{Kr}$ and $\\mathrm{Xe}$ in fluorides/oxides). Transition metals show small horizontal variation as $(n-1)d$ electrons partially screen outer $ns$ electrons.',
  },
};

function readMetricValue(
  el: ChemicalElement,
  metric: TrendMetric
): { val: number | null; unbound?: boolean } {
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

function formatMetricNumber(val: number, metric: TrendMetric, unbound?: boolean): string {
  if (unbound) return '< 0';
  if (metric === 'electronegativity') return val.toFixed(2);
  return String(Math.round(val));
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
    if (element.category === 'lanthanide' || element.category === 'actinide') {
      return ELEMENTS.filter((e) => e.category === element.category).sort(
        (a, b) => a.number - b.number
      );
    }
    return ELEMENTS.filter(
      (e) =>
        e.period === element.period &&
        e.category !== 'lanthanide' &&
        e.category !== 'actinide'
    ).sort((a, b) => a.number - b.number);
  }, [element, effectiveAxis]);

  const points = useMemo(() => {
    return seriesElements.map((el) => {
      const { val, unbound } = readMetricValue(el, metric);
      return { el, val, unbound };
    });
  }, [seriesElements, metric]);

  const validPoints = points.filter(
    (p): p is { el: ChemicalElement; val: number; unbound: boolean | undefined } => p.val !== null
  );
  const maxVal = validPoints.length > 0 ? Math.max(...validPoints.map((p) => p.val), 1) : 1;

  // Resized chart geometry for clearer vertical separation and uncluttered labels
  const W = 820;
  const H = 292;
  const padL = 56;
  const padR = 28;
  const padT = 30;
  const padB = 46;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const yCeiling = maxVal * 1.15;

  const toX = (idx: number) =>
    points.length <= 1 ? padL + plotW / 2 : padL + (idx / (points.length - 1)) * plotW;
  const toY = (v: number) => padT + plotH - (v / yCeiling) * plotH;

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
  }, [points, yCeiling]);

  const areaPaths = useMemo(() => {
    const paths: string[] = [];
    let current: Array<{ x: number; y: number }> = [];
    const baseY = toY(0);
    points.forEach((pt, idx) => {
      if (pt.val !== null) {
        current.push({ x: toX(idx), y: toY(pt.val) });
      } else if (current.length > 0) {
        if (current.length > 1) {
          const line = current
            .map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`)
            .join(' ');
          paths.push(
            `${line} L${current[current.length - 1].x.toFixed(1)},${baseY.toFixed(1)} L${current[0].x.toFixed(1)},${baseY.toFixed(1)} Z`
          );
        }
        current = [];
      }
    });
    if (current.length > 1) {
      const line = current
        .map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`)
        .join(' ');
      paths.push(
        `${line} L${current[current.length - 1].x.toFixed(1)},${baseY.toFixed(1)} L${current[0].x.toFixed(1)},${baseY.toFixed(1)} Z`
      );
    }
    return paths;
  }, [points, yCeiling]);

  const meta = METRIC_META[metric];
  const isFBlock = element.category === 'lanthanide' || element.category === 'actinide';
  const scopeLabel =
    effectiveAxis === 'group' && element.group !== null
      ? `Group ${element.group}`
      : element.category === 'lanthanide'
        ? 'Lanthanide Series'
        : element.category === 'actinide'
          ? 'Actinide Series'
          : `Period ${element.period}`;

  const selectedPoint = points.find((p) => p.el.number === element.number);
  const seriesStats = useMemo(() => {
    if (validPoints.length === 0) return null;
    let minPt = validPoints[0];
    let maxPt = validPoints[0];
    for (const pt of validPoints) {
      if (pt.val < minPt.val) minPt = pt;
      if (pt.val > maxPt.val) maxPt = pt;
    }
    return { minPt, maxPt };
  }, [validPoints]);

  const yTicks = [0, 0.25, 0.5, 0.75, 1].map((frac) => maxVal * frac);

  const primaryMechanism =
    effectiveAxis === 'group'
      ? meta.groupMechanism
      : isFBlock
        ? meta.fBlockMechanism
        : meta.periodMechanism;

  return (
    <div className="mt-6 border-t border-slate-200 pt-6 dark:border-slate-800">
      <div className="flex flex-col justify-between gap-3 lg:flex-row lg:items-end">
        <div>
          <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            Periodic Trend Explorer ({scopeLabel})
          </h4>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            Compare {meta.label.toLowerCase()} (<KatexInline tex={`${meta.symbolTex}`} /> in{' '}
            <KatexInline tex={meta.unitTex} />) across {scopeLabel.toLowerCase()}. Click any node to
            inspect that element.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Metric Switcher */}
          <div className="flex items-center gap-1.5">
            <label htmlFor="trend-metric-select" className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              Property
            </label>
            <select
              id="trend-metric-select"
              value={metric}
              onChange={(e) => setMetric(e.target.value as TrendMetric)}
              className="rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-800 focus:border-blue-600 focus:outline-none cursor-pointer dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-blue-500"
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
            <label htmlFor="trend-axis-select" className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              Slice
            </label>
            <select
              id="trend-axis-select"
              value={effectiveAxis}
              onChange={(e) => setAxis(e.target.value as TrendAxis)}
              className="rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-800 focus:border-blue-600 focus:outline-none cursor-pointer dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-blue-500"
            >
              <option value="period">Period</option>
              <option value="group" disabled={element.group === null}>
                Group
              </option>
            </select>
          </div>
        </div>
      </div>

      {/* Interactive Trend SVG + Side Explanation */}
      <div className="mt-4 grid grid-cols-1 gap-5 xl:grid-cols-12 xl:items-stretch">
        <div className="xl:col-span-8 relative flex flex-col justify-center rounded-xl border border-slate-200 bg-slate-50 p-4 pl-8 dark:border-slate-800 dark:bg-slate-950/70">
          <div className="pointer-events-none absolute left-2 top-1/2 -translate-y-1/2 -rotate-90 text-[10px] font-medium text-slate-500 whitespace-nowrap dark:text-slate-400">
            <KatexInline tex={meta.unitTex} />
          </div>
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="h-auto w-full select-none"
            role="img"
            aria-label={`${meta.label} trend across ${scopeLabel}`}
          >
            {/* Horizontal Gridlines & Y-Axis Ticks */}
            {yTicks.map((tickVal, idx) => {
              const y = toY(tickVal);
              const isZero = idx === 0;
              return (
                <g key={idx}>
                  <line
                    x1={padL}
                    y1={y}
                    x2={W - padR}
                    y2={y}
                    stroke={isZero ? 'var(--diagram-border)' : 'var(--diagram-grid)'}
                    strokeWidth={isZero ? 1.3 : 1}
                    strokeDasharray={isZero ? undefined : '3 3'}
                  />
                  <text
                    x={padL - 8}
                    y={y + 3.5}
                    textAnchor="end"
                    className="fill-slate-400 text-[10px] tabular-nums dark:fill-slate-500"
                  >
                    {metric === 'electronegativity'
                      ? tickVal.toFixed(1)
                      : Math.round(tickVal)}
                  </text>
                </g>
              );
            })}

            {/* Subtle Area Under Curve */}
            {areaPaths.map((d, i) => (
              <path key={`area-${i}`} d={d} fill={meta.fill} className="opacity-45 dark:opacity-20" />
            ))}

            {/* Trend Curve */}
            {segmentPaths.map((d, i) => (
              <path
                key={i}
                d={d}
                fill="none"
                stroke={meta.stroke}
                strokeWidth="2.4"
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
                  <rect
                    x={cx - 16}
                    y={padT - 8}
                    width={32}
                    height={H - padT + 4}
                    fill="transparent"
                  />

                  {isSelected && (
                    <line
                      x1={cx}
                      y1={padT - 4}
                      x2={cx}
                      y2={toY(0)}
                      stroke={meta.stroke}
                      strokeWidth="1.2"
                      strokeDasharray="3 3"
                      strokeOpacity="0.6"
                    />
                  )}

                  {pt.val !== null ? (
                    <>
                      {isSelected && (
                        <circle
                          cx={cx}
                          cy={cy}
                          r={9.5}
                          fill={meta.fill}
                          className="dark:fill-slate-800"
                          stroke={meta.stroke}
                          strokeWidth="1.2"
                        />
                      )}
                      <circle
                        cx={cx}
                        cy={cy}
                        r={isSelected ? 5.2 : 4}
                        fill={isSelected ? meta.stroke : 'var(--diagram-surface)'}
                        stroke={meta.stroke}
                        strokeWidth="2"
                      />
                      {(isSelected || points.length <= 12) && (
                        <text
                          x={cx}
                          y={cy - 12}
                          textAnchor="middle"
                          className={`text-[10px] font-semibold tabular-nums ${
                            isSelected
                              ? 'fill-slate-900 dark:fill-slate-100'
                              : 'fill-slate-500 dark:fill-slate-400'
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
                    <circle cx={cx} cy={toY(0)} r={2.8} fill="var(--diagram-border)" />
                  )}

                  <text
                    x={cx}
                    y={H - 22}
                    textAnchor="middle"
                    className={`text-[10.5px] font-semibold ${
                      isSelected
                        ? 'fill-blue-700 dark:fill-blue-400'
                        : 'fill-slate-700 dark:fill-slate-300'
                    }`}
                  >
                    {pt.el.symbol}
                  </text>
                  <text
                    x={cx}
                    y={H - 9}
                    textAnchor="middle"
                    className="fill-slate-400 text-[8.5px] tabular-nums dark:fill-slate-500"
                  >
                    {pt.el.number}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Physical & Periodic Explanation Deck */}
        <div className="xl:col-span-4 flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/70">
          <div className="space-y-3">
            <div className="border-b border-slate-200 pb-2.5 dark:border-slate-800">
              <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                Physical Basis · {scopeLabel}
              </p>
              <h5 className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-slate-100">
                Why {meta.label} Varies Here
              </h5>
            </div>

            <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              <KatexProse text={primaryMechanism} />
            </p>

            <div className="border-t border-slate-200/80 pt-2.5 dark:border-slate-800">
              <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">Subshell &amp; Pairing Exceptions</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                <KatexProse text={meta.anomalyNote} />
              </p>
            </div>
          </div>

          {/* Selected Element Readout & Range Summary */}
          <div className="border-t border-slate-200 pt-3 text-xs text-slate-700 space-y-1.5 tabular-nums dark:border-slate-800 dark:text-slate-300">
            <div className="flex items-baseline justify-between gap-2">
              <span className="font-medium text-slate-500 dark:text-slate-400">
                Selected ({element.symbol}, <KatexInline tex={`Z=${element.number}`} />)
              </span>
              <span className="font-semibold text-slate-900 dark:text-slate-100">
                {selectedPoint && selectedPoint.val !== null ? (
                  <>
                    {formatMetricNumber(selectedPoint.val, metric, selectedPoint.unbound)}{' '}
                    <KatexInline tex={meta.unitTex} />
                  </>
                ) : (
                  'No data'
                )}
              </span>
            </div>
            {seriesStats && (
              <div className="flex items-baseline justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                <span>{scopeLabel} Range</span>
                <span>
                  {seriesStats.minPt.el.symbol} (
                  {formatMetricNumber(seriesStats.minPt.val, metric, seriesStats.minPt.unbound)}) →{' '}
                  {seriesStats.maxPt.el.symbol} (
                  {formatMetricNumber(seriesStats.maxPt.val, metric, seriesStats.maxPt.unbound)}){' '}
                  <KatexInline tex={meta.unitTex} />
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
