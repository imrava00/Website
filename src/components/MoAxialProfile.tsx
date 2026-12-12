import { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import {
  computeAxialProfile,
  type DiatomicSpec,
  type MoLevelSpec,
} from '../data/molecularOrbitals';
import { KatexInline } from './KatexInline';
import { LatexSelect } from './LatexSelect';

interface MoAxialProfileProps {
  diatomic: DiatomicSpec;
  moLevel: MoLevelSpec;
  bondDistance: number;
  onChangeBondDistance: (r: number) => void;
}

export function MoAxialProfile({
  diatomic,
  moLevel,
  bondDistance,
  onChangeBondDistance,
}: MoAxialProfileProps) {
  const [plotMode, setPlotMode] = useState<'amplitude' | 'density'>('amplitude');
  const halfBond = bondDistance / 2;

  const { points, overlapMagnitude, sliceLabelTex } = useMemo(
    () => computeAxialProfile(diatomic, moLevel, halfBond, 121),
    [diatomic, moLevel, halfBond]
  );

  const W = 520;
  const H = 210;
  const padL = 44;
  const padR = 16;
  const padT = 18;
  const padB = 34;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const zMin = -3.4;
  const zMax = 3.4;

  const toX = (z: number) => padL + ((z - zMin) / (zMax - zMin)) * plotW;

  const { yMin, yMax, zeroY, toY } = useMemo(() => {
    let maxAbs = 0.25;
    for (const p of points) {
      if (plotMode === 'amplitude') {
        maxAbs = Math.max(maxAbs, Math.abs(p.psi), Math.abs(p.contribA), Math.abs(p.contribB));
      } else {
        maxAbs = Math.max(maxAbs, p.density);
      }
    }
    const min = plotMode === 'amplitude' ? -maxAbs * 1.15 : 0;
    const max = maxAbs * 1.15;
    const mapY = (v: number) => padT + ((max - v) / (max - min)) * plotH;
    return {
      yMin: min,
      yMax: max,
      zeroY: mapY(0),
      toY: mapY,
    };
  }, [points, plotMode, plotH]);

  const buildPath = (accessor: (p: (typeof points)[number]) => number) =>
    points
      .map((p, idx) => `${idx === 0 ? 'M' : 'L'}${toX(p.z).toFixed(1)},${toY(accessor(p)).toFixed(1)}`)
      .join(' ');

  const psiPath = buildPath((p) => (plotMode === 'amplitude' ? p.psi : p.density));
  const areaPath = `${psiPath} L${toX(zMax).toFixed(1)},${zeroY.toFixed(1)} L${toX(zMin).toFixed(1)},${zeroY.toFixed(1)} Z`;
  const contribAPath = buildPath((p) => p.contribA);
  const contribBPath = buildPath((p) => p.contribB);

  const nucAX = toX(-halfBond);
  const nucBX = toX(halfBond);
  const isBonding = moLevel.kind === 'bonding';

  return (
    <div className="mt-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h4 className="text-xs font-semibold text-slate-900 dark:text-slate-100">
            Internuclear Wavefunction Profile &amp; Overlap
          </h4>
          <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
            Slice along <KatexInline tex={sliceLabelTex} />
          </p>
        </div>

        <div>
          <label htmlFor="mo-axial-mode-select" className="sr-only">
            Wavefunction plot mode
          </label>
          <LatexSelect
            id="mo-axial-mode-select"
            ariaLabel="Wavefunction plot mode"
            compact
            className="min-w-[165px]"
            value={plotMode}
            onChange={(val) => setPlotMode(val as 'amplitude' | 'density')}
            options={[
              {
                value: 'amplitude',
                label: <KatexInline tex="\text{Amplitude }\psi(z)" />,
              },
              {
                value: 'density',
                label: <KatexInline tex="\text{Density }\psi^2(z)" />,
              },
            ]}
          />
        </div>
      </div>

      {/* Internuclear Separation Slider (Synced with 3D Viewer) */}
      <div className="mt-3 flex flex-wrap items-center gap-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-3 py-2">
        <label htmlFor="mo-bond-distance" className="text-[11px] font-medium text-slate-700 dark:text-slate-300 whitespace-nowrap">
          Separation <KatexInline tex="R" />:
        </label>
        <input
          id="mo-bond-distance"
          type="range"
          min={1.4}
          max={3.6}
          step={0.1}
          value={bondDistance}
          onChange={(e) => onChangeBondDistance(parseFloat(e.target.value))}
          className="h-1.5 min-w-[120px] flex-1 cursor-pointer accent-blue-700 dark:accent-blue-500"
        />
        <span className="font-latex text-xs font-semibold text-slate-900 dark:text-slate-100 tabular-nums whitespace-nowrap">
          {bondDistance.toFixed(1)} <KatexInline tex="a_0" className="font-normal text-slate-500 dark:text-slate-400" />
        </span>
        <span className="border-l border-slate-200 dark:border-slate-800 pl-3 font-latex text-xs font-medium text-blue-700 dark:text-blue-400 tabular-nums whitespace-nowrap">
          <KatexInline tex={`|S| \\approx ${overlapMagnitude.toFixed(2)}`} />
        </span>
        {Math.abs(bondDistance - 2.2) > 0.05 && (
          <button
            type="button"
            onClick={() => onChangeBondDistance(2.2)}
            aria-label="Reset internuclear separation"
            className="inline-flex items-center gap-1 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-1.5 py-0.5 text-[10px] font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            Reset
          </button>
        )}
      </div>

      {/* 1D Axial SVG Plot */}
      <div className="mt-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-2">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="h-auto w-full select-none"
          role="img"
          aria-label={`Wavefunction profile for ${diatomic.name} ${moLevel.id}`}
        >
          {/* Grid & Zero Axis */}
          <line x1={padL} y1={padT} x2={padL} y2={H - padB} stroke="var(--diagram-border)" strokeWidth="1" />
          <line x1={padL} y1={zeroY} x2={W - padR} y2={zeroY} stroke="var(--diagram-muted)" strokeWidth="1" />

          {/* Nuclear Positions */}
          <line
            x1={nucAX}
            y1={padT}
            x2={nucAX}
            y2={H - padB}
            stroke="var(--diagram-muted)"
            strokeWidth="1"
            strokeDasharray="3 3"
          />
          <line
            x1={nucBX}
            y1={padT}
            x2={nucBX}
            y2={H - padB}
            stroke="var(--diagram-muted)"
            strokeWidth="1"
            strokeDasharray="3 3"
          />

          {/* Shaded MO Region */}
          <path
            d={areaPath}
            fill={isBonding ? 'var(--diagram-blue)' : 'var(--diagram-rose)'}
            fillOpacity={plotMode === 'density' ? 0.16 : 0.11}
          />

          {/* Atomic Orbital Components (in Amplitude mode) */}
          {plotMode === 'amplitude' && (
            <>
              <path
                d={contribAPath}
                fill="none"
                stroke="var(--diagram-muted)"
                strokeWidth="1.2"
                strokeDasharray="4 3"
                opacity="0.8"
              />
              <path
                d={contribBPath}
                fill="none"
                stroke="var(--diagram-faint)"
                strokeWidth="1.2"
                strokeDasharray="2 3"
                opacity="0.85"
              />
            </>
          )}

          {/* Resultant MO Curve */}
          <path
            d={psiPath}
            fill="none"
            stroke={isBonding ? 'var(--diagram-blue)' : 'var(--diagram-rose)'}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />

          {/* Nuclear Markers on Baseline */}
          <circle cx={nucAX} cy={zeroY} r="4.5" fill={diatomic.atomAColor} stroke="var(--diagram-surface)" strokeWidth="1.2" />
          <circle cx={nucBX} cy={zeroY} r="4.5" fill={diatomic.atomBColor} stroke="var(--diagram-surface)" strokeWidth="1.2" />
          <text x={nucAX} y={H - 12} textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[10px] font-semibold">
            {diatomic.atomASymbol} (-R/2)
          </text>
          <text x={nucBX} y={H - 12} textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[10px] font-semibold">
            {diatomic.atomBSymbol} (+R/2)
          </text>

          {/* Y-Axis Labels */}
          <text x={padL - 6} y={padT + 8} textAnchor="end" className="fill-slate-400 dark:fill-slate-500 text-[9px] tabular-nums">
            {yMax.toFixed(2)}
          </text>
          <text x={padL - 6} y={zeroY + 3} textAnchor="end" className="fill-slate-500 dark:fill-slate-400 text-[9px] tabular-nums">
            0
          </text>
          {plotMode === 'amplitude' && (
            <text x={padL - 6} y={H - padB - 2} textAnchor="end" className="fill-slate-400 dark:fill-slate-500 text-[9px] tabular-nums">
              {yMin.toFixed(2)}
            </text>
          )}

          {/* Nodal Plane Callout for Antibonding */}
          {!isBonding && (
            <g>
              <line
                x1={toX(0)}
                y1={padT + 2}
                x2={toX(0)}
                y2={H - padB}
                stroke="var(--diagram-rose)"
                strokeWidth="1.2"
                strokeDasharray="3 2"
              />
              <text x={toX(0)} y={padT + 11} textAnchor="middle" className="fill-rose-700 dark:fill-rose-400 text-[9px] font-semibold">
                Node (ψ = 0)
              </text>
            </g>
          )}
        </svg>

        <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 dark:border-slate-800 px-1 pt-1.5 text-[10px] text-slate-500 dark:text-slate-400">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-300">
              <span
                className={`h-0.5 w-4 ${isBonding ? 'bg-blue-700 dark:bg-blue-400' : 'bg-rose-700 dark:bg-rose-400'}`}
                aria-hidden="true"
              />
              <KatexInline tex={plotMode === 'amplitude' ? '\\psi_{\\mathrm{MO}}' : '\\psi_{\\mathrm{MO}}^2'} />
            </span>
            {plotMode === 'amplitude' && (
              <>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-0.5 w-4 border-t border-dashed border-slate-600 dark:border-slate-400" aria-hidden="true" />
                  <KatexInline tex={`c_A\\phi_{\\mathrm{${diatomic.atomASymbol}}}`} />
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-0.5 w-4 border-t border-dotted border-slate-500 dark:border-slate-400" aria-hidden="true" />
                  <KatexInline tex={`\\pm c_B\\phi_{\\mathrm{${diatomic.atomBSymbol}}}`} />
                </span>
              </>
            )}
          </div>
          <span>
            Drag <KatexInline tex="R" /> to compress or stretch the bond in 3D
          </span>
        </div>
      </div>
    </div>
  );
}
