import type {
  CftGeometryId,
  CrystalFieldResult,
  LigandSpec,
  MetalIonSpec,
  OrbitalOccupancy,
} from '../data/crystalField';
import { KatexInline, KatexProse } from './KatexInline';

interface CrystalFieldDiagramProps {
  geometry: CftGeometryId;
  metal: MetalIonSpec;
  ligand: LigandSpec;
  result: CrystalFieldResult;
}

interface EnergyLevelRow {
  symmetryGroup: string;
  energyUnitsDeltaO: number;
  y: number;
  items: OrbitalOccupancy[];
}

function getLayoutForGeometry(
  geometry: CftGeometryId,
  occupancies: OrbitalOccupancy[]
): { baryY: number; rows: EnergyLevelRow[]; bracketTopY: number; bracketBottomY: number } {
  // Group occupancies preserving energy order
  const groups: Array<{ symmetryGroup: string; energyUnitsDeltaO: number; items: OrbitalOccupancy[] }> = [];
  occupancies.forEach((occ) => {
    const existing = groups.find(
      (g) => Math.abs(g.energyUnitsDeltaO - occ.orbital.energyUnitsDeltaO) < 0.005
    );
    if (existing) {
      existing.items.push(occ);
    } else {
      groups.push({
        symmetryGroup: occ.orbital.symmetryGroup,
        energyUnitsDeltaO: occ.orbital.energyUnitsDeltaO,
        items: [occ],
      });
    }
  });

  if (geometry === 'octahedral') {
    // [-0.4, +0.6]
    const baryY = 178;
    const rows = groups.map((g) => ({
      ...g,
      y: g.energyUnitsDeltaO < 0 ? 242 : 88,
    }));
    return { baryY, rows, bracketTopY: 88, bracketBottomY: 242 };
  }

  if (geometry === 'tetrahedral') {
    // [-0.267, +0.178] -> visibly smaller splitting (~4/9 Δ_o)
    const baryY = 178;
    const rows = groups.map((g) => ({
      ...g,
      y: g.energyUnitsDeltaO < 0 ? 222 : 144,
    }));
    return { baryY, rows, bracketTopY: 144, bracketBottomY: 222 };
  }

  if (geometry === 'square-planar') {
    // 4 distinct groups: -0.514 (eg), -0.428 (a1g), +0.228 (b2g), +1.228 (b1g)
    const baryY = 186;
    const yPositions = [284, 230, 146, 56];
    const sorted = [...groups].sort((a, b) => a.energyUnitsDeltaO - b.energyUnitsDeltaO);
    const rows = sorted.map((g, idx) => ({
      ...g,
      y: yPositions[idx] ?? 186,
    }));
    return { baryY, rows, bracketTopY: 56, bracketBottomY: 284 };
  }

  // tetragonal-elongated: 4 groups: -0.45 (eg), -0.30 (b2g), +0.45 (a1g), +0.75 (b1g)
  const baryY = 180;
  const yPositions = [280, 224, 126, 70];
  const sorted = [...groups].sort((a, b) => a.energyUnitsDeltaO - b.energyUnitsDeltaO);
  const rows = sorted.map((g, idx) => ({
    ...g,
    y: yPositions[idx] ?? 180,
  }));
  // In D4h elongation, Δ_o = E(b1g) - E(b2g)
  return { baryY, rows, bracketTopY: 70, bracketBottomY: 224 };
}

function renderOrbitalSubLabel(label: string) {
  if (label === 'd_xy') return <>d<tspan dy="2.5" fontSize="8">xy</tspan></>;
  if (label === 'd_xz') return <>d<tspan dy="2.5" fontSize="8">xz</tspan></>;
  if (label === 'd_yz') return <>d<tspan dy="2.5" fontSize="8">yz</tspan></>;
  if (label === 'd_z²') return <>d<tspan dy="2.5" fontSize="8">z²</tspan></>;
  if (label === 'd_x²−y²') return <>d<tspan dy="2.5" fontSize="8">x²−y²</tspan></>;
  return <>{label}</>;
}

function renderSymmetryLabel(sym: string) {
  if (sym === 't₂g') return <>t<tspan dy="2.5" fontSize="8.5">2g</tspan></>;
  if (sym === 'e_g') return <>e<tspan dy="2.5" fontSize="8.5">g</tspan></>;
  if (sym === 't₂') return <>t<tspan dy="2.5" fontSize="8.5">2</tspan></>;
  if (sym === 'a₁g') return <>a<tspan dy="2.5" fontSize="8.5">1g</tspan></>;
  if (sym === 'b₁g') return <>b<tspan dy="2.5" fontSize="8.5">1g</tspan></>;
  if (sym === 'b₂g') return <>b<tspan dy="2.5" fontSize="8.5">2g</tspan></>;
  return <>{sym}</>;
}

