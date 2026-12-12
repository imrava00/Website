import { useMemo } from 'react';
import { RotateCcw } from 'lucide-react';
import {
  SIMPLE_MOLECULES,
  VSEPR_SPECS,
  computeCoulsonHybridization,
  computeNetDipoleVector,
  getAngleControlSpec,
  type AtomAppearance,
  type SimpleMoleculePreset,
  type VseprClassId,
} from '../data/vsepr';
import { KatexInline } from './KatexInline';
import { LatexSelect } from './LatexSelect';
import type { VseprBondSite } from './VseprViewer3D';

interface VseprAnalyzerPanelProps {
  vseprId: VseprClassId;
  centralAtom: AtomAppearance;
  outerBonds: VseprBondSite[];
  liveAngle: number;
  defaultAngle: number;
  onChangeAngle: (angle: number) => void;
  onResetAngle: () => void;
  onSelectPreset: (mol: SimpleMoleculePreset) => void;
  activePresetId: string | null;
}

const BENCHMARK_IDS = ['ch4', 'nh3', 'h2o', 'co2', 'so2', 'sf4', 'clf3', 'brf5'];

export function VseprAnalyzerPanel({
  vseprId,
  centralAtom,
  outerBonds,
  liveAngle,
  defaultAngle,
  onChangeAngle,
  onResetAngle,
  onSelectPreset,
  activePresetId,
}: VseprAnalyzerPanelProps) {
  const spec = VSEPR_SPECS[vseprId];
  const angleSpec = useMemo(
    () => getAngleControlSpec(vseprId, defaultAngle),
    [vseprId, defaultAngle]
  );

  const dipoleInfo = useMemo(
    () => computeNetDipoleVector(vseprId, centralAtom, outerBonds, liveAngle),
    [vseprId, centralAtom, outerBonds, liveAngle]
  );

  const coulson = useMemo(
    () => computeCoulsonHybridization(vseprId, liveAngle),
    [vseprId, liveAngle]
  );

  const isModified = Math.abs(liveAngle - defaultAngle) >= 0.25;

  // Build Net Dipole vs. Bond Angle curve for adjustable geometries
  const curveData = useMemo(() => {
    if (!angleSpec.adjustable) return null;
    const samples = 48;
    const pts: Array<{ angle: number; mag: number }> = [];
    let maxMag = 0.5;
    for (let i = 0; i <= samples; i++) {
      const a = angleSpec.min + (i / samples) * (angleSpec.max - angleSpec.min);
      const { netMagnitude } = computeNetDipoleVector(vseprId, centralAtom, outerBonds, a);
      if (netMagnitude > maxMag) maxMag = netMagnitude;
      pts.push({ angle: a, mag: netMagnitude });
    }
    const defaultMag = computeNetDipoleVector(
      vseprId,
      centralAtom,
      outerBonds,
      defaultAngle
    ).netMagnitude;
    return { pts, maxMag: maxMag * 1.12, defaultMag };
  }, [angleSpec, vseprId, centralAtom, outerBonds, defaultAngle]);

  const benchmarks = useMemo(
    () =>
      BENCHMARK_IDS.map((id) => SIMPLE_MOLECULES.find((m) => m.id === id)).filter(
        (m): m is SimpleMoleculePreset => Boolean(m)
      ),
    []
  );

  // SVG layout constants
  const W = 480;
  const H = 178;
  const padL = 44;
  const padR = 18;
  const padT = 18;
  const padB = 30;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const toX = (ang: number) =>
    padL + ((ang - angleSpec.min) / Math.max(1, angleSpec.max - angleSpec.min)) * plotW;
  const toY = (mag: number, maxM: number) => padT + plotH - (mag / maxM) * plotH;

  return (
    <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      {/* Header Row */}
      <div className="flex flex-col justify-between gap-3 border-b border-slate-200 pb-4 sm:flex-row sm:items-end dark:border-slate-800">
        <div>
          <h3 className="font-serif text-xl font-semibold text-slate-900 dark:text-slate-100">
            Bond Angle Deformation, Polarity &amp; Orbital Hybridization
          </h3>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
            Adjust the bond angle to deform the 3D molecule in real time and observe vector dipole
            cancellation alongside Coulson&apos;s{' '}
            <KatexInline tex="1 + \lambda\cos\theta = 0" /> hybridization shift.
          </p>
        </div>

        {angleSpec.adjustable && (
          <div className="flex items-center gap-2 self-start sm:self-auto">
            <button
              type="button"
              onClick={onResetAngle}
              disabled={!isModified}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset (<KatexInline tex={`${defaultAngle.toFixed(1)}^\\circ`} />)
            </button>
          </div>
        )}
      </div>

      {/* Main 2-Column Content */}
      <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Live Slider + Curve + Coulson Metrics */}
        <div className="space-y-4 lg:col-span-6">
          {/* Angle Slider or Symmetry Lock Notice */}
          <div className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950">
            {angleSpec.adjustable ? (
              <div>
                <div className="flex items-center justify-between gap-2 text-xs">
                  <label htmlFor="vsepr-angle-slider" className="font-semibold text-slate-800 dark:text-slate-200">
                    <KatexInline tex={angleSpec.angleLabelTex} />
                  </label>
                  <span className="font-medium text-blue-700 tabular-nums dark:text-blue-400">
                    <KatexInline tex={`${liveAngle.toFixed(1)}^\\circ`} />{' '}
                    <span className="text-slate-400 dark:text-slate-500">
                      (range <KatexInline tex={`${angleSpec.min}^\\circ\\text{–}${angleSpec.max}^\\circ`} />)
                    </span>
                  </span>
                </div>
                <input
                  id="vsepr-angle-slider"
                  type="range"
                  min={angleSpec.min}
                  max={angleSpec.max}
                  step={angleSpec.step}
                  value={liveAngle}
                  onChange={(e) => onChangeAngle(parseFloat(e.target.value))}
                  className="mt-2.5 h-2 w-full cursor-pointer accent-blue-700 dark:accent-blue-500"
                />
                <div className="mt-1 flex justify-between text-[11px] text-slate-500 tabular-nums dark:text-slate-400">
                  <span>
                    <KatexInline tex={`${angleSpec.min}^\\circ`} />
                  </span>
                  <span>
                    Equilibrium: <KatexInline tex={`${defaultAngle.toFixed(1)}^\\circ`} />
                  </span>
                  <span>
                    <KatexInline tex={`${angleSpec.max}^\\circ`} />
                  </span>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-between gap-3 text-xs">
                <div>
                  <p className="font-semibold text-slate-800 dark:text-slate-200">
                    Symmetry-Locked Geometry (<KatexInline tex={spec.pointGroupTex} />)
                  </p>
                  <p className="mt-0.5 text-slate-600 dark:text-slate-400">
                    All bond angles in {spec.molecularGeometry.toLowerCase()} geometry are fixed by{' '}
                    <KatexInline tex={spec.pointGroupTex} /> symmetry, ensuring exact vector
                    cancellation when outer ligands are identical.
                  </p>
                </div>
                <span className="shrink-0 font-latex text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                  <KatexInline tex={angleSpec.angleLabelTex} />
                </span>
              </div>
            )}
          </div>

          {/* SVG Curve or Symmetry Vector Projection */}
          <div className="rounded-lg border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950">
            {curveData ? (
              <>
                <div className="mb-1.5 flex items-center justify-between text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  <span>
                    Net Bond Dipole <KatexInline tex="|\sum \Delta\chi\,\hat{u}_i|" /> vs. Angle{' '}
                    <KatexInline tex="\theta" />
                  </span>
                  <span className="text-emerald-700 tabular-nums dark:text-emerald-400">
                    Current: {dipoleInfo.netMagnitude.toFixed(2)}
                  </span>
                </div>
                <div className="relative pl-6 pb-5">
                  <span className="pointer-events-none absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2 -rotate-90 text-[11px] font-medium text-slate-600 whitespace-nowrap ml-2.5 dark:text-slate-400">
                    <KatexInline tex="|\vec{\mu}_{\mathrm{net}}|" />
                  </span>
                  <svg
                    viewBox={`0 0 ${W} ${H}`}
                    className="h-auto w-full select-none"
                    role="img"
                    aria-label="Net dipole magnitude as a function of bond angle"
                  >
                  {/* Baseline & Midlines */}
                  <line
                    x1={padL}
                    y1={toY(0, curveData.maxMag)}
                    x2={W - padR}
                    y2={toY(0, curveData.maxMag)}
                    stroke="var(--diagram-border)"
                    strokeWidth="1.1"
                  />
                  {[0.5, 1].map((frac) => {
                    const val = (curveData.maxMag / 1.12) * frac;
                    const y = toY(val, curveData.maxMag);
                    return (
                      <g key={frac}>
                        <line
                          x1={padL}
                          y1={y}
                          x2={W - padR}
                          y2={y}
                          stroke="var(--diagram-grid)"
                          strokeDasharray="3 3"
                          strokeWidth="1"
                        />
                        <text
                          x={padL - 6}
                          y={y + 3}
                          textAnchor="end"
                          fontSize="10"
                          fill="var(--diagram-muted)"
                          className="tabular-nums"
                        >
                          {val.toFixed(1)}
                        </text>
                      </g>
                    );
                  })}
                  <text
                    x={padL - 6}
                    y={toY(0, curveData.maxMag) + 3}
                    textAnchor="end"
                    fontSize="10"
                    fill="var(--diagram-muted)"
                  >
                    0
                  </text>

                  {/* Area under curve */}
                  <path
                    d={`${curveData.pts
                      .map(
                        (p, idx) =>
                          `${idx === 0 ? 'M' : 'L'}${toX(p.angle).toFixed(1)},${toY(
                            p.mag,
                            curveData.maxMag
                          ).toFixed(1)}`
                      )
                      .join(' ')} L${toX(angleSpec.max).toFixed(1)},${toY(
                      0,
                      curveData.maxMag
                    ).toFixed(1)} L${toX(angleSpec.min).toFixed(1)},${toY(
                      0,
                      curveData.maxMag
                    ).toFixed(1)} Z`}
                    fill="#10b981"
                    fillOpacity="0.1"
                  />

                  {/* Dipole curve path */}
                  <path
                    d={curveData.pts
                      .map(
                        (p, idx) =>
                          `${idx === 0 ? 'M' : 'L'}${toX(p.angle).toFixed(1)},${toY(
                            p.mag,
                            curveData.maxMag
                          ).toFixed(1)}`
                      )
                      .join(' ')}
                    fill="none"
                    stroke="var(--diagram-emerald)"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />

                  {/* Equilibrium angle marker */}
                  <line
                    x1={toX(defaultAngle)}
                    y1={padT}
                    x2={toX(defaultAngle)}
                    y2={padT + plotH}
                    stroke="var(--diagram-muted)"
                    strokeDasharray="4 3"
                    strokeWidth="1.1"
                  />
                  <circle
                    cx={toX(defaultAngle)}
                    cy={toY(curveData.defaultMag, curveData.maxMag)}
                    r="3.5"
                    fill="var(--diagram-surface)"
                    stroke="var(--diagram-ink-soft)"
                    strokeWidth="1.6"
                  />

                  {/* Active angle vertical guide & dot */}
                  <line
                    x1={toX(liveAngle)}
                    y1={padT}
                    x2={toX(liveAngle)}
                    y2={padT + plotH}
                    stroke="var(--diagram-blue)"
                    strokeOpacity="0.35"
                    strokeWidth="1.2"
                  />
                  <circle
                    cx={toX(liveAngle)}
                    cy={toY(dipoleInfo.netMagnitude, curveData.maxMag)}
                    r="5.5"
                    fill="var(--diagram-blue)"
                    stroke="var(--diagram-surface)"
                    strokeWidth="2"
                  />

                  {/* X-axis ticks */}
                  {[0, 0.25, 0.5, 0.75, 1].map((t) => {
                    const ang = angleSpec.min + t * (angleSpec.max - angleSpec.min);
                    return (
                      <text
                        key={t}
                        x={toX(ang)}
                        y={H - 8}
                        textAnchor="middle"
                        fontSize="10"
                        fill="var(--diagram-muted)"
                        className="tabular-nums"
                      >
                        {ang.toFixed(0)}°
                      </text>
                    );
                  })}
                  </svg>
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 pl-6 text-center text-[11px] font-medium text-slate-600 dark:text-slate-400">
                    Bond Angle <KatexInline tex="\theta\;(^\circ)" />
                  </div>
                </div>
              </>
            ) : (
              <div>
                <div className="mb-1.5 flex items-center justify-between text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  <span>Equatorial / Planar Vector Projection</span>
                  <span className="text-emerald-700 tabular-nums dark:text-emerald-400">
                    <KatexInline tex="\sum \Delta\chi\,\hat{u}_i = 0" />
                  </span>
                </div>
                <svg
                  viewBox={`0 0 ${W} ${H}`}
                  className="h-auto w-full select-none"
                  role="img"
                  aria-label="Symmetric cancellation of bond dipole vectors"
                >
                  <circle
                    cx={W / 2}
                    cy={H / 2}
                    r="62"
                    fill="none"
                    stroke="var(--diagram-border)"
                    strokeDasharray="4 4"
                    strokeWidth="1.2"
                  />
                  {dipoleInfo.bondTerms.map((term, i) => {
                    const angle = (i / Math.max(1, dipoleInfo.bondTerms.length)) * Math.PI * 2 - Math.PI / 2;
                    const len = 54;
                    const x2 = W / 2 + Math.cos(angle) * len;
                    const y2 = H / 2 + Math.sin(angle) * len;
                    return (
                      <g key={i}>
                        <line
                          x1={W / 2}
                          y1={H / 2}
                          x2={x2}
                          y2={y2}
                          stroke="var(--diagram-blue)"
                          strokeWidth="2"
                        />
                        <circle cx={x2} cy={y2} r="4.5" fill="var(--diagram-blue)" />
                        <text
                          x={W / 2 + Math.cos(angle) * (len + 16)}
                          y={H / 2 + Math.sin(angle) * (len + 16) + 3.5}
                          textAnchor="middle"
                          fontSize="10.5"
                          fontWeight="600"
                          fill="var(--diagram-ink-soft)"
                        >
                          {term.atom.symbol}
                        </text>
                      </g>
                    );
                  })}
                  <circle cx={W / 2} cy={H / 2} r="8" fill="var(--diagram-ink)" />
                  <text
                    x={W / 2}
                    y={H / 2 + 3.5}
                    textAnchor="middle"
                    fontSize="9.5"
                    fontWeight="700"
                    fill="var(--diagram-surface)"
                  >
                    {centralAtom.symbol}
                  </text>
                </svg>
              </div>
            )}
          </div>

          {/* 3-Card Live Readout */}
          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-950">
              <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Net Vector Sum</p>
              <p className="mt-1 text-base font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                {dipoleInfo.netMagnitude.toFixed(2)}
              </p>
              <p
                className={`mt-0.5 text-[11px] font-medium ${
                  dipoleInfo.netMagnitude > 0.04
                    ? 'text-blue-700 dark:text-blue-400'
                    : 'text-emerald-700 dark:text-emerald-400'
                }`}
              >
                {dipoleInfo.netMagnitude > 0.04 ? 'Net Polar' : 'Cancels (Nonpolar)'}
              </p>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-950">
              <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Coulson Hybrid</p>
              <p className="mt-1 text-base font-semibold text-slate-900 dark:text-slate-100">
                <KatexInline tex={coulson.hybridTex} />
              </p>
              <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                {coulson.applicable ? (
                  <>
                    Equivalent <KatexInline tex="s\text{–}p" /> mix
                  </>
                ) : (
                  <>
                    Hypervalent (<KatexInline tex="\mathrm{SN} \ge 5" />)
                  </>
                )}
              </p>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-950">
              <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Bond Character</p>
              {coulson.applicable && coulson.sPercent !== null && coulson.pPercent !== null ? (
                <>
                  <p className="mt-1 text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                    {coulson.sPercent.toFixed(1)}% <KatexInline tex="s" />
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-500 tabular-nums dark:text-slate-400">
                    {coulson.pPercent.toFixed(1)}% <KatexInline tex="p" />
                  </p>
                </>
              ) : (
                <>
                  <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {spec.stericNumber} Domains
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                    <KatexInline tex="3c\text{–}4e / d" /> mix
                  </p>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Right: Bond Electronegativity Table + Repulsion Benchmarks */}
        <div className="flex flex-col justify-between gap-4 lg:col-span-6">
          <div className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950">
            <div className="flex items-center justify-between gap-2">
              <h4 className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                Bond Electronegativity &amp; Vector Contributions
              </h4>
              <span className="text-[11px] text-slate-500 tabular-nums dark:text-slate-400">
                Center:{' '}
                <KatexInline
                  tex={`\\mathrm{${centralAtom.symbol}}\\;(\\chi = ${centralAtom.electronegativity.toFixed(2)})`}
                />
              </span>
            </div>

            <div className="mt-3 overflow-x-auto">
              <table className="w-full text-left text-xs tabular-nums">
                <thead>
                  <tr className="border-b border-slate-200 text-[11px] font-medium text-slate-500 dark:border-slate-800 dark:text-slate-400">
                    <th className="pb-2 pr-3">Bond</th>
                    <th className="pb-2 pr-3">Order</th>
                    <th className="pb-2 pr-3">
                      <KatexInline tex="\chi(\mathrm{X})" />
                    </th>
                    <th className="pb-2 pr-3">
                      <KatexInline tex="\Delta\chi = \chi(\mathrm{X}) - \chi(\mathrm{A})" />
                    </th>
                    <th className="pb-2">Dipole Direction</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {dipoleInfo.bondTerms.map((term, idx) => {
                    const order = outerBonds[idx]?.bondOrder ?? 1;
                    return (
                      <tr key={idx} className="text-slate-700 dark:text-slate-300">
                        <td className="py-1.5 pr-3 font-semibold text-slate-900 dark:text-slate-100">
                          <KatexInline
                            tex={`\\mathrm{${centralAtom.symbol}}${order === 3 ? '\\equiv' : order === 2 ? '=' : '-'}\\mathrm{${term.atom.symbol}}`}
                          />
                        </td>
                        <td className="py-1.5 pr-3 text-slate-500 dark:text-slate-400">{order}</td>
                        <td className="py-1.5 pr-3">{term.atom.electronegativity.toFixed(2)}</td>
                        <td
                          className={`py-1.5 pr-3 font-medium ${
                            term.deltaChi >= 0
                              ? 'text-sky-700 dark:text-sky-400'
                              : 'text-amber-700 dark:text-amber-400'
                          }`}
                        >
                          {term.deltaChi >= 0 ? '+' : ''}
                          {term.deltaChi.toFixed(2)}
                        </td>
                        <td className="py-1.5 font-medium text-slate-800 dark:text-slate-200">
                          {Math.abs(term.deltaChi) < 0.04 ? (
                            'Covalent (nonpolar)'
                          ) : term.deltaChi > 0 ? (
                            <KatexInline
                              tex={`\\mathrm{${centralAtom.symbol}} \\to \\mathrm{${term.atom.symbol}}`}
                            />
                          ) : (
                            <KatexInline
                              tex={`\\mathrm{${term.atom.symbol}} \\to \\mathrm{${centralAtom.symbol}}`}
                            />
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Lone-Pair Compression Benchmarks */}
          <div className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950">
            <label
              htmlFor="vsepr-benchmark-select"
              className="block text-xs font-semibold text-slate-800 dark:text-slate-200"
            >
              Experimental Angle Benchmarks (LP–BP &gt; BP–BP Repulsion)
            </label>
            <p className="mt-1 text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
              Compare how adding lone pairs or bending bonds alters experimental angles and{' '}
              <KatexInline tex="s" />-character (Bent&apos;s rule: lone pairs accumulate{' '}
              <KatexInline tex="s" />-character, leaving bonds with higher{' '}
              <KatexInline tex="p" />-character).
            </p>
            <LatexSelect
              id="vsepr-benchmark-select"
              ariaLabel="Select experimental benchmark molecule"
              menuPosition="top"
              className="mt-3 w-full"
              value={
                activePresetId && benchmarks.some((m) => m.id === activePresetId)
                  ? activePresetId
                  : ''
              }
              onChange={(val) => {
                const mol = benchmarks.find((m) => m.id === val);
                if (mol) onSelectPreset(mol);
              }}
              options={[
                {
                  value: '',
                  label: (
                    <span className="text-slate-500 dark:text-slate-400">
                      Choose an experimental benchmark molecule
                    </span>
                  ),
                  disabled: true,
                },
                ...benchmarks.map((mol) => ({
                  value: mol.id,
                  label: (
                    <span className="flex items-center gap-1.5">
                      <span>{mol.name}</span>
                      {mol.angleDegrees !== undefined && (
                        <span className="text-slate-500 dark:text-slate-400">
                          (<KatexInline tex={`${mol.angleDegrees}^\\circ`} />)
                        </span>
                      )}
                    </span>
                  ),
                })),
              ]}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
