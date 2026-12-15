import { useMemo, useState } from 'react';
import type { SectionVisualId } from '../../data/mathFoundationSyllabus';
import { KatexInline } from '../KatexInline';
import { LatexInlineText } from '../LatexDocument';

type TensorIndexMode = 'sym-split' | 'bac-cab';

function TensorIndexNotationVisual() {
  const [mode, setMode] = useState<TensorIndexMode>('sym-split');
  const [t12, setT12] = useState(0.9);
  const [t21, setT21] = useState(-0.5);
  const [t11, setT11] = useState(0.8);
  const [angleB, setAngleB] = useState(25);
  const [angleC, setAngleC] = useState(110);

  const s12 = 0.5 * (t12 + t21);
  const a12 = 0.5 * (t12 - t21);
  const t22 = 0.4;
  const contraction = t11 * 0 + t22 * 0 + s12 * a12 + s12 * -a12;

  const w = 640;
  const h = 292;
  const cx1 = 165;
  const cy1 = 152;
  const sc1 = 56;
  const cx2 = 475;
  const cy2 = 152;

  const sampleDirs = useMemo(() => {
    const dirs: Array<{ ux: number; uy: number }> = [];
    for (let k = 0; k < 12; k += 1) {
      const ang = (2 * Math.PI * k) / 12;
      dirs.push({ ux: Math.cos(ang), uy: Math.sin(ang) });
    }
    return dirs;
  }, []);

  const radB = (angleB * Math.PI) / 180;
  const radC = (angleC * Math.PI) / 180;
  const aVec = [1.0, 0.2, 0.4];
  const bVec = [Math.cos(radB), Math.sin(radB), 0.3];
  const cVec = [Math.cos(radC), Math.sin(radC), -0.25];
  const dotAC = aVec[0] * cVec[0] + aVec[1] * cVec[1] + aVec[2] * cVec[2];
  const dotAB = aVec[0] * bVec[0] + aVec[1] * bVec[1] + aVec[2] * bVec[2];
  const bacCab = [
    dotAC * bVec[0] - dotAB * cVec[0],
    dotAC * bVec[1] - dotAB * cVec[1],
    dotAC * bVec[2] - dotAB * cVec[2],
  ];

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Diagram · {mode === 'sym-split' ? 'Symmetric / Antisymmetric Split & Contraction' : 'Epsilon–Delta BAC-CAB Identity'}
          </p>
          <span className="text-[13px] font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
            {mode === 'sym-split' ? (
              <KatexInline tex={`S_{ij} A_{ij} = ${contraction.toFixed(4)}`} />
            ) : (
              <KatexInline
                tex={`\\bigl|\\mathbf{a}\\times(\\mathbf{b}\\times\\mathbf{c})\\bigr| = ${Math.hypot(bacCab[0], bacCab[1], bacCab[2]).toFixed(3)}`}
              />
            )}
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[2.75rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={
              mode === 'sym-split'
                ? String.raw`T_{ij} = \underbrace{\begin{pmatrix} ${t11.toFixed(2)} & ${s12.toFixed(2)} \\ ${s12.toFixed(2)} & ${t22.toFixed(2)} \end{pmatrix}}_{S_{(ij)}} + \underbrace{\begin{pmatrix} 0 & ${a12.toFixed(2)} \\ ${(-a12).toFixed(2)} & 0 \end{pmatrix}}_{A_{[ij]}}, \qquad S_{ij}A_{ij} = 0`
                : String.raw`\varepsilon_{ijk}\varepsilon_{imn} = \delta_{jm}\delta_{kn} - \delta_{jn}\delta_{km} \implies \mathbf{a}\times(\mathbf{b}\times\mathbf{c}) = (${dotAC.toFixed(2)})\mathbf{b} - (${dotAB.toFixed(2)})\mathbf{c}`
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
              aria-label="Tensor symmetric versus antisymmetric vector field decomposition or epsilon-delta vector triple product"
              className="h-auto w-full select-none"
            >
              <defs>
                <clipPath id="ten1-left-clip">
                  <rect x={24} y={26} width={282} height={h - 52} />
                </clipPath>
                <clipPath id="ten1-right-clip">
                  <rect x={334} y={26} width={282} height={h - 52} />
                </clipPath>
              </defs>
              <line x1={320} y1={14} x2={320} y2={h - 14} stroke="var(--diagram-faint)" strokeWidth={1.3} />

              {mode === 'sym-split' ? (
                <>
                  <text x={cx1} y={20} textAnchor="middle" fill="var(--diagram-emerald)" fontSize={11.5} fontWeight={700}>
                    Symmetric Part S·u (Pure Strain)
                  </text>
                  <text x={cx2} y={20} textAnchor="middle" fill="var(--diagram-amber)" fontSize={11.5} fontWeight={700}>
                    Antisymmetric Part A·u (Pure Spin)
                  </text>
                  <g clipPath="url(#ten1-left-clip)">
                    <circle cx={cx1} cy={cy1} r={sc1} fill="none" stroke="var(--diagram-faint)" strokeWidth={1.2} strokeDasharray="4 4" />
                    {sampleDirs.map(({ ux, uy }, idx) => {
                      const bx = cx1 + ux * sc1;
                      const by = cy1 - uy * sc1;
                      const sx = t11 * ux + s12 * uy;
                      const sy = s12 * ux + t22 * uy;
                      return (
                        <g key={`sym-${idx}`}>
                          <circle cx={bx} cy={by} r={2.3} fill="var(--diagram-muted)" />
                          <line x1={bx} y1={by} x2={bx + sx * 24} y2={by - sy * 24} stroke="var(--diagram-emerald)" strokeWidth={2} />
                        </g>
                      );
                    })}
                  </g>
                  <g clipPath="url(#ten1-right-clip)">
                    <circle cx={cx2} cy={cy2} r={sc1} fill="none" stroke="var(--diagram-faint)" strokeWidth={1.2} strokeDasharray="4 4" />
                    {sampleDirs.map(({ ux, uy }, idx) => {
                      const bx = cx2 + ux * sc1;
                      const by = cy2 - uy * sc1;
                      const ax = a12 * uy;
                      const ay = -a12 * ux;
                      return (
                        <g key={`asym-${idx}`}>
                          <circle cx={bx} cy={by} r={2.3} fill="var(--diagram-muted)" />
                          <line x1={bx} y1={by} x2={bx + ax * 28} y2={by - ay * 28} stroke="var(--diagram-amber)" strokeWidth={2} />
                        </g>
                      );
                    })}
                  </g>
                  <text x={cx1} y={h - 10} textAnchor="middle" fill="var(--diagram-muted)" fontSize={11}>
                    S = Sᵀ stretches along principal axes
                  </text>
                  <text x={cx2} y={h - 10} textAnchor="middle" fill="var(--diagram-muted)" fontSize={11}>
                    A = −Aᵀ rotates tangentially (vorticity ω = {(-a12).toFixed(2)})
                  </text>
                </>
              ) : (
                <>
                  <text x={cx1} y={20} textAnchor="middle" fill="var(--diagram-blue)" fontSize={11.5} fontWeight={700}>
                    Input Plane Vectors (b, c) &amp; Probe a
                  </text>
                  <text x={cx2} y={20} textAnchor="middle" fill="var(--diagram-emerald)" fontSize={11.5} fontWeight={700}>
                    Resultant a×(b×c) in span(b, c)
                  </text>
                  <g clipPath="url(#ten1-left-clip)">
                    <line x1={cx1 - 110} y1={cy1} x2={cx1 + 110} y2={cy1} stroke="var(--diagram-faint)" strokeWidth={1} />
                    <line x1={cx1} y1={cy1 - 95} x2={cx1} y2={cy1 + 95} stroke="var(--diagram-faint)" strokeWidth={1} />
                    <line x1={cx1} y1={cy1} x2={cx1 + aVec[0] * 78} y2={cy1 - aVec[1] * 78} stroke="var(--diagram-rose)" strokeWidth={2.4} />
                    <line x1={cx1} y1={cy1} x2={cx1 + bVec[0] * 86} y2={cy1 - bVec[1] * 86} stroke="var(--diagram-blue)" strokeWidth={2.4} />
                    <line x1={cx1} y1={cy1} x2={cx1 + cVec[0] * 86} y2={cy1 - cVec[1] * 86} stroke="var(--diagram-amber)" strokeWidth={2.4} />
                    <text x={cx1 + aVec[0] * 84} y={cy1 - aVec[1] * 84 - 4} fill="var(--diagram-rose)" fontSize={11} fontWeight={700}>a</text>
                    <text x={cx1 + bVec[0] * 92} y={cy1 - bVec[1] * 92 - 4} fill="var(--diagram-blue)" fontSize={11} fontWeight={700}>b</text>
                    <text x={cx1 + cVec[0] * 92} y={cy1 - cVec[1] * 92 - 4} fill="var(--diagram-amber)" fontSize={11} fontWeight={700}>c</text>
                  </g>
                  <g clipPath="url(#ten1-right-clip)">
                    <line x1={cx2 - 110} y1={cy2} x2={cx2 + 110} y2={cy2} stroke="var(--diagram-faint)" strokeWidth={1} />
                    <line x1={cx2} y1={cy2 - 95} x2={cx2} y2={cy2 + 95} stroke="var(--diagram-faint)" strokeWidth={1} />
                    <line x1={cx2} y1={cy2} x2={cx2 + dotAC * bVec[0] * 72} y2={cy2 - dotAC * bVec[1] * 72} stroke="var(--diagram-blue)" strokeWidth={1.8} strokeDasharray="4 4" />
                    <line x1={cx2} y1={cy2} x2={cx2 - dotAB * cVec[0] * 72} y2={cy2 + dotAB * cVec[1] * 72} stroke="var(--diagram-amber)" strokeWidth={1.8} strokeDasharray="4 4" />
                    <line x1={cx2} y1={cy2} x2={cx2 + bacCab[0] * 72} y2={cy2 - bacCab[1] * 72} stroke="var(--diagram-emerald)" strokeWidth={2.8} />
                    <text x={cx2 + bacCab[0] * 78} y={cy2 - bacCab[1] * 78 - 6} fill="var(--diagram-emerald)" fontSize={11} fontWeight={700}>
                      a×(b×c)
                    </text>
                  </g>
                  <text x={cx1} y={h - 10} textAnchor="middle" fill="var(--diagram-muted)" fontSize={11}>
                    (b·a) = {dotAB.toFixed(2)}, (c·a) = {dotAC.toFixed(2)}
                  </text>
                  <text x={cx2} y={h - 10} textAnchor="middle" fill="var(--diagram-muted)" fontSize={11}>
                    XY projection of (a·c)b − (a·b)c
                  </text>
                </>
              )}
            </svg>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-1 gap-1.5">
            <button
              type="button"
              onClick={() => setMode('sym-split')}
              className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                mode === 'sym-split'
                  ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              Symmetric + Antisymmetric Split
            </button>
            <button
              type="button"
              onClick={() => setMode('bac-cab')}
              className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                mode === 'bac-cab'
                  ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              Epsilon–Delta BAC-CAB Explorer
            </button>
          </div>

          {mode === 'sym-split' ? (
            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label htmlFor="ten1-t11" className="font-medium text-slate-700 dark:text-slate-200">
                    Diagonal Stretch <KatexInline tex="T_{11}" />
                  </label>
                  <span className="font-semibold tabular-nums">{t11.toFixed(2)}</span>
                </div>
                <input id="ten1-t11" type="range" min={-1.2} max={1.5} step={0.1} value={t11} onChange={(e) => setT11(parseFloat(e.target.value))} className="mt-1 w-full accent-emerald-700 cursor-pointer dark:accent-emerald-400" />
              </div>
              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label htmlFor="ten1-t12" className="font-medium text-slate-700 dark:text-slate-200">
                    Off-Diagonal <KatexInline tex="T_{12}" />
                  </label>
                  <span className="font-semibold tabular-nums">{t12.toFixed(2)}</span>
                </div>
                <input id="ten1-t12" type="range" min={-1.2} max={1.2} step={0.1} value={t12} onChange={(e) => setT12(parseFloat(e.target.value))} className="mt-1 w-full accent-blue-700 cursor-pointer dark:accent-blue-400" />
              </div>
              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label htmlFor="ten1-t21" className="font-medium text-slate-700 dark:text-slate-200">
                    Off-Diagonal <KatexInline tex="T_{21}" />
                  </label>
                  <span className="font-semibold tabular-nums">{t21.toFixed(2)}</span>
                </div>
                <input id="ten1-t21" type="range" min={-1.2} max={1.2} step={0.1} value={t21} onChange={(e) => setT21(parseFloat(e.target.value))} className="mt-1 w-full accent-amber-600 cursor-pointer dark:accent-amber-400" />
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label htmlFor="ten1-angb" className="font-medium text-slate-700 dark:text-slate-200">
                    Angle of <KatexInline tex="\mathbf{b}" />
                  </label>
                  <span className="font-semibold tabular-nums">{angleB}&deg;</span>
                </div>
                <input id="ten1-angb" type="range" min={0} max={180} step={5} value={angleB} onChange={(e) => setAngleB(parseInt(e.target.value, 10))} className="mt-1 w-full accent-blue-700 cursor-pointer dark:accent-blue-400" />
              </div>
              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label htmlFor="ten1-angc" className="font-medium text-slate-700 dark:text-slate-200">
                    Angle of <KatexInline tex="\mathbf{c}" />
                  </label>
                  <span className="font-semibold tabular-nums">{angleC}&deg;</span>
                </div>
                <input id="ten1-angc" type="range" min={0} max={180} step={5} value={angleC} onChange={(e) => setAngleC(parseInt(e.target.value, 10))} className="mt-1 w-full accent-amber-600 cursor-pointer dark:accent-amber-400" />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

type CartTensorPreset = 'polarizability' | 'inertia' | 'diffusion';

function TensorCartesianTransformVisual() {
  const [preset, setPreset] = useState<CartTensorPreset>('polarizability');
  const [thetaDeg, setThetaDeg] = useState(30);

  const base = useMemo(() => {
    if (preset === 'polarizability') {
      return { t11: 2.2, t12: 0.6, t22: 1.0, label: 'Polarizability α' };
    }
    if (preset === 'inertia') {
      return { t11: 2.6, t12: -0.7, t22: 1.2, label: 'Inertia Tensor I' };
    }
    return { t11: 1.8, t12: 0.45, t22: 0.9, label: 'Diffusion D' };
  }, [preset]);

  const th = (thetaDeg * Math.PI) / 180;
  const c = Math.cos(th);
  const s = Math.sin(th);
  // T' = R T R^T for rotated frame x' = R x
  const tp11 = c * c * base.t11 + 2 * c * s * base.t12 + s * s * base.t22;
  const tp22 = s * s * base.t11 - 2 * c * s * base.t12 + c * c * base.t22;
  const tp12 = (base.t22 - base.t11) * c * s + (c * c - s * s) * base.t12;

  const tr = base.t11 + base.t22;
  const det = base.t11 * base.t22 - base.t12 * base.t12;
  const principalAng = 0.5 * Math.atan2(2 * base.t12, base.t11 - base.t22);

  // Representation quadric u^T T u = 1 => radius r(phi) = 1 / sqrt(t11 cos^2 + 2 t12 cos sin + t22 sin^2)
  const w = 640;
  const h = 290;
  const cx = 310;
  const cy = 148;
  const pxScale = 128;

  const ellipsePath = useMemo(() => {
    const pts: string[] = [];
    for (let k = 0; k <= 120; k += 1) {
      const phi = (2 * Math.PI * k) / 120;
      const cp = Math.cos(phi);
      const sp = Math.sin(phi);
      const qf = base.t11 * cp * cp + 2 * base.t12 * cp * sp + base.t22 * sp * sp;
      const r = 1 / Math.sqrt(Math.max(0.1, qf));
      const px = cx + r * cp * pxScale;
      const py = cy - r * sp * pxScale;
      pts.push(`${k === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`);
    }
    return pts.join(' ') + ' Z';
  }, [base]);

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph · Cartesian Rotation <KatexInline tex="T'_{ij} = R_{ik}R_{jl}T_{kl}" />
          </p>
          <span className="text-[13px] font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
            <KatexInline
              tex={`\\operatorname{Tr}(T') = ${tr.toFixed(2)},\\; \\det(T') = ${det.toFixed(2)}`}
            />{' '}
            (Invariant)
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[2.75rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={String.raw`T'(${thetaDeg}^\circ) = \begin{pmatrix} ${tp11.toFixed(2)} & ${tp12.toFixed(2)} \\ ${tp12.toFixed(2)} & ${tp22.toFixed(2)} \end{pmatrix}, \qquad T_{\text{lab}} = \begin{pmatrix} ${base.t11.toFixed(2)} & ${base.t12.toFixed(2)} \\ ${base.t12.toFixed(2)} & ${base.t22.toFixed(2)} \end{pmatrix}`}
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
              aria-label="Tensor representation quadric ellipse fixed in space while rotated coordinate axes x-prime and y-prime rotate"
              className="h-auto w-full select-none"
            >
              <defs>
                <clipPath id="ten2-clip">
                  <rect x={20} y={16} width={w - 40} height={h - 36} />
                </clipPath>
              </defs>
              <g clipPath="url(#ten2-clip)">
                {/* Lab Axes */}
                <line x1={60} y1={cy} x2={560} y2={cy} stroke="var(--diagram-faint)" strokeWidth={1.1} />
                <line x1={cx} y1={22} x2={cx} y2={h - 22} stroke="var(--diagram-faint)" strokeWidth={1.1} />

                {/* Principal Axes */}
                <line
                  x1={cx - 140 * Math.cos(principalAng)}
                  y1={cy + 140 * Math.sin(principalAng)}
                  x2={cx + 140 * Math.cos(principalAng)}
                  y2={cy - 140 * Math.sin(principalAng)}
                  stroke="var(--diagram-amber)"
                  strokeWidth={1.5}
                  strokeDasharray="3 4"
                />
                <line
                  x1={cx + 140 * Math.sin(principalAng)}
                  y1={cy + 140 * Math.cos(principalAng)}
                  x2={cx - 140 * Math.sin(principalAng)}
                  y2={cy - 140 * Math.cos(principalAng)}
                  stroke="var(--diagram-amber)"
                  strokeWidth={1.5}
                  strokeDasharray="3 4"
                />

                {/* Fixed Representation Quadric */}
                <path d={ellipsePath} fill="var(--diagram-emerald)" fillOpacity={0.08} stroke="var(--diagram-emerald)" strokeWidth={2.4} />

                {/* Rotated Coordinate Frame */}
                <line x1={cx - 145 * c} y1={cy + 145 * s} x2={cx + 145 * c} y2={cy - 145 * s} stroke="var(--diagram-blue)" strokeWidth={2.1} strokeDasharray="6 4" />
                <line x1={cx + 125 * s} y1={cy + 125 * c} x2={cx - 125 * s} y2={cy - 125 * c} stroke="var(--diagram-rose)" strokeWidth={2.1} strokeDasharray="6 4" />
                <text x={cx + 150 * c} y={cy - 150 * s} fill="var(--diagram-blue)" fontSize={11.5} fontWeight={700}>x&apos;</text>
                <text x={cx - 130 * s} y={cy - 130 * c} fill="var(--diagram-rose)" fontSize={11.5} fontWeight={700}>y&apos;</text>
              </g>
            </svg>
            <p className="mt-2 text-center text-[11.5px] leading-relaxed text-slate-500 dark:text-slate-400">
              Quadric ellipsoid <KatexInline tex="\mathbf{u}^T T\mathbf{u} = 1" /> is geometrically
              fixed while components <KatexInline tex="T'_{ij}" /> rotate with{' '}
              <KatexInline tex="(x', y')" />
            </p>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-1 gap-1.5">
            {(
              [
                ['polarizability', String.raw`Molecular Polarizability $\alpha_{ij}$`],
                ['inertia', 'Moment of Inertia Tensor $I_{ij}$'],
                ['diffusion', 'Anisotropic Diffusion $D_{ij}$'],
              ] as const
            ).map(([pid, label]) => (
              <button
                key={pid}
                type="button"
                onClick={() => setPreset(pid)}
                className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                  preset === pid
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
              <label htmlFor="ten2-theta" className="font-medium text-slate-700 dark:text-slate-200">
                Frame Rotation <KatexInline tex="\theta" />
              </label>
              <span className="font-semibold tabular-nums">{thetaDeg}&deg;</span>
            </div>
            <input
              id="ten2-theta"
              type="range"
              min={0}
              max={180}
              step={2}
              value={thetaDeg}
              onChange={(e) => setThetaDeg(parseInt(e.target.value, 10))}
              className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
            />
            <button
              type="button"
              onClick={() => {
                let deg = Math.round((principalAng * 180) / Math.PI);
                if (deg < 0) deg += 180;
                setThetaDeg(deg);
              }}
              className="mt-2 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-[12px] font-medium text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              Snap to Principal Axes (<KatexInline tex="T'_{12} = 0" />)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function TensorGeneralMetricVisual() {
  const [gammaDeg, setGammaDeg] = useState(60);
  const [lenB, setLenB] = useState(1.2);
  const [vecAngDeg, setVecAngDeg] = useState(32);

  const gRad = (gammaDeg * Math.PI) / 180;
  const vRad = (vecAngDeg * Math.PI) / 180;
  const e1 = [1.0, 0.0];
  const e2 = [lenB * Math.cos(gRad), lenB * Math.sin(gRad)];

  // Metric g_ij = e_i . e_j
  const g11 = 1.0;
  const g12 = lenB * Math.cos(gRad);
  const g22 = lenB * lenB;
  const detG = g11 * g22 - g12 * g12;
  const gi11 = g22 / detG;
  const gi12 = -g12 / detG;
  const gi22 = g11 / detG;

  // Dual reciprocal basis e^1, e^2
  const eu1 = [gi11 * e1[0] + gi12 * e2[0], gi11 * e1[1] + gi12 * e2[1]];
  const eu2 = [gi12 * e1[0] + gi22 * e2[0], gi12 * e1[1] + gi22 * e2[1]];

  const vx = 1.25 * Math.cos(vRad);
  const vy = 1.25 * Math.sin(vRad);
  // Covariant components v_i = v . e_i
  const vSub1 = vx * e1[0] + vy * e1[1];
  const vSub2 = vx * e2[0] + vy * e2[1];
  // Contravariant components v^i = v . e^i
  const vSup1 = vx * eu1[0] + vy * eu1[1];
  const vSup2 = vx * eu2[0] + vy * eu2[1];
  const normSq = vSub1 * vSup1 + vSub2 * vSup2;

  const w = 640;
  const h = 294;
  const cx = 215;
  const cy = 205;
  const sc = 96;

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Diagram · Covariant (<KatexInline tex="\mathbf{e}_i" />) vs. Reciprocal Dual (<KatexInline tex="\mathbf{e}^i" />) Basis
          </p>
          <span className="text-[13px] font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
            <KatexInline tex={`\\|\\mathbf{v}\\|^2 = v_i v^i = ${normSq.toFixed(4)}`} />
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[2.75rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={String.raw`g_{ij} = \begin{pmatrix} ${g11.toFixed(2)} & ${g12.toFixed(2)} \\ ${g12.toFixed(2)} & ${g22.toFixed(2)} \end{pmatrix}, \quad v^i = (${vSup1.toFixed(2)}, ${vSup2.toFixed(2)}), \quad v_i = (${vSub1.toFixed(2)}, ${vSub2.toFixed(2)})`}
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
              aria-label="Skewed lattice covariant basis e1 e2 versus dual contravariant basis e-upper-1 e-upper-2 and parallelogram projections of vector v"
              className="h-auto w-full select-none"
            >
              <defs>
                <clipPath id="ten3-clip">
                  <rect x={16} y={14} width={w - 32} height={h - 32} />
                </clipPath>
              </defs>
              <g clipPath="url(#ten3-clip)">
                {/* Parallelogram contravariant decomposition lines */}
                <line x1={cx + vSup1 * e1[0] * sc} y1={cy - vSup1 * e1[1] * sc} x2={cx + vx * sc} y2={cy - vy * sc} stroke="var(--diagram-emerald)" strokeWidth={1.4} strokeDasharray="4 4" />
                <line x1={cx + vSup2 * e2[0] * sc} y1={cy - vSup2 * e2[1] * sc} x2={cx + vx * sc} y2={cy - vy * sc} stroke="var(--diagram-emerald)" strokeWidth={1.4} strokeDasharray="4 4" />

                {/* Covariant basis e1, e2 */}
                <line x1={cx} y1={cy} x2={cx + e1[0] * sc} y2={cy - e1[1] * sc} stroke="var(--diagram-emerald)" strokeWidth={2.5} />
                <line x1={cx} y1={cy} x2={cx + e2[0] * sc} y2={cy - e2[1] * sc} stroke="var(--diagram-emerald)" strokeWidth={2.5} />
                <text x={cx + e1[0] * sc + 8} y={cy - e1[1] * sc + 14} fill="var(--diagram-emerald)" fontSize={12} fontWeight={700}>e₁</text>
                <text x={cx + e2[0] * sc - 16} y={cy - e2[1] * sc - 6} fill="var(--diagram-emerald)" fontSize={12} fontWeight={700}>e₂</text>

                {/* Dual contravariant basis e^1, e^2 */}
                <line x1={cx} y1={cy} x2={cx + eu1[0] * sc} y2={cy - eu1[1] * sc} stroke="var(--diagram-amber)" strokeWidth={2.2} strokeDasharray="5 3" />
                <line x1={cx} y1={cy} x2={cx + eu2[0] * sc} y2={cy - eu2[1] * sc} stroke="var(--diagram-amber)" strokeWidth={2.2} strokeDasharray="5 3" />
                <text x={cx + eu1[0] * sc + 6} y={cy - eu1[1] * sc + 4} fill="var(--diagram-amber)" fontSize={12} fontWeight={700}>e¹ (⊥ e₂)</text>
                <text x={cx + eu2[0] * sc - 26} y={cy - eu2[1] * sc - 8} fill="var(--diagram-amber)" fontSize={12} fontWeight={700}>e² (⊥ e₁)</text>

                {/* Probe Vector v */}
                <line x1={cx} y1={cy} x2={cx + vx * sc} y2={cy - vy * sc} stroke="var(--diagram-blue)" strokeWidth={2.8} />
                <circle cx={cx + vx * sc} cy={cy - vy * sc} r={4.2} fill="var(--diagram-blue)" />
                <text x={cx + vx * sc + 10} y={cy - vy * sc - 6} fill="var(--diagram-blue)" fontSize={12.5} fontWeight={700}>v</text>
              </g>
            </svg>
            <p className="mt-2 text-center text-[11.5px] leading-relaxed text-slate-500 dark:text-slate-400">
              Parallelogram rule gives <KatexInline tex="v^i" />; orthogonal dot projections onto{' '}
              <KatexInline tex="\mathbf{e}_i" /> give <KatexInline tex="v_i = g_{ij}v^j" />
            </p>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label htmlFor="ten3-gamma" className="font-medium text-slate-700 dark:text-slate-200">
                Cell Skew Angle <KatexInline tex="\gamma" />
              </label>
              <span className="font-semibold tabular-nums">{gammaDeg}&deg;</span>
            </div>
            <input id="ten3-gamma" type="range" min={40} max={140} step={2} value={gammaDeg} onChange={(e) => setGammaDeg(parseInt(e.target.value, 10))} className="mt-1 w-full accent-emerald-700 cursor-pointer dark:accent-emerald-400" />
          </div>
          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label htmlFor="ten3-lenb" className="font-medium text-slate-700 dark:text-slate-200">
                Basis Length <KatexInline tex="|\mathbf{e}_2|" />
              </label>
              <span className="font-semibold tabular-nums">{lenB.toFixed(2)}</span>
            </div>
            <input id="ten3-lenb" type="range" min={0.6} max={1.5} step={0.05} value={lenB} onChange={(e) => setLenB(parseFloat(e.target.value))} className="mt-1 w-full accent-amber-600 cursor-pointer dark:accent-amber-400" />
          </div>
          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label htmlFor="ten3-vang" className="font-medium text-slate-700 dark:text-slate-200">
                Probe Vector Angle
              </label>
              <span className="font-semibold tabular-nums">{vecAngDeg}&deg;</span>
            </div>
            <input id="ten3-vang" type="range" min={0} max={120} step={2} value={vecAngDeg} onChange={(e) => setVecAngDeg(parseInt(e.target.value, 10))} className="mt-1 w-full accent-blue-700 cursor-pointer dark:accent-blue-400" />
          </div>
        </div>
      </div>
    </div>
  );
}

type CovPresetId = 'polar' | 'sphere';

function TensorCovariantDerivativeVisual() {
  const [preset, setPreset] = useState<CovPresetId>('polar');
  const [thetaDeg, setThetaDeg] = useState(45);
  const [radiusR, setRadiusR] = useState(1.4);
  const [latDeg, setLatDeg] = useState(40);
  const [sweepPhiDeg, setSweepPhiDeg] = useState(180);

  const th = (thetaDeg * Math.PI) / 180;
  // Constant planar vector v = (1, 0) in polar coords: v^r = cos th, v^th = -sin th / r
  const vr = Math.cos(th);
  const vth = -Math.sin(th) / radiusR;
  const gammaRtt = -radiusR;
  const covDeriv = -Math.sin(th) + gammaRtt * vth; // d(v^r)/dth + Gamma^r_{th,th} v^th -> wait: 0 + 0 = 0! Actually d_th v^r + Gamma^r_{th,th} v^th = -sin(th) + (-r)(-sin(th)/r) = 0!
  const latRad = (latDeg * Math.PI) / 180;
  const holonomyRad = ((sweepPhiDeg * Math.PI) / 180) * (1 - Math.cos(latRad));
  const holonomyDeg = (holonomyRad * 180) / Math.PI;

  const w = 640;
  const h = 290;
  const cx = 295;
  const cy = 148;
  const pxR = radiusR * 46;
  const ptX = cx + pxR * Math.cos(th);
  const ptY = cy - pxR * Math.sin(th);

  // Spherical orthographic projection from 22 deg elevation
  const spR = 98;
  const tilt = (22 * Math.PI) / 180;
  const projSphere = (theta: number, phi: number): [number, number] => {
    const x3 = Math.sin(theta) * Math.cos(phi);
    const y3 = Math.sin(theta) * Math.sin(phi);
    const z3 = Math.cos(theta);
    const yp = y3 * Math.sin(tilt) + z3 * Math.cos(tilt);
    return [cx + spR * x3, cy - spR * yp];
  };

  const latPath = useMemo(() => {
    const pts: string[] = [];
    const maxP = (sweepPhiDeg * Math.PI) / 180;
    for (let k = 0; k <= 64; k += 1) {
      const p = (maxP * k) / 64;
      const [sx, sy] = projSphere(latRad, p);
      pts.push(`${k === 0 ? 'M' : 'L'} ${sx.toFixed(1)} ${sy.toFixed(1)}`);
    }
    return pts.join(' ');
  }, [latRad, sweepPhiDeg]);

  const [sStartX, sStartY] = projSphere(latRad, 0);
  const [sEndX, sEndY] = projSphere(latRad, (sweepPhiDeg * Math.PI) / 180);

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Diagram · {preset === 'polar' ? 'Polar Covariant Transport & Christoffel Cancellation' : 'Curved-Sphere Parallel Transport Holonomy'}
          </p>
          <span className="text-[13px] font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
            {preset === 'polar' ? (
              <>
                <KatexInline tex={`\\nabla_\\theta v^r = ${covDeriv.toFixed(4)}`} /> (Exact Zero)
              </>
            ) : (
              <>
                Holonomy <KatexInline tex={`\\Delta\\alpha = ${holonomyDeg.toFixed(1)}^\\circ`} />
              </>
            )}
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[2.75rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={
              preset === 'polar'
                ? String.raw`\partial_\theta v^r = ${(-Math.sin(th)).toFixed(2)}, \quad \Gamma^r_{\theta\theta}v^\theta = ${(-radiusR * vth).toFixed(2)} \implies \nabla_\theta v^r = 0`
                : String.raw`\text{Sphere } S^2 \; (K = 1/R^2): \quad \Delta\alpha = \Delta\phi(1 - \cos\theta_0) = ${holonomyDeg.toFixed(1)}^\circ`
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
              aria-label="Covariant derivative cancellation in plane polar coordinates or parallel transport holonomy angle on a sphere"
              className="h-auto w-full select-none"
            >
              <defs>
                <clipPath id="ten4-clip">
                  <rect x={20} y={14} width={w - 40} height={h - 32} />
                </clipPath>
              </defs>
              <g clipPath="url(#ten4-clip)">
                {preset === 'polar' ? (
                  <>
                    <line x1={80} y1={cy} x2={520} y2={cy} stroke="var(--diagram-faint)" strokeWidth={1.1} />
                    <line x1={cx} y1={24} x2={cx} y2={h - 28} stroke="var(--diagram-faint)" strokeWidth={1.1} />
                    <circle cx={cx} cy={cy} r={pxR} fill="none" stroke="var(--diagram-faint)" strokeWidth={1.3} strokeDasharray="4 4" />
                    <line x1={cx} y1={cy} x2={ptX} y2={ptY} stroke="var(--diagram-faint)" strokeWidth={1.3} />

                    {/* Local polar basis at (r, theta) */}
                    <line x1={ptX} y1={ptY} x2={ptX + 44 * Math.cos(th)} y2={ptY - 44 * Math.sin(th)} stroke="var(--diagram-emerald)" strokeWidth={2.2} />
                    <line x1={ptX} y1={ptY} x2={ptX - 44 * Math.sin(th)} y2={ptY - 44 * Math.cos(th)} stroke="var(--diagram-amber)" strokeWidth={2.2} />
                    <text x={ptX + 48 * Math.cos(th)} y={ptY - 48 * Math.sin(th)} fill="var(--diagram-emerald)" fontSize={11} fontWeight={700}>ê_r</text>
                    <text x={ptX - 48 * Math.sin(th)} y={ptY - 48 * Math.cos(th)} fill="var(--diagram-amber)" fontSize={11} fontWeight={700}>ê_θ</text>

                    {/* Constant transported vector v = (1, 0) */}
                    <line x1={ptX} y1={ptY} x2={ptX + 68} y2={ptY} stroke="var(--diagram-blue)" strokeWidth={2.8} />
                    <circle cx={ptX} cy={ptY} r={4} fill="var(--diagram-rose)" />
                    <text x={ptX + 74} y={ptY + 4} fill="var(--diagram-blue)" fontSize={12} fontWeight={700}>v (constant)</text>
                  </>
                ) : (
                  <>
                    <circle cx={cx} cy={cy} r={spR} fill="var(--diagram-blue)" fillOpacity={0.05} stroke="var(--diagram-ink-soft)" strokeWidth={1.6} />
                    <ellipse cx={cx} cy={cy} rx={spR} ry={spR * Math.sin(tilt)} fill="none" stroke="var(--diagram-faint)" strokeWidth={1.1} strokeDasharray="4 4" />
                    <path d={latPath} fill="none" stroke="var(--diagram-amber)" strokeWidth={2.5} />
                    <circle cx={sStartX} cy={sStartY} r={4} fill="var(--diagram-emerald)" />
                    <circle cx={sEndX} cy={sEndY} r={4.5} fill="var(--diagram-rose)" />

                    {/* Initial tangent arrow at phi = 0 */}
                    <line x1={sStartX} y1={sStartY} x2={sStartX} y2={sStartY - 42} stroke="var(--diagram-emerald)" strokeWidth={2.4} />
                    {/* Rotated parallel-transported vector */}
                    <line
                      x1={sEndX}
                      y1={sEndY}
                      x2={sEndX + 42 * Math.sin(holonomyRad)}
                      y2={sEndY - 42 * Math.cos(holonomyRad)}
                      stroke="var(--diagram-blue)"
                      strokeWidth={2.6}
                    />
                  </>
                )}
              </g>
            </svg>
            <p className="mt-2 text-center text-[11.5px] leading-relaxed text-slate-500 dark:text-slate-400">
              {preset === 'polar' ? (
                <>
                  <KatexInline tex={`v^r = ${vr.toFixed(2)},\\; v^\\theta = ${vth.toFixed(2)}`} />{' '}
                  rotate only because the basis{' '}
                  <KatexInline tex="(\hat{\mathbf{e}}_r, \hat{\mathbf{e}}_\theta)" /> turns
                </>
              ) : (
                <>
                  Curved surface holonomy <KatexInline tex="\Delta\alpha" /> equals enclosed
                  Gaussian curvature <KatexInline tex="K \cdot \text{Area}" />
                </>
              )}
            </p>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-1 gap-1.5">
            <button
              type="button"
              onClick={() => setPreset('polar')}
              className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                preset === 'polar'
                  ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              Flat-Plane Polar Covariant Derivative
            </button>
            <button
              type="button"
              onClick={() => setPreset('sphere')}
              className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                preset === 'sphere'
                  ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              Curved Sphere <KatexInline tex="S^2" /> Holonomy Loop
            </button>
          </div>

          {preset === 'polar' ? (
            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label htmlFor="ten4-th" className="font-medium text-slate-700 dark:text-slate-200">
                    Azimuth <KatexInline tex="\theta" />
                  </label>
                  <span className="font-semibold tabular-nums">{thetaDeg}&deg;</span>
                </div>
                <input id="ten4-th" type="range" min={0} max={360} step={5} value={thetaDeg} onChange={(e) => setThetaDeg(parseInt(e.target.value, 10))} className="mt-1 w-full accent-blue-700 cursor-pointer dark:accent-blue-400" />
              </div>
              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label htmlFor="ten4-rad" className="font-medium text-slate-700 dark:text-slate-200">
                    Radius <KatexInline tex="r" />
                  </label>
                  <span className="font-semibold tabular-nums">{radiusR.toFixed(2)}</span>
                </div>
                <input id="ten4-rad" type="range" min={0.6} max={2.1} step={0.05} value={radiusR} onChange={(e) => setRadiusR(parseFloat(e.target.value))} className="mt-1 w-full accent-emerald-700 cursor-pointer dark:accent-emerald-400" />
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label htmlFor="ten4-lat" className="font-medium text-slate-700 dark:text-slate-200">
                    Colatitude <KatexInline tex="\theta_0" />
                  </label>
                  <span className="font-semibold tabular-nums">{latDeg}&deg;</span>
                </div>
                <input id="ten4-lat" type="range" min={15} max={85} step={5} value={latDeg} onChange={(e) => setLatDeg(parseInt(e.target.value, 10))} className="mt-1 w-full accent-amber-600 cursor-pointer dark:accent-amber-400" />
              </div>
              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label htmlFor="ten4-dphi" className="font-medium text-slate-700 dark:text-slate-200">
                    Transport Sweep <KatexInline tex="\Delta\phi" />
                  </label>
                  <span className="font-semibold tabular-nums">{sweepPhiDeg}&deg;</span>
                </div>
                <input id="ten4-dphi" type="range" min={0} max={360} step={10} value={sweepPhiDeg} onChange={(e) => setSweepPhiDeg(parseInt(e.target.value, 10))} className="mt-1 w-full accent-blue-700 cursor-pointer dark:accent-blue-400" />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ---------- Chapter 12: Special Functions Visualizers ----------


export default function Ch11Visuals({ visualId }: { visualId: SectionVisualId }) {
  switch (visualId) {
    case 'tensor-index-notation':
      return <TensorIndexNotationVisual />;
    case 'tensor-cartesian-transform':
      return <TensorCartesianTransformVisual />;
    case 'tensor-general-metric':
      return <TensorGeneralMetricVisual />;
    case 'tensor-covariant-derivative':
      return <TensorCovariantDerivativeVisual />;
    default:
      return null;
  }
}
