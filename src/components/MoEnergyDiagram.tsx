import type {
  DiatomicSpec,
  MoFillingSummary,
  MoLevelId,
  MoLevelSpec,
} from '../data/molecularOrbitals';
import { KatexInline } from './KatexInline';
import { LatexSelect } from './LatexSelect';

export type SpMixingMode = 'auto' | 'on' | 'off';

interface MoEnergyDiagramProps {
  diatomic: DiatomicSpec;
  filling: MoFillingSummary;
  selectedMoId: MoLevelId;
  onSelectMo: (id: MoLevelId) => void;
  spMixingMode: SpMixingMode;
  onChangeSpMixingMode: (mode: SpMixingMode) => void;
}

// Energy y-coordinates in SVG (smaller y = higher energy)
const MO_Y: Record<MoLevelSpec['tierKey'], number> = {
  sigma2pz_star: 38,
  pi2p_star: 92,
  sigma2pz: 152, // adjusted dynamically when spMixing is true
  pi2p: 152,
  sigma2s_star: 268,
  sigma2s: 326,
};

function getTierY(tierKey: MoLevelSpec['tierKey'], spMixing: boolean): number {
  if (tierKey === 'sigma2pz') return spMixing ? 142 : 196;
  if (tierKey === 'pi2p') return spMixing ? 196 : 146;
  return MO_Y[tierKey];
}

function renderElectronArrows(xCenter: number, y: number, count: number) {
  if (count === 0) return null;
  if (count === 1) {
    return (
      <g stroke="var(--diagram-blue)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <line x1={xCenter} y1={y + 8} x2={xCenter} y2={y - 9} />
        <polyline points={`${xCenter - 3.5},${y - 4.5} ${xCenter},${y - 9} ${xCenter + 3.5},${y - 4.5}`} fill="none" />
      </g>
    );
  }
  return (
    <g stroke="var(--diagram-blue)" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      {/* Spin up */}
      <line x1={xCenter - 4.5} y1={y + 8} x2={xCenter - 4.5} y2={y - 9} />
      <polyline points={`${xCenter - 7.5},${y - 4.5} ${xCenter - 4.5},${y - 9} ${xCenter - 1.5},${y - 4.5}`} fill="none" />
      {/* Spin down */}
      <line x1={xCenter + 4.5} y1={y - 9} x2={xCenter + 4.5} y2={y + 8} />
      <polyline points={`${xCenter + 1.5},${y + 3.5} ${xCenter + 4.5},${y + 8} ${xCenter + 7.5},${y + 3.5}`} fill="none" />
    </g>
  );
}