function SpinArrows({ x, y, count }: { x: number; y: number; count: number }) {
  if (count <= 0) return null;
  if (count === 1) {
    return (
      <g>
        <line x1={x} y1={y + 8} x2={x} y2={y - 10} stroke="var(--diagram-blue)" strokeWidth="1.8" strokeLinecap="round" />
        <polyline
          points={`${x - 3.2},${y - 5} ${x},${y - 10} ${x + 3.2},${y - 5}`}
          fill="none"
          stroke="var(--diagram-blue)"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    );
  }
  return (
    <g>
      <line x1={x - 5.5} y1={y + 8} x2={x - 5.5} y2={y - 10} stroke="var(--diagram-blue)" strokeWidth="1.75" strokeLinecap="round" />
      <polyline
        points={`${x - 8.5},${y - 5} ${x - 5.5},${y - 10} ${x - 2.5},${y - 5}`}
        fill="none"
        stroke="var(--diagram-blue)"
        strokeWidth="1.55"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line x1={x + 5.5} y1={y - 8} x2={x + 5.5} y2={y + 10} stroke="var(--diagram-ink)" strokeWidth="1.75" strokeLinecap="round" />
      <polyline
        points={`${x + 2.5},${y + 5} ${x + 5.5},${y + 10} ${x + 8.5},${y + 5}`}
        fill="none"
        stroke="var(--diagram-ink)"
        strokeWidth="1.55"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}

export function CrystalFieldDiagram({
  geometry,
  metal,
  ligand,
  result,
}: CrystalFieldDiagramProps) {
  const width = 700;
  const height = 355;
  const { baryY, rows, bracketTopY, bracketBottomY } = getLayoutForGeometry(
    geometry,
    result.occupancies
  );

  // Free ion high-spin 5 orbital occupancy for left-side comparison
  const freeIonCounts = [0, 0, 0, 0, 0];
  let remFree = metal.dCount;
  for (let pass = 0; pass < 2; pass++) {
    for (let i = 0; i < 5; i++) {
      if (remFree > 0 && freeIonCounts[i] === pass) {
        freeIonCounts[i] += 1;
        remFree--;
      }
    }
  }

  const splitCenterX = 338;
  const bracketX = 588;
  const splitMidY = (bracketTopY + bracketBottomY) / 2;
  const splitTex = result.splitTex;

  const getRowEndX = (count: number) => splitCenterX + (count * 40 + (count - 1) * 16) / 2;
  const topRow = rows.find((r) => r.y === bracketTopY);
  const bottomRow = rows.find((r) => r.y === bracketBottomY);
  const topRefStartX = topRow ? getRowEndX(topRow.items.length) + 100 : 518;
  const bottomRefStartX = bottomRow ? getRowEndX(bottomRow.items.length) + 100 : 518;

  const bottomSpinNote = result.spinCrossoverApplicable
    ? result.deltaOCmInv > result.pairingEnergyCmInv
      ? `Strong-field regime: $\\Delta_o\\;(${result.deltaOCmInv.toLocaleString()}\\;\\mathrm{cm^{-1}}) > P\\;(${result.pairingEnergyCmInv.toLocaleString()}\\;\\mathrm{cm^{-1}})$ favors spin pairing`
      : `Weak-field regime: $\\Delta_o\\;(${result.deltaOCmInv.toLocaleString()}\\;\\mathrm{cm^{-1}}) < P\\;(${result.pairingEnergyCmInv.toLocaleString()}\\;\\mathrm{cm^{-1}})$ favors maximum spin multiplicity`
    : geometry === 'tetrahedral'
      ? `Tetrahedral splitting $\\Delta_t \\approx \\dfrac{4}{9}\\Delta_o\\;(${result.effectiveSplitCmInv.toLocaleString()}\\;\\mathrm{cm^{-1}})$ is smaller than $P\\;(${result.pairingEnergyCmInv.toLocaleString()}\\;\\mathrm{cm^{-1}})$, keeping complex high-spin`
      : geometry === 'square-planar'
        ? `Large axial loss stabilizes $d_{z^2}$ and raises $d_{x^2-y^2}$ strongly, favoring low-spin pairing`
        : `Ground-state electron count yields ${result.unpairedCount} unpaired electron${result.unpairedCount === 1 ? '' : 's'} ($S = ${result.spinTotalS.toFixed(1)}$)`;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 sm:flex-nowrap">
        <p className="text-xs font-semibold text-slate-800 whitespace-nowrap dark:text-slate-100">
          Crystal Field <KatexInline tex="d" />-Orbital Splitting Diagram
        </p>
        <p className="text-[11px] font-medium text-slate-500 tabular-nums whitespace-nowrap dark:text-slate-400">
          <KatexInline tex={metal.formulaTex} /> · <KatexInline tex={ligand.formulaTex} /> ·{' '}
          {result.effectiveSpinState === 'high-spin'
            ? 'High-Spin'
            : result.effectiveSpinState === 'low-spin'
              ? 'Low-Spin'
              : 'Unique Ground State'}
        </p>
      </div>

      {/* Column Headers */}
      <div className="mb-1 grid grid-cols-12 pl-6 text-center text-xs font-semibold text-slate-700 dark:text-slate-300">
        <div className="col-span-4">Free Ion (Spherical)</div>
        <div className="col-span-5 text-slate-900 dark:text-slate-100">Crystal Field Split Levels</div>
        <div className="col-span-3">Splitting Magnitude</div>
      </div>

      <div className="relative pl-6">
        <span className="pointer-events-none absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2 -rotate-90 text-[11px] font-medium text-slate-500 whitespace-nowrap ml-2.5 dark:text-slate-400">
          Orbital Energy (<KatexInline tex="E" />)
        </span>
        <svg
          viewBox={`0 0 ${width} ${height - 25}`}
          className="w-full overflow-visible"
          role="img"
          aria-label={`Crystal field d-orbital splitting energy diagram for ${metal.label} with ${ligand.label} ligands in ${geometry} geometry`}
        >
          {/* Energy axis */}
          <line x1="20" y1="308" x2="20" y2="24" stroke="var(--diagram-border)" strokeWidth="1.5" />
          <polygon points="20,18 16,26 24,26" fill="var(--diagram-faint)" />

        {/* Barycenter dashed reference segmented so it never collides with labels */}
        <line
          x1="70"
          y1={baryY}
          x2="208"
          y2={baryY}
          stroke="var(--diagram-border)"
          strokeWidth="1.25"
          strokeDasharray="4 4"
        />
        <line
          x1="254"
          y1={baryY}
          x2="420"
          y2={baryY}
          stroke="var(--diagram-grid)"
          strokeWidth="1.25"
          strokeDasharray="4 4"
        />
        <text
          x="138"
          y={baryY + 27}
          textAnchor="middle"
          className="fill-slate-500 text-[10.5px] font-medium dark:fill-slate-400"
        >
          Barycenter (0.00 <tspan fontStyle="italic">Δ</tspan><tspan dy="2" fontSize="8">o</tspan><tspan dy="-2">)</tspan>
        </text>

        {/* 5 Degenerate free-ion d-orbital bars */}
        {freeIonCounts.map((cnt, idx) => {
          const xStart = 74 + idx * 27;
          const xEnd = xStart + 21;
          const xMid = (xStart + xEnd) / 2;
          return (
            <g key={idx}>
              <line
                x1={xStart}
                y1={baryY}
                x2={xEnd}
                y2={baryY}
                stroke="var(--diagram-ink-soft)"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <SpinArrows x={xMid} y={baryY} count={cnt} />
            </g>
          );
        })}

        {/* Correlation dashed lines from free ion right edge (x=208) to each split row */}
        {rows.map((row) => {
          const barWidth = 40;
          const gap = 16;
          const totalWidth = row.items.length * barWidth + (row.items.length - 1) * gap;
          const groupStartX = splitCenterX - totalWidth / 2;
          const groupEndX = groupStartX + totalWidth;
          const energyStr =
            row.energyUnitsDeltaO >= 0
              ? `+${row.energyUnitsDeltaO.toFixed(2)}`
              : `${row.energyUnitsDeltaO.toFixed(2)}`;

          return (
            <g key={row.symmetryGroup + row.energyUnitsDeltaO}>
              <line
                x1="208"
                y1={baryY}
                x2={groupStartX - 10}
                y2={row.y}
                stroke="var(--diagram-faint)"
                strokeWidth="1.15"
                strokeDasharray="4 4"
              />

              {/* Individual orbital bars in this degenerate group */}
              {row.items.map((occ, itemIdx) => {
                const bx1 = groupStartX + itemIdx * (barWidth + gap);
                const bx2 = bx1 + barWidth;
                const bMid = (bx1 + bx2) / 2;
                const isOccupied = occ.electrons > 0;
                return (
                  <g key={occ.orbital.id}>
                    <line
                      x1={bx1}
                      y1={row.y}
                      x2={bx2}
                      y2={row.y}
                      stroke={isOccupied ? 'var(--diagram-ink)' : 'var(--diagram-faint)'}
                      strokeWidth={isOccupied ? '2.8' : '2.2'}
                      strokeLinecap="round"
                    />
                    <SpinArrows x={bMid} y={row.y} count={occ.electrons} />
                    <text
                      x={bMid}
                      y={row.y + 18}
                      textAnchor="middle"
                      className="fill-slate-500 text-[10.5px] font-medium dark:fill-slate-400"
                    >
                      {renderOrbitalSubLabel(occ.orbital.label)}
                    </text>
                  </g>
                );
              })}

              {/* Symmetry group label & relative energy to the right of the group */}
              <text
                x={groupEndX + 10}
                y={row.y + 3}
                textAnchor="start"
                className="fill-slate-900 text-[11.5px] font-semibold dark:fill-slate-100"
              >
                {renderSymmetryLabel(row.symmetryGroup)}
              </text>
              <text
                x={groupEndX + 34}
                y={row.y + 3}
                textAnchor="start"
                className="fill-slate-500 text-[10.5px] tabular-nums dark:fill-slate-400"
              >
                ({energyStr} <tspan fontStyle="italic">Δ</tspan><tspan dy="2" fontSize="8">o</tspan><tspan dy="-2">)</tspan>
              </text>
            </g>
          );
        })}

        {/* Bracket reference lines cleanly past level labels to the Δ gauge */}
        <line
          x1={topRefStartX}
          y1={bracketTopY}
          x2={bracketX + 8}
          y2={bracketTopY}
          stroke="var(--diagram-ink-soft)"
          strokeWidth="1.1"
          strokeDasharray="3 3"
        />
        <line
          x1={bottomRefStartX}
          y1={bracketBottomY}
          x2={bracketX + 8}
          y2={bracketBottomY}
          stroke="var(--diagram-ink-soft)"
          strokeWidth="1.1"
          strokeDasharray="3 3"
        />

        {/* Double-headed vertical splitting bracket */}
        <line
          x1={bracketX}
          y1={bracketTopY + 1.5}
          x2={bracketX}
          y2={bracketBottomY - 1.5}
          stroke="var(--diagram-blue)"
          strokeWidth="1.75"
        />
        <polyline
          points={`${bracketX - 4},${bracketTopY + 7} ${bracketX},${bracketTopY + 1.5} ${bracketX + 4},${bracketTopY + 7}`}
          fill="none"
          stroke="var(--diagram-blue)"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <polyline
          points={`${bracketX - 4},${bracketBottomY - 7} ${bracketX},${bracketBottomY - 1.5} ${bracketX + 4},${bracketBottomY - 7}`}
          fill="none"
          stroke="var(--diagram-blue)"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        </svg>

        {/* KaTeX Δ splitting badge */}
        <div
          className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-md border border-slate-300 bg-white px-2.5 py-1 text-center shadow-xs whitespace-nowrap dark:border-slate-700 dark:bg-slate-900"
          style={{
            left: `calc(1.5rem + ${(606 / width) * 100}% * (100% - 1.5rem) / 100%)`,
            top: `${(splitMidY / (height - 25)) * 100}%`,
          }}
        >
          <p className="text-[11.5px] font-semibold text-blue-700 tabular-nums dark:text-blue-400">
            <KatexInline
              tex={`${splitTex} \\approx ${result.effectiveSplitCmInv.toLocaleString()}\\;\\mathrm{cm^{-1}}`}
            />
          </p>
          <p className="text-[10.5px] font-medium text-slate-600 tabular-nums dark:text-slate-400">
            <KatexInline tex={`\\lambda_{\\max} \\approx ${result.lambdaNm}\\;\\mathrm{nm}`} />
          </p>
        </div>
      </div>

      {/* Bottom pairing-energy / spin note */}
      <p className="mt-2 text-center text-[11px] leading-relaxed text-slate-600 tabular-nums dark:text-slate-400">
        <KatexProse text={bottomSpinNote} />
      </p>
    </div>
  );
}
