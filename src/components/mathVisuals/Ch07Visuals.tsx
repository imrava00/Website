import { useMemo, useState } from 'react';
import type { SectionVisualId } from '../../data/mathFoundationSyllabus';
import { KatexInline } from '../KatexInline';
import { LatexInlineText } from '../LatexDocument';

type VectorFrenetMode = 'frenet' | 'triple';
type FrenetCurveId = 'ellipse' | 'cubic-irc';

function VectorTripleFrenetVisual() {
  const [mode, setMode] = useState<VectorFrenetMode>('frenet');
  const [curveId, setCurveId] = useState<FrenetCurveId>('ellipse');
  const [paramT, setParamT] = useState(0.85);
  const [shapeAmp, setShapeAmp] = useState(1.1);
  const [gammaDeg, setGammaDeg] = useState(65);
  const [tiltDeg, setTiltDeg] = useState(24);

  const frenetData = useMemo(() => {
    const t = paramT;
    let x = 0;
    let y = 0;
    let dx = 0;
    let dy = 0;
    let ddx = 0;
    let ddy = 0;
    if (curveId === 'ellipse') {
      const a = 1.65;
      const b = 0.72 * shapeAmp;
      x = a * Math.cos(t);
      y = b * Math.sin(t);
      dx = -a * Math.sin(t);
      dy = b * Math.cos(t);
      ddx = -a * Math.cos(t);
      ddy = -b * Math.sin(t);
    } else {
      const s = t - 1.5;
      x = s * 1.15;
      y = shapeAmp * (0.45 * s * s * s - 0.85 * s);
      dx = 1.15;
      dy = shapeAmp * (1.35 * s * s - 0.85);
      ddx = 0;
      ddy = shapeAmp * 2.7 * s;
    }
    const speed = Math.hypot(dx, dy) || 1e-6;
    const tx = dx / speed;
    const ty = dy / speed;
    const crossZ = dx * ddy - dy * ddx;
    const kappa = Math.abs(crossZ) / Math.pow(speed, 3);
    const rho = kappa > 1e-4 ? 1 / kappa : 999;
    const aT = (dx * ddx + dy * ddy) / speed;
    const aN = kappa * speed * speed;
    const signN = crossZ >= 0 ? 1 : -1;
    const nx = -ty * signN;
    const ny = tx * signN;

    return { x, y, tx, ty, nx, ny, speed, kappa, rho, aT, aN };
  }, [curveId, paramT, shapeAmp]);

  const tripleData = useMemo(() => {
    const gRad = (gammaDeg * Math.PI) / 180;
    const thRad = (tiltDeg * Math.PI) / 180;
    const a1 = [1.55, 0, 0] as const;
    const a2 = [1.25 * Math.cos(gRad), 1.25 * Math.sin(gRad), 0] as const;
    const a3 = [0.45, 1.3 * Math.sin(thRad), 1.3 * Math.cos(thRad)] as const;
    const cross23 = [
      a2[1] * a3[2] - a2[2] * a3[1],
      a2[2] * a3[0] - a2[0] * a3[2],
      a2[0] * a3[1] - a2[1] * a3[0],
    ];
    const signedVol = a1[0] * cross23[0] + a1[1] * cross23[1] + a1[2] * cross23[2];
    const baseArea = Math.hypot(
      a1[1] * a2[2] - a1[2] * a2[1],
      a1[2] * a2[0] - a1[0] * a2[2],
      a1[0] * a2[1] - a1[1] * a2[0]
    );
    const proj = (v: readonly [number, number, number]): [number, number] => [
      300 + (v[0] - 0.55 * v[1]) * 115,
      195 - (v[2] - 0.36 * v[1]) * 115,
    ];
    return { a1, a2, a3, signedVol, absVol: Math.abs(signedVol), baseArea, proj };
  }, [gammaDeg, tiltDeg]);

  const w = 640;
  const h = 296;
  const cx = 320;
  const cy = 150;
  const sc = 96;
  const sx = (x: number) => cx + x * sc;
  const sy = (y: number) => cy - y * sc;

  const curvePath = useMemo(() => {
    const steps = 110;
    const tStart = curveId === 'ellipse' ? 0 : 0.1;
    const tEnd = curveId === 'ellipse' ? 2 * Math.PI : 2.9;
    return Array.from({ length: steps + 1 }, (_, i) => {
      const u = tStart + ((tEnd - tStart) * i) / steps;
      const px =
        curveId === 'ellipse' ? 1.65 * Math.cos(u) : (u - 1.5) * 1.15;
      const py =
        curveId === 'ellipse'
          ? 0.72 * shapeAmp * Math.sin(u)
          : shapeAmp * (0.45 * Math.pow(u - 1.5, 3) - 0.85 * (u - 1.5));
      return `${i === 0 ? 'M' : 'L'} ${sx(px).toFixed(1)} ${sy(py).toFixed(1)}`;
    }).join(' ');
  }, [curveId, shapeAmp]);

  const oscRadiusClipped = Math.min(2.6, frenetData.rho);
  const oscCx = frenetData.x + frenetData.nx * oscRadiusClipped;
  const oscCy = frenetData.y + frenetData.ny * oscRadiusClipped;

  const pO = tripleData.proj([0, 0, 0]);
  const pA1 = tripleData.proj(tripleData.a1);
  const pA2 = tripleData.proj(tripleData.a2);
  const pA3 = tripleData.proj(tripleData.a3);
  const p12 = tripleData.proj([
    tripleData.a1[0] + tripleData.a2[0],
    tripleData.a1[1] + tripleData.a2[1],
    tripleData.a1[2] + tripleData.a2[2],
  ]);
  const p13 = tripleData.proj([
    tripleData.a1[0] + tripleData.a3[0],
    tripleData.a1[1] + tripleData.a3[1],
    tripleData.a1[2] + tripleData.a3[2],
  ]);
  const p23 = tripleData.proj([
    tripleData.a2[0] + tripleData.a3[0],
    tripleData.a2[1] + tripleData.a3[1],
    tripleData.a2[2] + tripleData.a3[2],
  ]);
  const p123 = tripleData.proj([
    tripleData.a1[0] + tripleData.a2[0] + tripleData.a3[0],
    tripleData.a1[1] + tripleData.a2[1] + tripleData.a3[1],
    tripleData.a1[2] + tripleData.a2[2] + tripleData.a3[2],
  ]);

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph ·{' '}
            {mode === 'frenet'
              ? 'Frenet–Serret Frame (T, N) & Osculating Curvature'
              : 'Scalar Triple Product & Crystal Unit-Cell Volume'}
          </p>
          <span className="text-[13px] font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
            {mode === 'frenet' ? (
              <KatexInline tex={`\\kappa = ${frenetData.kappa.toFixed(3)}`} />
            ) : (
              <KatexInline tex={`V = \\bigl|\\mathbf{a}_1 \\cdot (\\mathbf{a}_2 \\times \\mathbf{a}_3)\\bigr| = ${tripleData.absVol.toFixed(3)}`} />
            )}
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[2.75rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={
              mode === 'frenet'
                ? String.raw`\mathbf{T} = \dfrac{\mathbf{r}'}{\|\mathbf{r}'\|}, \qquad \kappa = \dfrac{\|\mathbf{r}'\times\mathbf{r}''\|}{\|\mathbf{r}'\|^3}, \qquad \mathbf{a} = \dot{v}\,\mathbf{T} + \kappa v^2\,\mathbf{N}`
                : String.raw`V_{\mathrm{cell}} = \bigl|\mathbf{a}_1\cdot(\mathbf{a}_2\times\mathbf{a}_3)\bigr| = \bigl|\det[\mathbf{a}_1\;\mathbf{a}_2\;\mathbf{a}_3]\bigr|`
            }
            className="katex-wrap"
          />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            {mode === 'frenet' ? (
              <svg
                viewBox={`0 0 ${w} ${h}`}
                role="img"
                aria-label="Space curve with unit tangent T, principal normal N, and osculating circle"
                className="h-auto w-full select-none"
              >
                <line x1={30} y1={cy} x2={w - 30} y2={cy} stroke="var(--diagram-faint)" strokeWidth={1.1} />
                <line x1={cx} y1={18} x2={cx} y2={h - 18} stroke="var(--diagram-faint)" strokeWidth={1.1} />

                {frenetData.rho < 3.5 && (
                  <circle
                    cx={sx(oscCx)}
                    cy={sy(oscCy)}
                    r={oscRadiusClipped * sc}
                    fill="var(--diagram-amber)"
                    fillOpacity={0.07}
                    stroke="var(--diagram-amber)"
                    strokeWidth={1.4}
                    strokeDasharray="4 4"
                  />
                )}

                <path d={curvePath} fill="none" stroke="var(--diagram-blue)" strokeWidth={2.4} />

                {/* Unit Tangent T */}
                <line
                  x1={sx(frenetData.x)}
                  y1={sy(frenetData.y)}
                  x2={sx(frenetData.x + frenetData.tx * 0.72)}
                  y2={sy(frenetData.y + frenetData.ty * 0.72)}
                  stroke="var(--diagram-emerald)"
                  strokeWidth={2.6}
                />
                <circle
                  cx={sx(frenetData.x + frenetData.tx * 0.72)}
                  cy={sy(frenetData.y + frenetData.ty * 0.72)}
                  r={4}
                  fill="var(--diagram-emerald)"
                />
                <text
                  x={sx(frenetData.x + frenetData.tx * 0.82)}
                  y={sy(frenetData.y + frenetData.ty * 0.82)}
                  fill="var(--diagram-emerald)"
                  fontSize={12}
                  fontWeight={700}
                >
                  T
                </text>

                {/* Unit Normal N */}
                <line
                  x1={sx(frenetData.x)}
                  y1={sy(frenetData.y)}
                  x2={sx(frenetData.x + frenetData.nx * 0.65)}
                  y2={sy(frenetData.y + frenetData.ny * 0.65)}
                  stroke="var(--diagram-rose)"
                  strokeWidth={2.4}
                />
                <circle
                  cx={sx(frenetData.x + frenetData.nx * 0.65)}
                  cy={sy(frenetData.y + frenetData.ny * 0.65)}
                  r={4}
                  fill="var(--diagram-rose)"
                />
                <text
                  x={sx(frenetData.x + frenetData.nx * 0.76)}
                  y={sy(frenetData.y + frenetData.ny * 0.76)}
                  fill="var(--diagram-rose)"
                  fontSize={12}
                  fontWeight={700}
                >
                  N
                </text>

                <circle
                  cx={sx(frenetData.x)}
                  cy={sy(frenetData.y)}
                  r={5.5}
                  fill="var(--diagram-blue)"
                  stroke="var(--diagram-surface)"
                  strokeWidth={1.8}
                />
              </svg>
            ) : (
              <svg
                viewBox={`0 0 ${w} ${h}`}
                role="img"
                aria-label="Parallelepiped spanned by three vectors illustrating scalar triple product volume"
                className="h-auto w-full select-none"
              >
                {/* Base parallelogram */}
                <polygon
                  points={`${pO[0]},${pO[1]} ${pA1[0]},${pA1[1]} ${p12[0]},${p12[1]} ${pA2[0]},${pA2[1]}`}
                  fill="var(--diagram-blue)"
                  fillOpacity={0.14}
                  stroke="var(--diagram-blue)"
                  strokeWidth={1.3}
                />
                {/* Top parallelogram */}
                <polygon
                  points={`${pA3[0]},${pA3[1]} ${p13[0]},${p13[1]} ${p123[0]},${p123[1]} ${p23[0]},${p23[1]}`}
                  fill="var(--diagram-emerald)"
                  fillOpacity={0.12}
                  stroke="var(--diagram-emerald)"
                  strokeWidth={1.3}
                />
                {/* Vertical / slant edges */}
                {[
                  [pA1, p13],
                  [p12, p123],
                  [pA2, p23],
                ].map(([u, v], idx) => (
                  <line
                    key={idx}
                    x1={u[0]}
                    y1={u[1]}
                    x2={v[0]}
                    y2={v[1]}
                    stroke="var(--diagram-muted)"
                    strokeWidth={1.2}
                    strokeDasharray="4 3"
                  />
                ))}
                {/* Primary vectors */}
                <line x1={pO[0]} y1={pO[1]} x2={pA1[0]} y2={pA1[1]} stroke="var(--diagram-blue)" strokeWidth={2.6} />
                <line x1={pO[0]} y1={pO[1]} x2={pA2[0]} y2={pA2[1]} stroke="var(--diagram-emerald)" strokeWidth={2.6} />
                <line x1={pO[0]} y1={pO[1]} x2={pA3[0]} y2={pA3[1]} stroke="var(--diagram-rose)" strokeWidth={2.6} />
                <text x={pA1[0] + 8} y={pA1[1] + 4} fill="var(--diagram-blue)" fontSize={12} fontWeight={700}>a1</text>
                <text x={pA2[0] - 18} y={pA2[1] - 4} fill="var(--diagram-emerald)" fontSize={12} fontWeight={700}>a2</text>
                <text x={pA3[0] + 8} y={pA3[1] - 6} fill="var(--diagram-rose)" fontSize={12} fontWeight={700}>a3</text>
              </svg>
            )}

            <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1.5 border-t border-slate-200/70 pt-2 text-[12px] text-slate-600 dark:border-slate-800 dark:text-slate-400">
              {mode === 'frenet' ? (
                <>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-0.5 w-4 bg-emerald-700 dark:bg-emerald-400" />
                    Unit Tangent <KatexInline tex="\mathbf{T}" />
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-0.5 w-4 bg-rose-700 dark:bg-rose-400" />
                    Principal Normal <KatexInline tex="\mathbf{N}" />
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-2.5 w-2.5 rounded-full border border-dashed border-amber-700 dark:border-amber-400" />
                    Osculating Circle (<KatexInline tex="\rho = 1/\kappa" />)
                  </span>
                </>
              ) : (
                <span>
                  Base area <KatexInline tex="\|\mathbf{a}_1\times\mathbf{a}_2\|" /> scaled by height along <KatexInline tex="\mathbf{a}_3" /> gives <KatexInline tex="V_{\mathrm{cell}}" />.
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-2 gap-1.5 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
            {(
              [
                ['frenet', 'Frenet Frame'],
                ['triple', 'Triple Volume'],
              ] as const
            ).map(([m, label]) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  mode === m
                    ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-slate-100'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {mode === 'frenet' ? (
            <>
              <div className="grid grid-cols-2 gap-1.5">
                {(
                  [
                    ['ellipse', 'Elliptic Orbit'],
                    ['cubic-irc', 'Cubic IRC Path'],
                  ] as const
                ).map(([cid, label]) => (
                  <button
                    key={cid}
                    type="button"
                    onClick={() => {
                      setCurveId(cid);
                      setParamT(cid === 'ellipse' ? 0.85 : 1.9);
                    }}
                    className={`rounded-lg border px-2.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                      curveId === cid
                        ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label htmlFor="frenet-t" className="font-medium text-slate-700 dark:text-slate-200">
                    Parameter <KatexInline tex="t" />
                  </label>
                  <span className="font-semibold tabular-nums">{paramT.toFixed(2)}</span>
                </div>
                <input
                  id="frenet-t"
                  type="range"
                  min={curveId === 'ellipse' ? 0 : 0.25}
                  max={curveId === 'ellipse' ? 6.2 : 2.75}
                  step={0.05}
                  value={paramT}
                  onChange={(e) => setParamT(parseFloat(e.target.value))}
                  className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
                />
              </div>

              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label htmlFor="frenet-amp" className="font-medium text-slate-700 dark:text-slate-200">
                    Shape Scale <KatexInline tex="b" />
                  </label>
                  <span className="font-semibold tabular-nums">{shapeAmp.toFixed(2)}</span>
                </div>
                <input
                  id="frenet-amp"
                  type="range"
                  min={0.5}
                  max={1.6}
                  step={0.05}
                  value={shapeAmp}
                  onChange={(e) => setShapeAmp(parseFloat(e.target.value))}
                  className="mt-1.5 w-full accent-emerald-700 cursor-pointer dark:accent-emerald-400"
                />
              </div>

              <div className="space-y-1.5 rounded-lg border border-slate-200/80 bg-slate-50/70 px-3.5 py-3 text-[12.5px] tabular-nums dark:border-slate-800 dark:bg-slate-800/60">
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                  <span>Speed <KatexInline tex="\|\mathbf{r}'(t)\|" /></span>
                  <span className="font-semibold text-blue-700 dark:text-blue-400">{frenetData.speed.toFixed(3)}</span>
                </div>
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                  <span>Radius <KatexInline tex="\rho = 1/\kappa" /></span>
                  <span className="font-semibold text-amber-700 dark:text-amber-400">
                    {frenetData.rho > 50 ? '> 50' : frenetData.rho.toFixed(3)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                  <span>Centripetal <KatexInline tex="a_N = \kappa v^2" /></span>
                  <span className="font-semibold text-rose-700 dark:text-rose-400">{frenetData.aN.toFixed(3)}</span>
                </div>
              </div>
            </>
          ) : (
            <>
              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label htmlFor="triple-gamma" className="font-medium text-slate-700 dark:text-slate-200">
                    Base Angle <KatexInline tex="\gamma" />
                  </label>
                  <span className="font-semibold tabular-nums">{gammaDeg}&deg;</span>
                </div>
                <input
                  id="triple-gamma"
                  type="range"
                  min={15}
                  max={150}
                  step={1}
                  value={gammaDeg}
                  onChange={(e) => setGammaDeg(parseInt(e.target.value, 10))}
                  className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
                />
              </div>

              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label htmlFor="triple-tilt" className="font-medium text-slate-700 dark:text-slate-200">
                    Out-of-Plane Tilt <KatexInline tex="\theta" />
                  </label>
                  <span className="font-semibold tabular-nums">{tiltDeg}&deg;</span>
                </div>
                <input
                  id="triple-tilt"
                  type="range"
                  min={-90}
                  max={90}
                  step={1}
                  value={tiltDeg}
                  onChange={(e) => setTiltDeg(parseInt(e.target.value, 10))}
                  className="mt-1.5 w-full accent-rose-700 cursor-pointer dark:accent-rose-400"
                />
              </div>

              <div className="space-y-1.5 rounded-lg border border-slate-200/80 bg-slate-50/70 px-3.5 py-3 text-[12.5px] tabular-nums dark:border-slate-800 dark:bg-slate-800/60">
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                  <span>Base area</span>
                  <span className="font-semibold text-blue-700 dark:text-blue-400">{tripleData.baseArea.toFixed(3)}</span>
                </div>
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                  <span>Signed <KatexInline tex="\mathbf{a}_1\cdot(\mathbf{a}_2\times\mathbf{a}_3)" /></span>
                  <span className="font-semibold text-emerald-700 dark:text-emerald-400">{tripleData.signedVol.toFixed(3)}</span>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

type DelFieldMode = 'gradient' | 'divergence' | 'curl';

function GradDivCurlVisual() {
  const [mode, setMode] = useState<DelFieldMode>('gradient');
  const [x0, setX0] = useState(0.75);
  const [y0, setY0] = useState(0.55);
  const [strength, setStrength] = useState(1.0);
  const [dirDeg, setDirDeg] = useState(30);

  const w = 640;
  const h = 300;
  const cx = 320;
  const cy = 150;
  const sc = 88;
  const sx = (x: number) => cx + x * sc;
  const sy = (y: number) => cy - y * sc;

  const evalField = (x: number, y: number): [number, number] => {
    if (mode === 'gradient') {
      const e = Math.exp(-0.45 * (x * x + y * y));
      return [-0.9 * strength * x * e, -0.9 * strength * y * e];
    }
    if (mode === 'divergence') {
      return [0.75 * strength * x, 0.75 * strength * y];
    }
    return [-0.75 * strength * y, 0.75 * strength * x];
  };

  const probeVec = evalField(x0, y0);
  const thetaRad = (dirDeg * Math.PI) / 180;
  const uVec: [number, number] = [Math.cos(thetaRad), Math.sin(thetaRad)];
  const dirDeriv = probeVec[0] * uVec[0] + probeVec[1] * uVec[1];
  const divVal = mode === 'divergence' ? 1.5 * strength : mode === 'curl' ? 0 : -0.9 * strength * (2 - 0.9 * (x0 * x0 + y0 * y0)) * Math.exp(-0.45 * (x0 * x0 + y0 * y0));
  const curlZ = mode === 'curl' ? 1.5 * strength : 0;

  const gridArrows = useMemo(() => {
    const out: Array<{ x: number; y: number; vx: number; vy: number }> = [];
    for (let gx = -2.0; gx <= 2.01; gx += 0.5) {
      for (let gy = -1.2; gy <= 1.21; gy += 0.4) {
        if (Math.hypot(gx, gy) < 0.15) continue;
        const [vx, vy] = evalField(gx, gy);
        const mag = Math.hypot(vx, vy) || 1;
        const cap = Math.min(0.32, mag * 0.28);
        out.push({ x: gx, y: gy, vx: (vx / mag) * cap, vy: (vy / mag) * cap });
      }
    }
    return out;
  }, [mode, strength]);

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph · Del Operators (<KatexInline tex="\nabla\phi,\; \nabla\cdot\mathbf{F},\; \nabla\times\mathbf{F}" />)
          </p>
          <span className="text-[13px] font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
            {mode === 'gradient' ? (
              <KatexInline tex={`D_{\\hat{\\mathbf{u}}}\\phi = ${dirDeriv.toFixed(3)}`} />
            ) : mode === 'divergence' ? (
              <KatexInline tex={`\\nabla\\cdot\\mathbf{F} = ${divVal.toFixed(2)}`} />
            ) : (
              <KatexInline tex={`(\\nabla\\times\\mathbf{F})_z = ${curlZ.toFixed(2)}`} />
            )}
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[2.75rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={
              mode === 'gradient'
                ? String.raw`\phi(x,y) = k\,e^{-0.45(x^2+y^2)}, \qquad D_{\hat{\mathbf{u}}}\phi = \nabla\phi\cdot\hat{\mathbf{u}}`
                : mode === 'divergence'
                ? String.raw`\mathbf{F} = 0.75\,k\,(x\hat{\mathbf{i}} + y\hat{\mathbf{j}}), \qquad \nabla\cdot\mathbf{F} = 1.5\,k`
                : String.raw`\mathbf{F} = 0.75\,k\,(-y\hat{\mathbf{i}} + x\hat{\mathbf{j}}), \qquad (\nabla\times\mathbf{F})_z = 1.5\,k`
            }
            className="katex-wrap"
          />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            <svg
              viewBox={`0 0 ${w} ${h}`}
              role="img"
              aria-label="Vector field showing gradient, divergence, or curl behavior around probe point"
              className="h-auto w-full select-none"
            >
              <line x1={30} y1={cy} x2={w - 30} y2={cy} stroke="var(--diagram-faint)" strokeWidth={1.1} />
              <line x1={cx} y1={16} x2={cx} y2={h - 16} stroke="var(--diagram-faint)" strokeWidth={1.1} />

              {mode === 'gradient' &&
                [0.45, 0.9, 1.35].map((rad) => (
                  <circle
                    key={rad}
                    cx={cx}
                    cy={cy}
                    r={rad * sc}
                    fill="none"
                    stroke="var(--diagram-faint)"
                    strokeWidth={1.2}
                    strokeDasharray="4 4"
                  />
                ))}

              {gridArrows.map((a, idx) => (
                <g key={idx}>
                  <line
                    x1={sx(a.x)}
                    y1={sy(a.y)}
                    x2={sx(a.x + a.vx)}
                    y2={sy(a.y + a.vy)}
                    stroke="var(--diagram-blue)"
                    strokeWidth={1.5}
                    strokeOpacity={0.68}
                  />
                  <circle
                    cx={sx(a.x + a.vx)}
                    cy={sy(a.y + a.vy)}
                    r={2.1}
                    fill="var(--diagram-blue)"
                    fillOpacity={0.78}
                  />
                </g>
              ))}

              {/* Divergence test box or Curl loop around probe */}
              {mode === 'divergence' && (
                <rect
                  x={sx(x0 - 0.25)}
                  y={sy(y0 + 0.25)}
                  width={0.5 * sc}
                  height={0.5 * sc}
                  fill="var(--diagram-emerald)"
                  fillOpacity={0.14}
                  stroke="var(--diagram-emerald)"
                  strokeWidth={1.6}
                />
              )}
              {mode === 'curl' && (
                <circle
                  cx={sx(x0)}
                  cy={sy(y0)}
                  r={0.28 * sc}
                  fill="var(--diagram-rose)"
                  fillOpacity={0.12}
                  stroke="var(--diagram-rose)"
                  strokeWidth={1.6}
                  strokeDasharray="4 3"
                />
              )}

              {/* Probe vector */}
              <line
                x1={sx(x0)}
                y1={sy(y0)}
                x2={sx(x0 + probeVec[0] * 0.65)}
                y2={sy(y0 + probeVec[1] * 0.65)}
                stroke="var(--diagram-emerald)"
                strokeWidth={2.7}
              />
              <circle
                cx={sx(x0 + probeVec[0] * 0.65)}
                cy={sy(y0 + probeVec[1] * 0.65)}
                r={4}
                fill="var(--diagram-emerald)"
              />

              {mode === 'gradient' && (
                <>
                  <line
                    x1={sx(x0)}
                    y1={sy(y0)}
                    x2={sx(x0 + uVec[0] * 0.55)}
                    y2={sy(y0 + uVec[1] * 0.55)}
                    stroke="var(--diagram-amber)"
                    strokeWidth={2.2}
                    strokeDasharray="4 3"
                  />
                  <circle
                    cx={sx(x0 + uVec[0] * 0.55)}
                    cy={sy(y0 + uVec[1] * 0.55)}
                    r={3.5}
                    fill="var(--diagram-amber)"
                  />
                </>
              )}

              <circle
                cx={sx(x0)}
                cy={sy(y0)}
                r={5.5}
                fill="var(--diagram-rose)"
                stroke="var(--diagram-surface)"
                strokeWidth={1.6}
              />
            </svg>

            <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1.5 border-t border-slate-200/70 pt-2 text-[12px] text-slate-600 dark:border-slate-800 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-0.5 w-4 bg-emerald-700 dark:bg-emerald-400" />
                Probe Vector ({mode === 'gradient' ? <KatexInline tex="\nabla\phi" /> : <KatexInline tex="\mathbf{F}" />})
              </span>
              {mode === 'gradient' && (
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-block h-0.5 w-4 border-t-2 border-dashed border-amber-700 dark:border-amber-400" />
                  Unit Direction <KatexInline tex="\hat{\mathbf{u}}" />
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-3 gap-1.5 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
            {(
              [
                ['gradient', 'Gradient'],
                ['divergence', 'Divergence'],
                ['curl', 'Curl'],
              ] as const
            ).map(([m, label]) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                className={`rounded-md px-2 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  mode === m
                    ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-slate-100'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label htmlFor="del-x0" className="font-medium text-slate-700 dark:text-slate-200">
                Probe <KatexInline tex="x_0" />
              </label>
              <span className="font-semibold tabular-nums">{x0.toFixed(2)}</span>
            </div>
            <input
              id="del-x0"
              type="range"
              min={-1.6}
              max={1.6}
              step={0.05}
              value={x0}
              onChange={(e) => setX0(parseFloat(e.target.value))}
              className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label htmlFor="del-y0" className="font-medium text-slate-700 dark:text-slate-200">
                Probe <KatexInline tex="y_0" />
              </label>
              <span className="font-semibold tabular-nums">{y0.toFixed(2)}</span>
            </div>
            <input
              id="del-y0"
              type="range"
              min={-1.0}
              max={1.0}
              step={0.05}
              value={y0}
              onChange={(e) => setY0(parseFloat(e.target.value))}
              className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
            />
          </div>

          {mode === 'gradient' ? (
            <div>
              <div className="flex items-center justify-between text-[13px]">
                <label htmlFor="del-dir" className="font-medium text-slate-700 dark:text-slate-200">
                  Direction <KatexInline tex="\theta" />
                </label>
                <span className="font-semibold tabular-nums">{dirDeg}&deg;</span>
              </div>
              <input
                id="del-dir"
                type="range"
                min={0}
                max={355}
                step={5}
                value={dirDeg}
                onChange={(e) => setDirDeg(parseInt(e.target.value, 10))}
                className="mt-1.5 w-full accent-amber-700 cursor-pointer dark:accent-amber-400"
              />
            </div>
          ) : (
            <div>
              <div className="flex items-center justify-between text-[13px]">
                <label htmlFor="del-k" className="font-medium text-slate-700 dark:text-slate-200">
                  Field Scale <KatexInline tex="k" />
                </label>
                <span className="font-semibold tabular-nums">{strength.toFixed(2)}</span>
              </div>
              <input
                id="del-k"
                type="range"
                min={-1.5}
                max={1.5}
                step={0.1}
                value={strength}
                onChange={(e) => setStrength(parseFloat(e.target.value))}
                className="mt-1.5 w-full accent-emerald-700 cursor-pointer dark:accent-emerald-400"
              />
            </div>
          )}

          <div className="space-y-1.5 rounded-lg border border-slate-200/80 bg-slate-50/70 px-3.5 py-3 text-[12.5px] tabular-nums dark:border-slate-800 dark:bg-slate-800/60">
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>Magnitude <KatexInline tex="\|\mathbf{v}\|" /></span>
              <span className="font-semibold text-blue-700 dark:text-blue-400">
                {Math.hypot(probeVec[0], probeVec[1]).toFixed(3)}
              </span>
            </div>
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>Divergence <KatexInline tex="\nabla\cdot\mathbf{F}" /></span>
              <span className="font-semibold text-emerald-700 dark:text-emerald-400">{divVal.toFixed(3)}</span>
            </div>
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>Curl <KatexInline tex="(\nabla\times\mathbf{F})_z" /></span>
              <span className="font-semibold text-rose-700 dark:text-rose-400">{curlZ.toFixed(3)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

type LineFieldId = 'conservative' | 'nonconservative' | 'vortex';

function LineIntegralsPotentialsVisual() {
  const [fieldId, setFieldId] = useState<LineFieldId>('conservative');
  const [bend1, setBend1] = useState(0.55);
  const [bend2, setBend2] = useState(-0.65);

  const evalF = (x: number, y: number): [number, number] => {
    if (fieldId === 'conservative') return [2 * x * y + 1, x * x];
    if (fieldId === 'nonconservative') return [-y, x];
    const r2 = Math.max(0.02, x * x + y * y);
    return [-y / r2, x / r2];
  };

  const integratePath = (bend: number): { work: number; pathPts: Array<[number, number]> } => {
    const n = 160;
    let sum = 0;
    const pts: Array<[number, number]> = [];
    for (let i = 0; i <= n; i += 1) {
      const t = i / n;
      const x = -1.15 + 2.3 * t;
      const y = bend * Math.sin(Math.PI * t);
      pts.push([x, y]);
      if (i > 0) {
        const tm = (i - 0.5) / n;
        const xm = -1.15 + 2.3 * tm;
        const ym = bend * Math.sin(Math.PI * tm);
        const dx = 2.3 / n;
        const dy = (bend * Math.PI * Math.cos(Math.PI * tm)) / n;
        const [fx, fy] = evalF(xm, ym);
        sum += fx * dx + fy * dy;
      }
    }
    return { work: sum, pathPts: pts };
  };

  const res1 = useMemo(() => integratePath(bend1), [fieldId, bend1]);
  const res2 = useMemo(() => integratePath(bend2), [fieldId, bend2]);
  const loopCirculation = res2.work - res1.work;

  const w = 640;
  const h = 290;
  const cx = 320;
  const cy = 148;
  const sc = 98;
  const sx = (x: number) => cx + x * sc;
  const sy = (y: number) => cy - y * sc;

  const toSvgPath = (pts: Array<[number, number]>) =>
    pts
      .map(([x, y], idx) => `${idx === 0 ? 'M' : 'L'} ${sx(x).toFixed(1)} ${sy(y).toFixed(1)}`)
      .join(' ');

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph · Line Integrals, Path Independence &amp; Punctured Domains
          </p>
          <span
            className={`text-[13px] font-semibold tabular-nums ${
              Math.abs(loopCirculation) < 1e-3
                ? 'text-emerald-700 dark:text-emerald-400'
                : 'text-amber-700 dark:text-amber-400'
            }`}
          >
            {Math.abs(loopCirculation) < 1e-3 ? (
              <KatexInline tex="W(C_1) = W(C_2)" />
            ) : (
              <>
                Loop <KatexInline tex={`\\Delta W = ${loopCirculation.toFixed(3)}`} />
              </>
            )}
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[2.75rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={
              fieldId === 'conservative'
                ? String.raw`\mathbf{F} = (2xy + 1,\, x^2) = \nabla(x^2 y + x), \qquad \nabla\times\mathbf{F} = \mathbf{0} \text{ on } \mathbb{R}^2`
                : fieldId === 'nonconservative'
                ? String.raw`\mathbf{F} = (-y,\, x), \qquad (\nabla\times\mathbf{F})_z = 2 \neq 0`
                : String.raw`\mathbf{F} = \dfrac{(-y,\, x)}{x^2 + y^2}, \qquad \nabla\times\mathbf{F} = \mathbf{0} \text{ for } r > 0,\;\; \oint \mathbf{F}\cdot d\mathbf{r} = \pm 2\pi \text{ if } (0,0) \text{ enclosed}`
            }
            className="katex-wrap"
          />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            <svg
              viewBox={`0 0 ${w} ${h}`}
              role="img"
              aria-label="Two paths connecting points A and B inside a vector field"
              className="h-auto w-full select-none"
            >
              <line x1={30} y1={cy} x2={w - 30} y2={cy} stroke="var(--diagram-faint)" strokeWidth={1.1} />
              <line x1={cx} y1={14} x2={cx} y2={h - 14} stroke="var(--diagram-faint)" strokeWidth={1.1} />

              {fieldId === 'vortex' && (
                <>
                  <circle cx={cx} cy={cy} r={8} fill="var(--diagram-rose)" fillOpacity={0.2} stroke="var(--diagram-rose)" strokeWidth={1.8} />
                  <text x={cx + 12} y={cy - 10} fill="var(--diagram-rose)" fontSize={11} fontWeight={600}>
                    singularity (0,0)
                  </text>
                </>
              )}

              <path d={toSvgPath(res1.pathPts)} fill="none" stroke="var(--diagram-blue)" strokeWidth={2.5} />
              <path d={toSvgPath(res2.pathPts)} fill="none" stroke="var(--diagram-emerald)" strokeWidth={2.5} strokeDasharray="6 4" />

              <circle cx={sx(-1.15)} cy={sy(0)} r={5.5} fill="var(--diagram-amber)" stroke="var(--diagram-surface)" strokeWidth={1.6} />
              <circle cx={sx(1.15)} cy={sy(0)} r={5.5} fill="var(--diagram-rose)" stroke="var(--diagram-surface)" strokeWidth={1.6} />
              <text x={sx(-1.15) - 16} y={sy(0) + 18} fill="var(--diagram-amber)" fontSize={12} fontWeight={700}>A</text>
              <text x={sx(1.15) + 8} y={sy(0) + 18} fill="var(--diagram-rose)" fontSize={12} fontWeight={700}>B</text>
            </svg>

            <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1.5 border-t border-slate-200/70 pt-2 text-[12px] text-slate-600 dark:border-slate-800 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-0.5 w-4 bg-blue-700 dark:bg-blue-400" />
                Path <KatexInline tex="C_1" />
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-0.5 w-4 border-t-2 border-dashed border-emerald-700 dark:border-emerald-400" />
                Path <KatexInline tex="C_2" />
              </span>
            </div>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-1 gap-1.5">
            {(
              [
                ['conservative', 'Conservative (Simply Connected)'],
                ['nonconservative', String.raw`Non-Conservative ($\nabla\times\mathbf{F} \neq \mathbf{0}$)`],
                ['vortex', 'Punctured Vortex (Hole at Origin)'],
              ] as const
            ).map(([fid, label]) => (
              <button
                key={fid}
                type="button"
                onClick={() => setFieldId(fid)}
                className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                  fieldId === fid
                    ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                }`}
              >
                <LatexInlineText text={label} />
              </button>
            ))}
          </div>

          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label htmlFor="line-b1" className="font-medium text-slate-700 dark:text-slate-200">
                Arc <KatexInline tex="C_1" /> Bend
              </label>
              <span className="font-semibold tabular-nums">{bend1.toFixed(2)}</span>
            </div>
            <input
              id="line-b1"
              type="range"
              min={-1.25}
              max={1.25}
              step={0.05}
              value={bend1}
              onChange={(e) => setBend1(parseFloat(e.target.value))}
              className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label htmlFor="line-b2" className="font-medium text-slate-700 dark:text-slate-200">
                Arc <KatexInline tex="C_2" /> Bend
              </label>
              <span className="font-semibold tabular-nums">{bend2.toFixed(2)}</span>
            </div>
            <input
              id="line-b2"
              type="range"
              min={-1.25}
              max={1.25}
              step={0.05}
              value={bend2}
              onChange={(e) => setBend2(parseFloat(e.target.value))}
              className="mt-1.5 w-full accent-emerald-700 cursor-pointer dark:accent-emerald-400"
            />
          </div>

          <div className="space-y-1.5 rounded-lg border border-slate-200/80 bg-slate-50/70 px-3.5 py-3 text-[12.5px] tabular-nums dark:border-slate-800 dark:bg-slate-800/60">
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>Work <KatexInline tex="\int_{C_1} \mathbf{F}\cdot d\mathbf{r}" /></span>
              <span className="font-semibold text-blue-700 dark:text-blue-400">{res1.work.toFixed(4)}</span>
            </div>
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>Work <KatexInline tex="\int_{C_2} \mathbf{F}\cdot d\mathbf{r}" /></span>
              <span className="font-semibold text-emerald-700 dark:text-emerald-400">{res2.work.toFixed(4)}</span>
            </div>
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>Difference <KatexInline tex="W_2 - W_1" /></span>
              <span className="font-semibold text-amber-700 dark:text-amber-400">{loopCirculation.toFixed(4)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

type IntegralTheoremId = 'greens' | 'gauss' | 'stokes';

function GreensGaussStokesVisual() {
  const [theorem, setTheorem] = useState<IntegralTheoremId>('greens');
  const [radius, setRadius] = useState(1.1);
  const [coeffK, setCoeffK] = useState(1.2);
  const [domeH, setDomeH] = useState(1.05);

  const greenCirc = Math.PI * radius * radius * (coeffK + 1);
  const gaussFlux = 4 * Math.PI * coeffK * Math.pow(radius, 3);
  const stokesVal = 2 * coeffK * Math.PI * radius * radius;

  const w = 640;
  const h = 290;
  const cx = 320;
  const cy = 152;
  const rPx = radius * 78;

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph ·{' '}
            {theorem === 'greens'
              ? "Green's Theorem (2D Circulation vs Curl)"
              : theorem === 'gauss'
              ? "Gauss's Divergence Theorem (3D Flux vs Volume Source)"
              : "Stokes' Theorem (Surface-Cap Invariance)"}
          </p>
          <span className="text-[13px] font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
            LHS = RHS ={' '}
            {theorem === 'greens'
              ? greenCirc.toFixed(3)
              : theorem === 'gauss'
              ? gaussFlux.toFixed(3)
              : stokesVal.toFixed(3)}
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[2.75rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={
              theorem === 'greens'
                ? String.raw`\mathbf{F}=(-y,kx): \quad \oint_{\partial D} \mathbf{F}\cdot d\mathbf{r} = \iint_D (Q_x - P_y)\,dA = (k+1)\pi R^2`
                : theorem === 'gauss'
                ? String.raw`\mathbf{F}=k\mathbf{r}: \quad \oiint_{\partial V} \mathbf{F}\cdot\hat{\mathbf{n}}\,d\sigma = \iiint_V (\nabla\cdot\mathbf{F})\,dV = 4\pi k R^3`
                : String.raw`\mathbf{F}=k(-y,x,z^2): \quad \oint_{\partial S} \mathbf{F}\cdot d\mathbf{r} = \iint_S (\nabla\times\mathbf{F})\cdot\hat{\mathbf{n}}\,d\sigma = 2k\pi R^2`
            }
            className="katex-wrap"
          />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            <svg
              viewBox={`0 0 ${w} ${h}`}
              role="img"
              aria-label="Geometric diagram illustrating Green's, Gauss's Divergence, or Stokes' Theorem"
              className="h-auto w-full select-none"
            >
              {theorem === 'greens' && (
                <>
                  <circle
                    cx={cx}
                    cy={cy}
                    r={rPx}
                    fill="var(--diagram-blue)"
                    fillOpacity={0.14}
                    stroke="var(--diagram-emerald)"
                    strokeWidth={2.6}
                  />
                  {[-0.45, 0.45].flatMap((ox) =>
                    [-0.45, 0.45].map((oy) => (
                      <circle
                        key={`${ox}-${oy}`}
                        cx={cx + ox * rPx}
                        cy={cy + oy * rPx}
                        r={rPx * 0.24}
                        fill="none"
                        stroke="var(--diagram-blue)"
                        strokeWidth={1.5}
                        strokeDasharray="4 3"
                      />
                    ))
                  )}
                  <text x={cx} y={cy - rPx - 10} textAnchor="middle" fill="var(--diagram-emerald)" fontSize={12} fontWeight={600}>
                    CCW Boundary ∂D (R = {radius.toFixed(2)})
                  </text>
                </>
              )}

              {theorem === 'gauss' && (
                <>
                  <circle
                    cx={cx}
                    cy={cy}
                    r={rPx}
                    fill="var(--diagram-blue)"
                    fillOpacity={0.14}
                    stroke="var(--diagram-blue)"
                    strokeWidth={2.2}
                  />
                  <ellipse
                    cx={cx}
                    cy={cy}
                    rx={rPx}
                    ry={rPx * 0.34}
                    fill="none"
                    stroke="var(--diagram-blue)"
                    strokeWidth={1.3}
                    strokeDasharray="4 3"
                  />
                  {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
                    const rad = (deg * Math.PI) / 180;
                    const x1 = cx + Math.cos(rad) * rPx;
                    const y1 = cy - Math.sin(rad) * rPx;
                    const len = 18 + coeffK * 14;
                    const x2 = cx + Math.cos(rad) * (rPx + len);
                    const y2 = cy - Math.sin(rad) * (rPx + len);
                    return (
                      <g key={deg}>
                        <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--diagram-emerald)" strokeWidth={2.2} />
                        <circle cx={x2} cy={y2} r={3.2} fill="var(--diagram-emerald)" />
                      </g>
                    );
                  })}
                </>
              )}

              {theorem === 'stokes' && (
                <>
                  {/* Base loop */}
                  <ellipse
                    cx={cx}
                    cy={cy + 44}
                    rx={rPx}
                    ry={rPx * 0.32}
                    fill="var(--diagram-emerald)"
                    fillOpacity={0.12}
                    stroke="var(--diagram-emerald)"
                    strokeWidth={2.5}
                  />
                  {/* Adjustable cap S */}
                  <path
                    d={`M ${cx - rPx} ${cy + 44} Q ${cx} ${cy + 44 - domeH * 115} ${cx + rPx} ${cy + 44}`}
                    fill="var(--diagram-blue)"
                    fillOpacity={0.16}
                    stroke="var(--diagram-blue)"
                    strokeWidth={2.4}
                  />
                  <line
                    x1={cx}
                    y1={cy + 44 - domeH * 57}
                    x2={cx}
                    y2={cy + 44 - domeH * 57 - 36}
                    stroke="var(--diagram-rose)"
                    strokeWidth={2.2}
                  />
                  <circle cx={cx} cy={cy + 44 - domeH * 57 - 36} r={3.5} fill="var(--diagram-rose)" />
                  <text x={cx + 8} y={cy + 44 - domeH * 57 - 26} fill="var(--diagram-rose)" fontSize={12} fontWeight={600}>
                    n
                  </text>
                  <text x={cx} y={cy + 44 + rPx * 0.32 + 20} textAnchor="middle" fill="var(--diagram-emerald)" fontSize={12} fontWeight={600}>
                    Shared Loop ∂S (Circulation Fixed)
                  </text>
                </>
              )}
            </svg>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-3 gap-1.5 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
            {(
              [
                ['greens', "Green's"],
                ['gauss', 'Gauss'],
                ['stokes', "Stokes'"],
              ] as const
            ).map(([t, label]) => (
              <button
                key={t}
                type="button"
                onClick={() => setTheorem(t)}
                className={`rounded-md px-2 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  theorem === t
                    ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-slate-100'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label htmlFor="thm-r" className="font-medium text-slate-700 dark:text-slate-200">
                Radius <KatexInline tex="R" />
              </label>
              <span className="font-semibold tabular-nums">{radius.toFixed(2)}</span>
            </div>
            <input
              id="thm-r"
              type="range"
              min={0.5}
              max={1.45}
              step={0.05}
              value={radius}
              onChange={(e) => setRadius(parseFloat(e.target.value))}
              className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label htmlFor="thm-k" className="font-medium text-slate-700 dark:text-slate-200">
                Field Coupling <KatexInline tex="k" />
              </label>
              <span className="font-semibold tabular-nums">{coeffK.toFixed(2)}</span>
            </div>
            <input
              id="thm-k"
              type="range"
              min={0.3}
              max={2.2}
              step={0.1}
              value={coeffK}
              onChange={(e) => setCoeffK(parseFloat(e.target.value))}
              className="mt-1.5 w-full accent-emerald-700 cursor-pointer dark:accent-emerald-400"
            />
          </div>

          {theorem === 'stokes' && (
            <div>
              <div className="flex items-center justify-between text-[13px]">
                <label htmlFor="thm-h" className="font-medium text-slate-700 dark:text-slate-200">
                  Dome Height <KatexInline tex="h" />
                </label>
                <span className="font-semibold tabular-nums">{domeH.toFixed(2)}</span>
              </div>
              <input
                id="thm-h"
                type="range"
                min={0.0}
                max={1.8}
                step={0.05}
                value={domeH}
                onChange={(e) => setDomeH(parseFloat(e.target.value))}
                className="mt-1.5 w-full accent-rose-700 cursor-pointer dark:accent-rose-400"
              />
            </div>
          )}

          <div className="space-y-1.5 rounded-lg border border-slate-200/80 bg-slate-50/70 px-3.5 py-3 text-[12.5px] tabular-nums dark:border-slate-800 dark:bg-slate-800/60">
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>Boundary Integral</span>
              <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                {(theorem === 'greens' ? greenCirc : theorem === 'gauss' ? gaussFlux : stokesVal).toFixed(4)}
              </span>
            </div>
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>Interior Integral</span>
              <span className="font-semibold text-blue-700 dark:text-blue-400">
                {(theorem === 'greens' ? greenCirc : theorem === 'gauss' ? gaussFlux : stokesVal).toFixed(4)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

type CurvCoordMode = 'cylindrical' | 'spherical';

function CurvilinearDelOperatorsVisual() {
  const [coordMode, setCoordMode] = useState<CurvCoordMode>('spherical');
  const [rVal, setRVal] = useState(1.25);
  const [thetaDeg, setThetaDeg] = useState(52);
  const [phiDeg, setPhiDeg] = useState(38);

  const th = (thetaDeg * Math.PI) / 180;
  const ph = (phiDeg * Math.PI) / 180;

  const data = useMemo(() => {
    const proj = (v: readonly [number, number, number]): [number, number] => [
      310 + (v[0] - 0.52 * v[1]) * 66,
      152 - (v[2] - 0.34 * v[1]) * 66,
    ];
    if (coordMode === 'cylindrical') {
      const p: [number, number, number] = [rVal * Math.cos(ph), rVal * Math.sin(ph), 0.7];
      const er: [number, number, number] = [Math.cos(ph), Math.sin(ph), 0];
      const eth: [number, number, number] = [-Math.sin(ph), Math.cos(ph), 0];
      const ez: [number, number, number] = [0, 0, 1];
      return {
        h1: 1,
        h2: rVal,
        h3: 1,
        jac: rVal,
        p,
        e1: er,
        e2: eth,
        e3: ez,
        proj,
      };
    }
    const p: [number, number, number] = [
      rVal * Math.sin(th) * Math.cos(ph),
      rVal * Math.sin(th) * Math.sin(ph),
      rVal * Math.cos(th),
    ];
    const er: [number, number, number] = [
      Math.sin(th) * Math.cos(ph),
      Math.sin(th) * Math.sin(ph),
      Math.cos(th),
    ];
    const eth: [number, number, number] = [
      Math.cos(th) * Math.cos(ph),
      Math.cos(th) * Math.sin(ph),
      -Math.sin(th),
    ];
    const eph: [number, number, number] = [-Math.sin(ph), Math.cos(ph), 0];
    return {
      h1: 1,
      h2: rVal,
      h3: rVal * Math.sin(th),
      jac: rVal * rVal * Math.sin(th),
      p,
      e1: er,
      e2: eth,
      e3: eph,
      proj,
    };
  }, [coordMode, rVal, th, ph]);

  const w = 640;
  const h = 290;
  const oPt = data.proj([0, 0, 0]);
  const pPt = data.proj(data.p);
  const addScaled = (
    a: readonly [number, number, number],
    b: readonly [number, number, number],
    k: number
  ): [number, number, number] => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
  const e1Pt = data.proj(addScaled(data.p, data.e1, 0.55));
  const e2Pt = data.proj(addScaled(data.p, data.e2, 0.55));
  const e3Pt = data.proj(addScaled(data.p, data.e3, 0.55));
  const xAx = data.proj([1.65, 0, 0]);
  const yAx = data.proj([0, 1.65, 0]);
  const zAx = data.proj([0, 0, 1.45]);

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph · Orthogonal Curvilinear Scale Factors &amp; Moving Basis
          </p>
          <span className="text-[13px] font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
            h1 h2 h3 = {data.jac.toFixed(3)}
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[2.75rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={
              coordMode === 'cylindrical'
                ? String.raw`(h_r, h_\theta, h_z) = (1,\, r,\, 1), \qquad \nabla^2\psi = \dfrac{1}{r}\partial_r(r\partial_r\psi) + \dfrac{1}{r^2}\partial_\theta^2\psi + \partial_z^2\psi`
                : String.raw`(h_r, h_\theta, h_\phi) = (1,\, r,\, r\sin\theta), \qquad dV = r^2\sin\theta\,dr\,d\theta\,d\phi`
            }
            className="katex-wrap"
          />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            <svg
              viewBox={`0 0 ${w} ${h}`}
              role="img"
              aria-label="Moving orthonormal curvilinear basis vectors at point r"
              className="h-auto w-full select-none"
            >
              {/* Cartesian axes */}
              <line x1={oPt[0]} y1={oPt[1]} x2={xAx[0]} y2={xAx[1]} stroke="var(--diagram-faint)" strokeWidth={1.2} />
              <line x1={oPt[0]} y1={oPt[1]} x2={yAx[0]} y2={yAx[1]} stroke="var(--diagram-faint)" strokeWidth={1.2} />
              <line x1={oPt[0]} y1={oPt[1]} x2={zAx[0]} y2={zAx[1]} stroke="var(--diagram-faint)" strokeWidth={1.2} />
              <text x={xAx[0] + 6} y={xAx[1]} fill="var(--diagram-muted)" fontSize={11}>x</text>
              <text x={yAx[0] - 12} y={yAx[1]} fill="var(--diagram-muted)" fontSize={11}>y</text>
              <text x={zAx[0] + 6} y={zAx[1]} fill="var(--diagram-muted)" fontSize={11}>z</text>

              {/* Position vector r */}
              <line x1={oPt[0]} y1={oPt[1]} x2={pPt[0]} y2={pPt[1]} stroke="var(--diagram-muted)" strokeWidth={1.6} strokeDasharray="4 3" />

              {/* Rotating triad */}
              <line x1={pPt[0]} y1={pPt[1]} x2={e1Pt[0]} y2={e1Pt[1]} stroke="var(--diagram-blue)" strokeWidth={2.6} />
              <line x1={pPt[0]} y1={pPt[1]} x2={e2Pt[0]} y2={e2Pt[1]} stroke="var(--diagram-emerald)" strokeWidth={2.6} />
              <line x1={pPt[0]} y1={pPt[1]} x2={e3Pt[0]} y2={e3Pt[1]} stroke="var(--diagram-rose)" strokeWidth={2.6} />

              <text x={e1Pt[0] + 6} y={e1Pt[1]} fill="var(--diagram-blue)" fontSize={12} fontWeight={700}>e_r</text>
              <text x={e2Pt[0] + 6} y={e2Pt[1]} fill="var(--diagram-emerald)" fontSize={12} fontWeight={700}>
                {coordMode === 'cylindrical' ? 'e_θ' : 'e_θ'}
              </text>
              <text x={e3Pt[0] + 6} y={e3Pt[1]} fill="var(--diagram-rose)" fontSize={12} fontWeight={700}>
                {coordMode === 'cylindrical' ? 'e_z' : 'e_φ'}
              </text>

              <circle cx={pPt[0]} cy={pPt[1]} r={5.5} fill="var(--diagram-amber)" stroke="var(--diagram-surface)" strokeWidth={1.6} />
            </svg>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-2 gap-1.5 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
            {(
              [
                ['spherical', 'Spherical'],
                ['cylindrical', 'Cylindrical'],
              ] as const
            ).map(([m, label]) => (
              <button
                key={m}
                type="button"
                onClick={() => setCoordMode(m)}
                className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  coordMode === m
                    ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-slate-100'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label htmlFor="curv-r" className="font-medium text-slate-700 dark:text-slate-200">
                Radius <KatexInline tex="r" />
              </label>
              <span className="font-semibold tabular-nums">{rVal.toFixed(2)}</span>
            </div>
            <input
              id="curv-r"
              type="range"
              min={0.5}
              max={1.6}
              step={0.05}
              value={rVal}
              onChange={(e) => setRVal(parseFloat(e.target.value))}
              className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
            />
          </div>

          {coordMode === 'spherical' && (
            <div>
              <div className="flex items-center justify-between text-[13px]">
                <label htmlFor="curv-th" className="font-medium text-slate-700 dark:text-slate-200">
                  Colatitude <KatexInline tex="\theta" />
                </label>
                <span className="font-semibold tabular-nums">{thetaDeg}&deg;</span>
              </div>
              <input
                id="curv-th"
                type="range"
                min={10}
                max={170}
                step={2}
                value={thetaDeg}
                onChange={(e) => setThetaDeg(parseInt(e.target.value, 10))}
                className="mt-1.5 w-full accent-emerald-700 cursor-pointer dark:accent-emerald-400"
              />
            </div>
          )}

          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label htmlFor="curv-ph" className="font-medium text-slate-700 dark:text-slate-200">
                Azimuth <KatexInline tex={coordMode === 'spherical' ? '\\phi' : '\\theta'} />
              </label>
              <span className="font-semibold tabular-nums">{phiDeg}&deg;</span>
            </div>
            <input
              id="curv-ph"
              type="range"
              min={0}
              max={350}
              step={5}
              value={phiDeg}
              onChange={(e) => setPhiDeg(parseInt(e.target.value, 10))}
              className="mt-1.5 w-full accent-rose-700 cursor-pointer dark:accent-rose-400"
            />
          </div>

          <div className="space-y-1.5 rounded-lg border border-slate-200/80 bg-slate-50/70 px-3.5 py-3 text-[12.5px] tabular-nums dark:border-slate-800 dark:bg-slate-800/60">
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>Scale factors <KatexInline tex="(h_1, h_2, h_3)" /></span>
              <span className="font-semibold text-blue-700 dark:text-blue-400">
                (1.00, {data.h2.toFixed(2)}, {data.h3.toFixed(2)})
              </span>
            </div>
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>Volume factor <KatexInline tex="h_1 h_2 h_3" /></span>
              <span className="font-semibold text-emerald-700 dark:text-emerald-400">{data.jac.toFixed(3)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


export default function Ch07Visuals({ visualId }: { visualId: SectionVisualId }) {
  switch (visualId) {
    case 'vector-triple-frenet':
      return <VectorTripleFrenetVisual />;
    case 'grad-div-curl-fields':
      return <GradDivCurlVisual />;
    case 'line-integrals-potentials':
      return <LineIntegralsPotentialsVisual />;
    case 'greens-gauss-stokes':
      return <GreensGaussStokesVisual />;
    case 'curvilinear-del-operators':
      return <CurvilinearDelOperatorsVisual />;
    default:
      return null;
  }
}
