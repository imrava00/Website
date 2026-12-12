import { useEffect, useMemo, useRef, useState } from 'react';
import {
  evalPsiCartesian,
  type AtomicOrbitalSpec,
} from '../data/orbitals';
import { KatexInline } from './KatexInline';
import { LatexSelect } from './LatexSelect';

type SlicePlane = 'xz' | 'yz' | 'xy';

interface OrbitalCrossSection2DProps {
  orbital: AtomicOrbitalSpec;
  probeR: number;
}

function getDefaultPlane(orbital: AtomicOrbitalSpec): SlicePlane {
  if (
    orbital.id === '2py' ||
    orbital.id === '3py' ||
    orbital.id === '3dyz' ||
    orbital.id === '4fyz2'
  ) {
    return 'yz';
  }
  if (
    orbital.id === '3dx2y2' ||
    orbital.id === '3dxy' ||
    orbital.id === '4fx_x23y2' ||
    orbital.id === '4fy_3x2y2'
  ) {
    return 'xy';
  }
  return 'xz';
}

export function OrbitalCrossSection2D({ orbital, probeR }: OrbitalCrossSection2DProps) {
  const [plane, setPlane] = useState<SlicePlane>(() => getDefaultPlane(orbital));
  const [fieldMode, setFieldMode] = useState<'psi' | 'density'>('psi');
  const [isDark, setIsDark] = useState(() =>
    typeof document !== 'undefined' && document.documentElement.classList.contains('dark')
  );
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    setPlane(getDefaultPlane(orbital));
  }, [orbital]);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const root = document.documentElement;
    const sync = () => setIsDark(root.classList.contains('dark'));
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(root, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  const halfExtentA0 = useMemo(() => {
    if (orbital.n === 1) return 5;
    if (orbital.n === 2) return 10;
    if (orbital.n === 3) return 18;
    return 26;
  }, [orbital.n]);

  const axisLabels = useMemo(() => {
    if (plane === 'xz') return { h: 'x', v: 'z', zero: 'y = 0' };
    if (plane === 'yz') return { h: 'y', v: 'z', zero: 'x = 0' };
    return { h: 'x', v: 'y', zero: 'z = 0' };
  }, [plane]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const size = 240;
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const grid = new Float32Array(size * size);
    let maxAbs = 0;

    for (let py = 0; py < size; py++) {
      const vCoord = halfExtentA0 * (1 - (2 * py) / (size - 1));
      for (let px = 0; px < size; px++) {
        const hCoord = halfExtentA0 * ((2 * px) / (size - 1) - 1);
        const x = plane === 'yz' ? 0 : hCoord;
        const y = plane === 'yz' ? hCoord : plane === 'xy' ? vCoord : 0;
        const z = plane === 'xy' ? 0 : vCoord;
        const val = evalPsiCartesian(orbital, x, y, z);
        grid[py * size + px] = val;
        const abs = Math.abs(val);
        if (abs > maxAbs) maxAbs = abs;
      }
    }

    const img = ctx.createImageData(size, size);
    const data = img.data;

    if (maxAbs < 1e-8) {
      // Nodal plane identically zero everywhere in this slice
      const [nr, ng, nb] = isDark ? [15, 23, 42] : [248, 250, 252];
      for (let i = 0; i < data.length; i += 4) {
        data[i] = nr;
        data[i + 1] = ng;
        data[i + 2] = nb;
        data[i + 3] = 255;
      }
      ctx.putImageData(img, 0, 0);
      return;
    }

    const [bgR, bgG, bgB] = isDark ? [15, 23, 42] : [255, 255, 255];
    const [posR, posG, posB] = isDark ? [96, 165, 250] : [29, 78, 216];
    const [negR, negG, negB] = isDark ? [251, 113, 133] : [225, 29, 72];
    const [densR, densG, densB] = isDark ? [96, 165, 250] : [37, 85, 217];

    for (let i = 0; i < size * size; i++) {
      const val = grid[i];
      const norm = Math.min(1, Math.abs(val) / maxAbs);
      // Gamma-enhanced perceptual stretch so faint outer shells (2s, 3s, 3p) stay visible
      const intensity =
        fieldMode === 'psi' ? Math.pow(norm, 0.55) : Math.pow(norm * norm, 0.45);

      const offset = i * 4;
      if (fieldMode === 'density') {
        data[offset] = Math.round(bgR + intensity * (densR - bgR));
        data[offset + 1] = Math.round(bgG + intensity * (densG - bgG));
        data[offset + 2] = Math.round(bgB + intensity * (densB - bgB));
      } else if (val >= 0) {
        data[offset] = Math.round(bgR + intensity * (posR - bgR));
        data[offset + 1] = Math.round(bgG + intensity * (posG - bgG));
        data[offset + 2] = Math.round(bgB + intensity * (posB - bgB));
      } else {
        data[offset] = Math.round(bgR + intensity * (negR - bgR));
        data[offset + 1] = Math.round(bgG + intensity * (negG - bgG));
        data[offset + 2] = Math.round(bgB + intensity * (negB - bgB));
      }
      data[offset + 3] = 255;
    }

    ctx.putImageData(img, 0, 0);
  }, [orbital, plane, fieldMode, halfExtentA0, isDark]);

  const svgSize = 240;
  const center = svgSize / 2;
  const rToPx = (rA0: number) => (rA0 / halfExtentA0) * (svgSize / 2);
  const probePx = rToPx(Math.min(halfExtentA0, Math.max(0, probeR)));

  return (
    <div className="mt-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h4 className="text-xs font-semibold text-slate-900 dark:text-slate-100">
            2D Planar Cross-Section (<KatexInline tex={axisLabels.zero} />)
          </h4>
          <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
            Extent <KatexInline tex={`\\pm ${halfExtentA0}\\,a_0`} /> · dashed ring tracks shell probe{' '}
            <KatexInline tex={`r = ${probeR.toFixed(1)}\\,a_0`} />
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Slice Plane Selector */}
          <LatexSelect
            id="cs2d-plane-select"
            ariaLabel="Cross-section plane"
            compact
            value={plane}
            onChange={(val) => setPlane(val as SlicePlane)}
            className="min-w-[140px]"
            options={[
              { value: 'xz', label: <KatexInline tex="xz\text{ plane }(y = 0)" /> },
              { value: 'yz', label: <KatexInline tex="yz\text{ plane }(x = 0)" /> },
              { value: 'xy', label: <KatexInline tex="xy\text{ plane }(z = 0)" /> },
            ]}
          />

          {/* Field Mode Selector */}
          <LatexSelect
            id="cs2d-field-select"
            ariaLabel="2D slice field mode"
            compact
            value={fieldMode}
            onChange={(val) => setFieldMode(val as 'psi' | 'density')}
            className="min-w-[125px]"
            options={[
              { value: 'psi', label: <KatexInline tex="\text{Amplitude }\psi" /> },
              { value: 'density', label: <KatexInline tex="\text{Density }|\psi|^2" /> },
            ]}
          />
        </div>
      </div>

      {/* Canvas + Precision Coordinate Overlay */}
      <div className="mt-3 grid grid-cols-1 items-center gap-4 sm:grid-cols-12">
        <div className="relative mx-auto aspect-square w-full max-w-[236px] overflow-hidden rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 sm:col-span-6">
          <canvas
            ref={canvasRef}
            className="block h-full w-full"
            aria-label={`2D ${plane} cross-section of ${orbital.label}`}
          />
          <svg
            viewBox={`0 0 ${svgSize} ${svgSize}`}
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            {/* Coordinate Axes */}
            <line x1={0} y1={center} x2={svgSize} y2={center} stroke="var(--diagram-muted)" strokeWidth="0.7" strokeOpacity="0.45" />
            <line x1={center} y1={0} x2={center} y2={svgSize} stroke="var(--diagram-muted)" strokeWidth="0.7" strokeOpacity="0.45" />

            {/* Radial Node Circles */}
            {orbital.radialNodePositionsA0.map((nr) => {
              const rad = rToPx(nr);
              if (rad >= svgSize / 2) return null;
              return (
                <circle
                  key={nr}
                  cx={center}
                  cy={center}
                  r={rad}
                  fill="none"
                  stroke="var(--diagram-ink-soft)"
                  strokeWidth="1"
                  strokeDasharray="3 2"
                  strokeOpacity="0.65"
                />
              );
            })}

            {/* Live Radial Probe Ring */}
            {probePx > 2 && probePx < svgSize / 2 && (
              <circle
                cx={center}
                cy={center}
                r={probePx}
                fill="none"
                stroke="var(--diagram-ink)"
                strokeWidth="1.2"
                strokeDasharray="4 2"
                strokeOpacity="0.8"
              />
            )}

            {/* Axis Labels */}
            <text x={svgSize - 10} y={center - 5} textAnchor="end" className="fill-slate-700 dark:fill-slate-300 text-[10px] font-semibold italic">
              +{axisLabels.h}
            </text>
            <text x={center + 6} y={13} className="fill-slate-700 dark:fill-slate-300 text-[10px] font-semibold italic">
              +{axisLabels.v}
            </text>
          </svg>
        </div>

        {/* Cross-section Legend & Nodal Explanation */}
        <div className="space-y-2.5 text-xs text-slate-600 dark:text-slate-400 sm:col-span-6">
          <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-3">
            <p className="text-[11px] font-semibold text-slate-900 dark:text-slate-100">Phase &amp; Density Key</p>
            {fieldMode === 'psi' ? (
              <div className="mt-1.5 flex items-center gap-4 text-[11px] font-medium text-slate-700 dark:text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-xs bg-blue-700 dark:bg-blue-400" aria-hidden="true" />
                  <KatexInline tex="\psi > 0" />
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-xs bg-rose-600 dark:bg-rose-400" aria-hidden="true" />
                  <KatexInline tex="\psi < 0" />
                </span>
              </div>
            ) : (
              <div className="mt-1.5 flex items-center gap-2 text-[11px] font-medium text-slate-700 dark:text-slate-300">
                <span className="h-2.5 w-14 rounded-xs bg-gradient-to-r from-white via-blue-300 to-blue-700 dark:from-slate-900 dark:via-blue-600 dark:to-blue-400 border border-slate-200 dark:border-slate-700" aria-hidden="true" />
                <span>High <KatexInline tex="|\psi|^2" /></span>
              </div>
            )}
          </div>

          <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-3 text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
            <p className="font-semibold text-slate-900 dark:text-slate-100">Why Slice Planes Matter</p>
            <p className="mt-1">
              Unlike pure angular plots, the 2D planar slice reveals concentric{' '}
              <KatexInline tex="n - l - 1" /> radial nodes (dashed circles) and inner phase-inverted shells in{' '}
              <KatexInline tex="2s" />, <KatexInline tex="3s" />, and <KatexInline tex="3p" /> orbitals.
              If the selected slice lies directly on an angular nodal plane, the plane is identically zero.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
