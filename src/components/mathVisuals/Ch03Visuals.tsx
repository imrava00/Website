import { useMemo, useState } from 'react';
import { AlertTriangle, CheckCircle2, RotateCcw } from 'lucide-react';
import type { SectionVisualId } from '../../data/mathFoundationSyllabus';
import { KatexInline } from '../KatexInline';

type LinearRegime = 'unique' | 'infinite' | 'inconsistent';

function formatMatrixVal(v: number): string {
  const cleaned = Math.abs(v) < 1e-8 ? 0 : v;
  if (Math.abs(cleaned - Math.round(cleaned)) < 1e-6) {
    return `${Math.round(cleaned)}`;
  }
  return cleaned.toFixed(2).replace(/\.?0+$/, '');
}

function LinearSystemsRrefVisual() {
  // Equation 1 fixed cleanly: 2x - y = 1
  const a11 = 2;
  const a12 = -1;
  const b1 = 1;

  // Interactive Equation 2: a21 x + a22 y = b2
  const [a21, setA21] = useState(1);
  const [a22, setA22] = useState(1);
  const [b2, setB2] = useState(2);

  const det = a11 * a22 - a12 * a21;

  // Compute exact 2x3 RREF of [[a11, a12, b1], [a21, a22, b2]]
  const { rrefRows, rankA, rankAug, nullityA, regime, solX, solY } = useMemo(() => {
    const eps = 1e-9;
    const mat = [
      [a11, a12, b1],
      [a21, a22, b2],
    ];

    let pivotRow = 0;
    const pivotCols: number[] = [];

    for (let col = 0; col < 3 && pivotRow < 2; col += 1) {
      let best = pivotRow;
      for (let r = pivotRow + 1; r < 2; r += 1) {
        if (Math.abs(mat[r][col]) > Math.abs(mat[best][col])) {
          best = r;
        }
      }
      if (Math.abs(mat[best][col]) < eps) continue;

      if (best !== pivotRow) {
        const tmp = mat[pivotRow];
        mat[pivotRow] = mat[best];
        mat[best] = tmp;
      }

      const pivVal = mat[pivotRow][col];
      for (let c = col; c < 3; c += 1) {
        mat[pivotRow][c] /= pivVal;
      }

      for (let r = 0; r < 2; r += 1) {
        if (r === pivotRow) continue;
        const factor = mat[r][col];
        if (Math.abs(factor) < eps) continue;
        for (let c = col; c < 3; c += 1) {
          mat[r][c] -= factor * mat[pivotRow][c];
        }
      }

      pivotCols.push(col);
      pivotRow += 1;
    }

    const rA = pivotCols.filter((c) => c < 2).length;
    const rAug = pivotCols.length;
    const nA = 2 - rA;

    let reg: LinearRegime = 'unique';
    let sx: number | null = null;
    let sy: number | null = null;

    if (rAug > rA) {
      reg = 'inconsistent';
    } else if (rA < 2) {
      reg = 'infinite';
    } else {
      reg = 'unique';
      sx = (b1 * a22 - a12 * b2) / det;
      sy = (a11 * b2 - b1 * a21) / det;
    }

    return {
      rrefRows: mat,
      rankA: rA,
      rankAug: rAug,
      nullityA: nA,
      regime: reg,
      solX: sx,
      solY: sy,
    };
  }, [a21, a22, b2, det]);

  // SVG Coordinate Geometry
  const width = 640;
  const height = 318;
  const pad = { top: 20, right: 24, bottom: 28, left: 48 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const unitPx = plotH / 8.4; // y in [-4.2, 4.2], 1:1 aspect
  const cx = pad.left + plotW / 2;
  const cy = pad.top + plotH / 2;
  const scaleX = (x: number) => cx + x * unitPx;
  const scaleY = (y: number) => cy - y * unitPx;

  const getLineSegment = (ca: number, cb: number, cc: number) => {
    const eps = 1e-6;
    if (Math.abs(ca) < eps && Math.abs(cb) < eps) return null;
    const pts: Array<{ x: number; y: number }> = [];
    const xBound = (plotW / 2) / unitPx + 0.5;
    const yBound = 4.6;
    if (Math.abs(cb) >= eps) {
      pts.push({ x: -xBound, y: (cc - ca * -xBound) / cb });
      pts.push({ x: xBound, y: (cc - ca * xBound) / cb });
    } else {
      const xVal = cc / ca;
      pts.push({ x: xVal, y: -yBound });
      pts.push({ x: xVal, y: yBound });
    }
    return {
      x1: scaleX(pts[0].x),
      y1: scaleY(pts[0].y),
      x2: scaleX(pts[1].x),
      y2: scaleY(pts[1].y),
    };
  };

  const seg1 = getLineSegment(a11, a12, b1);
  const seg2 = getLineSegment(a21, a22, b2);

  const augMatrixTex = String.raw`\left[\begin{array}{cc|c} ${a11} & ${a12} & ${b1} \\ ${formatMatrixVal(a21)} & ${formatMatrixVal(a22)} & ${formatMatrixVal(b2)} \end{array}\right]`;
  const rrefMatrixTex = String.raw`\left[\begin{array}{cc|c} ${formatMatrixVal(rrefRows[0][0])} & ${formatMatrixVal(rrefRows[0][1])} & ${formatMatrixVal(rrefRows[0][2])} \\ ${formatMatrixVal(rrefRows[1][0])} & ${formatMatrixVal(rrefRows[1][1])} & ${formatMatrixVal(rrefRows[1][2])} \end{array}\right]`;
  const formulaTex = String.raw`${augMatrixTex} \;\longrightarrow\; \operatorname{rref} = ${rrefMatrixTex}`;

  const eq2Sign = a22 >= 0 ? '+' : '-';
  const eq2Tex = `${formatMatrixVal(a21)}x ${eq2Sign} ${formatMatrixVal(Math.abs(a22))}y = ${formatMatrixVal(b2)}`;

  const applyPreset = (preset: LinearRegime) => {
    if (preset === 'unique') {
      setA21(1);
      setA22(1);
      setB2(2);
    } else if (preset === 'infinite') {
      setA21(4);
      setA22(-2);
      setB2(2);
    } else {
      setA21(4);
      setA22(-2);
      setB2(5);
    }
  };

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex items-center justify-between gap-3">
          <p className="min-w-0 truncate text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph · <KatexInline tex="2\times 2" /> Linear System, Rank &amp; RREF
          </p>

          <div
            className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-[13px] font-semibold tabular-nums ${
              regime === 'unique'
                ? 'text-emerald-700 dark:text-emerald-400'
                : regime === 'infinite'
                ? 'text-amber-700 dark:text-amber-400'
                : 'text-rose-700 dark:text-rose-400'
            }`}
          >
            {regime === 'inconsistent' ? (
              <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
            ) : (
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            )}
            <span>
              {regime === 'unique'
                ? 'Unique Solution (Rank 2)'
                : regime === 'infinite'
                ? 'Infinitely Many (Rank 1)'
                : 'Inconsistent (No Solution)'}
            </span>
          </div>
        </div>

        <div className="mt-1.5 flex min-h-[3.5rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline tex={formulaTex} className="katex-wrap" />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            <svg
              viewBox={`0 0 ${width} ${height}`}
              role="img"
              aria-label="Coordinate plot of two linear equations showing intersecting, coincident, or parallel lines"
              className="h-auto w-full select-none"
            >
              <defs>
                <clipPath id="linsys-plot-clip">
                  <rect x={pad.left} y={pad.top} width={plotW} height={plotH} />
                </clipPath>
              </defs>

              <g clipPath="url(#linsys-plot-clip)">
                {/* Gridlines */}
                {[-6, -4, -2, 0, 2, 4, 6].map((xv) => (
                  <line
                    key={`lgx-${xv}`}
                    x1={scaleX(xv)}
                    y1={pad.top}
                    x2={scaleX(xv)}
                    y2={height - pad.bottom}
                    stroke="var(--diagram-grid)"
                    strokeWidth="1"
                  />
                ))}
                {[-4, -2, 0, 2, 4].map((yv) => (
                  <line
                    key={`lgy-${yv}`}
                    x1={pad.left}
                    y1={scaleY(yv)}
                    x2={width - pad.right}
                    y2={scaleY(yv)}
                    stroke="var(--diagram-grid)"
                    strokeWidth="1"
                  />
                ))}

                {/* Axes */}
                <line
                  x1={pad.left}
                  y1={cy}
                  x2={width - pad.right}
                  y2={cy}
                  stroke="var(--diagram-border)"
                  strokeWidth="1.4"
                />
                <line
                  x1={cx}
                  y1={pad.top}
                  x2={cx}
                  y2={height - pad.bottom}
                  stroke="var(--diagram-border)"
                  strokeWidth="1.4"
                />

                {/* Line 1: 2x - y = 1 */}
                {seg1 && (
                  <line
                    x1={seg1.x1}
                    y1={seg1.y1}
                    x2={seg1.x2}
                    y2={seg1.y2}
                    stroke="var(--diagram-blue)"
                    strokeWidth={regime === 'infinite' ? '4.5' : '2.4'}
                    opacity={regime === 'infinite' ? '0.45' : '0.95'}
                  />
                )}

                {/* Line 2: a21 x + a22 y = b2 */}
                {seg2 && (
                  <line
                    x1={seg2.x1}
                    y1={seg2.y1}
                    x2={seg2.x2}
                    y2={seg2.y2}
                    stroke={
                      regime === 'inconsistent'
                        ? 'var(--diagram-rose)'
                        : regime === 'infinite'
                        ? 'var(--diagram-amber)'
                        : 'var(--diagram-emerald)'
                    }
                    strokeWidth="2.4"
                    strokeDasharray={regime === 'infinite' ? '7 5' : undefined}
                  />
                )}

                {/* Intersection Point when Unique */}
                {regime === 'unique' && solX !== null && solY !== null && (
                  <>
                    <line
                      x1={scaleX(solX)}
                      y1={scaleY(solY)}
                      x2={scaleX(solX)}
                      y2={cy}
                      stroke="var(--diagram-faint)"
                      strokeWidth="1.2"
                      strokeDasharray="3 3"
                    />
                    <line
                      x1={scaleX(solX)}
                      y1={scaleY(solY)}
                      x2={cx}
                      y2={scaleY(solY)}
                      stroke="var(--diagram-faint)"
                      strokeWidth="1.2"
                      strokeDasharray="3 3"
                    />
                    <circle
                      cx={scaleX(solX)}
                      cy={scaleY(solY)}
                      r="5.5"
                      fill="var(--diagram-surface)"
                      stroke="var(--diagram-ink)"
                      strokeWidth="2.4"
                    />
                    <text
                      x={scaleX(solX) + 10}
                      y={scaleY(solY) - 8}
                      fontSize="11.5"
                      fontWeight="700"
                      fill="var(--diagram-ink)"
                    >
                      ({solX.toFixed(2)}, {solY.toFixed(2)})
                    </text>
                  </>
                )}
              </g>

              {/* Frame */}
              <rect
                x={pad.left}
                y={pad.top}
                width={plotW}
                height={plotH}
                fill="none"
                stroke="var(--diagram-ink-soft)"
                strokeWidth="1.2"
              />

              {[-6, -4, -2, 0, 2, 4, 6].map((xv) => (
                <text
                  key={`lxt-${xv}`}
                  x={scaleX(xv)}
                  y={height - pad.bottom + 15}
                  textAnchor="middle"
                  fontSize="10.5"
                  fill="var(--diagram-muted)"
                >
                  {xv}
                </text>
              ))}
              {[-4, -2, 0, 2, 4].map((yv) => (
                <text
                  key={`lyt-${yv}`}
                  x={pad.left - 8}
                  y={scaleY(yv) + 3.5}
                  textAnchor="end"
                  fontSize="10.5"
                  fill="var(--diagram-muted)"
                >
                  {yv}
                </text>
              ))}
            </svg>

            <p className="mt-1 text-center text-xs text-slate-500 dark:text-slate-400">
              Row 1 fixed: <KatexInline tex="2x - y = 1" /> · Row 2 tuned:{' '}
              <KatexInline tex={eq2Tex} />
            </p>

            <div className="mt-2.5 flex flex-wrap items-center gap-x-5 gap-y-1.5 border-t border-slate-200/70 px-2 pt-2.5 text-[13px] text-slate-600 dark:border-slate-800 dark:text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-0.5 w-4 bg-blue-700 dark:bg-blue-400" />
                Line 1 (<KatexInline tex="2x - y = 1" />)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span
                  className={`inline-block h-0.5 w-4 ${
                    regime === 'inconsistent'
                      ? 'bg-rose-700 dark:bg-rose-400'
                      : regime === 'infinite'
                      ? 'bg-amber-600 dark:bg-amber-400'
                      : 'bg-emerald-700 dark:bg-emerald-400'
                  }`}
                />
                Line 2 (<KatexInline tex={eq2Tex} />)
              </span>
              {regime === 'unique' && (
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-block h-2.5 w-2.5 rounded-full border-2 border-slate-900 bg-white dark:border-slate-100 dark:bg-slate-900" />
                  Intersection <KatexInline tex="(x^*, y^*)" />
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Interactive Parameter Deck */}
        <div className="space-y-4 lg:col-span-4">
          <div>
            <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-200">
              Solution Regime Presets
            </p>
            <div className="mt-2 grid grid-cols-1 gap-2">
              <button
                type="button"
                onClick={() => applyPreset('unique')}
                className={`rounded-lg border px-3 py-2 text-left text-[13px] transition-colors cursor-pointer ${
                  regime === 'unique'
                    ? 'border-blue-600 bg-blue-50/70 font-semibold text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-200'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                Unique Solution (<KatexInline tex="r = 2" />)
              </button>
              <button
                type="button"
                onClick={() => applyPreset('infinite')}
                className={`rounded-lg border px-3 py-2 text-left text-[13px] transition-colors cursor-pointer ${
                  regime === 'infinite'
                    ? 'border-blue-600 bg-blue-50/70 font-semibold text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-200'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                Coincident Lines (<KatexInline tex="r = r_{\text{aug}} = 1" />)
              </button>
              <button
                type="button"
                onClick={() => applyPreset('inconsistent')}
                className={`rounded-lg border px-3 py-2 text-left text-[13px] transition-colors cursor-pointer ${
                  regime === 'inconsistent'
                    ? 'border-blue-600 bg-blue-50/70 font-semibold text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-200'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                Parallel Inconsistent (<KatexInline tex="r < r_{\text{aug}}" />)
              </button>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label
                htmlFor="slider-rref-a21"
                className="font-semibold text-slate-700 dark:text-slate-200"
              >
                Row 2 <KatexInline tex="x" />-coeff <KatexInline tex="a_{21}" />
              </label>
              <span className="font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                <KatexInline tex={`a_{21} = ${formatMatrixVal(a21)}`} />
              </span>
            </div>
            <input
              id="slider-rref-a21"
              type="range"
              min="-4.0"
              max="4.0"
              step="0.5"
              value={a21}
              onChange={(e) => setA21(parseFloat(e.target.value))}
              className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-500"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label
                htmlFor="slider-rref-a22"
                className="font-semibold text-slate-700 dark:text-slate-200"
              >
                Row 2 <KatexInline tex="y" />-coeff <KatexInline tex="a_{22}" />
              </label>
              <span className="font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                <KatexInline tex={`a_{22} = ${formatMatrixVal(a22)}`} />
              </span>
            </div>
            <input
              id="slider-rref-a22"
              type="range"
              min="-4.0"
              max="4.0"
              step="0.5"
              value={a22}
              onChange={(e) => setA22(parseFloat(e.target.value))}
              className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-500"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label
                htmlFor="slider-rref-b2"
                className="font-semibold text-slate-700 dark:text-slate-200"
              >
                Row 2 RHS <KatexInline tex="b_2" />
              </label>
              <span className="font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                <KatexInline tex={`b_2 = ${formatMatrixVal(b2)}`} />
              </span>
            </div>
            <input
              id="slider-rref-b2"
              type="range"
              min="-4.0"
              max="6.0"
              step="0.5"
              value={b2}
              onChange={(e) => setB2(parseFloat(e.target.value))}
              className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-500"
            />
          </div>

          <div className="space-y-2 border-t border-slate-100 pt-3.5 text-[13px] tabular-nums dark:border-slate-800">
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>
                <KatexInline tex="\operatorname{rank}(A)" /> /{' '}
                <KatexInline tex="\operatorname{rank}[A\mid\mathbf{b}]" />
              </span>
              <span className="font-semibold text-blue-700 dark:text-blue-400">
                {rankA} / {rankAug}
              </span>
            </div>
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>
                <KatexInline tex="\operatorname{nullity}(A)" /> (<KatexInline tex="2 - r" />)
              </span>
              <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                {nullityA}
              </span>
            </div>
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>
                <KatexInline tex="\det(A)" />
              </span>
              <span className="font-semibold text-slate-900 dark:text-slate-100">
                {formatMatrixVal(det)}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => applyPreset('unique')}
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-slate-500 hover:text-slate-900 transition-colors cursor-pointer dark:text-slate-400 dark:hover:text-slate-100"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset plot parameters
          </button>
        </div>
      </div>
    </div>
  );
}

type MatrixPresetId = 'rotation' | 'shear' | 'scale' | 'singular';

function MatrixAlgebraVisual() {
  const [a11, setA11] = useState(0.75);
  const [a12, setA12] = useState(-0.75);
  const [a21, setA21] = useState(0.75);
  const [a22, setA22] = useState(0.75);

  const det = a11 * a22 - a12 * a21;
  const trace = a11 + a22;
  const isSingular = Math.abs(det) < 1e-6;
  const isSymmetric = Math.abs(a12 - a21) < 1e-6;
  const atA00 = a11 * a11 + a21 * a21;
  const atA01 = a11 * a12 + a21 * a22;
  const atA11 = a12 * a12 + a22 * a22;
  const isOrthogonal =
    Math.abs(atA00 - 1) < 0.08 && Math.abs(atA11 - 1) < 0.08 && Math.abs(atA01) < 0.08;

  const applyPreset = (preset: MatrixPresetId) => {
    if (preset === 'rotation') {
      setA11(0.75);
      setA12(-0.75);
      setA21(0.75);
      setA22(0.75);
    } else if (preset === 'shear') {
      setA11(1.0);
      setA12(1.0);
      setA21(0.0);
      setA22(1.0);
    } else if (preset === 'scale') {
      setA11(1.5);
      setA12(0.0);
      setA21(0.0);
      setA22(0.75);
    } else {
      setA11(1.0);
      setA12(1.0);
      setA21(1.0);
      setA22(1.0);
    }
  };

  // SVG coordinate setup (1:1 aspect ratio)
  const width = 640;
  const height = 318;
  const pad = { top: 20, right: 24, bottom: 28, left: 48 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const unitPx = plotH / 5.4; // y in [-2.7, 2.7]
  const cx = pad.left + plotW / 2;
  const cy = pad.top + plotH / 2;
  const scaleX = (x: number) => cx + x * unitPx;
  const scaleY = (y: number) => cy - y * unitPx;

  // Transformed vertices of unit square [0,1]^2: O, e1, e1+e2, e2
  const p0 = { x: 0, y: 0 };
  const p1 = { x: a11, y: a21 };
  const p2 = { x: a11 + a12, y: a21 + a22 };
  const p3 = { x: a12, y: a22 };

  const polyPath = [p0, p1, p2, p3]
    .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${scaleX(pt.x).toFixed(1)} ${scaleY(pt.y).toFixed(1)}`)
    .join(' ') + ' Z';

  const aTex = String.raw`A = \begin{bmatrix} ${formatMatrixVal(a11)} & ${formatMatrixVal(a12)} \\ ${formatMatrixVal(a21)} & ${formatMatrixVal(a22)} \end{bmatrix}`;
  const invTex = isSingular
    ? String.raw`\det(A) = 0 \implies A^{-1}\text{ does not exist}`
    : String.raw`A^{-1} = \begin{bmatrix} ${formatMatrixVal(a22 / det)} & ${formatMatrixVal(-a12 / det)} \\ ${formatMatrixVal(-a21 / det)} & ${formatMatrixVal(a11 / det)} \end{bmatrix}`;
  const formulaTex = String.raw`${aTex}, \qquad ${invTex}`;

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex items-center justify-between gap-3">
          <p className="min-w-0 truncate text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph · <KatexInline tex="2\times 2" /> Matrix Action &amp; Inverse
          </p>

          <div
            className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-[13px] font-semibold tabular-nums ${
              isSingular
                ? 'text-rose-700 dark:text-rose-400'
                : 'text-emerald-700 dark:text-emerald-400'
            }`}
          >
            {isSingular ? (
              <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
            ) : (
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            )}
            <span>
              {isSingular
                ? 'Singular (No Inverse)'
                : isOrthogonal
                ? 'Near-Orthogonal & Invertible'
                : isSymmetric
                ? 'Symmetric & Invertible'
                : 'Invertible (Nonsingular)'}
            </span>
          </div>
        </div>

        <div className="mt-1.5 flex min-h-[3.5rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline tex={formulaTex} className="katex-wrap" />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            <svg
              viewBox={`0 0 ${width} ${height}`}
              role="img"
              aria-label="Geometric transformation of the unit square and basis vectors by a 2 by 2 matrix"
              className="h-auto w-full select-none"
            >
              <defs>
                <clipPath id="mat-plot-clip">
                  <rect x={pad.left} y={pad.top} width={plotW} height={plotH} />
                </clipPath>
                <marker
                  id="mat-arrow-blue"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--diagram-blue)" />
                </marker>
                <marker
                  id="mat-arrow-emerald"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--diagram-emerald)" />
                </marker>
              </defs>

              <g clipPath="url(#mat-plot-clip)">
                {/* Gridlines */}
                {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((xv) => (
                  <line
                    key={`mgx-${xv}`}
                    x1={scaleX(xv)}
                    y1={pad.top}
                    x2={scaleX(xv)}
                    y2={height - pad.bottom}
                    stroke="var(--diagram-grid)"
                    strokeWidth="1"
                  />
                ))}
                {[-2, -1, 0, 1, 2].map((yv) => (
                  <line
                    key={`mgy-${yv}`}
                    x1={pad.left}
                    y1={scaleY(yv)}
                    x2={width - pad.right}
                    y2={scaleY(yv)}
                    stroke="var(--diagram-grid)"
                    strokeWidth="1"
                  />
                ))}

                {/* Axes */}
                <line
                  x1={pad.left}
                  y1={cy}
                  x2={width - pad.right}
                  y2={cy}
                  stroke="var(--diagram-border)"
                  strokeWidth="1.4"
                />
                <line
                  x1={cx}
                  y1={pad.top}
                  x2={cx}
                  y2={height - pad.bottom}
                  stroke="var(--diagram-border)"
                  strokeWidth="1.4"
                />

                {/* Reference Unit Square [0,1]^2 */}
                <rect
                  x={scaleX(0)}
                  y={scaleY(1)}
                  width={unitPx}
                  height={unitPx}
                  fill="var(--diagram-faint)"
                  fillOpacity="0.08"
                  stroke="var(--diagram-faint)"
                  strokeWidth="1.3"
                  strokeDasharray="4 3"
                />

                {/* Transformed Parallelogram A([0,1]^2) */}
                <path
                  d={polyPath}
                  fill={isSingular ? 'var(--diagram-rose)' : 'var(--diagram-blue)'}
                  fillOpacity={isSingular ? '0.16' : '0.14'}
                  stroke={isSingular ? 'var(--diagram-rose)' : 'var(--diagram-blue)'}
                  strokeWidth={isSingular ? '2.4' : '1.6'}
                />

                {/* Transformed Basis Vector A e1 */}
                {(Math.abs(a11) > 1e-4 || Math.abs(a21) > 1e-4) && (
                  <>
                    <line
                      x1={cx}
                      y1={cy}
                      x2={scaleX(a11)}
                      y2={scaleY(a21)}
                      stroke="var(--diagram-blue)"
                      strokeWidth="2.5"
                      markerEnd="url(#mat-arrow-blue)"
                    />
                    <text
                      x={scaleX(a11) + (a11 >= 0 ? 10 : -12)}
                      y={scaleY(a21) + (a21 >= 0 ? -8 : 14)}
                      textAnchor="middle"
                      fontSize="11.5"
                      fontWeight="700"
                      fill="var(--diagram-blue)"
                    >
                      Ae&#8321;
                    </text>
                  </>
                )}

                {/* Transformed Basis Vector A e2 */}
                {(Math.abs(a12) > 1e-4 || Math.abs(a22) > 1e-4) && (
                  <>
                    <line
                      x1={cx}
                      y1={cy}
                      x2={scaleX(a12)}
                      y2={scaleY(a22)}
                      stroke="var(--diagram-emerald)"
                      strokeWidth="2.5"
                      markerEnd="url(#mat-arrow-emerald)"
                    />
                    <text
                      x={scaleX(a12) + (a12 >= 0 ? 10 : -12)}
                      y={scaleY(a22) + (a22 >= 0 ? -8 : 14)}
                      textAnchor="middle"
                      fontSize="11.5"
                      fontWeight="700"
                      fill="var(--diagram-emerald)"
                    >
                      Ae&#8322;
                    </text>
                  </>
                )}
              </g>

              <rect
                x={pad.left}
                y={pad.top}
                width={plotW}
                height={plotH}
                fill="none"
                stroke="var(--diagram-ink-soft)"
                strokeWidth="1.2"
              />

              {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((xv) => (
                <text
                  key={`mxt-${xv}`}
                  x={scaleX(xv)}
                  y={height - pad.bottom + 15}
                  textAnchor="middle"
                  fontSize="10.5"
                  fill="var(--diagram-muted)"
                >
                  {xv}
                </text>
              ))}
              {[-2, -1, 0, 1, 2].map((yv) => (
                <text
                  key={`myt-${yv}`}
                  x={pad.left - 8}
                  y={scaleY(yv) + 3.5}
                  textAnchor="end"
                  fontSize="10.5"
                  fill="var(--diagram-muted)"
                >
                  {yv}
                </text>
              ))}
            </svg>

            <p className="mt-1 text-center text-xs text-slate-500 dark:text-slate-400">
              Dashed square: unit cell <KatexInline tex="[0, 1]^2" /> · Solid region: image under{' '}
              <KatexInline tex="A" /> (columns <KatexInline tex="A\mathbf{e}_1, A\mathbf{e}_2" />)
            </p>

            <div className="mt-2.5 flex flex-wrap items-center gap-x-5 gap-y-1.5 border-t border-slate-200/70 px-2 pt-2.5 text-[13px] text-slate-600 dark:border-slate-800 dark:text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-0.5 w-4 bg-blue-700 dark:bg-blue-400" />
                Column 1 <KatexInline tex="A\mathbf{e}_1" />
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-0.5 w-4 bg-emerald-700 dark:bg-emerald-400" />
                Column 2 <KatexInline tex="A\mathbf{e}_2" />
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-2.5 w-2.5 border border-dashed border-slate-500 bg-slate-200/50 dark:border-slate-400 dark:bg-slate-800" />
                Unit Square
              </span>
            </div>
          </div>
        </div>

        {/* Interactive Parameter Deck */}
        <div className="space-y-3.5 lg:col-span-4">
          <div>
            <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-200">
              Matrix Operator Presets
            </p>
            <div className="mt-2 grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => applyPreset('rotation')}
                className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-left text-[12.5px] font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                Rotate (<KatexInline tex="45^\circ" />)
              </button>
              <button
                type="button"
                onClick={() => applyPreset('shear')}
                className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-left text-[12.5px] font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                Shear
              </button>
              <button
                type="button"
                onClick={() => applyPreset('scale')}
                className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-left text-[12.5px] font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                Diagonal Scale
              </button>
              <button
                type="button"
                onClick={() => applyPreset('singular')}
                className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-left text-[12.5px] font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                Singular Collapse
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <div className="flex items-center justify-between text-[12.5px]">
                <label
                  htmlFor="slider-mat-a11"
                  className="font-semibold text-slate-700 dark:text-slate-200"
                >
                  <KatexInline tex="a_{11}" />
                </label>
                <span className="font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                  {formatMatrixVal(a11)}
                </span>
              </div>
              <input
                id="slider-mat-a11"
                type="range"
                min="-2.0"
                max="2.0"
                step="0.25"
                value={a11}
                onChange={(e) => setA11(parseFloat(e.target.value))}
                className="mt-1 w-full accent-blue-700 cursor-pointer dark:accent-blue-500"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-[12.5px]">
                <label
                  htmlFor="slider-mat-a12"
                  className="font-semibold text-slate-700 dark:text-slate-200"
                >
                  <KatexInline tex="a_{12}" />
                </label>
                <span className="font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                  {formatMatrixVal(a12)}
                </span>
              </div>
              <input
                id="slider-mat-a12"
                type="range"
                min="-2.0"
                max="2.0"
                step="0.25"
                value={a12}
                onChange={(e) => setA12(parseFloat(e.target.value))}
                className="mt-1 w-full accent-blue-700 cursor-pointer dark:accent-blue-500"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-[12.5px]">
                <label
                  htmlFor="slider-mat-a21"
                  className="font-semibold text-slate-700 dark:text-slate-200"
                >
                  <KatexInline tex="a_{21}" />
                </label>
                <span className="font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                  {formatMatrixVal(a21)}
                </span>
              </div>
              <input
                id="slider-mat-a21"
                type="range"
                min="-2.0"
                max="2.0"
                step="0.25"
                value={a21}
                onChange={(e) => setA21(parseFloat(e.target.value))}
                className="mt-1 w-full accent-blue-700 cursor-pointer dark:accent-blue-500"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-[12.5px]">
                <label
                  htmlFor="slider-mat-a22"
                  className="font-semibold text-slate-700 dark:text-slate-200"
                >
                  <KatexInline tex="a_{22}" />
                </label>
                <span className="font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                  {formatMatrixVal(a22)}
                </span>
              </div>
              <input
                id="slider-mat-a22"
                type="range"
                min="-2.0"
                max="2.0"
                step="0.25"
                value={a22}
                onChange={(e) => setA22(parseFloat(e.target.value))}
                className="mt-1 w-full accent-blue-700 cursor-pointer dark:accent-blue-500"
              />
            </div>
          </div>

          <div className="space-y-2 border-t border-slate-100 pt-3 text-[13px] tabular-nums dark:border-slate-800">
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>
                Trace <KatexInline tex="\operatorname{Tr}(A)" />
              </span>
              <span className="font-semibold text-blue-700 dark:text-blue-400">
                {formatMatrixVal(trace)}
              </span>
            </div>
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>
                Area Factor <KatexInline tex="ad - bc" />
              </span>
              <span
                className={`font-semibold ${
                  isSingular
                    ? 'text-rose-700 dark:text-rose-400'
                    : 'text-emerald-700 dark:text-emerald-400'
                }`}
              >
                {formatMatrixVal(det)}
              </span>
            </div>
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>
                Symmetric (<KatexInline tex="A^T = A" />)
              </span>
              <span className="font-semibold text-slate-900 dark:text-slate-100">
                {isSymmetric ? 'Yes' : 'No'}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => applyPreset('rotation')}
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-slate-500 hover:text-slate-900 transition-colors cursor-pointer dark:text-slate-400 dark:hover:text-slate-100"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset plot parameters
          </button>
        </div>
      </div>
    </div>
  );
}