export function MoEnergyDiagram({
  diatomic,
  filling,
  selectedMoId,
  onSelectMo,
  spMixingMode,
  onChangeSpMixingMode,
}: MoEnergyDiagramProps) {
  const W = 440;
  const H = 372;

  // Atomic orbital y-positions (Atom B lowers when heteronuclear)
  const bShift = diatomic.heteronuclear ? Math.round(diatomic.atomBOffset * 68) : 0;
  const ao2pAY = 122;
  const ao2sAY = 294;
  const ao2pBY = ao2pAY + bShift;
  const ao2sBY = ao2sAY + bShift;

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h4 className="text-xs font-semibold text-slate-900 dark:text-slate-100">
            Molecular Orbital Energy Diagram
          </h4>
          <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
            Click any MO level to inspect its LCAO equation and 3D orbital lobes.
          </p>
        </div>
        <div className="flex flex-col items-end gap-1.5">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-medium text-slate-600 dark:text-slate-400">
              <KatexInline tex="2s\text{–}2p" /> Mixing:
            </span>
            <div
              role="group"
              aria-label="2s-2p orbital mixing mode"
              className="inline-flex rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 p-0.5"
            >
              <button
                type="button"
                onClick={() => onChangeSpMixingMode('auto')}
                aria-pressed={spMixingMode === 'auto'}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                  spMixingMode === 'auto'
                    ? 'bg-slate-900 dark:bg-blue-600 text-white shadow-xs'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800'
                }`}
              >
                Auto
              </button>
              <button
                type="button"
                onClick={() => onChangeSpMixingMode('on')}
                aria-pressed={spMixingMode === 'on'}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                  spMixingMode === 'on'
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'text-emerald-700 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/50'
                }`}
              >
                Mixing On
              </button>
              <button
                type="button"
                onClick={() => onChangeSpMixingMode('off')}
                aria-pressed={spMixingMode === 'off'}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                  spMixingMode === 'off'
                    ? 'bg-rose-600 text-white shadow-xs'
                    : 'text-rose-700 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/50'
                }`}
              >
                Mixing Off
              </button>
            </div>
          </div>
          <span className="text-[10px] font-medium text-slate-500 dark:text-slate-400">
            {filling.effectiveSpMixing ? (
              <>
                <KatexInline tex="2s\text{–}2p" /> mixing active
              </>
            ) : (
              <>
                No <KatexInline tex="2s\text{–}2p" /> mixing
              </>
            )}
          </span>
        </div>
      </div>

      <div className="mt-3 relative w-full">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="h-auto w-full select-none"
          role="img"
          aria-label={`Molecular orbital energy diagram for ${diatomic.name}`}
        >
          {/* Energy Axis */}
          <line x1="22" y1="348" x2="22" y2="24" stroke="var(--diagram-muted)" strokeWidth="1.2" />
          <polyline points="18,30 22,22 26,30" fill="none" stroke="var(--diagram-muted)" strokeWidth="1.2" />
          <text
            x="14"
            y="188"
            textAnchor="middle"
            transform="rotate(-90 14 188)"
            className="fill-slate-500 dark:fill-slate-400 text-[10px] font-medium"
          >
            Potential Energy
          </text>

          {/* Column Headers */}
          <text x="72" y="20" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[11px] font-semibold">
            {diatomic.atomASymbol} AOs
          </text>
          <text x="224" y="20" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-semibold">
            MO Levels
          </text>
          <text x="376" y="20" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[11px] font-semibold">
            {diatomic.atomBSymbol} AOs
          </text>

          {/* Atom A 2p (3 bars) & 2s (1 bar) */}
          {[-20, 0, 20].map((dx) => (
            <line
              key={`a2p-${dx}`}
              x1={72 + dx - 7}
              y1={ao2pAY}
              x2={72 + dx + 7}
              y2={ao2pAY}
              stroke="var(--diagram-muted)"
              strokeWidth="2"
            />
          ))}
          <text x="72" y={ao2pAY + 16} textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[10px]">
            2p
          </text>

          <line x1="56" y1={ao2sAY} x2="88" y2={ao2sAY} stroke="var(--diagram-muted)" strokeWidth="2" />
          <text x="72" y={ao2sAY + 16} textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[10px]">
            2s
          </text>

          {/* Atom B 2p (3 bars) & 2s (1 bar) */}
          {[-20, 0, 20].map((dx) => (
            <line
              key={`b2p-${dx}`}
              x1={376 + dx - 7}
              y1={ao2pBY}
              x2={376 + dx + 7}
              y2={ao2pBY}
              stroke="var(--diagram-muted)"
              strokeWidth="2"
            />
          ))}
          <text x="376" y={ao2pBY + 16} textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[10px]">
            2p
          </text>

          <line x1="360" y1={ao2sBY} x2="392" y2={ao2sBY} stroke="var(--diagram-muted)" strokeWidth="2" />
          <text x="376" y={ao2sBY + 16} textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[10px]">
            2s
          </text>

          {/* Correlation Lines + Interactive MO Tiers */}
          {filling.tiers.map((tier) => {
            const y = getTierY(tier.tierKey, filling.effectiveSpMixing);
            const is2sGroup = tier.tierKey === 'sigma2s' || tier.tierKey === 'sigma2s_star';
            const leftAoY = is2sGroup ? ao2sAY : ao2pAY;
            const rightAoY = is2sGroup ? ao2sBY : ao2pBY;
            const isDegenerate = tier.levels.length === 2;
            const leftBarEdge = isDegenerate ? 172 : 196;
            const rightBarEdge = isDegenerate ? 276 : 252;

            return (
              <g key={tier.tierKey}>
                {/* Dashed correlation lines */}
                <line
                  x1="100"
                  y1={leftAoY}
                  x2={leftBarEdge}
                  y2={y}
                  stroke="var(--diagram-border)"
                  strokeWidth="1"
                  strokeDasharray="3 3"
                />
                <line
                  x1="348"
                  y1={rightAoY}
                  x2={rightBarEdge}
                  y2={y}
                  stroke="var(--diagram-border)"
                  strokeWidth="1"
                  strokeDasharray="3 3"
                />

                {/* Orbital Bars */}
                {tier.levels.map((lvl, idx) => {
                  const cx = isDegenerate ? (idx === 0 ? 196 : 252) : 224;
                  const barW = isDegenerate ? 40 : 54;
                  const isSelected = selectedMoId === lvl.id;
                  const count = tier.orbitalCounts[idx] ?? 0;

                  return (
                    <g
                      key={lvl.id}
                      onClick={() => onSelectMo(lvl.id)}
                      className="cursor-pointer"
                      role="button"
                      tabIndex={0}
                      aria-label={`Select ${lvl.id} molecular orbital`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          onSelectMo(lvl.id);
                        }
                      }}
                    >
                      {/* Generous invisible hit area */}
                      <rect
                        x={cx - barW / 2 - 4}
                        y={y - 16}
                        width={barW + 8}
                        height={32}
                        rx={6}
                        className={
                          isSelected
                            ? 'fill-blue-50 stroke-blue-600 dark:fill-blue-950/60 dark:stroke-blue-400'
                            : 'fill-transparent stroke-transparent'
                        }
                        strokeWidth={isSelected ? 1.4 : 0}
                      />
                      <line
                        x1={cx - barW / 2}
                        y1={y}
                        x2={cx + barW / 2}
                        y2={y}
                        stroke={isSelected ? 'var(--diagram-blue)' : 'var(--diagram-ink)'}
                        strokeWidth={isSelected ? 2.6 : 2}
                      />
                      {renderElectronArrows(cx, y, count)}
                    </g>
                  );
                })}

                {/* HOMO / LUMO Callout */}
                {(tier.isHomo || tier.isLumo) && (
                  <text
                    x="224"
                    y={y + 20}
                    textAnchor="middle"
                    className={`text-[9px] font-bold tracking-wide ${
                      tier.isHomo
                        ? 'fill-blue-700 dark:fill-blue-400'
                        : 'fill-amber-700 dark:fill-amber-400'
                    }`}
                  >
                    {tier.isHomo && tier.isLumo
                      ? 'SOMO / HOMO / LUMO'
                      : tier.isHomo
                        ? 'HOMO'
                        : 'LUMO'}
                  </text>
                )}
              </g>
            );
          })}
        </svg>

        {/* MO Level Dropdown underneath for accessible selection */}
        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 dark:border-slate-800 pt-2.5">
          <label htmlFor="mo-level-select" className="text-xs font-semibold text-slate-700 dark:text-slate-300">
            Inspect Molecular Orbital
          </label>
          <LatexSelect
            id="mo-level-select"
            ariaLabel="Inspect molecular orbital level"
            compact
            className="min-w-[215px]"
            value={selectedMoId}
            onChange={(val) => onSelectMo(val as MoLevelId)}
            options={filling.tiers.flatMap((tier) =>
              tier.levels.map((lvl) => {
                const roleTag =
                  tier.isHomo && tier.isLumo
                    ? 'SOMO'
                    : tier.isHomo
                      ? 'HOMO'
                      : tier.isLumo
                        ? 'LUMO'
                        : null;
                return {
                  value: lvl.id,
                  label: (
                    <span className="flex items-center gap-1.5">
                      <KatexInline tex={`\\psi(${lvl.labelTex})`} />
                      <span className="text-slate-500 dark:text-slate-400">
                        ({lvl.kind === 'bonding' ? 'Bonding' : 'Antibonding'})
                      </span>
                      {roleTag && (
                        <span className="font-semibold text-blue-700 dark:text-blue-400">[{roleTag}]</span>
                      )}
                    </span>
                  ),
                };
              })
            )}
          />
        </div>
      </div>
    </div>
  );
}
