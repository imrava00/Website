import { useMemo, useState } from 'react';
import type { SectionVisualId } from '../../data/mathFoundationSyllabus';
import { KatexInline } from '../KatexInline';
import { LatexInlineText } from '../LatexDocument';

function ComplexAnalyticConformalVisual() {
  const [mapId, setMapId] = useState<'cayley' | 'square' | 'exp'>('cayley');
  const [probeX, setProbeX] = useState(0.6);

  const w = 640;
  const h = 290;
  const panelW = 285;
  const panelH = 240;
  const leftCx = 165;
  const rightCx = 480;
  const cy = 148;
  const scale = 52;

  const evalMap = (x: number, y: number): [number, number] => {
    if (mapId === 'square') {
      return [0.45 * (x * x - y * y), 0.9 * x * y];
    }
    if (mapId === 'exp') {
      const ex = Math.exp(0.75 * x);
      return [ex * Math.cos(1.1 * y), ex * Math.sin(1.1 * y)];
    }
    const denom = x * x + (y + 1) * (y + 1);
    const u = (x * x + y * y - 1) / Math.max(1e-6, denom);
    const v = (-2 * x) / Math.max(1e-6, denom);
    return [u, v];
  };

  const { xLinesLeft, yLinesLeft, xLinesRight, yLinesRight, probeZ, probeW, derivMag } = useMemo(() => {
    const xlL: string[] = [];
    const ylL: string[] = [];
    const xlR: string[] = [];
    const ylR: string[] = [];

    const xVals = mapId === 'cayley' ? [-1.5, -0.75, 0, 0.75, 1.5] : [-1.2, -0.6, 0, 0.6, 1.2];
    const yVals = mapId === 'cayley' ? [0.15, 0.55, 1.0, 1.6, 2.3] : [-1.0, -0.5, 0, 0.5, 1.0];
    const ySpan: [number, number] = mapId === 'cayley' ? [0.05, 2.6] : [-1.35, 1.35];
    const xSpan: [number, number] = [-1.8, 1.8];
    const steps = 64;

    for (const xv of xVals) {
      const pL: string[] = [];
      const pR: string[] = [];
      for (let i = 0; i <= steps; i += 1) {
        const yv = ySpan[0] + ((ySpan[1] - ySpan[0]) * i) / steps;
        const cmd = i === 0 ? 'M' : 'L';
        const lx = leftCx + xv * (scale * 0.78);
        const ly = cy - (mapId === 'cayley' ? (yv - 1.2) : yv) * (scale * 0.85);
        pL.push(`${cmd} ${lx.toFixed(1)} ${ly.toFixed(1)}`);
        const [u, v] = evalMap(xv, yv);
        const rx = rightCx + u * (mapId === 'cayley' ? 88 : scale * 0.85);
        const ry = cy - v * (mapId === 'cayley' ? 88 : scale * 0.85);
        pR.push(`${cmd} ${rx.toFixed(1)} ${ry.toFixed(1)}`);
      }
      xlL.push(pL.join(' '));
      xlR.push(pR.join(' '));
    }

    for (const yv of yVals) {
      const pL: string[] = [];
      const pR: string[] = [];
      for (let i = 0; i <= steps; i += 1) {
        const xv = xSpan[0] + ((xSpan[1] - xSpan[0]) * i) / steps;
        const cmd = i === 0 ? 'M' : 'L';
        const lx = leftCx + xv * (scale * 0.78);
        const ly = cy - (mapId === 'cayley' ? (yv - 1.2) : yv) * (scale * 0.85);
        pL.push(`${cmd} ${lx.toFixed(1)} ${ly.toFixed(1)}`);
        const [u, v] = evalMap(xv, yv);
        const rx = rightCx + u * (mapId === 'cayley' ? 88 : scale * 0.85);
        const ry = cy - v * (mapId === 'cayley' ? 88 : scale * 0.85);
        pR.push(`${cmd} ${rx.toFixed(1)} ${ry.toFixed(1)}`);
      }
      ylL.push(pL.join(' '));
      ylR.push(pR.join(' '));
    }

    const py = mapId === 'cayley' ? 1.0 : 0.65;
    const [pu, pv] = evalMap(probeX, py);
    const pZ: [number, number] = [
      leftCx + probeX * (scale * 0.78),
      cy - (mapId === 'cayley' ? (py - 1.2) : py) * (scale * 0.85),
    ];
    const pW: [number, number] = [
      rightCx + pu * (mapId === 'cayley' ? 88 : scale * 0.85),
      cy - pv * (mapId === 'cayley' ? 88 : scale * 0.85),
    ];

    let mag = 1;
    if (mapId === 'square') mag = 2 * Math.hypot(probeX, py);
    else if (mapId === 'exp') mag = Math.exp(probeX);
    else mag = 2 / (probeX * probeX + (py + 1) * (py + 1));

    return { xLinesLeft: xlL, yLinesLeft: ylL, xLinesRight: xlR, yLinesRight: ylR, probeZ: pZ, probeW: pW, derivMag: mag };
  }, [mapId, probeX]);

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph · Conformal Grid Preservation (<KatexInline tex="z \mapsto w = f(z)" />)
          </p>
          <span className="text-[13px] font-semibold tabular-nums text-slate-700 dark:text-slate-300">
            <KatexInline tex={`|f'(z_0)| = ${derivMag.toFixed(3)}`} />
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[2.75rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={
              mapId === 'cayley'
                ? String.raw`w(z) = \dfrac{z - i}{z + i},\qquad f'(z) = \dfrac{2i}{(z + i)^2} \neq 0\quad (\operatorname{Im} z > 0 \mapsto |w| < 1)`
                : mapId === 'square'
                  ? String.raw`w(z) = z^2 = (x^2 - y^2) + i(2xy),\qquad f'(z) = 2z \quad (\text{conformal away from } z = 0)`
                  : String.raw`w(z) = e^z = e^x(\cos y + i\sin y),\qquad |f'(z)| = e^x > 0\quad (\text{strips} \mapsto \text{sectors})`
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
              aria-label="Conformal mapping transforming an orthogonal grid in the z-plane into an orthogonal curvilinear grid in the w-plane"
              className="h-auto w-full select-none"
            >
              <defs>
                <clipPath id="c15-1-l">
                  <rect x={20} y={24} width={panelW} height={panelH} rx={6} />
                </clipPath>
                <clipPath id="c15-1-r">
                  <rect x={335} y={24} width={panelW} height={panelH} rx={6} />
                </clipPath>
              </defs>
              <rect x={20} y={24} width={panelW} height={panelH} rx={6} fill="none" stroke="var(--diagram-faint)" strokeWidth={1} />
              <rect x={335} y={24} width={panelW} height={panelH} rx={6} fill="none" stroke="var(--diagram-faint)" strokeWidth={1} />
              <g clipPath="url(#c15-1-l)">
                {xLinesLeft.map((d, i) => (
                  <path key={`xl-${i}`} d={d} fill="none" stroke="var(--diagram-blue)" strokeWidth={1.6} opacity={0.75} />
                ))}
                {yLinesLeft.map((d, i) => (
                  <path key={`yl-${i}`} d={d} fill="none" stroke="var(--diagram-emerald)" strokeWidth={1.6} opacity={0.75} />
                ))}
                <circle cx={probeZ[0]} cy={probeZ[1]} r={5} fill="var(--diagram-rose)" />
              </g>
              <g clipPath="url(#c15-1-r)">
                {mapId === 'cayley' && (
                  <circle cx={rightCx} cy={cy} r={88} fill="none" stroke="var(--diagram-amber)" strokeWidth={1.6} strokeDasharray="5 4" />
                )}
                {xLinesRight.map((d, i) => (
                  <path key={`xr-${i}`} d={d} fill="none" stroke="var(--diagram-blue)" strokeWidth={1.6} opacity={0.75} />
                ))}
                {yLinesRight.map((d, i) => (
                  <path key={`yr-${i}`} d={d} fill="none" stroke="var(--diagram-emerald)" strokeWidth={1.6} opacity={0.75} />
                ))}
                <circle cx={probeW[0]} cy={probeW[1]} r={5} fill="var(--diagram-rose)" />
              </g>
              <text x={leftCx - 22} y={18} fill="var(--diagram-muted)" fontSize={11} fontWeight={700}>
                z-plane
              </text>
              <text x={rightCx - 22} y={18} fill="var(--diagram-muted)" fontSize={11} fontWeight={700}>
                w-plane
              </text>
            </svg>
            <p className="mt-2 text-center text-[11.5px] leading-relaxed text-slate-500 dark:text-slate-400">
              Constant-<KatexInline tex="x" /> (blue) and constant-<KatexInline tex="y" /> (emerald) grid lines stay orthogonal at{' '}
              <KatexInline tex="90^\circ" /> under conformal <KatexInline tex="w = f(z)" />; rose dot tracks <KatexInline tex="z_0 \mapsto f(z_0)" />
            </p>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-1 gap-1.5">
            {(
              [
                ['cayley', String.raw`Cayley Disk Map $w = \dfrac{z-i}{z+i}$`],
                ['square', String.raw`Corner Doubler $w = z^2$`],
                ['exp', String.raw`Exponential Strip Map $w = e^z$`],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setMapId(id)}
                className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                  mapId === id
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
              <label htmlFor="c15-1-x" className="font-medium text-slate-700 dark:text-slate-200">
                Probe Real Part <KatexInline tex="x_0" />
              </label>
              <span className="font-semibold tabular-nums">
                <KatexInline tex={`x_0 = ${probeX.toFixed(2)}`} />
              </span>
            </div>
            <input
              id="c15-1-x"
              type="range"
              min={-1.4}
              max={1.4}
              step={0.1}
              value={probeX}
              onChange={(e) => setProbeX(parseFloat(e.target.value))}
              className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function ComplexCauchyContoursVisual() {
  const [centerX, setCenterX] = useState(0.5);
  const [radius, setRadius] = useState(1.2);

  const w = 640;
  const h = 290;
  const cx = w * 0.5;
  const cy = h * 0.5;
  const scale = 68;
  const mapX = (x: number) => cx + x * scale;
  const mapY = (y: number) => cy - y * scale;

  const hasPlus1 = Math.abs(1 - centerX) < radius - 1e-4;
  const hasMinus1 = Math.abs(-1 - centerX) < radius - 1e-4;
  const sumRes = (hasPlus1 ? 0.5 : 0) + (hasMinus1 ? -0.5 : 0);

  const integralTex =
    Math.abs(sumRes) < 1e-6
      ? '0'
      : sumRes > 0
        ? String.raw`+\pi i`
        : String.raw`-\pi i`;

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph · Cauchy Pole Enclosure &amp; Contour Deformation
          </p>
          <span className="text-[13px] font-semibold tabular-nums text-slate-700 dark:text-slate-300">
            <KatexInline tex={`\\oint_\\gamma \\dfrac{dz}{z^2 - 1} = ${integralTex}`} />
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[2.75rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={String.raw`\dfrac{1}{z^2 - 1} = \dfrac{1}{2(z - 1)} - \dfrac{1}{2(z + 1)},\qquad \gamma : |z - (${centerX.toFixed(2)})| = ${radius.toFixed(2)}`}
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
              aria-label="Circular closed contour enclosing zero, one, or both simple poles at z = -1 and z = +1"
              className="h-auto w-full select-none"
            >
              <line x1={30} y1={cy} x2={w - 30} y2={cy} stroke="var(--diagram-faint)" strokeWidth={1.2} />
              <line x1={cx} y1={20} x2={cx} y2={h - 20} stroke="var(--diagram-faint)" strokeWidth={1.2} />
              <circle
                cx={mapX(centerX)}
                cy={cy}
                r={radius * scale}
                fill="rgba(59, 130, 246, 0.12)"
                stroke="var(--diagram-blue)"
                strokeWidth={2.5}
              />
              <circle cx={mapX(-1)} cy={cy} r={6} fill={hasMinus1 ? 'var(--diagram-rose)' : 'var(--diagram-muted)'} />
              <circle cx={mapX(1)} cy={cy} r={6} fill={hasPlus1 ? 'var(--diagram-emerald)' : 'var(--diagram-muted)'} />
              <text x={mapX(-1) - 18} y={cy + 20} fill="var(--diagram-muted)" fontSize={11} fontWeight={700}>
                z = -1
              </text>
              <text x={mapX(1) - 16} y={cy + 20} fill="var(--diagram-muted)" fontSize={11} fontWeight={700}>
                z = +1
              </text>
              <text x={mapX(centerX) - 4} y={cy - radius * scale - 6} fill="var(--diagram-blue)" fontSize={11} fontWeight={700}>
                γ (CCW)
              </text>
            </svg>
            <p className="mt-2 text-center text-[11.5px] leading-relaxed text-slate-500 dark:text-slate-400">
              Enclosed poles:{' '}
              <KatexInline
                tex={
                  hasMinus1 && hasPlus1
                    ? 'z = \\pm 1\\;(\\text{residues } \\mp \\dfrac{1}{2} \\text{ cancel})'
                    : hasPlus1
                      ? 'z = +1\\;(\\text{Res} = +\\dfrac{1}{2})'
                      : hasMinus1
                        ? 'z = -1\\;(\\text{Res} = -\\dfrac{1}{2})'
                        : '\\text{none (Cauchy–Goursat } = 0\\text{)}'
                }
              />
            </p>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label htmlFor="c15-2-cx" className="font-medium text-slate-700 dark:text-slate-200">
                Center <KatexInline tex="x_0" />
              </label>
              <span className="font-semibold tabular-nums">
                <KatexInline tex={`x_0 = ${centerX.toFixed(2)}`} />
              </span>
            </div>
            <input
              id="c15-2-cx"
              type="range"
              min={-1.8}
              max={1.8}
              step={0.1}
              value={centerX}
              onChange={(e) => setCenterX(parseFloat(e.target.value))}
              className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
            />
          </div>
          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label htmlFor="c15-2-r" className="font-medium text-slate-700 dark:text-slate-200">
                Contour Radius <KatexInline tex="R" />
              </label>
              <span className="font-semibold tabular-nums">
                <KatexInline tex={`R = ${radius.toFixed(2)}`} />
              </span>
            </div>
            <input
              id="c15-2-r"
              type="range"
              min={0.4}
              max={2.1}
              step={0.05}
              value={radius}
              onChange={(e) => setRadius(parseFloat(e.target.value))}
              className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function ComplexLaurentResiduesVisual() {
  const [annulus, setAnnulus] = useState<'inner' | 'mid' | 'outer'>('mid');
  const [termsN, setTermsN] = useState(6);

  const w = 640;
  const h = 290;
  const padL = 46;
  const padR = 20;
  const padT = 22;
  const padB = 34;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;
  const xMin = -0.6;
  const xMax = 4.6;
  const yMin = -3.0;
  const yMax = 3.0;
  const mapX = (x: number) => padL + ((x - xMin) / (xMax - xMin)) * plotW;
  const mapY = (y: number) => padT + ((yMax - y) / (yMax - yMin)) * plotH;

  const { exactSeg1, exactSeg2, exactSeg3, approxPath, convStart, convEnd } = useMemo(() => {
    const evalExact = (x: number) => 1 / ((x - 1) * (x - 3));
    const evalLaurent = (x: number): number => {
      if (annulus === 'inner') {
        let s = 0;
        for (let n = 0; n <= termsN; n += 1) {
          s += 0.5 * (1 - 1 / Math.pow(3, n + 1)) * Math.pow(x, n);
        }
        return s;
      }
      if (annulus === 'mid') {
        if (Math.abs(x) < 0.08) return NaN;
        let s = 0;
        for (let n = 1; n <= termsN; n += 1) {
          s -= 0.5 * Math.pow(x, -n);
        }
        for (let n = 0; n <= termsN; n += 1) {
          s -= 0.5 * (Math.pow(x, n) / Math.pow(3, n + 1));
        }
        return s;
      }
      if (Math.abs(x) < 0.25) return NaN;
      let s = 0;
      for (let n = 1; n <= termsN; n += 1) {
        s += 0.5 * (Math.pow(3, n - 1) - 1) * Math.pow(x, -n);
      }
      return s;
    };

    const buildSeg = (a: number, b: number, fn: (x: number) => number) => {
      const pts: string[] = [];
      const steps = 90;
      let started = false;
      for (let i = 0; i <= steps; i += 1) {
        const x = a + ((b - a) * i) / steps;
        const y = fn(x);
        if (!Number.isFinite(y) || Math.abs(y) > 4.2) {
          started = false;
          continue;
        }
        pts.push(`${started ? 'L' : 'M'} ${mapX(x).toFixed(1)} ${mapY(y).toFixed(1)}`);
        started = true;
      }
      return pts.join(' ');
    };

    const cStart = annulus === 'inner' ? -0.6 : annulus === 'mid' ? 1.0 : 3.0;
    const cEnd = annulus === 'inner' ? 1.0 : annulus === 'mid' ? 3.0 : 4.6;

    return {
      exactSeg1: buildSeg(xMin, 0.94, evalExact),
      exactSeg2: buildSeg(1.06, 2.94, evalExact),
      exactSeg3: buildSeg(3.06, xMax, evalExact),
      approxPath: buildSeg(cStart + 0.04, cEnd - 0.04, evalLaurent),
      convStart: mapX(cStart),
      convEnd: mapX(cEnd),
    };
  }, [annulus, termsN]);

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph · Annular Laurent Regions for <KatexInline tex="f(z) = \dfrac{1}{(z-1)(z-3)}" />
          </p>
          <span className="text-[13px] font-semibold tabular-nums text-slate-700 dark:text-slate-300">
            <KatexInline
              tex={
                annulus === 'inner'
                  ? '|z| < 1'
                  : annulus === 'mid'
                    ? '1 < |z| < 3'
                    : '|z| > 3'
              }
            />
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[2.75rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={
              annulus === 'inner'
                ? String.raw`f(z) = \dfrac{1}{2}\sum_{n=0}^{\infty}\left(1 - \dfrac{1}{3^{n+1}}\right)z^n \quad (|z| < 1,\;\text{Taylor})`
                : annulus === 'mid'
                  ? String.raw`f(z) = -\dfrac{1}{2}\sum_{n=1}^{\infty}z^{-n} - \dfrac{1}{2}\sum_{n=0}^{\infty}\dfrac{z^n}{3^{n+1}} \quad (1 < |z| < 3,\;\text{Laurent})`
                  : String.raw`f(z) = \dfrac{1}{2}\sum_{n=1}^{\infty}\left(3^{n-1} - 1\right)z^{-n} \quad (|z| > 3,\;\text{Outer Laurent})`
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
              aria-label="Real-axis slice comparing exact rational function against Laurent partial sums inside three concentric convergence regions"
              className="h-auto w-full select-none"
            >
              <defs>
                <clipPath id="c15-3-clip">
                  <rect x={padL} y={padT} width={plotW} height={plotH} />
                </clipPath>
              </defs>
              <g clipPath="url(#c15-3-clip)">
                <rect x={convStart} y={padT} width={Math.max(0, convEnd - convStart)} height={plotH} fill="rgba(59, 130, 246, 0.08)" />
                <line x1={padL} y1={mapY(0)} x2={w - padR} y2={mapY(0)} stroke="var(--diagram-faint)" strokeWidth={1.2} />
                <line x1={mapX(1)} y1={padT} x2={mapX(1)} y2={h - padB} stroke="var(--diagram-rose)" strokeWidth={1.2} strokeDasharray="4 4" />
                <line x1={mapX(3)} y1={padT} x2={mapX(3)} y2={h - padB} stroke="var(--diagram-rose)" strokeWidth={1.2} strokeDasharray="4 4" />
                <path d={exactSeg1} fill="none" stroke="var(--diagram-muted)" strokeWidth={2} strokeDasharray="5 4" />
                <path d={exactSeg2} fill="none" stroke="var(--diagram-muted)" strokeWidth={2} strokeDasharray="5 4" />
                <path d={exactSeg3} fill="none" stroke="var(--diagram-muted)" strokeWidth={2} strokeDasharray="5 4" />
                <path d={approxPath} fill="none" stroke="var(--diagram-blue)" strokeWidth={2.7} />
              </g>
              <text x={mapX(1) - 12} y={h - 12} fill="var(--diagram-rose)" fontSize={10.5} fontWeight={700}>
                x = 1
              </text>
              <text x={mapX(3) - 12} y={h - 12} fill="var(--diagram-rose)" fontSize={10.5} fontWeight={700}>
                x = 3
              </text>
            </svg>
            <p className="mt-2 text-center text-[11.5px] leading-relaxed text-slate-500 dark:text-slate-400">
              Truncated Laurent sum <KatexInline tex={`S_${termsN}(x)`} /> (blue) converges only inside the shaded annulus between poles{' '}
              <KatexInline tex="z = 1" /> and <KatexInline tex="z = 3" />
            </p>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-1 gap-1.5">
            {(
              [
                ['inner', String.raw`Disk $|z| < 1$ (Taylor)`],
                ['mid', String.raw`Annulus $1 < |z| < 3$ (Two-Sided)`],
                ['outer', String.raw`Exterior $|z| > 3$ ($z^{-n}$ only)`],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setAnnulus(id)}
                className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                  annulus === id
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
              <label htmlFor="c15-3-n" className="font-medium text-slate-700 dark:text-slate-200">
                Series Cutoff <KatexInline tex="N" />
              </label>
              <span className="font-semibold tabular-nums">
                <KatexInline tex={`N = ${termsN}`} />
              </span>
            </div>
            <input
              id="c15-3-n"
              type="range"
              min={1}
              max={14}
              step={1}
              value={termsN}
              onChange={(e) => setTermsN(parseInt(e.target.value, 10))}
              className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function ComplexContourApplicationsVisual() {
  const [mode, setMode] = useState<'jordans-lemma' | 'kramers-kronig'>('jordans-lemma');
  const [freqA, setFreqA] = useState(1.2);
  const [gammaW, setGammaW] = useState(0.45);

  const w = 640;
  const h = 290;
  const cx = w * 0.5;
  const cy = h * 0.5;

  const isUpper = freqA >= 0;
  const integralVal = (Math.PI / gammaW) * Math.exp(-Math.abs(freqA) * gammaW);

  const { dispPath, absPath } = useMemo(() => {
    const padL = 46;
    const padR = 20;
    const padT = 22;
    const padB = 34;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;
    const wMin = 0.0;
    const wMax = 2.2;
    const mapX = (om: number) => padL + ((om - wMin) / (wMax - wMin)) * plotW;
    const mapY = (y: number) => padT + ((2.6 - y) / 5.2) * plotH;

    const dPts: string[] = [];
    const aPts: string[] = [];
    const steps = 180;
    for (let i = 0; i <= steps; i += 1) {
      const om = wMin + ((wMax - wMin) * i) / steps;
      const denom = Math.pow(1 - om * om, 2) + Math.pow(gammaW * om, 2);
      const chiP = (1 - om * om) / Math.max(1e-5, denom);
      const chiPP = (gammaW * om) / Math.max(1e-5, denom);
      const cmd = i === 0 ? 'M' : 'L';
      dPts.push(`${cmd} ${mapX(om).toFixed(1)} ${mapY(Math.max(-2.5, Math.min(2.5, chiP))).toFixed(1)}`);
      aPts.push(`${cmd} ${mapX(om).toFixed(1)} ${mapY(Math.max(-2.5, Math.min(2.5, chiPP))).toFixed(1)}`);
    }
    return { dispPath: dPts.join(' '), absPath: aPts.join(' ') };
  }, [gammaW]);

  const arcR = 96;
  const poleYUpper = cy - 48 * gammaW;
  const poleYLower = cy + 48 * gammaW;

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph · Jordan&apos;s Lemma Closure &amp; Kramers–Kronig Spectra
          </p>
          <span className="text-[13px] font-semibold tabular-nums text-slate-700 dark:text-slate-300">
            {mode === 'jordans-lemma' ? (
              <KatexInline tex={`I = \\dfrac{\\pi}{\\gamma}e^{-|a|\\gamma} = ${integralVal.toFixed(3)}`} />
            ) : (
              <KatexInline tex={`\\text{Linewidth } \\gamma = ${gammaW.toFixed(2)}\\,\\omega_0`} />
            )}
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[2.75rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={
              mode === 'jordans-lemma'
                ? isUpper
                  ? String.raw`a = ${freqA.toFixed(1)} \ge 0:\;\text{Close Upper }\Gamma_R^+\text{ (encloses } +i\gamma\text{)},\quad \int_{-\infty}^{\infty}\dfrac{e^{iax}}{x^2+\gamma^2}\,dx = \dfrac{\pi}{\gamma}e^{-a\gamma}`
                  : String.raw`a = ${freqA.toFixed(1)} < 0:\;\text{Close Lower }\Gamma_R^-\text{ (encloses } -i\gamma\text{)},\quad \int_{-\infty}^{\infty}\dfrac{e^{iax}}{x^2+\gamma^2}\,dx = \dfrac{\pi}{\gamma}e^{-|a|\gamma}`
                : String.raw`\chi(\omega) = \dfrac{\omega_p^2}{\omega_0^2 - \omega^2 - i\gamma\omega} = \chi'(\omega) + i\chi''(\omega),\qquad \text{poles in }\operatorname{Im}\omega < 0`
            }
            className="katex-wrap"
          />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            {mode === 'jordans-lemma' ? (
              <svg
                viewBox={`0 0 ${w} ${h}`}
                role="img"
                aria-label="Jordan's Lemma semicircular contour closing in upper or lower half plane depending on the sign of frequency parameter a"
                className="h-auto w-full select-none"
              >
                <line x1={60} y1={cy} x2={w - 60} y2={cy} stroke="var(--diagram-faint)" strokeWidth={1.3} />
                <line x1={cx} y1={22} x2={cx} y2={h - 22} stroke="var(--diagram-faint)" strokeWidth={1.3} />
                <path
                  d={
                    isUpper
                      ? `M ${cx - arcR} ${cy} L ${cx + arcR} ${cy} A ${arcR} ${arcR} 0 0 0 ${cx - arcR} ${cy} Z`
                      : `M ${cx - arcR} ${cy} L ${cx + arcR} ${cy} A ${arcR} ${arcR} 0 0 1 ${cx - arcR} ${cy} Z`
                  }
                  fill="rgba(59, 130, 246, 0.13)"
                  stroke="var(--diagram-blue)"
                  strokeWidth={2.5}
                />
                <circle cx={cx} cy={poleYUpper} r={5.5} fill={isUpper ? 'var(--diagram-emerald)' : 'var(--diagram-muted)'} />
                <circle cx={cx} cy={poleYLower} r={5.5} fill={!isUpper ? 'var(--diagram-rose)' : 'var(--diagram-muted)'} />
                <text x={cx + 10} y={poleYUpper + 4} fill="var(--diagram-muted)" fontSize={11} fontWeight={700}>
                  +iγ
                </text>
                <text x={cx + 10} y={poleYLower + 4} fill="var(--diagram-muted)" fontSize={11} fontWeight={700}>
                  -iγ
                </text>
              </svg>
            ) : (
              <svg
                viewBox={`0 0 ${w} ${h}`}
                role="img"
                aria-label="Lorentzian optical susceptibility dispersion curve chi-prime and absorption peak chi-double-prime"
                className="h-auto w-full select-none"
              >
                <line x1={46} y1={cy} x2={w - 20} y2={cy} stroke="var(--diagram-faint)" strokeWidth={1.2} />
                <line x1={46 + ((1.0 - 0) / 2.2) * (w - 66)} y1={22} x2={46 + ((1.0 - 0) / 2.2) * (w - 66)} y2={h - 34} stroke="var(--diagram-amber)" strokeWidth={1.2} strokeDasharray="4 4" />
                <path d={dispPath} fill="none" stroke="var(--diagram-blue)" strokeWidth={2.5} />
                <path d={absPath} fill="none" stroke="var(--diagram-rose)" strokeWidth={2.5} />
                <text x={46 + ((1.0 - 0) / 2.2) * (w - 66) + 5} y={36} fill="var(--diagram-amber)" fontSize={10.5} fontWeight={700}>
                  ω = ω₀
                </text>
              </svg>
            )}
            <p className="mt-2 text-center text-[11.5px] leading-relaxed text-slate-500 dark:text-slate-400">
              {mode === 'jordans-lemma' ? (
                <>
                  Sign of <KatexInline tex="a" /> dictates upper (<KatexInline tex="a \ge 0" />) vs lower (<KatexInline tex="a < 0" />) exponential decay
                </>
              ) : (
                <>
                  Dispersion <KatexInline tex="\chi'(\omega)" /> (blue) and absorption <KatexInline tex="\chi''(\omega)" /> (rose) satisfy Kramers–Kronig causality
                </>
              )}
            </p>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-1 gap-1.5">
            <button
              type="button"
              onClick={() => setMode('jordans-lemma')}
              className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                mode === 'jordans-lemma'
                  ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              <LatexInlineText text={String.raw`Jordan's Lemma Contour`} />
            </button>
            <button
              type="button"
              onClick={() => setMode('kramers-kronig')}
              className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                mode === 'kramers-kronig'
                  ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              <LatexInlineText text={String.raw`Kramers–Kronig Spectrum ($\chi', \chi''$)`} />
            </button>
          </div>

          {mode === 'jordans-lemma' && (
            <div>
              <div className="flex items-center justify-between text-[13px]">
                <label htmlFor="c15-4-a" className="font-medium text-slate-700 dark:text-slate-200">
                  Frequency Parameter <KatexInline tex="a" />
                </label>
                <span className="font-semibold tabular-nums">
                  <KatexInline tex={`a = ${freqA.toFixed(1)}`} />
                </span>
              </div>
              <input
                id="c15-4-a"
                type="range"
                min={-2.5}
                max={2.5}
                step={0.1}
                value={freqA}
                onChange={(e) => setFreqA(parseFloat(e.target.value))}
                className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
              />
            </div>
          )}

          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label htmlFor="c15-4-g" className="font-medium text-slate-700 dark:text-slate-200">
                Damping / Pole Width <KatexInline tex="\gamma" />
              </label>
              <span className="font-semibold tabular-nums">
                <KatexInline tex={`\\gamma = ${gammaW.toFixed(2)}`} />
              </span>
            </div>
            <input
              id="c15-4-g"
              type="range"
              min={0.25}
              max={1.3}
              step={0.05}
              value={gammaW}
              onChange={(e) => setGammaW(parseFloat(e.target.value))}
              className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
            />
          </div>
        </div>
      </div>
    </div>
  );
}


export default function Ch15Visuals({ visualId }: { visualId: SectionVisualId }) {
  switch (visualId) {
    case 'complex-analytic-conformal':
      return <ComplexAnalyticConformalVisual />;
    case 'complex-cauchy-contours':
      return <ComplexCauchyContoursVisual />;
    case 'complex-laurent-residues':
      return <ComplexLaurentResiduesVisual />;
    case 'complex-contour-applications':
      return <ComplexContourApplicationsVisual />;
    default:
      return null;
  }
}
