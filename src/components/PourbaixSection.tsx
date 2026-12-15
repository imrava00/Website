import { useEffect, useMemo, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { ToolChapterKicker } from './ToolChapterKicker';
import { KatexInline, KatexProse } from './KatexInline';
import { PourbaixViewer3D } from './PourbaixViewer3D';
import { Viewer3DErrorBoundary } from './ErrorBoundary';
import {
  buildBoundaryReaction,
  evaluatePourbaixPoint,
  POURBAIX_PRESETS,
  type PourbaixMetalPreset,
  type PourbaixRegime,
  waterLineH2,
  waterLineO2,
} from '../utils/pourbaixEngine';

const CHART_W = 680;
const CHART_H = 380;
const PAD_L = 62;
const PAD_R = 24;
const PAD_T = 22;
const PAD_B = 46;
const PLOT_W = CHART_W - PAD_L - PAD_R;
const PLOT_H = CHART_H - PAD_T - PAD_B;

const REGIME_META: Record<
  PourbaixRegime,
  { title: string; badgeClass: string; summary: string }
> = {
  immunity: {
    title: 'Cathodic Immunity',
    badgeClass: 'border-slate-300 bg-slate-100 text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200',
    summary:
      'Metallic phase $\\mathrm{M(s)}$ is thermodynamically favored; oxidation is suppressed.',
  },
  passivation: {
    title: 'Anodic Passivation',
    badgeClass: 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200',
    summary:
      'An insoluble oxide or hydroxide film coats the metal surface, retarding further dissolution.',
  },
  corrosion: {
    title: 'Active Corrosion',
    badgeClass: 'border-rose-300 bg-rose-50 text-rose-900 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-200',
    summary:
      'Soluble aqueous ions have lower grand potential $\\Phi$, driving spontaneous metal dissolution.',
  },
};

export function PourbaixSection() {
  const [presetId, setPresetId] = useState<string>('fe');
  const [ph, setPh] = useState<number>(7.0);
  const [eSheV, setESheV] = useState<number>(0.25);
  const [log10Activity, setLog10Activity] = useState<number>(-6);
  const [tempK, setTempK] = useState<number>(298.15);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const preset = useMemo<PourbaixMetalPreset>(
    () => POURBAIX_PRESETS.find((p) => p.id === presetId) ?? POURBAIX_PRESETS[0],
    [presetId]
  );

  const selectPreset = (next: PourbaixMetalPreset) => {
    setPresetId(next.id);
    setPh(next.defaultPh);
    setESheV(next.defaultE);
    setLog10Activity(-6);
    setTempK(298.15);
  };

  const pointEval = useMemo(
    () => evaluatePourbaixPoint(preset, ph, eSheV, log10Activity, tempK),
    [preset, ph, eSheV, log10Activity, tempK]
  );

  const nearestBoundary = useMemo(() => {
    const first = pointEval.evaluations[0];
    const second = pointEval.evaluations[1];
    if (!first || !second) return null;
    return buildBoundaryReaction(first, second, log10Activity, tempK);
  }, [pointEval, log10Activity, tempK]);

  // Compute domain centroids & boundary segments on a crisp 2D grid for the synchronized 2D Pourbaix plot
  const diagram2D = useMemo(() => {
    const nx = 160;
    const ny = 120;
    const winnerIdxGrid = new Int16Array(nx * ny);
    const accumX = new Float64Array(preset.species.length);
    const accumY = new Float64Array(preset.species.length);
    const counts = new Int32Array(preset.species.length);
    const speciesIdxMap = new Map(preset.species.map((s, idx) => [s.id, idx]));

    for (let ix = 0; ix < nx; ix += 1) {
      const phVal = ((ix + 0.5) / nx) * 14.0;
      for (let iy = 0; iy < ny; iy += 1) {
        const eVal = 2.0 - ((iy + 0.5) / ny) * 4.0;
        const ev = evaluatePourbaixPoint(preset, phVal, eVal, log10Activity, tempK);
        const sIdx = speciesIdxMap.get(ev.dominant.id) ?? 0;
        winnerIdxGrid[iy * nx + ix] = sIdx;
        accumX[sIdx] += phVal;
        accumY[sIdx] += eVal;
        counts[sIdx] += 1;
      }
    }

    const centroids = preset.species
      .map((sp, sIdx) => {
        const c = counts[sIdx];
        if (c < 25) return null;
        return {
          species: sp,
          ph: accumX[sIdx] / c,
          eV: accumY[sIdx] / c,
        };
      })
      .filter((item): item is NonNullable<typeof item> => item !== null);

    // Draw crisp domain pixels into offscreen/live canvas via useEffect
    return {
      nx,
      ny,
      winnerIdxGrid,
      centroids,
    };
  }, [preset, log10Activity, tempK]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const { nx, ny, winnerIdxGrid } = diagram2D;
    canvas.width = nx;
    canvas.height = ny;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = ctx.createImageData(nx, ny);
    const palette = preset.species.map((sp) => {
      const hex = sp.fillHex.replace('#', '');
      return [
        parseInt(hex.slice(0, 2), 16),
        parseInt(hex.slice(2, 4), 16),
        parseInt(hex.slice(4, 6), 16),
      ] as const;
    });

    for (let iy = 0; iy < ny; iy += 1) {
      for (let ix = 0; ix < nx; ix += 1) {
        const cur = winnerIdxGrid[iy * nx + ix];
        const isEdge =
          (ix + 1 < nx && winnerIdxGrid[iy * nx + (ix + 1)] !== cur) ||
          (iy + 1 < ny && winnerIdxGrid[(iy + 1) * nx + ix] !== cur);
        const offset = (iy * nx + ix) * 4;
        if (isEdge) {
          img.data[offset] = 51;
          img.data[offset + 1] = 65;
          img.data[offset + 2] = 85;
          img.data[offset + 3] = 255;
        } else {
          const [r, g, b] = palette[cur] ?? [226, 232, 240];
          img.data[offset] = r;
          img.data[offset + 1] = g;
          img.data[offset + 2] = b;
          img.data[offset + 3] = 255;
        }
      }
    }
    ctx.putImageData(img, 0, 0);
  }, [diagram2D, preset]);

  const toX = (phVal: number) => PAD_L + (phVal / 14) * PLOT_W;
  const toY = (eVal: number) => PAD_T + ((2.0 - eVal) / 4.0) * PLOT_H;

  const h2LinePoints = useMemo(() => {
    const pts: string[] = [];
    for (let p = 0; p <= 14; p += 0.5) {
      const e = Math.max(-2, Math.min(2, waterLineH2(p, tempK)));
      pts.push(`${toX(p).toFixed(1)},${toY(e).toFixed(1)}`);
    }
    return pts.join(' ');
  }, [tempK]);

  const o2LinePoints = useMemo(() => {
    const pts: string[] = [];
    for (let p = 0; p <= 14; p += 0.5) {
      const e = Math.max(-2, Math.min(2, waterLineO2(p, tempK)));
      pts.push(`${toX(p).toFixed(1)},${toY(e).toFixed(1)}`);
    }
    return pts.join(' ');
  }, [tempK]);

  const scrubDiagram = (clientX: number, clientY: number) => {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const xSvg = ((clientX - rect.left) / rect.width) * CHART_W;
    const ySvg = ((clientY - rect.top) / rect.height) * CHART_H;
    const nextPh = ((xSvg - PAD_L) / PLOT_W) * 14;
    const nextE = 2.0 - ((ySvg - PAD_T) / PLOT_H) * 4.0;
    setPh(Number(Math.max(0, Math.min(14, nextPh)).toFixed(1)));
    setESheV(Number(Math.max(-2, Math.min(2, nextE)).toFixed(2)));
  };

  const regimeMeta = REGIME_META[pointEval.dominant.regime];

  return (
    <section id="pourbaix-diagram" className="border-b border-slate-200 bg-white py-10 dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="border-b border-slate-200 pb-6 dark:border-slate-800">
          <ToolChapterKicker toolId="pourbaix-diagram" />
          <h1 className="mt-1.5 font-serif text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-100 sm:text-4xl">
            Pourbaix Diagrams (<KatexInline tex="E_{\mathrm{SHE}}\text{–}\mathrm{pH}" />) &amp; 3D
            Stability Landscape
          </h1>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Construct thermodynamic predominance domains by minimizing grand electrochemical
            potential{' '}
            <KatexInline tex="\Phi_i(\mathrm{pH}, E) = \Delta G_{f,i}^{\circ\,\prime} - h_i (RT\ln 10)\,\mathrm{pH} - n_i F E_{\mathrm{SHE}}" />{' '}
            across immunity, oxide passivation, and aqueous corrosion regimes.
          </p>
        </div>

        {/* Preset & Overview Bar */}
        <div className="mt-6 flex flex-col gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-900 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-1 flex-wrap items-center gap-3">
            <label
              htmlFor="pourbaix-metal-select"
              className="text-xs font-semibold text-slate-700 dark:text-slate-300 whitespace-nowrap"
            >
              Aqueous Metal System
            </label>
            <select
              id="pourbaix-metal-select"
              value={presetId}
              onChange={(e) => {
                const found = POURBAIX_PRESETS.find((p) => p.id === e.target.value);
                if (found) selectPreset(found);
              }}
              className="min-w-[200px] rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm font-medium text-slate-900 shadow-xs focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 cursor-pointer"
            >
              {POURBAIX_PRESETS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>

            <div className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300">
              <KatexProse text={preset.standardPotentialNote} />
            </div>
          </div>

          <button
            type="button"
            onClick={() => selectPreset(preset)}
            className="inline-flex items-center gap-1.5 self-start lg:self-auto rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset Coordinates
          </button>
        </div>

        {/* Main Workspace Split */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Left Controls & Diagnostics */}
          <div className="flex flex-col gap-5 rounded-xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-900 lg:col-span-4">
            <div className="space-y-4">
              <div>
                <div className="flex items-baseline justify-between text-xs">
                  <label htmlFor="pourbaix-ph" className="font-medium text-slate-700 dark:text-slate-300">
                    Solution <KatexInline tex="\mathrm{pH}" />
                  </label>
                  <span className="font-mono font-semibold text-blue-700 dark:text-blue-400 tabular-nums">
                    <KatexInline tex={`\\mathrm{pH} = ${ph.toFixed(1)}`} />
                  </span>
                </div>
                <input
                  id="pourbaix-ph"
                  type="range"
                  min={0}
                  max={14}
                  step={0.1}
                  value={ph}
                  onChange={(e) => setPh(Number(e.target.value))}
                  className="mt-1.5 w-full accent-blue-700 dark:accent-blue-500 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex items-baseline justify-between text-xs">
                  <label htmlFor="pourbaix-e" className="font-medium text-slate-700 dark:text-slate-300">
                    Electrode Potential (<KatexInline tex="E_{\mathrm{SHE}}" />)
                  </label>
                  <span className="font-mono font-semibold text-blue-700 dark:text-blue-400 tabular-nums">
                    <KatexInline
                      tex={`${eSheV >= 0 ? '+' : ''}${eSheV.toFixed(2)}\\;\\mathrm{V}`}
                    />
                  </span>
                </div>
                <input
                  id="pourbaix-e"
                  type="range"
                  min={-2.0}
                  max={2.0}
                  step={0.02}
                  value={eSheV}
                  onChange={(e) => setESheV(Number(e.target.value))}
                  className="mt-1.5 w-full accent-blue-700 dark:accent-blue-500 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex items-baseline justify-between text-xs">
                  <label htmlFor="pourbaix-activity" className="font-medium text-slate-700 dark:text-slate-300">
                    Dissolved Ion Activity (<KatexInline tex="\log_{10} a_{\mathrm{M}}" />)
                  </label>
                  <span className="font-mono font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                    <KatexInline tex={`10^{${log10Activity.toFixed(1)}}\\;\\mathrm{M}`} />
                  </span>
                </div>
                <input
                  id="pourbaix-activity"
                  type="range"
                  min={-6}
                  max={0}
                  step={0.5}
                  value={log10Activity}
                  onChange={(e) => setLog10Activity(Number(e.target.value))}
                  className="mt-1.5 w-full accent-slate-700 dark:accent-slate-400 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex items-baseline justify-between text-xs">
                  <label htmlFor="pourbaix-temp" className="font-medium text-slate-700 dark:text-slate-300">
                    Temperature (<KatexInline tex="T" />)
                  </label>
                  <span className="font-mono font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                    <KatexInline
                      tex={`${tempK.toFixed(0)}\\;\\mathrm{K}\\;(${(tempK - 273.15).toFixed(0)}^\\circ\\mathrm{C})`}
                    />
                  </span>
                </div>
                <input
                  id="pourbaix-temp"
                  type="range"
                  min={273.15}
                  max={373.15}
                  step={5}
                  value={tempK}
                  onChange={(e) => setTempK(Number(e.target.value))}
                  className="mt-1.5 w-full accent-slate-700 dark:accent-slate-400 cursor-pointer"
                />
              </div>
            </div>

            {/* Active Regime Readout */}
            <div className={`rounded-lg border p-4 ${regimeMeta.badgeClass}`}>
              <div className="flex items-baseline justify-between gap-2">
                <p className="text-xs font-semibold">{regimeMeta.title}</p>
                <span className="font-mono text-xs font-bold">
                  <KatexInline tex={pointEval.dominant.formulaTex} />
                </span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed opacity-90">
                <KatexProse text={regimeMeta.summary} />
              </p>
            </div>

            {/* Water Window Diagnostic */}
            <div className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950/60">
              <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                Water Stability Window (<KatexInline tex={`T = ${tempK.toFixed(0)}\\;\\mathrm{K}`} />)
              </p>
              <div className="mt-2 space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                <div className="flex items-center justify-between">
                  <span className="text-amber-700 dark:text-amber-400 font-medium">
                    <KatexInline tex="\mathrm{O_2 / H_2O}" /> line (b)
                  </span>
                  <span className="font-mono tabular-nums">
                    <KatexInline
                      tex={`E_b = ${pointEval.waterO2PotentialV.toFixed(2)}\\;\\mathrm{V}`}
                    />
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sky-700 dark:text-sky-400 font-medium">
                    <KatexInline tex="\mathrm{H^+ / H_2}" /> line (a)
                  </span>
                  <span className="font-mono tabular-nums">
                    <KatexInline
                      tex={`E_a = ${pointEval.waterH2PotentialV.toFixed(2)}\\;\\mathrm{V}`}
                    />
                  </span>
                </div>
                <p className="pt-1.5 border-t border-slate-100 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-400">
                  {pointEval.waterRegion === 'water-stable' ? (
                    <KatexProse
                      text={
                        'Point lies inside the liquid $\\mathrm{H_2O}$ stability domain ($E_a < E < E_b$).'
                      }
                    />
                  ) : pointEval.waterRegion === 'h2-evolution' ? (
                    <KatexProse
                      text={
                        'Below line (a): water reduces cathodically to $\\mathrm{H_2(g)}$ bubbles ($2\\mathrm{H^+} + 2e^- \\to \\mathrm{H_2}$).'
                      }
                    />
                  ) : (
                    <KatexProse
                      text={
                        'Above line (b): water oxidizes anodically to $\\mathrm{O_2(g)}$ bubbles ($2\\mathrm{H_2O} \\to \\mathrm{O_2} + 4\\mathrm{H^+} + 4e^-$).'
                      }
                    />
                  )}
                </p>
              </div>
            </div>

            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              <KatexProse text={preset.overviewNote} />
            </p>
          </div>

          {/* Right Stage: 3D Landscape + 2D Diagram + Stability Table */}
          <div className="flex flex-col gap-5 lg:col-span-8">
            {/* 3D Viewer */}
            <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 sm:p-5">
              <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    3D Thermodynamic Stability Hull (<KatexInline tex="-\Phi_{\min}" />) &amp;
                    Working Electrode Cell
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    Height encodes thermodynamic driving force{' '}
                    <KatexInline tex="-\Phi_{\min}(\mathrm{pH}, E)" />; right cell visualizes
                    immunity sheen, oxide patina, or corrosion dissolution.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3 text-xs text-slate-700 dark:text-slate-300">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-2.5 w-2.5 rounded-xs bg-slate-500" />
                    Immunity
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-2.5 w-2.5 rounded-xs bg-emerald-500" />
                    Passivation
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-2.5 w-2.5 rounded-xs bg-rose-500" />
                    Corrosion
                  </span>
                </div>
              </div>

              <Viewer3DErrorBoundary viewerName="3D Pourbaix corrosion cell viewer" resetKey={preset.id}>
                <PourbaixViewer3D
                  preset={preset}
                  ph={ph}
                  eSheV={eSheV}
                  log10Activity={log10Activity}
                  tempK={tempK}
                  pointEval={pointEval}
                />
              </Viewer3DErrorBoundary>
            </div>

            {/* Nearest Phase Boundary Chemical Reaction above 2D Diagram */}
            {nearestBoundary && (
              <div className="rounded-xl border border-slate-200 bg-slate-50 px-5 py-4 dark:border-slate-800 dark:bg-slate-900">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                      Nearest Phase Boundary Equilibrium
                    </p>
                    <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-slate-800 dark:text-slate-200">
                      <KatexInline tex={nearestBoundary.equationTex} />
                    </div>
                  </div>
                  <div className="flex flex-wrap items-baseline gap-2 text-xs text-slate-600 dark:text-slate-400 sm:text-right shrink-0">
                    <span>
                      {nearestBoundary.isElectrochemical ? 'Nernst Line:' : 'Acid–Base Line:'}
                    </span>
                    <span className="font-mono text-sm font-semibold text-blue-700 dark:text-blue-400">
                      <KatexInline tex={nearestBoundary.equilibriumValue} />
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Synchronized 2D Interactive Pourbaix Map */}
            <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 sm:p-5">
              <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    Interactive 2D <KatexInline tex="E_{\mathrm{SHE}}\text{–}\mathrm{pH}" />{' '}
                    Pourbaix Diagram
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    Click or drag anywhere on the diagram to move the probe across phase boundaries
                    and water-splitting lines.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-0.5 w-4 border-t-2 border-dashed border-sky-600 dark:border-sky-400" />
                    Line (a) <KatexInline tex="\mathrm{H^+/H_2}" />
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-0.5 w-4 border-t-2 border-dashed border-amber-600 dark:border-amber-400" />
                    Line (b) <KatexInline tex="\mathrm{O_2/H_2O}" />
                  </span>
                </div>
              </div>

              <div className="relative pl-6 pb-5">
                <span className="pointer-events-none absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2 -rotate-90 text-xs font-medium text-slate-700 dark:text-slate-300 whitespace-nowrap ml-2.5">
                  <KatexInline tex="E_{\mathrm{SHE}}\;(\mathrm{V})" />
                </span>

                <div className="relative w-full">
                  <svg
                    ref={svgRef}
                    viewBox={`0 0 ${CHART_W} ${CHART_H}`}
                    className="w-full h-auto select-none cursor-crosshair"
                    onPointerDown={(e) => {
                      e.currentTarget.setPointerCapture(e.pointerId);
                      setIsDragging(true);
                      scrubDiagram(e.clientX, e.clientY);
                    }}
                    onPointerMove={(e) => {
                      if (isDragging) scrubDiagram(e.clientX, e.clientY);
                    }}
                    onPointerUp={() => setIsDragging(false)}
                    role="img"
                    aria-label="2D Pourbaix diagram plotting electrode potential versus pH"
                  >
                    <foreignObject x={PAD_L} y={PAD_T} width={PLOT_W} height={PLOT_H}>
                      <canvas
                        ref={canvasRef}
                        className="h-full w-full block"
                        style={{ imageRendering: 'auto' }}
                      />
                    </foreignObject>

                    {/* Grid Lines & Axis Ticks */}
                    {[0, 2, 4, 6, 8, 10, 12, 14].map((pTick) => {
                      const x = toX(pTick);
                      return (
                        <g key={pTick}>
                          <line
                            x1={x}
                            y1={PAD_T}
                            x2={x}
                            y2={PAD_T + PLOT_H}
                            stroke="#0f172a"
                            strokeOpacity={0.14}
                            strokeWidth={1}
                          />
                          <text
                            x={x}
                            y={PAD_T + PLOT_H + 17}
                            textAnchor="middle"
                            fontSize={11}
                            className="fill-slate-600 dark:fill-slate-400 font-mono"
                          >
                            {pTick}
                          </text>
                        </g>
                      );
                    })}

                    {[-2, -1, 0, 1, 2].map((eTick) => {
                      const y = toY(eTick);
                      return (
                        <g key={eTick}>
                          <line
                            x1={PAD_L}
                            y1={y}
                            x2={PAD_L + PLOT_W}
                            y2={y}
                            stroke={eTick === 0 ? '#334155' : '#0f172a'}
                            strokeOpacity={eTick === 0 ? 0.35 : 0.14}
                            strokeWidth={1}
                          />
                          <text
                            x={PAD_L - 8}
                            y={y + 4}
                            textAnchor="end"
                            fontSize={11}
                            className="fill-slate-600 dark:fill-slate-400 font-mono"
                          >
                            {eTick > 0 ? `+${eTick.toFixed(1)}` : eTick.toFixed(1)}
                          </text>
                        </g>
                      );
                    })}

                    {/* Water Stability Lines */}
                    <polyline
                      points={h2LinePoints}
                      fill="none"
                      stroke="#0284c7"
                      strokeWidth={2.2}
                      strokeDasharray="6 4"
                    />
                    <polyline
                      points={o2LinePoints}
                      fill="none"
                      stroke="#d97706"
                      strokeWidth={2.2}
                      strokeDasharray="6 4"
                    />

                    {/* Species Domain Centroid Labels (over pastel canvas fill, keep crisp light halo) */}
                    {diagram2D.centroids.map((c) => (
                      <text
                        key={c.species.id}
                        x={toX(c.ph)}
                        y={toY(c.eV) + 4}
                        textAnchor="middle"
                        fontSize={12}
                        fontWeight={600}
                        fill={c.species.textHex}
                        stroke="#ffffff"
                        strokeOpacity={0.85}
                        strokeWidth={3.5}
                        style={{ paintOrder: 'stroke' }}
                      >
                        {c.species.label}
                      </text>
                    ))}

                    {/* Plot Frame */}
                    <rect
                      x={PAD_L}
                      y={PAD_T}
                      width={PLOT_W}
                      height={PLOT_H}
                      fill="none"
                      stroke="var(--diagram-muted)"
                      strokeWidth={1.2}
                    />

                    {/* Active Crosshair (always drawn on pastel canvas, keep dark ink hairline) */}
                    <line
                      x1={toX(ph)}
                      y1={PAD_T}
                      x2={toX(ph)}
                      y2={PAD_T + PLOT_H}
                      stroke="#0f172a"
                      strokeOpacity={0.45}
                      strokeDasharray="3 3"
                      strokeWidth={1}
                    />
                    <line
                      x1={PAD_L}
                      y1={toY(eSheV)}
                      x2={PAD_L + PLOT_W}
                      y2={toY(eSheV)}
                      stroke="#0f172a"
                      strokeOpacity={0.45}
                      strokeDasharray="3 3"
                      strokeWidth={1}
                    />
                    <circle
                      cx={toX(ph)}
                      cy={toY(eSheV)}
                      r={6}
                      fill="#0284c7"
                      stroke="#ffffff"
                      strokeWidth={2}
                    />
                  </svg>
                </div>

                <div className="pointer-events-none absolute inset-x-0 bottom-0 pl-6 text-center text-xs font-medium text-slate-700 dark:text-slate-300">
                  Solution <KatexInline tex="\mathrm{pH}" />
                </div>
              </div>
            </div>

            {/* Thermodynamic Grand Potential Ranking Strip */}
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900 sm:p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                  Species Grand Chemical Potential Ranking at (<KatexInline tex={`\\mathrm{pH} = ${ph.toFixed(1)},\\; E = ${eSheV.toFixed(2)}\\;\\mathrm{V}`} />)
                </h3>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  Lowest <KatexInline tex="\Phi_i" /> governs equilibrium
                </span>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {pointEval.evaluations.map((ev, idx) => {
                  const isWin = idx === 0;
                  return (
                    <div
                      key={ev.species.id}
                      className={`rounded-lg border p-2.5 text-xs ${
                        isWin
                          ? 'border-blue-600 bg-white shadow-xs dark:border-blue-500 dark:bg-slate-950'
                          : 'border-slate-200 bg-white/70 text-slate-600 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-400'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-slate-900 dark:text-slate-100">
                          <KatexInline tex={ev.species.formulaTex} />
                        </span>
                        <span className="font-mono text-[11px] font-medium tabular-nums">
                          {ev.phiKjPerMolM.toFixed(1)}{' '}
                          <KatexInline tex="\mathrm{kJ/mol}" />
                        </span>
                      </div>
                      <div className="mt-1 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                        <span className="capitalize">{ev.species.regime}</span>
                        <span>
                          <KatexInline
                            tex={`z_{\\mathrm{ox}} = ${Number.isInteger(ev.nPerM) ? ev.nPerM : ev.nPerM.toFixed(2)}`}
                          />
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