type DetGramMode = 'det' | 'gram';

function DeterminantsInnerProductsVisual() {
  const [mode, setMode] = useState<DetGramMode>('det');
  const [ux, setUx] = useState(2.2);
  const [uy, setUy] = useState(0.6);
  const [vx, setVx] = useState(0.8);
  const [vy, setVy] = useState(2.0);

  const detVal = ux * vy - uy * vx;
  const area = Math.abs(detVal);
  const uNormSq = ux * ux + uy * uy;
  const vNormSq = vx * vx + vy * vy;
  const uNorm = Math.sqrt(uNormSq);
  const vNorm = Math.sqrt(vNormSq);
  const dotProd = ux * vx + uy * vy;

  const projScalar = uNormSq > 1e-8 ? dotProd / uNormSq : 0;
  const projX = projScalar * ux;
  const projY = projScalar * uy;
  const perpX = vx - projX;
  const perpY = vy - projY;
  const perpNorm = Math.hypot(perpX, perpY);
  const cosTheta = uNorm > 1e-6 && vNorm > 1e-6 ? Math.max(-1, Math.min(1, dotProd / (uNorm * vNorm))) : 1;
  const angleDeg = (Math.acos(cosTheta) * 180) / Math.PI;

  const isCollinear = Math.abs(detVal) < 0.08;

  // SVG setup (1:1 aspect ratio)
  const width = 640;
  const height = 318;
  const pad = { top: 20, right: 24, bottom: 28, left: 48 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const unitPx = plotH / 6.8; // y in [-3.4, 3.4]
  const cx = pad.left + plotW / 2;
  const cy = pad.top + plotH / 2;
  const scaleX = (x: number) => cx + x * unitPx;
  const scaleY = (y: number) => cy - y * unitPx;

  const paraPath = [
    { x: 0, y: 0 },
    { x: ux, y: uy },
    { x: ux + vx, y: uy + vy },
    { x: vx, y: vy },
  ]
    .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${scaleX(pt.x).toFixed(1)} ${scaleY(pt.y).toFixed(1)}`)
    .join(' ') + ' Z';

  // Right angle corner path between projection p and orthogonal v_perp
  const rightAnglePath = useMemo(() => {
    if (uNorm < 0.25 || perpNorm < 0.25) return '';
    const eps = 0.24;
    const uHatX = ux / uNorm;
    const uHatY = uy / uNorm;
    const nHatX = perpX / perpNorm;
    const nHatY = perpY / perpNorm;
    const signU = projScalar >= 0 ? -1 : 1;
    const pA = { x: projX + signU * eps * uHatX, y: projY + signU * eps * uHatY };
    const pB = { x: pA.x + eps * nHatX, y: pA.y + eps * nHatY };
    const pC = { x: projX + eps * nHatX, y: projY + eps * nHatY };
    return `M ${scaleX(pA.x).toFixed(1)} ${scaleY(pA.y).toFixed(1)} L ${scaleX(pB.x).toFixed(1)} ${scaleY(pB.y).toFixed(1)} L ${scaleX(pC.x).toFixed(1)} ${scaleY(pC.y).toFixed(1)}`;
  }, [ux, uy, uNorm, perpX, perpY, perpNorm, projX, projY, projScalar]);

  const formulaTex =
    mode === 'det'
      ? String.raw`\det[\mathbf{u}\ \mathbf{v}] = (${ux.toFixed(1)})(${vy.toFixed(1)}) - (${uy.toFixed(1)})(${vx.toFixed(1)}) = ${detVal.toFixed(2)}, \qquad \text{Area} = ${area.toFixed(2)}`
      : uNormSq > 1e-8
      ? String.raw`\mathbf{v}_{\perp} = \mathbf{v} - \dfrac{\langle\mathbf{u}\mid\mathbf{v}\rangle}{\|\mathbf{u}\|^2}\mathbf{u} = (${perpX.toFixed(2)}, ${perpY.toFixed(2)}), \qquad \langle\mathbf{u}\mid\mathbf{v}_{\perp}\rangle = 0`
      : String.raw`\mathbf{u} = \mathbf{0} \implies \text{projection } \operatorname{proj}_{\mathbf{u}}\mathbf{v} \text{ is undefined}`;

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex items-center justify-between gap-3">
          <p className="min-w-0 truncate text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph ·{' '}
            {mode === 'det'
              ? 'Determinant Signed Area & Orientation'
              : 'Orthogonal Projection & Gram-Schmidt'}
          </p>

          {mode === 'det' ? (
            <div
              className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-[13px] font-semibold tabular-nums ${
                isCollinear
                  ? 'text-rose-700 dark:text-rose-400'
                  : detVal > 0
                  ? 'text-emerald-700 dark:text-emerald-400'
                  : 'text-amber-700 dark:text-amber-400'
              }`}
            >
              {isCollinear ? (
                <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
              ) : (
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              )}
              <span>
                {isCollinear
                  ? 'Linearly Dependent (det = 0)'
                  : detVal > 0
                  ? 'Positive Orientation (det > 0)'
                  : 'Reversed Orientation (det < 0)'}
              </span>
            </div>
          ) : (
            <div className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-[13px] font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                <KatexInline tex="\mathbf{u} \perp \mathbf{v}_{\perp}" />
              </span>
            </div>
          )}
        </div>

        <div className="mt-1.5 flex min-h-[3.25rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline tex={formulaTex} className="katex-wrap" />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            <svg
              viewBox={`0 0 ${width} ${height}`}
              role="img"
              aria-label="Vector plot illustrating determinant parallelogram area and Gram-Schmidt orthogonal projection"
              className="h-auto w-full select-none"
            >
              <defs>
                <clipPath id="det-gram-clip">
                  <rect x={pad.left} y={pad.top} width={plotW} height={plotH} />
                </clipPath>
                <marker
                  id="dg-arrow-blue"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--diagram-blue)" />
                </marker>
                <marker
                  id="dg-arrow-emerald"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--diagram-emerald)" />
                </marker>
                <marker
                  id="dg-arrow-rose"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--diagram-rose)" />
                </marker>
              </defs>

              <g clipPath="url(#det-gram-clip)">
                {/* Gridlines */}
                {[-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map((xv) => (
                  <line
                    key={`dgx-${xv}`}
                    x1={scaleX(xv)}
                    y1={pad.top}
                    x2={scaleX(xv)}
                    y2={height - pad.bottom}
                    stroke="var(--diagram-grid)"
                    strokeWidth="1"
                  />
                ))}
                {[-3, -2, -1, 0, 1, 2, 3].map((yv) => (
                  <line
                    key={`dgy-${yv}`}
                    x1={pad.left}
                    y1={scaleY(yv)}
                    x2={width - pad.right}
                    y2={scaleY(yv)}
                    stroke="var(--diagram-grid)"
                    strokeWidth="1"
                  />
                ))}

                {/* Axes */}
                <line
                  x1={pad.left}
                  y1={cy}
                  x2={width - pad.right}
                  y2={cy}
                  stroke="var(--diagram-border)"
                  strokeWidth="1.4"
                />
                <line
                  x1={cx}
                  y1={pad.top}
                  x2={cx}
                  y2={height - pad.bottom}
                  stroke="var(--diagram-border)"
                  strokeWidth="1.4"
                />

                {mode === 'det' ? (
                  <path
                    d={paraPath}
                    fill={
                      isCollinear
                        ? 'var(--diagram-rose)'
                        : detVal >= 0
                        ? 'var(--diagram-emerald)'
                        : 'var(--diagram-amber)'
                    }
                    fillOpacity="0.16"
                    stroke={
                      isCollinear
                        ? 'var(--diagram-rose)'
                        : detVal >= 0
                        ? 'var(--diagram-emerald)'
                        : 'var(--diagram-amber)'
                    }
                    strokeWidth="1.4"
                  />
                ) : (
                  <>
                    {/* Line of span(u) */}
                    {uNorm > 1e-5 && (
                      <line
                        x1={scaleX((-8 * ux) / uNorm)}
                        y1={scaleY((-8 * uy) / uNorm)}
                        x2={scaleX((8 * ux) / uNorm)}
                        y2={scaleY((8 * uy) / uNorm)}
                        stroke="var(--diagram-blue)"
                        strokeWidth="1"
                        strokeDasharray="4 4"
                        opacity="0.35"
                      />
                    )}
                    {/* Orthogonal drop from v to proj_u(v) */}
                    <line
                      x1={scaleX(vx)}
                      y1={scaleY(vy)}
                      x2={scaleX(projX)}
                      y2={scaleY(projY)}
                      stroke="var(--diagram-faint)"
                      strokeWidth="1.3"
                      strokeDasharray="3 3"
                    />
                    {/* Projection vector p */}
                    <line
                      x1={cx}
                      y1={cy}
                      x2={scaleX(projX)}
                      y2={scaleY(projY)}
                      stroke="var(--diagram-amber)"
                      strokeWidth="3"
                    />
                    {/* Right-angle marker */}
                    {rightAnglePath && (
                      <path
                        d={rightAnglePath}
                        fill="none"
                        stroke="var(--diagram-ink-soft)"
                        strokeWidth="1.2"
                      />
                    )}
                    {/* Orthogonal component v_perp from origin */}
                    {perpNorm > 0.08 && (
                      <>
                        <line
                          x1={cx}
                          y1={cy}
                          x2={scaleX(perpX)}
                          y2={scaleY(perpY)}
                          stroke="var(--diagram-rose)"
                          strokeWidth="2.4"
                          markerEnd="url(#dg-arrow-rose)"
                        />
                        <text
                          x={scaleX(perpX) + (perpX >= 0 ? 12 : -14)}
                          y={scaleY(perpY) + (perpY >= 0 ? -8 : 14)}
                          textAnchor="middle"
                          fontSize="11.5"
                          fontWeight="700"
                          fill="var(--diagram-rose)"
                        >
                          v&#8869;
                        </text>
                      </>
                    )}
                  </>
                )}

                {/* Vector u */}
                {uNorm > 0.08 && (
                  <>
                    <line
                      x1={cx}
                      y1={cy}
                      x2={scaleX(ux)}
                      y2={scaleY(uy)}
                      stroke="var(--diagram-blue)"
                      strokeWidth="2.5"
                      markerEnd="url(#dg-arrow-blue)"
                    />
                    <text
                      x={scaleX(ux) + (ux >= 0 ? 11 : -12)}
                      y={scaleY(uy) + (uy >= 0 ? -8 : 14)}
                      textAnchor="middle"
                      fontSize="12"
                      fontWeight="700"
                      fill="var(--diagram-blue)"
                    >
                      u
                    </text>
                  </>
                )}

                {/* Vector v */}
                {vNorm > 0.08 && (
                  <>
                    <line
                      x1={cx}
                      y1={cy}
                      x2={scaleX(vx)}
                      y2={scaleY(vy)}
                      stroke="var(--diagram-emerald)"
                      strokeWidth="2.5"
                      markerEnd="url(#dg-arrow-emerald)"
                    />
                    <text
                      x={scaleX(vx) + (vx >= 0 ? 11 : -12)}
                      y={scaleY(vy) + (vy >= 0 ? -8 : 14)}
                      textAnchor="middle"
                      fontSize="12"
                      fontWeight="700"
                      fill="var(--diagram-emerald)"
                    >
                      v
                    </text>
                  </>
                )}
              </g>

              <rect
                x={pad.left}
                y={pad.top}
                width={plotW}
                height={plotH}
                fill="none"
                stroke="var(--diagram-ink-soft)"
                strokeWidth="1.2"
              />

              {[-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map((xv) => (
                <text
                  key={`dgxt-${xv}`}
                  x={scaleX(xv)}
                  y={height - pad.bottom + 15}
                  textAnchor="middle"
                  fontSize="10.5"
                  fill="var(--diagram-muted)"
                >
                  {xv}
                </text>
              ))}
              {[-3, -2, -1, 0, 1, 2, 3].map((yv) => (
                <text
                  key={`dgyt-${yv}`}
                  x={pad.left - 8}
                  y={scaleY(yv) + 3.5}
                  textAnchor="end"
                  fontSize="10.5"
                  fill="var(--diagram-muted)"
                >
                  {yv}
                </text>
              ))}
            </svg>

            <p className="mt-1 text-center text-xs text-slate-500 dark:text-slate-400">
              {mode === 'det' ? (
                <>
                  Shaded parallelogram area equals <KatexInline tex="|\det[\mathbf{u}\ \mathbf{v}]|" />
                </>
              ) : (
                <>
                  Subtracting <KatexInline tex="\operatorname{proj}_{\mathbf{u}}\mathbf{v}" /> leaves{' '}
                  <KatexInline tex="\mathbf{v}_{\perp}" /> orthogonal to <KatexInline tex="\mathbf{u}" />
                </>
              )}
            </p>

            <div className="mt-2.5 flex flex-wrap items-center gap-x-5 gap-y-1.5 border-t border-slate-200/70 px-2 pt-2.5 text-[13px] text-slate-600 dark:border-slate-800 dark:text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-0.5 w-4 bg-blue-700 dark:bg-blue-400" />
                Vector <KatexInline tex="\mathbf{u}" />
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-0.5 w-4 bg-emerald-700 dark:bg-emerald-400" />
                Vector <KatexInline tex="\mathbf{v}" />
              </span>
              {mode === 'gram' && (
                <>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-1 w-4 bg-amber-600 dark:bg-amber-400" />
                    Projection <KatexInline tex="\mathbf{p}" />
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-0.5 w-4 bg-rose-700 dark:bg-rose-400" />
                    Orthogonal <KatexInline tex="\mathbf{v}_{\perp}" />
                  </span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Interactive Parameter Deck */}
        <div className="space-y-3.5 lg:col-span-4">
          <div>
            <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-200">
              Geometric View
            </p>
            <div className="mt-2 grid grid-cols-1 gap-2">
              <button
                type="button"
                onClick={() => setMode('det')}
                className={`rounded-lg border px-3 py-2 text-left text-[13px] transition-colors cursor-pointer ${
                  mode === 'det'
                    ? 'border-blue-600 bg-blue-50/70 font-semibold text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-200'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                Determinant Signed Area (<KatexInline tex="\det[\mathbf{u}\ \mathbf{v}]" />)
              </button>
              <button
                type="button"
                onClick={() => setMode('gram')}
                className={`rounded-lg border px-3 py-2 text-left text-[13px] transition-colors cursor-pointer ${
                  mode === 'gram'
                    ? 'border-blue-600 bg-blue-50/70 font-semibold text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-200'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                Gram-Schmidt Projection (<KatexInline tex="\mathbf{v}_{\perp}" />)
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <div className="flex items-center justify-between text-[12.5px]">
                <label htmlFor="slider-dg-ux" className="font-semibold text-slate-700 dark:text-slate-200">
                  <KatexInline tex="u_x" />
                </label>
                <span className="font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                  {ux.toFixed(1)}
                </span>
              </div>
              <input
                id="slider-dg-ux"
                type="range"
                min="-3.0"
                max="3.0"
                step="0.2"
                value={ux}
                onChange={(e) => setUx(parseFloat(e.target.value))}
                className="mt-1 w-full accent-blue-700 cursor-pointer dark:accent-blue-500"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-[12.5px]">
                <label htmlFor="slider-dg-uy" className="font-semibold text-slate-700 dark:text-slate-200">
                  <KatexInline tex="u_y" />
                </label>
                <span className="font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                  {uy.toFixed(1)}
                </span>
              </div>
              <input
                id="slider-dg-uy"
                type="range"
                min="-2.6"
                max="2.6"
                step="0.2"
                value={uy}
                onChange={(e) => setUy(parseFloat(e.target.value))}
                className="mt-1 w-full accent-blue-700 cursor-pointer dark:accent-blue-500"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-[12.5px]">
                <label htmlFor="slider-dg-vx" className="font-semibold text-slate-700 dark:text-slate-200">
                  <KatexInline tex="v_x" />
                </label>
                <span className="font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                  {vx.toFixed(1)}
                </span>
              </div>
              <input
                id="slider-dg-vx"
                type="range"
                min="-3.0"
                max="3.0"
                step="0.2"
                value={vx}
                onChange={(e) => setVx(parseFloat(e.target.value))}
                className="mt-1 w-full accent-emerald-700 cursor-pointer dark:accent-emerald-500"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-[12.5px]">
                <label htmlFor="slider-dg-vy" className="font-semibold text-slate-700 dark:text-slate-200">
                  <KatexInline tex="v_y" />
                </label>
                <span className="font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                  {vy.toFixed(1)}
                </span>
              </div>
              <input
                id="slider-dg-vy"
                type="range"
                min="-2.6"
                max="2.6"
                step="0.2"
                value={vy}
                onChange={(e) => setVy(parseFloat(e.target.value))}
                className="mt-1 w-full accent-emerald-700 cursor-pointer dark:accent-emerald-500"
              />
            </div>
          </div>

          <div className="space-y-2 border-t border-slate-100 pt-3 text-[13px] tabular-nums dark:border-slate-800">
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>
                Inner product <KatexInline tex="\langle \mathbf{u} \mid \mathbf{v} \rangle" />
              </span>
              <span className="font-semibold text-blue-700 dark:text-blue-400">
                {dotProd.toFixed(3)}
              </span>
            </div>
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>
                Cauchy-Schwarz <KatexInline tex="\|\mathbf{u}\|\|\mathbf{v}\|" />
              </span>
              <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                {(uNorm * vNorm).toFixed(3)}
              </span>
            </div>
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>
                Angle <KatexInline tex="\theta" />
              </span>
              <span className="font-semibold text-slate-900 dark:text-slate-100">
                {angleDeg.toFixed(1)}&deg;
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setMode('det');
              setUx(2.2);
              setUy(0.6);
              setVx(0.8);
              setVy(2.0);
            }}
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-slate-500 hover:text-slate-900 transition-colors cursor-pointer dark:text-slate-400 dark:hover:text-slate-100"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset plot parameters
          </button>
        </div>
      </div>
    </div>
  );
}

type EigenPresetId = 'symmetric' | 'distinct' | 'shear' | 'rotation';

interface RealEigenMode {
  kind: 'distinct' | 'isotropic' | 'defective' | 'complex';
  lambda1: number;
  lambda2: number;
  imagPart: number;
  v1: { x: number; y: number } | null;
  v2: { x: number; y: number } | null;
}

function solve2x2Eigen(a11: number, a12: number, a21: number, a22: number): RealEigenMode {
  const trace = a11 + a22;
  const det = a11 * a22 - a12 * a21;
  const disc = trace * trace - 4 * det;

  const extractUnitNullVec = (b11: number, b12: number, b21: number, b22: number) => {
    // Candidate vectors orthogonal to row 1 and row 2 of (A - lambda I)
    const n1 = Math.hypot(-b12, b11);
    const n2 = Math.hypot(b22, -b21);
    if (n1 >= n2 && n1 > 1e-6) {
      return { x: -b12 / n1, y: b11 / n1 };
    }
    if (n2 > 1e-6) {
      return { x: b22 / n2, y: -b21 / n2 };
    }
    return { x: 1, y: 0 };
  };

  if (disc < -1e-5) {
    return {
      kind: 'complex',
      lambda1: trace / 2,
      lambda2: trace / 2,
      imagPart: Math.sqrt(-disc) / 2,
      v1: null,
      v2: null,
    };
  }

  if (Math.abs(disc) <= 1e-5) {
    const lam = trace / 2;
    const b11 = a11 - lam;
    const b22 = a22 - lam;
    const maxEntry = Math.max(Math.abs(b11), Math.abs(a12), Math.abs(a21), Math.abs(b22));
    if (maxEntry < 1e-5) {
      return {
        kind: 'isotropic',
        lambda1: lam,
        lambda2: lam,
        imagPart: 0,
        v1: { x: 1, y: 0 },
        v2: { x: 0, y: 1 },
      };
    }
    return {
      kind: 'defective',
      lambda1: lam,
      lambda2: lam,
      imagPart: 0,
      v1: extractUnitNullVec(b11, a12, a21, b22),
      v2: null,
    };
  }

  const sqrtDisc = Math.sqrt(disc);
  const lam1 = (trace + sqrtDisc) / 2;
  const lam2 = (trace - sqrtDisc) / 2;
  return {
    kind: 'distinct',
    lambda1: lam1,
    lambda2: lam2,
    imagPart: 0,
    v1: extractUnitNullVec(a11 - lam1, a12, a21, a22 - lam1),
    v2: extractUnitNullVec(a11 - lam2, a12, a21, a22 - lam2),
  };
}

function EigenDiagonalizationVisual() {
  const [a11, setA11] = useState(1.5);
  const [a12, setA12] = useState(0.5);
  const [a21, setA21] = useState(0.5);
  const [a22, setA22] = useState(1.5);
  const [thetaDeg, setThetaDeg] = useState(25);

  const trace = a11 + a22;
  const det = a11 * a22 - a12 * a21;
  const disc = trace * trace - 4 * det;
  const eigen = useMemo(() => solve2x2Eigen(a11, a12, a21, a22), [a11, a12, a21, a22]);
  const isSymmetric = Math.abs(a12 - a21) < 1e-5;

  const thetaRad = (thetaDeg * Math.PI) / 180;
  const ux = Math.cos(thetaRad);
  const uy = Math.sin(thetaRad);
  const aux = a11 * ux + a12 * uy;
  const auy = a21 * ux + a22 * uy;
  const auNorm = Math.hypot(aux, auy);

  // Measure collinearity between u and Au via |det([u Au])| = |ux*auy - uy*aux|
  const cross = Math.abs(ux * auy - uy * aux);
  const isAligned =
    eigen.kind !== 'complex' && (auNorm < 1e-4 || cross / Math.max(auNorm, 1e-4) < 0.055);
  const rayleigh = ux * aux + uy * auy;

  const angleBetweenDeg = useMemo(() => {
    if (auNorm < 1e-6) return 0;
    const cosVal = Math.max(-1, Math.min(1, (ux * aux + uy * auy) / auNorm));
    return (Math.acos(cosVal) * 180) / Math.PI;
  }, [ux, uy, aux, auy, auNorm]);

  const applyPreset = (preset: EigenPresetId) => {
    if (preset === 'symmetric') {
      setA11(1.5);
      setA12(0.5);
      setA21(0.5);
      setA22(1.5);
      setThetaDeg(45);
    } else if (preset === 'distinct') {
      setA11(1.4);
      setA12(0.8);
      setA21(0.2);
      setA22(0.8);
      setThetaDeg(20);
    } else if (preset === 'shear') {
      setA11(1.2);
      setA12(1.0);
      setA21(0.0);
      setA22(1.2);
      setThetaDeg(35);
    } else {
      setA11(0.6);
      setA12(-0.8);
      setA21(0.8);
      setA22(0.6);
      setThetaDeg(30);
    }
  };

  const snapToVec = (vec: { x: number; y: number } | null) => {
    if (!vec) return;
    let deg = Math.round((Math.atan2(vec.y, vec.x) * 180) / Math.PI);
    if (deg < 0) deg += 360;
    setThetaDeg(deg);
  };

  // SVG coordinate setup (1:1 aspect ratio)
  const width = 640;
  const height = 318;
  const pad = { top: 20, right: 24, bottom: 28, left: 48 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const unitPx = plotH / 5.4; // y in [-2.7, 2.7]
  const cx = pad.left + plotW / 2;
  const cy = pad.top + plotH / 2;
  const scaleX = (x: number) => cx + x * unitPx;
  const scaleY = (y: number) => cy - y * unitPx;

  const aTex = String.raw`A = \begin{bmatrix} ${formatMatrixVal(a11)} & ${formatMatrixVal(a12)} \\ ${formatMatrixVal(a21)} & ${formatMatrixVal(a22)} \end{bmatrix}`;
  const specTex =
    eigen.kind === 'complex'
      ? String.raw`\lambda_{1,2} = ${eigen.lambda1.toFixed(2)} \pm ${eigen.imagPart.toFixed(2)}i`
      : eigen.kind === 'defective' || eigen.kind === 'isotropic'
      ? String.raw`\lambda_1 = \lambda_2 = ${eigen.lambda1.toFixed(2)}`
      : String.raw`\lambda_1 = ${eigen.lambda1.toFixed(2)},\;\; \lambda_2 = ${eigen.lambda2.toFixed(2)}`;
  const actionTex = isAligned
    ? String.raw`A\mathbf{u} = ${rayleigh.toFixed(2)}\mathbf{u}`
    : String.raw`A\mathbf{u} = (${aux.toFixed(2)}, ${auy.toFixed(2)})^T`;
  const formulaTex = String.raw`${aTex}, \quad ${specTex}, \quad ${actionTex}`;

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex items-center justify-between gap-3">
          <p className="min-w-0 truncate text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph · Eigenvector Alignment &amp; Spectrum
          </p>

          <div
            className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-[13px] font-semibold tabular-nums ${
              isAligned
                ? 'text-emerald-700 dark:text-emerald-400'
                : eigen.kind === 'complex' || eigen.kind === 'defective'
                ? 'text-amber-700 dark:text-amber-400'
                : 'text-blue-700 dark:text-blue-400'
            }`}
          >
            {eigen.kind === 'complex' || (eigen.kind === 'defective' && !isAligned) ? (
              <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
            ) : (
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            )}
            <span>
              {isAligned
                ? <>Eigenvector Aligned (<KatexInline tex="A\mathbf{u} = \lambda\mathbf{u}" />)</>
                : eigen.kind === 'complex'
                ? 'Complex Spectrum (No Real Line)'
                : eigen.kind === 'defective'
                ? 'Defective (1 Eigendirection)'
                : isSymmetric
                ? 'Symmetric Orthogonal Basis'
                : '2 Real Eigendirections'}
            </span>
          </div>
        </div>

        <div className="mt-1.5 flex min-h-[3.5rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline tex={formulaTex} className="katex-wrap" />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            <svg
              viewBox={`0 0 ${width} ${height}`}
              role="img"
              aria-label="Vector action Au of a 2 by 2 matrix on a rotating unit vector u showing invariant eigendirections"
              className="h-auto w-full select-none"
            >
              <defs>
                <clipPath id="eig-plot-clip">
                  <rect x={pad.left} y={pad.top} width={plotW} height={plotH} />
                </clipPath>
                <marker
                  id="eig-arrow-blue"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--diagram-blue)" />
                </marker>
                <marker
                  id="eig-arrow-emerald"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--diagram-emerald)" />
                </marker>
              </defs>

              <g clipPath="url(#eig-plot-clip)">
                {/* Gridlines */}
                {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((xv) => (
                  <line
                    key={`egx-${xv}`}
                    x1={scaleX(xv)}
                    y1={pad.top}
                    x2={scaleX(xv)}
                    y2={height - pad.bottom}
                    stroke="var(--diagram-grid)"
                    strokeWidth="1"
                  />
                ))}
                {[-2, -1, 0, 1, 2].map((yv) => (
                  <line
                    key={`egy-${yv}`}
                    x1={pad.left}
                    y1={scaleY(yv)}
                    x2={width - pad.right}
                    y2={scaleY(yv)}
                    stroke="var(--diagram-grid)"
                    strokeWidth="1"
                  />
                ))}

                {/* Axes */}
                <line
                  x1={pad.left}
                  y1={cy}
                  x2={width - pad.right}
                  y2={cy}
                  stroke="var(--diagram-border)"
                  strokeWidth="1.4"
                />
                <line
                  x1={cx}
                  y1={pad.top}
                  x2={cx}
                  y2={height - pad.bottom}
                  stroke="var(--diagram-border)"
                  strokeWidth="1.4"
                />

                {/* Reference Unit Circle */}
                <circle
                  cx={cx}
                  cy={cy}
                  r={unitPx}
                  fill="none"
                  stroke="var(--diagram-faint)"
                  strokeWidth="1.2"
                  strokeDasharray="4 4"
                />

                {/* Eigenspace Direction Lines */}
                {eigen.v1 && (
                  <line
                    x1={scaleX(-6 * eigen.v1.x)}
                    y1={scaleY(-6 * eigen.v1.y)}
                    x2={scaleX(6 * eigen.v1.x)}
                    y2={scaleY(6 * eigen.v1.y)}
                    stroke="var(--diagram-amber)"
                    strokeWidth="1.6"
                    strokeDasharray="6 4"
                    opacity="0.85"
                  />
                )}
                {eigen.v2 && (
                  <line
                    x1={scaleX(-6 * eigen.v2.x)}
                    y1={scaleY(-6 * eigen.v2.y)}
                    x2={scaleX(6 * eigen.v2.x)}
                    y2={scaleY(6 * eigen.v2.y)}
                    stroke="var(--diagram-rose)"
                    strokeWidth="1.6"
                    strokeDasharray="6 4"
                    opacity="0.85"
                  />
                )}

                {/* Transformed Image Vector Au */}
                {auNorm > 1e-4 && (
                  <>
                    <line
                      x1={cx}
                      y1={cy}
                      x2={scaleX(aux)}
                      y2={scaleY(auy)}
                      stroke="var(--diagram-emerald)"
                      strokeWidth="2.8"
                      markerEnd="url(#eig-arrow-emerald)"
                    />
                    <text
                      x={scaleX(aux) + (aux >= 0 ? 13 : -14)}
                      y={scaleY(auy) + (auy >= 0 ? -9 : 15)}
                      textAnchor="middle"
                      fontSize="11.5"
                      fontWeight="700"
                      fill="var(--diagram-emerald)"
                    >
                      Au
                    </text>
                  </>
                )}

                {/* Probe Unit Vector u */}
                <line
                  x1={cx}
                  y1={cy}
                  x2={scaleX(ux)}
                  y2={scaleY(uy)}
                  stroke="var(--diagram-blue)"
                  strokeWidth="2.4"
                  markerEnd="url(#eig-arrow-blue)"
                />
                <text
                  x={scaleX(ux) + (ux >= 0 ? 11 : -12)}
                  y={scaleY(uy) + (uy >= 0 ? -8 : 14)}
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="700"
                  fill="var(--diagram-blue)"
                >
                  u
                </text>
              </g>

              <rect
                x={pad.left}
                y={pad.top}
                width={plotW}
                height={plotH}
                fill="none"
                stroke="var(--diagram-ink-soft)"
                strokeWidth="1.2"
              />

              {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((xv) => (
                <text
                  key={`ext-${xv}`}
                  x={scaleX(xv)}
                  y={height - pad.bottom + 15}
                  textAnchor="middle"
                  fontSize="10.5"
                  fill="var(--diagram-muted)"
                >
                  {xv}
                </text>
              ))}
              {[-2, -1, 0, 1, 2].map((yv) => (
                <text
                  key={`eyt-${yv}`}
                  x={pad.left - 8}
                  y={scaleY(yv) + 3.5}
                  textAnchor="end"
                  fontSize="10.5"
                  fill="var(--diagram-muted)"
                >
                  {yv}
                </text>
              ))}
            </svg>

            <p className="mt-1 text-center text-xs text-slate-500 dark:text-slate-400">
              {eigen.kind === 'complex' ? (
                <>
                  Every unit vector rotates away from itself because{' '}
                  <KatexInline tex="\Delta < 0" /> gives complex eigenvalues
                </>
              ) : (
                <>
                  Rotate <KatexInline tex="\mathbf{u}" /> onto a dashed eigenline to align{' '}
                  <KatexInline tex="A\mathbf{u}" /> collinearly with <KatexInline tex="\mathbf{u}" />
                </>
              )}
            </p>

            <div className="mt-2.5 flex flex-wrap items-center gap-x-5 gap-y-1.5 border-t border-slate-200/70 px-2 pt-2.5 text-[13px] text-slate-600 dark:border-slate-800 dark:text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-0.5 w-4 bg-blue-700 dark:bg-blue-400" />
                Probe <KatexInline tex="\mathbf{u}" />
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-0.5 w-4 bg-emerald-700 dark:bg-emerald-400" />
                Image <KatexInline tex="A\mathbf{u}" />
              </span>
              {eigen.v1 && (
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-block h-0.5 w-4 border-t-2 border-dashed border-amber-600 dark:border-amber-400" />
                  Eigenspace <KatexInline tex="E_{\lambda_1}" />
                </span>
              )}
              {eigen.v2 && (
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-block h-0.5 w-4 border-t-2 border-dashed border-rose-700 dark:border-rose-400" />
                  Eigenspace <KatexInline tex="E_{\lambda_2}" />
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Interactive Control Deck */}
        <div className="space-y-3.5 lg:col-span-4">
          <div>
            <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-200">
              Spectral Regime Preset
            </p>
            <div className="mt-2 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => applyPreset('symmetric')}
                className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-left text-[12.5px] font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                Symmetric
              </button>
              <button
                type="button"
                onClick={() => applyPreset('distinct')}
                className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-left text-[12.5px] font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                Distinct Real
              </button>
              <button
                type="button"
                onClick={() => applyPreset('shear')}
                className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-left text-[12.5px] font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                Defective Shear
              </button>
              <button
                type="button"
                onClick={() => applyPreset('rotation')}
                className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-left text-[12.5px] font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                Rotation
              </button>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label
                htmlFor="slider-eig-theta"
                className="font-semibold text-slate-700 dark:text-slate-200"
              >
                Probe Angle <KatexInline tex="\theta" />
              </label>
              <span className="font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                {thetaDeg}&deg;
              </span>
            </div>
            <input
              id="slider-eig-theta"
              type="range"
              min="0"
              max="360"
              step="1"
              value={thetaDeg}
              onChange={(e) => setThetaDeg(parseInt(e.target.value, 10))}
              className="mt-1 w-full accent-blue-700 cursor-pointer dark:accent-blue-500"
            />
            {(eigen.v1 || eigen.v2) && (
              <div className="mt-1.5 flex flex-wrap gap-2">
                {eigen.v1 && (
                  <button
                    type="button"
                    onClick={() => snapToVec(eigen.v1)}
                    className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-[12px] font-medium text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                  >
                    Snap to <KatexInline tex="\mathbf{v}_1" />
                  </button>
                )}
                {eigen.v2 && (
                  <button
                    type="button"
                    onClick={() => snapToVec(eigen.v2)}
                    className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-[12px] font-medium text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                  >
                    Snap to <KatexInline tex="\mathbf{v}_2" />
                  </button>
                )}
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <div className="flex items-center justify-between text-[12.5px]">
                <label
                  htmlFor="slider-eig-a11"
                  className="font-semibold text-slate-700 dark:text-slate-200"
                >
                  <KatexInline tex="a_{11}" />
                </label>
                <span className="font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                  {formatMatrixVal(a11)}
                </span>
              </div>
              <input
                id="slider-eig-a11"
                type="range"
                min="-2.0"
                max="2.0"
                step="0.1"
                value={a11}
                onChange={(e) => setA11(parseFloat(e.target.value))}
                className="mt-1 w-full accent-blue-700 cursor-pointer dark:accent-blue-500"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-[12.5px]">
                <label
                  htmlFor="slider-eig-a12"
                  className="font-semibold text-slate-700 dark:text-slate-200"
                >
                  <KatexInline tex="a_{12}" />
                </label>
                <span className="font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                  {formatMatrixVal(a12)}
                </span>
              </div>
              <input
                id="slider-eig-a12"
                type="range"
                min="-2.0"
                max="2.0"
                step="0.1"
                value={a12}
                onChange={(e) => setA12(parseFloat(e.target.value))}
                className="mt-1 w-full accent-blue-700 cursor-pointer dark:accent-blue-500"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-[12.5px]">
                <label
                  htmlFor="slider-eig-a21"
                  className="font-semibold text-slate-700 dark:text-slate-200"
                >
                  <KatexInline tex="a_{21}" />
                </label>
                <span className="font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                  {formatMatrixVal(a21)}
                </span>
              </div>
              <input
                id="slider-eig-a21"
                type="range"
                min="-2.0"
                max="2.0"
                step="0.1"
                value={a21}
                onChange={(e) => setA21(parseFloat(e.target.value))}
                className="mt-1 w-full accent-emerald-700 cursor-pointer dark:accent-emerald-500"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-[12.5px]">
                <label
                  htmlFor="slider-eig-a22"
                  className="font-semibold text-slate-700 dark:text-slate-200"
                >
                  <KatexInline tex="a_{22}" />
                </label>
                <span className="font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                  {formatMatrixVal(a22)}
                </span>
              </div>
              <input
                id="slider-eig-a22"
                type="range"
                min="-2.0"
                max="2.0"
                step="0.1"
                value={a22}
                onChange={(e) => setA22(parseFloat(e.target.value))}
                className="mt-1 w-full accent-emerald-700 cursor-pointer dark:accent-emerald-500"
              />
            </div>
          </div>

          <div className="space-y-2 border-t border-slate-100 pt-3 text-[13px] tabular-nums dark:border-slate-800">
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>
                <KatexInline tex="\operatorname{Tr}(A) = \lambda_1 + \lambda_2" />
              </span>
              <span className="font-semibold text-blue-700 dark:text-blue-400">
                {trace.toFixed(2)}
              </span>
            </div>
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>
                <KatexInline tex="\det(A) = \lambda_1\lambda_2" />
              </span>
              <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                {det.toFixed(2)}
              </span>
            </div>
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>
                Discriminant <KatexInline tex="\Delta" />
              </span>
              <span className="font-semibold text-slate-900 dark:text-slate-100">
                {disc.toFixed(2)}
              </span>
            </div>
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>
                Angle <KatexInline tex="\angle(\mathbf{u}, A\mathbf{u})" />
              </span>
              <span className="font-semibold text-slate-900 dark:text-slate-100">
                {angleBetweenDeg.toFixed(1)}&deg;
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setA11(1.5);
              setA12(0.5);
              setA21(0.5);
              setA22(1.5);
              setThetaDeg(25);
            }}
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-slate-500 hover:text-slate-900 transition-colors cursor-pointer dark:text-slate-400 dark:hover:text-slate-100"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset plot parameters
          </button>
        </div>
      </div>
    </div>
  );
}


export default function Ch03Visuals({ visualId }: { visualId: SectionVisualId }) {
  switch (visualId) {
    case 'matrix-algebra-transforms':
      return <MatrixAlgebraVisual />;
    case 'linear-systems-rref':
      return <LinearSystemsRrefVisual />;
    case 'determinants-inner-products':
      return <DeterminantsInnerProductsVisual />;
    case 'eigenvalues-diagonalization':
      return <EigenDiagonalizationVisual />;
    default:
      return null;
  }
}
