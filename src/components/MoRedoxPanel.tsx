import { useMemo } from 'react';
import {
  MO_LEVELS,
  computeMoFilling,
  formatFormulaWithChargeTex,
  type DiatomicSpec,
  type MoFillingSummary,
  type MoLevelSpec,
} from '../data/molecularOrbitals';
import { KatexInline, KatexProse } from './KatexInline';

interface MoRedoxPanelProps {
  diatomic: DiatomicSpec;
  activeCharge: number;
  activeFilling: MoFillingSummary;
  selectedMo: MoLevelSpec;
  onSelectCharge: (charge: number) => void;
}

const CHARGES = [-2, -1, 0, 1, 2] as const;

export function MoRedoxPanel({
  diatomic,
  activeCharge,
  activeFilling,
  selectedMo,
  onSelectCharge,
}: MoRedoxPanelProps) {
  const redoxSeries = useMemo(
    () =>
      CHARGES.map((q) => {
        const summary = computeMoFilling(diatomic, q, activeFilling.effectiveSpMixing);
        const exp = diatomic.experimentalByCharge?.[q];
        return {
          charge: q,
          formulaTex: formatFormulaWithChargeTex(diatomic.formulaTex, q),
          summary,
          exp,
        };
      }),
    [diatomic, activeFilling.effectiveSpMixing]
  );

  // SVG Dimensions for Bond Order & Spin Trend across charge -2 -> +2
  const W = 500;
  const H = 164;
  const padL = 38;
  const padR = 26;
  const padT = 20;
  const padB = 30;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const toX = (idx: number) => padL + (idx / (CHARGES.length - 1)) * plotW;
  const toBoY = (bo: number) => padT + ((3.2 - bo) / 3.2) * plotH;

  const boPolyline = redoxSeries
    .map((pt, i) => `${toX(i).toFixed(1)},${toBoY(pt.summary.bondOrder).toFixed(1)}`)
    .join(' ');

  const homoSpec = MO_LEVELS[activeFilling.homoLevelId];
  const lumoSpec = activeFilling.lumoLevelId ? MO_LEVELS[activeFilling.lumoLevelId] : null;
  const pointGroupTex = diatomic.heteronuclear ? 'C_{\\infty v}' : 'D_{\\infty h}';

  const getSymLabel = (lvl: MoLevelSpec) =>
    diatomic.heteronuclear ? lvl.symmetryCinfV : lvl.symmetryDinfH;

  // Polarization percentages on Atom A vs Atom B for the selected MO
  const cA = selectedMo.kind === 'bonding' ? diatomic.cABonding : diatomic.cBBonding;
  const cB = selectedMo.kind === 'bonding' ? diatomic.cBBonding : diatomic.cABonding;
  const normSq = cA * cA + cB * cB;
  const pctA = Math.round(((cA * cA) / normSq) * 100);
  const pctB = 100 - pctA;

  return (
    <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Left: Redox Ionization Series & Experimental Bond Data */}
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Redox Ionization Trend &amp; Experimental Bond Metrics
            </h3>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              Click any charge state (<KatexInline tex="-2 \to +2" />) to compare bond order, unpaired spins, and measured constants.
            </p>
          </div>
          <div className="flex items-center gap-3 text-[11px] font-medium text-slate-600 dark:text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-blue-700 dark:bg-blue-400" aria-hidden="true" />
              Bond Order
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rotate-45 border border-amber-600 bg-amber-100 dark:border-amber-400 dark:bg-amber-950" aria-hidden="true" />
              Unpaired <KatexInline tex="e^-" />
            </span>
          </div>
        </div>

        {/* SVG Trend Chart */}
        <div className="mt-3 rounded-lg border border-slate-200 bg-white p-2.5 dark:border-slate-800 dark:bg-slate-950">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="h-auto w-full select-none"
            role="img"
            aria-label={`Bond order trend across oxidation states for ${diatomic.name}`}
          >
            <defs>
              <linearGradient id="mo-bo-area-grad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--diagram-blue)" stopOpacity="0.16" />
                <stop offset="100%" stopColor="var(--diagram-blue)" stopOpacity="0.01" />
              </linearGradient>
            </defs>

            {/* Horizontal Gridlines */}
            {[0, 1, 2, 3].map((bo) => {
              const y = toBoY(bo);
              return (
                <g key={bo}>
                  <line
                    x1={padL}
                    y1={y}
                    x2={W - padR}
                    y2={y}
                    stroke={bo === 0 ? 'var(--diagram-border)' : 'var(--diagram-grid)'}
                    strokeWidth="1"
                  />
                  <text
                    x={padL - 10}
                    y={y + 3.5}
                    textAnchor="end"
                    className="fill-slate-400 text-[10px] tabular-nums dark:fill-slate-500"
                  >
                    {bo}
                  </text>
                </g>
              );
            })}

            {/* Subtle Area Fill Under Bond Order Curve */}
            <polygon
              points={`${toX(0).toFixed(1)},${toBoY(0).toFixed(1)} ${boPolyline} ${toX(CHARGES.length - 1).toFixed(1)},${toBoY(0).toFixed(1)}`}
              fill="url(#mo-bo-area-grad)"
            />

            {/* Vertical Dashed Crosshair for Active Charge (Behind Line & Markers) */}
            {redoxSeries.map((pt, idx) => {
              if (pt.charge !== activeCharge) return null;
              const cx = toX(idx);
              return (
                <line
                  key={`guide-${pt.charge}`}
                  x1={cx}
                  y1={padT - 4}
                  x2={cx}
                  y2={toBoY(0)}
                  stroke="var(--diagram-blue)"
                  strokeWidth="1.2"
                  strokeDasharray="3 3"
                  strokeOpacity="0.55"
                />
              );
            })}

            {/* Bond Order Polyline */}
            <polyline
              points={boPolyline}
              fill="none"
              stroke="var(--diagram-blue)"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />

            {/* Interactive Charge Columns & Data Markers */}
            {redoxSeries.map((pt, idx) => {
              const cx = toX(idx);
              const cyBo = toBoY(pt.summary.bondOrder);
              const cyUnpaired = toBoY(pt.summary.unpairedElectrons);
              const isSelected = pt.charge === activeCharge;
              const markersOverlap = Math.abs(cyUnpaired - cyBo) < 10;
              const diamondCx = markersOverlap ? cx + 9 : cx;

              return (
                <g
                  key={pt.charge}
                  onClick={() => onSelectCharge(pt.charge)}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  aria-label={`Select charge ${pt.charge}`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectCharge(pt.charge);
                    }
                  }}
                >
                  {/* Generous Transparent Click Hitbox */}
                  <rect
                    x={cx - 32}
                    y={padT - 8}
                    width={64}
                    height={H - padT + 4}
                    fill="transparent"
                  />

                  {/* Unpaired Electron Diamond */}
                  <polygon
                    points={`${diamondCx},${cyUnpaired - 4.5} ${diamondCx + 4.5},${cyUnpaired} ${diamondCx},${cyUnpaired + 4.5} ${diamondCx - 4.5},${cyUnpaired}`}
                    fill="var(--diagram-surface)"
                    stroke="var(--diagram-amber)"
                    strokeWidth="1.5"
                  />

                  {/* Active Halo Ring */}
                  {isSelected && (
                    <circle
                      cx={cx}
                      cy={cyBo}
                      r={9}
                      fill="var(--diagram-blue)"
                      fillOpacity="0.16"
                      stroke="var(--diagram-blue)"
                      strokeOpacity="0.5"
                      strokeWidth="1"
                    />
                  )}

                  {/* Bond Order Circle */}
                  <circle
                    cx={cx}
                    cy={cyBo}
                    r={isSelected ? 5 : 4}
                    fill={isSelected ? 'var(--diagram-blue)' : 'var(--diagram-surface)'}
                    stroke="var(--diagram-blue)"
                    strokeWidth="2"
                  />

                  {/* Value Label */}
                  <text
                    x={cx}
                    y={cyBo - 11}
                    textAnchor="middle"
                    className={`text-[10px] font-semibold tabular-nums ${
                      isSelected ? 'fill-blue-800 dark:fill-blue-300' : 'fill-slate-600 dark:fill-slate-400'
                    }`}
                  >
                    {Number.isInteger(pt.summary.bondOrder)
                      ? pt.summary.bondOrder
                      : pt.summary.bondOrder.toFixed(1)}
                  </text>

                  {/* Active X-Axis Indicator Underline */}
                  {isSelected && (
                    <line
                      x1={cx - 12}
                      y1={toBoY(0)}
                      x2={cx + 12}
                      y2={toBoY(0)}
                      stroke="var(--diagram-blue)"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                  )}

                  {/* X-axis Charge Label */}
                  <text
                    x={cx}
                    y={H - 8}
                    textAnchor="middle"
                    className={`text-[11px] font-semibold tabular-nums ${
                      isSelected ? 'fill-blue-700 dark:fill-blue-400' : 'fill-slate-500 dark:fill-slate-400'
                    }`}
                  >
                    {pt.charge > 0 ? `+${pt.charge}` : pt.charge}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Redox Reference Table */}
        <div className="mt-3 overflow-x-auto rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-semibold text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
                <th className="px-3 py-2.5">Species</th>
                <th className="px-2.5 py-2.5 text-right">
                  <KatexInline tex="\mathrm{BO}" />
                </th>
                <th className="px-2.5 py-2.5">Magnetism</th>
                <th className="px-2.5 py-2.5 text-right">
                  <KatexInline tex="r_e\,(\mathrm{pm})" />
                </th>
                <th className="px-2.5 py-2.5 text-right">
                  <KatexInline tex="D_0\,(\mathrm{kJ/mol})" />
                </th>
                <th className="px-3 py-2.5 text-right">
                  <KatexInline tex="\tilde{\nu}\,(\mathrm{cm^{-1}})" />
                </th>
              </tr>
            </thead>
            <tbody>
              {redoxSeries.map((pt) => {
                const isSelected = pt.charge === activeCharge;
                return (
                  <tr
                    key={pt.charge}
                    onClick={() => onSelectCharge(pt.charge)}
                    className={`cursor-pointer border-b border-slate-100 last:border-b-0 transition-colors dark:border-slate-800 ${
                      isSelected
                        ? 'bg-blue-50/80 font-medium text-slate-900 dark:bg-blue-950/60 dark:text-blue-200'
                        : 'hover:bg-slate-50 text-slate-700 dark:text-slate-300 dark:hover:bg-slate-900'
                    }`}
                  >
                    <td className="px-3 py-2.5">
                      <KatexInline tex={pt.formulaTex} />
                    </td>
                    <td className="px-2.5 py-2.5 text-right font-latex tabular-nums">
                      {Number.isInteger(pt.summary.bondOrder)
                        ? pt.summary.bondOrder
                        : pt.summary.bondOrder.toFixed(1)}
                    </td>
                    <td className="px-2.5 py-2.5 text-[11px]">
                      {pt.summary.unpairedElectrons > 0
                        ? `Paramagnetic (${pt.summary.unpairedElectrons})`
                        : 'Diamagnetic'}
                    </td>
                    <td className="px-2.5 py-2.5 text-right font-latex tabular-nums text-slate-600 dark:text-slate-400">
                      {pt.exp?.bondLengthPm ?? '-'}
                    </td>
                    <td className="px-2.5 py-2.5 text-right font-latex tabular-nums text-slate-600 dark:text-slate-400">
                      {pt.exp?.bdeKjMol ?? '-'}
                    </td>
                    <td className="px-3 py-2.5 text-right font-latex tabular-nums text-slate-600 dark:text-slate-400">
                      {pt.exp?.freqCm1 ?? '-'}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Right: Symmetry, Polarization & Frontier Reactivity Inspector */}
      <div className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 p-5 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="space-y-4">
          <div className="flex items-start justify-between gap-3 border-b border-slate-200 pb-3 dark:border-slate-800">
            <div>
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Symmetry &amp; Frontier Localization
              </h3>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                Point-group designations and AO amplitude partitioning
              </p>
            </div>
            <div className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-800 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200">
              <KatexInline tex={pointGroupTex} />
            </div>
          </div>

          {/* Symmetry Cards */}
          <div className="grid grid-cols-3 gap-2.5">
            <div className="rounded-lg border border-slate-200 bg-white p-2.5 dark:border-slate-800 dark:bg-slate-950">
              <p className="text-[10px] font-medium text-slate-500 dark:text-slate-400">HOMO</p>
              <p className="mt-1 text-sm font-semibold text-blue-700 dark:text-blue-400">
                <KatexInline tex={getSymLabel(homoSpec)} />
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-2.5 dark:border-slate-800 dark:bg-slate-950">
              <p className="text-[10px] font-medium text-slate-500 dark:text-slate-400">
                {activeFilling.homoLevelId === activeFilling.lumoLevelId ? 'SOMO / Acc.' : 'LUMO'}
              </p>
              <p className="mt-1 text-sm font-semibold text-amber-700 dark:text-amber-400">
                {lumoSpec ? <KatexInline tex={getSymLabel(lumoSpec)} /> : '-'}
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-2.5 dark:border-slate-800 dark:bg-slate-950">
              <p className="text-[10px] font-medium text-slate-500 dark:text-slate-400">Selected MO</p>
              <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">
                <KatexInline tex={getSymLabel(selectedMo)} />
              </p>
            </div>
          </div>

          {/* LCAO Atomic Partitioning Bar */}
          <div className="rounded-lg border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950">
            <div className="flex items-center justify-between text-xs font-medium text-slate-700 dark:text-slate-300">
              <span>
                AO Weight in <KatexInline tex={`\\psi(${selectedMo.labelTex})`} />
              </span>
              <span className="font-latex text-[11px] text-slate-500 tabular-nums dark:text-slate-400">
                {diatomic.atomASymbol}: {pctA}% · {diatomic.atomBSymbol}: {pctB}%
              </span>
            </div>

            <div className="mt-2.5 flex h-3 w-full overflow-hidden rounded-sm border border-slate-200 bg-slate-100 dark:border-slate-700 dark:bg-slate-800">
              <div
                style={{ width: `${pctA}%`, backgroundColor: diatomic.atomAColor }}
                className="h-full transition-all duration-200"
                title={`${diatomic.atomASymbol} contribution ${pctA}%`}
              />
              <div
                style={{ width: `${pctB}%`, backgroundColor: diatomic.atomBColor, opacity: diatomic.heteronuclear ? 0.9 : 0.65 }}
                className="h-full border-l border-white/60 transition-all duration-200 dark:border-slate-900/60"
                title={`${diatomic.atomBSymbol} contribution ${pctB}%`}
              />
            </div>

            <p className="mt-2 text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
              {diatomic.heteronuclear ? (
                selectedMo.kind === 'bonding' ? (
                  <>
                    Electronegativity lowers <KatexInline tex={`\\mathrm{${diatomic.atomBSymbol}}`} /> atomic orbitals, concentrating bonding electron density (<KatexInline tex={`${pctB}\\%`} />) on <KatexInline tex={`\\mathrm{${diatomic.atomBSymbol}}`} />.
                  </>
                ) : (
                  <>
                    Antibonding orbitals invert the polarization, placing the larger lobe (<KatexInline tex={`${pctA}\\%`} />) on the less electronegative atom <KatexInline tex={`\\mathrm{${diatomic.atomASymbol}}`} />.
                  </>
                )
              ) : (
                <>
                  By inversion symmetry (<KatexInline tex="D_{\infty h}" />), electron density is shared equally (<KatexInline tex="50\\% / 50\\%" />) between both nuclei.
                </>
              )}
            </p>
          </div>
        </div>

        {/* Frontier Chemistry Note */}
        <div className="rounded-lg border border-slate-200 bg-white p-3.5 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
          <p className="text-[11px] font-semibold text-slate-900 dark:text-slate-100">Frontier Reactivity &amp; Spectroscopy</p>
          <p className="mt-1">
            <KatexProse text={diatomic.frontierNote} />
          </p>
        </div>
      </div>
    </div>
  );
}
