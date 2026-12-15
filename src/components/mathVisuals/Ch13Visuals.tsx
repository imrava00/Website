import { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import type { SectionVisualId } from '../../data/mathFoundationSyllabus';
import { KatexInline } from '../KatexInline';
import { LatexInlineText } from '../LatexDocument';
import { evalHermitePoly, evalLegendreP, evalBesselJ, evalJ0 } from './helpers';

function evalHermiteSeriesQHO(x: number, nu: number, parity: number): number {
  let sum = 0;
  let term = parity === 0 ? 1 : x;
  let k = parity;
  sum += term;
  for (let step = 0; step < 18; step += 1) {
    term *= (2 * (k - nu) * x * x) / ((k + 2) * (k + 1));
    sum += term;
    k += 2;
  }
  return sum * Math.exp(-0.5 * x * x);
}

function SeriesFrobeniusHermiteVisual() {
  const [nLevel, setNLevel] = useState(2);
  const [detune, setDetune] = useState(0);

  const eps = 2 * nLevel + 1 + detune;
  const nu = nLevel + 0.5 * detune;
  const parity = nLevel % 2;
  const isQuantized = Math.abs(detune) < 1e-6;

  const w = 640;
  const h = 290;
  const padL = 48;
  const padR = 20;
  const padT = 22;
  const padB = 34;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;
  const xMin = -3.8;
  const xMax = 3.8;
  const yMin = -1.35;
  const yMax = 1.35;
  const mapX = (x: number) => padL + ((x - xMin) / (xMax - xMin)) * plotW;
  const mapY = (y: number) => padT + ((yMax - y) / (yMax - yMin)) * plotH;

  const { exactPath, detunedPath, turningX } = useMemo(() => {
    const fact = (m: number) => {
      let r = 1;
      for (let i = 2; i <= m; i += 1) r *= i;
      return r;
    };
    const normN = 1 / Math.sqrt(Math.sqrt(Math.PI) * Math.pow(2, nLevel) * fact(nLevel));
    const scaleDetuned = evalHermiteSeriesQHO(0.25, nu, parity);
    const exactAt025 = normN * evalHermitePoly(nLevel, 0.25) * Math.exp(-0.5 * 0.25 * 0.25);
    const matchFactor = Math.abs(scaleDetuned) > 1e-6 ? exactAt025 / scaleDetuned : normN;

    const ex: string[] = [];
    const dt: string[] = [];
    const steps = 160;
    for (let i = 0; i <= steps; i += 1) {
      const x = xMin + ((xMax - xMin) * i) / steps;
      const psiExact = normN * evalHermitePoly(nLevel, x) * Math.exp(-0.5 * x * x);
      const psiTrial = matchFactor * evalHermiteSeriesQHO(x, nu, parity);
      ex.push(`${i === 0 ? 'M' : 'L'} ${mapX(x).toFixed(1)} ${mapY(psiExact).toFixed(1)}`);
      const clamped = Math.max(-2.6, Math.min(2.6, psiTrial));
      dt.push(`${i === 0 ? 'M' : 'L'} ${mapX(x).toFixed(1)} ${mapY(clamped).toFixed(1)}`);
    }
    return {
      exactPath: ex.join(' '),
      detunedPath: dt.join(' '),
      turningX: Math.sqrt(Math.max(0.1, eps)),
    };
  }, [nLevel, nu, parity, eps]);

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph · Hermite Truncation &amp; QHO Quantization
          </p>
          <span
            className={`text-[13px] font-semibold tabular-nums ${
              isQuantized
                ? 'text-emerald-700 dark:text-emerald-400'
                : 'text-rose-700 dark:text-rose-400'
            }`}
          >
            {isQuantized ? (
              <>
                Quantized (<KatexInline tex={`\\nu = ${nLevel} \\in \\mathbb{Z}_{\\ge 0}`} />) · Finite Norm
              </>
            ) : (
              <>
                Non-Integer <KatexInline tex={`\\nu = ${nu.toFixed(2)}`} /> · Tail Diverges (<KatexInline tex="e^{+x^2/2}" />)
              </>
            )}
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[2.75rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={String.raw`\varepsilon = ${eps.toFixed(2)}, \quad \nu = \dfrac{\varepsilon - 1}{2} = ${nu.toFixed(2)}, \quad a_{k+2} = \dfrac{2(k - \nu)}{(k+2)(k+1)}a_k`}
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
              aria-label="Quantum harmonic oscillator Hermite eigenstate versus detuned non-terminating power series showing Gaussian tail divergence"
              className="h-auto w-full select-none"
            >
              <defs>
                <clipPath id="ser1-clip">
                  <rect x={padL} y={padT} width={plotW} height={plotH} />
                </clipPath>
              </defs>
              <line x1={padL} y1={mapY(0)} x2={w - padR} y2={mapY(0)} stroke="var(--diagram-faint)" strokeWidth={1.2} />
              <line x1={mapX(0)} y1={padT} x2={mapX(0)} y2={h - padB} stroke="var(--diagram-faint)" strokeWidth={1.2} />
              <g clipPath="url(#ser1-clip)">
                <line x1={mapX(-turningX)} y1={padT} x2={mapX(-turningX)} y2={h - padB} stroke="var(--diagram-amber)" strokeWidth={1.2} strokeDasharray="4 4" />
                <line x1={mapX(turningX)} y1={padT} x2={mapX(turningX)} y2={h - padB} stroke="var(--diagram-amber)" strokeWidth={1.2} strokeDasharray="4 4" />
                <path d={exactPath} fill="none" stroke="var(--diagram-blue)" strokeWidth={2.5} />
                {!isQuantized && (
                  <path d={detunedPath} fill="none" stroke="var(--diagram-rose)" strokeWidth={2.3} strokeDasharray="6 4" />
                )}
              </g>
              <text x={mapX(turningX) + 5} y={padT + 14} fill="var(--diagram-amber)" fontSize={10.5} fontWeight={700}>
                Turning pts ±√ε
              </text>
            </svg>
            <p className="mt-2 text-center text-[11.5px] leading-relaxed text-slate-500 dark:text-slate-400">
              Quantized <KatexInline tex={`\\psi_${nLevel}(x)`} /> (blue) decays to <KatexInline tex="0" />; detuning{' '}
              <KatexInline tex="\Delta\varepsilon \neq 0" /> prevents truncation so the series explodes in the tails (dashed rose)
            </p>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div>
            <p className="mb-1.5 text-[12px] font-semibold text-slate-700 dark:text-slate-200">
              Vibrational Level <KatexInline tex="n" />
            </p>
            <div className="grid grid-cols-5 gap-1.5">
              {[0, 1, 2, 3, 4].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setNLevel(n)}
                  className={`rounded-lg border px-2 py-1.5 text-center text-xs font-semibold transition-colors cursor-pointer ${
                    nLevel === n
                      ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                  }`}
                >
                  <KatexInline tex={`n=${n}`} />
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label htmlFor="ser1-detune" className="font-medium text-slate-700 dark:text-slate-200">
                Energy Detuning <KatexInline tex="\Delta\varepsilon" />
              </label>
              <span className="font-semibold tabular-nums">
                {detune >= 0 ? '+' : ''}
                {detune.toFixed(2)}
              </span>
            </div>
            <input
              id="ser1-detune"
              type="range"
              min={-0.36}
              max={0.36}
              step={0.02}
              value={detune}
              onChange={(e) => setDetune(parseFloat(e.target.value))}
              className="mt-1.5 w-full accent-rose-600 cursor-pointer dark:accent-rose-400"
            />
            <button
              type="button"
              onClick={() => setDetune(0)}
              className="mt-2 inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-[12px] font-medium text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Snap to Quantized <KatexInline tex={`\\varepsilon = ${2 * nLevel + 1}`} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

type FrobeniusCaseMode = 'case1' | 'case2' | 'case3-centrifugal';

function evalY0Approx(x: number): number {
  let h = 0;
  let term = 1;
  let sumH = 0;
  for (let m = 1; m <= 14; m += 1) {
    h += 1 / m;
    term *= (-x * x) / (4 * m * m);
    sumH += term * h;
  }
  const j0 = evalJ0(x);
  return (2 / Math.PI) * ((Math.log(0.5 * x) + 0.5772156649) * j0 - sumH);
}

function SeriesFrobeniusIndicialVisual() {
  const [caseMode, setCaseMode] = useState<FrobeniusCaseMode>('case1');
  const [lQuantum, setLQuantum] = useState(1);

  const w = 640;
  const h = 290;
  const padL = 48;
  const padR = 20;
  const padT = 22;
  const padB = 34;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;
  const xMin = 0.04;
  const xMax = 2.6;
  const yMin = -2.2;
  const yMax = 3.2;
  const mapX = (x: number) => padL + ((x - xMin) / (xMax - xMin)) * plotW;
  const mapY = (y: number) => padT + ((yMax - y) / (yMax - yMin)) * plotH;

  const { y1Path, y2Path, eqTex, noteTex } = useMemo(() => {
    const p1: string[] = [];
    const p2: string[] = [];
    const steps = 140;
    for (let i = 0; i <= steps; i += 1) {
      const x = xMin + ((xMax - xMin) * i) / steps;
      let v1 = 0;
      let v2 = 0;
      if (caseMode === 'case1') {
        v1 = Math.sqrt(x) * (1 + x / 6 - (x * x) / 120 + Math.pow(x, 3) / 5040);
        v2 = 1 + x;
      } else if (caseMode === 'case2') {
        v1 = evalJ0(x * 2);
        v2 = evalY0Approx(x * 2);
      } else {
        v1 = Math.pow(x * 0.7, lQuantum);
        v2 = 0.35 * Math.pow(x, -lQuantum - 1);
      }
      const c1 = Math.max(yMin - 0.3, Math.min(yMax + 0.3, v1));
      const c2 = Math.max(yMin - 0.3, Math.min(yMax + 0.3, v2));
      p1.push(`${i === 0 ? 'M' : 'L'} ${mapX(x).toFixed(1)} ${mapY(c1).toFixed(1)}`);
      p2.push(`${i === 0 ? 'M' : 'L'} ${mapX(x).toFixed(1)} ${mapY(c2).toFixed(1)}`);
    }

    if (caseMode === 'case1') {
      return {
        y1Path: p1.join(' '),
        y2Path: p2.join(' '),
        eqTex: String.raw`r\left(r - \dfrac{1}{2}\right) = 0 \implies r_1 = \dfrac{1}{2},\;\; r_2 = 0 \quad (r_1 - r_2 \notin \mathbb{Z})`,
        noteTex: String.raw`\text{Both } y_1 \sim x^{1/2} \text{ (blue) and } y_2 = 1 + x \text{ (rose) are log-free}`,
      };
    }
    if (caseMode === 'case2') {
      return {
        y1Path: p1.join(' '),
        y2Path: p2.join(' '),
        eqTex: String.raw`r^2 = 0 \implies r_1 = r_2 = 0 \quad \Longrightarrow \quad Y_0(x) \sim \dfrac{2}{\pi}J_0(x)\ln x`,
        noteTex: String.raw`\text{Repeated root forces logarithmic singularity in } Y_0 \text{ (rose) at } x \to 0^+`,
      };
    }
    return {
      y1Path: p1.join(' '),
      y2Path: p2.join(' '),
      eqTex: String.raw`(r - ${lQuantum})(r + ${lQuantum + 1}) = 0 \implies r_1 = ${lQuantum},\;\; r_2 = -${lQuantum + 1}`,
      noteTex: String.raw`\text{Nucleus regularity discards } r^{-${lQuantum + 1}} \text{ (rose) and selects } R \sim r^{${lQuantum}}`,
    };
  }, [caseMode, lQuantum]);

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph · Frobenius Indicial Branches (<KatexInline tex="r_1 \ge r_2" />)
          </p>
          <span className="text-[13px] font-semibold text-emerald-700 dark:text-emerald-400">
            <KatexInline tex="y_1(x)" /> Regular · <KatexInline tex="y_2(x)" /> Second Branch
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[2.75rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline tex={eqTex} className="katex-wrap" />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            <svg
              viewBox={`0 0 ${w} ${h}`}
              role="img"
              aria-label="Frobenius regular versus second singular or logarithmic branch behavior near the regular singular point at zero"
              className="h-auto w-full select-none"
            >
              <defs>
                <clipPath id="ser2-clip">
                  <rect x={padL} y={padT} width={plotW} height={plotH} />
                </clipPath>
              </defs>
              <line x1={padL} y1={mapY(0)} x2={w - padR} y2={mapY(0)} stroke="var(--diagram-faint)" strokeWidth={1.2} />
              <line x1={padL} y1={padT} x2={padL} y2={h - padB} stroke="var(--diagram-faint)" strokeWidth={1.2} />
              <g clipPath="url(#ser2-clip)">
                <path d={y1Path} fill="none" stroke="var(--diagram-blue)" strokeWidth={2.6} />
                <path d={y2Path} fill="none" stroke="var(--diagram-rose)" strokeWidth={2.3} strokeDasharray={caseMode === 'case1' ? undefined : '6 4'} />
              </g>
              <text x={padL + 8} y={h - 10} fill="var(--diagram-muted)" fontSize={11}>
                x = 0 (singular point)
              </text>
            </svg>
            <p className="mt-2 text-center text-[11.5px] leading-relaxed text-slate-500 dark:text-slate-400">
              <KatexInline tex={noteTex} />
            </p>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-1 gap-1.5">
            {(
              [
                ['case1', String.raw`Case I: $r_1 - r_2 = \dfrac{1}{2} \notin \mathbb{Z}$`],
                ['case2', String.raw`Case II: $r_1 = r_2 = 0$ ($J_0$ vs $Y_0$)`],
                ['case3-centrifugal', String.raw`Case III: 3D Centrifugal ($\ell, -\ell - 1$)`],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setCaseMode(id)}
                className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                  caseMode === id
                    ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                }`}
              >
                <LatexInlineText text={label} />
              </button>
            ))}
          </div>

          {caseMode === 'case3-centrifugal' && (
            <div>
              <div className="flex items-center justify-between text-[13px]">
                <label htmlFor="ser2-l" className="font-medium text-slate-700 dark:text-slate-200">
                  Angular Momentum <KatexInline tex="\ell" />
                </label>
                <span className="font-semibold tabular-nums">
                  <KatexInline tex={`\\ell = ${lQuantum}`} />
                </span>
              </div>
              <input
                id="ser2-l"
                type="range"
                min={0}
                max={3}
                step={1}
                value={lQuantum}
                onChange={(e) => setLQuantum(parseInt(e.target.value, 10))}
                className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

type LegendreViewMode = 'legendre-poly' | 'spherical-harmonic';


function evalRealYlmTheta(l: number, mAbs: number, theta: number): number {
  const c = Math.cos(theta);
  const s = Math.sin(theta);
  if (l === 0) return Math.sqrt(1 / (4 * Math.PI));
  if (l === 1) {
    return mAbs === 0 ? Math.sqrt(3 / (4 * Math.PI)) * c : -Math.sqrt(3 / (8 * Math.PI)) * s;
  }
  if (l === 2) {
    if (mAbs === 0) return Math.sqrt(5 / (16 * Math.PI)) * (3 * c * c - 1);
    if (mAbs === 1) return -Math.sqrt(15 / (8 * Math.PI)) * s * c;
    return Math.sqrt(15 / (32 * Math.PI)) * s * s;
  }
  if (mAbs === 0) return Math.sqrt(7 / (16 * Math.PI)) * (5 * c * c * c - 3 * c);
  if (mAbs === 1) return -Math.sqrt(21 / (64 * Math.PI)) * s * (5 * c * c - 1);
  if (mAbs === 2) return Math.sqrt(105 / (32 * Math.PI)) * s * s * c;
  return -Math.sqrt(35 / (64 * Math.PI)) * s * s * s;
}

function SeriesLegendreHarmonicsVisual() {
  const [viewMode, setViewMode] = useState<LegendreViewMode>('spherical-harmonic');
  const [lDeg, setLDeg] = useState(2);
  const [mAbs, setMAbs] = useState(0);

  const safeM = Math.min(mAbs, lDeg);
  const w = 640;
  const h = 290;

  const polyPaths = useMemo(() => {
    const padL = 48;
    const padR = 20;
    const padT = 22;
    const padB = 34;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;
    const mapX = (x: number) => padL + ((x + 1) / 2) * plotW;
    const mapY = (y: number) => padT + ((1.22 - y) / 2.44) * plotH;
    const pts: string[] = [];
    for (let i = 0; i <= 140; i += 1) {
      const x = -1 + (2 * i) / 140;
      const y = evalLegendreP(lDeg, x);
      pts.push(`${i === 0 ? 'M' : 'L'} ${mapX(x).toFixed(1)} ${mapY(y).toFixed(1)}`);
    }
    return { path: pts.join(' '), mapX, mapY };
  }, [lDeg]);

  const polarLobes = useMemo(() => {
    const cx = 320;
    const cy = 146;
    let maxVal = 0.05;
    const samples = 240;
    const raw: Array<{ theta: number; val: number }> = [];
    for (let i = 0; i <= samples; i += 1) {
      const th = (2 * Math.PI * i) / samples;
      const v = evalRealYlmTheta(lDeg, safeM, th);
      raw.push({ theta: th, val: v });
      maxVal = Math.max(maxVal, Math.abs(v));
    }
    const scale = 112 / maxVal;
    const posPts: string[] = [];
    const negPts: string[] = [];
    for (let i = 0; i <= samples; i += 1) {
      const { theta, val } = raw[i];
      const rPos = val >= 0 ? val * scale : 0;
      const rNeg = val < 0 ? -val * scale : 0;
      const xP = cx + rPos * Math.sin(theta);
      const yP = cy - rPos * Math.cos(theta);
      const xN = cx + rNeg * Math.sin(theta);
      const yN = cy - rNeg * Math.cos(theta);
      posPts.push(`${i === 0 ? 'M' : 'L'} ${xP.toFixed(1)} ${yP.toFixed(1)}`);
      negPts.push(`${i === 0 ? 'M' : 'L'} ${xN.toFixed(1)} ${yN.toFixed(1)}`);
    }
    return { posPath: posPts.join(' ') + ' Z', negPath: negPts.join(' ') + ' Z', cx, cy };
  }, [lDeg, safeM]);

  const polyTexMap: Record<number, string> = {
    0: 'P_0(x) = 1',
    1: 'P_1(x) = x',
    2: String.raw`P_2(x) = \dfrac{1}{2}(3x^2 - 1)`,
    3: String.raw`P_3(x) = \dfrac{1}{2}(5x^3 - 3x)`,
    4: String.raw`P_4(x) = \dfrac{1}{8}(35x^4 - 30x^2 + 3)`,
  };

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph ·{' '}
            {viewMode === 'legendre-poly' ? (
              <>
                Legendre Polynomials <KatexInline tex="P_\ell(x)" />
              </>
            ) : (
              <>
                Spherical Harmonic Polar Lobe <KatexInline tex={`Y_{${lDeg}}^{\\pm ${safeM}}(\\theta, 0)`} />
              </>
            )}
          </p>
          <span className="text-[13px] font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
            <KatexInline tex={`\\hat{L}^2 = ${lDeg * (lDeg + 1)}\\hbar^2`} /> ·{' '}
            <KatexInline tex={`\\ell - |m| = ${lDeg - safeM}`} /> polar nodes
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[2.75rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={
              viewMode === 'legendre-poly'
                ? `${polyTexMap[lDeg]}, \\qquad \\int_{-1}^{1} \\bigl[P_${lDeg}(x)\\bigr]^2 dx = \\dfrac{2}{${2 * lDeg + 1}}`
                : String.raw`Y_${lDeg}^{${safeM}}(\theta,\phi) \propto P_${lDeg}^{${safeM}}(\cos\theta)\,e^{i(${safeM})\phi}, \qquad \text{orbital type: } ${['s', 'p', 'd', 'f'][lDeg] ?? 'g'}`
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
              aria-label="Legendre polynomials on minus one to one or spherical harmonic angular cross section lobes"
              className="h-auto w-full select-none"
            >
              {viewMode === 'legendre-poly' ? (
                <>
                  <line x1={48} y1={polyPaths.mapY(0)} x2={w - 20} y2={polyPaths.mapY(0)} stroke="var(--diagram-faint)" strokeWidth={1.2} />
                  <line x1={polyPaths.mapX(0)} y1={22} x2={polyPaths.mapX(0)} y2={h - 34} stroke="var(--diagram-faint)" strokeWidth={1.2} />
                  <path d={polyPaths.path} fill="none" stroke="var(--diagram-blue)" strokeWidth={2.6} />
                  <circle cx={polyPaths.mapX(1)} cy={polyPaths.mapY(1)} r={4.5} fill="var(--diagram-emerald)" />
                  <circle cx={polyPaths.mapX(-1)} cy={polyPaths.mapY(lDeg % 2 === 0 ? 1 : -1)} r={4.5} fill="var(--diagram-emerald)" />
                </>
              ) : (
                <>
                  <line x1={80} y1={polarLobes.cy} x2={560} y2={polarLobes.cy} stroke="var(--diagram-faint)" strokeWidth={1.1} />
                  <line x1={polarLobes.cx} y1={18} x2={polarLobes.cx} y2={h - 18} stroke="var(--diagram-faint)" strokeWidth={1.1} />
                  <path d={polarLobes.posPath} fill="var(--diagram-blue)" fillOpacity={0.22} stroke="var(--diagram-blue)" strokeWidth={2.4} />
                  <path d={polarLobes.negPath} fill="var(--diagram-rose)" fillOpacity={0.22} stroke="var(--diagram-rose)" strokeWidth={2.4} />
                  <text x={polarLobes.cx + 8} y={26} fill="var(--diagram-muted)" fontSize={11} fontWeight={600}>
                    +z (θ = 0)
                  </text>
                  <text x={515} y={polarLobes.cy - 8} fill="var(--diagram-muted)" fontSize={11} fontWeight={600}>
                    eq (θ = π/2)
                  </text>
                </>
              )}
            </svg>
            <p className="mt-2 text-center text-[11.5px] leading-relaxed text-slate-500 dark:text-slate-400">
              {viewMode === 'legendre-poly' ? (
                <>
                  Every <KatexInline tex="P_\ell(x)" /> is regular at the poles with <KatexInline tex="P_\ell(1) = 1" /> and{' '}
                  <KatexInline tex="P_\ell(-1) = (-1)^\ell" />
                </>
              ) : (
                <>
                  Polar magnitude slice <KatexInline tex="|Y_\ell^m(\theta,0)|" />: positive phase (blue) vs negative phase (rose)
                </>
              )}
            </p>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-1 gap-1.5">
            <button
              type="button"
              onClick={() => {
                setViewMode('spherical-harmonic');
                if (lDeg > 3) setLDeg(3);
              }}
              className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                viewMode === 'spherical-harmonic'
                  ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              Spherical Harmonics <KatexInline tex="Y_\ell^m(\theta,\phi)" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode('legendre-poly')}
              className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                viewMode === 'legendre-poly'
                  ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              Legendre Polynomials <KatexInline tex="P_\ell(x)" />
            </button>
          </div>

          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label htmlFor="ser3-l" className="font-medium text-slate-700 dark:text-slate-200">
                Degree / Angular <KatexInline tex="\ell" />
              </label>
              <span className="font-semibold tabular-nums">
                <KatexInline tex={`\\ell = ${lDeg}`} />
              </span>
            </div>
            <input
              id="ser3-l"
              type="range"
              min={0}
              max={viewMode === 'legendre-poly' ? 4 : 3}
              step={1}
              value={lDeg}
              onChange={(e) => {
                const nextL = parseInt(e.target.value, 10);
                setLDeg(nextL);
                if (mAbs > nextL) setMAbs(nextL);
              }}
              className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
            />
          </div>

          {viewMode === 'spherical-harmonic' && (
            <div>
              <div className="flex items-center justify-between text-[13px]">
                <label htmlFor="ser3-m" className="font-medium text-slate-700 dark:text-slate-200">
                  Magnetic <KatexInline tex="|m|" />
                </label>
                <span className="font-semibold tabular-nums">
                  <KatexInline tex={`|m| = ${safeM}`} />
                </span>
              </div>
              <input
                id="ser3-m"
                type="range"
                min={0}
                max={lDeg}
                step={1}
                value={safeM}
                disabled={lDeg === 0}
                onChange={(e) => setMAbs(parseInt(e.target.value, 10))}
                className="mt-1.5 w-full accent-emerald-700 cursor-pointer disabled:opacity-40 dark:accent-emerald-400"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

type LaguerreBesselMode = 'hydrogen-radial' | 'bessel';

function evalAssocLaguerre(q: number, k: number, x: number): number {
  const fact = (m: number) => {
    let r = 1;
    for (let i = 2; i <= m; i += 1) r *= i;
    return r;
  };
  let sum = 0;
  for (let m = 0; m <= q; m += 1) {
    const binom = fact(q + k) / (fact(q - m) * fact(k + m));
    sum += (Math.pow(-1, m) * binom * Math.pow(x, m)) / fact(m);
  }
  return sum;
}


function evalBesselY(nu: number, x: number): number {
  if (Math.abs(nu - Math.round(nu)) < 1e-4) {
    const eps = 1e-3;
    const mu = nu + eps;
    return (evalBesselJ(mu, x) * Math.cos(mu * Math.PI) - evalBesselJ(-mu, x)) / Math.sin(mu * Math.PI);
  }
  return (evalBesselJ(nu, x) * Math.cos(nu * Math.PI) - evalBesselJ(-nu, x)) / Math.sin(nu * Math.PI);
}

function SeriesLaguerreBesselVisual() {
  const [mode, setMode] = useState<LaguerreBesselMode>('hydrogen-radial');
  const [orbital, setOrbital] = useState<'1s' | '2s' | '2p' | '3s' | '3p' | '3d'>('3s');
  const [showProb, setShowProb] = useState(true);
  const [besselNu, setBesselNu] = useState<0 | 0.5 | 1 | 2>(0);

  const orbMap: Record<typeof orbital, { n: number; l: number }> = {
    '1s': { n: 1, l: 0 },
    '2s': { n: 2, l: 0 },
    '2p': { n: 2, l: 1 },
    '3s': { n: 3, l: 0 },
    '3p': { n: 3, l: 1 },
    '3d': { n: 3, l: 2 },
  };
  const { n, l } = orbMap[orbital];
  const radialNodes = n - l - 1;
  const meanR = 0.5 * (3 * n * n - l * (l + 1));

  const w = 640;
  const h = 290;
  const padL = 48;
  const padR = 20;
  const padT = 22;
  const padB = 34;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const hydroPaths = useMemo(() => {
    const rMax = n === 1 ? 6 : n === 2 ? 14 : 24;
    const fact = (m: number) => {
      let r = 1;
      for (let i = 2; i <= m; i += 1) r *= i;
      return r;
    };
    const q = n - l - 1;
    const k = 2 * l + 1;
    const pre = Math.sqrt((Math.pow(2 / n, 3) * fact(q)) / (2 * n * fact(n + l)));
    const samples = 160;
    const vals: number[] = [];
    let maxAbs = 0.05;
    for (let i = 0; i <= samples; i += 1) {
      const r = (rMax * i) / samples;
      const rho = (2 * r) / n;
      const Rnl = pre * Math.pow(rho, l) * Math.exp(-0.5 * rho) * evalAssocLaguerre(q, k, rho);
      const y = showProb ? r * r * Rnl * Rnl : Rnl;
      vals.push(y);
      maxAbs = Math.max(maxAbs, Math.abs(y));
    }
    const yMin = showProb ? -0.06 * maxAbs : -1.1 * maxAbs;
    const yMax = 1.15 * maxAbs;
    const mapX = (r: number) => padL + (r / rMax) * plotW;
    const mapY = (y: number) => padT + ((yMax - y) / (yMax - yMin)) * plotH;
    const pts: string[] = [];
    for (let i = 0; i <= samples; i += 1) {
      const r = (rMax * i) / samples;
      pts.push(`${i === 0 ? 'M' : 'L'} ${mapX(r).toFixed(1)} ${mapY(vals[i]).toFixed(1)}`);
    }
    return { path: pts.join(' '), mapX, mapY, rMax };
  }, [n, l, showProb, plotW, plotH]);

  const besselPaths = useMemo(() => {
    const xMax = 11.5;
    const mapX = (x: number) => padL + (x / xMax) * plotW;
    const mapY = (y: number) => padT + ((1.2 - y) / 2.4) * plotH;
    const jPts: string[] = [];
    const yPts: string[] = [];
    for (let i = 0; i <= 160; i += 1) {
      const x = 0.08 + ((xMax - 0.08) * i) / 160;
      const jv = evalBesselJ(besselNu, x);
      const yv = Math.max(-1.4, Math.min(1.4, evalBesselY(besselNu, x)));
      jPts.push(`${i === 0 ? 'M' : 'L'} ${mapX(x).toFixed(1)} ${mapY(jv).toFixed(1)}`);
      yPts.push(`${i === 0 ? 'M' : 'L'} ${mapX(x).toFixed(1)} ${mapY(yv).toFixed(1)}`);
    }
    return { jPath: jPts.join(' '), yPath: yPts.join(' '), mapX, mapY };
  }, [besselNu, plotW, plotH]);

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph ·{' '}
            {mode === 'hydrogen-radial' ? (
              <>
                Hydrogenic Laguerre Orbital <KatexInline tex={orbital} />
              </>
            ) : (
              <>
                Cylindrical Bessel Functions <KatexInline tex={`J_{${besselNu}}(x),\\; Y_{${besselNu}}(x)`} />
              </>
            )}
          </p>
          <span className="text-[13px] font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
            {mode === 'hydrogen-radial' ? (
              <>
                <KatexInline tex={`n - \\ell - 1 = ${radialNodes}`} /> radial nodes ·{' '}
                <KatexInline tex={`\\langle r \\rangle = ${meanR.toFixed(1)}\\,a_0`} />
              </>
            ) : (
              <>
                Regular <KatexInline tex="J_\nu(x)" /> vs Singular <KatexInline tex="Y_\nu(x)" />
              </>
            )}
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[2.75rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={
              mode === 'hydrogen-radial'
                ? String.raw`R_{${n}${l}}(r) \propto \rho^{${l}} e^{-\rho/2} L_{${radialNodes}}^{${2 * l + 1}}(\rho), \qquad \rho = \dfrac{2r}{${n}a_0}`
                : String.raw`x^2 y'' + x y' + \bigl(x^2 - (${besselNu})^2\bigr)y = 0`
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
              aria-label="Hydrogen radial Laguerre wavefunctions and probability densities or Bessel functions J and Y"
              className="h-auto w-full select-none"
            >
              <defs>
                <clipPath id="ser4-clip">
                  <rect x={padL} y={padT} width={plotW} height={plotH} />
                </clipPath>
              </defs>
              {mode === 'hydrogen-radial' ? (
                <>
                  <line x1={padL} y1={hydroPaths.mapY(0)} x2={w - padR} y2={hydroPaths.mapY(0)} stroke="var(--diagram-faint)" strokeWidth={1.2} />
                  <line x1={padL} y1={padT} x2={padL} y2={h - padB} stroke="var(--diagram-faint)" strokeWidth={1.2} />
                  <g clipPath="url(#ser4-clip)">
                    <line x1={hydroPaths.mapX(meanR)} y1={padT} x2={hydroPaths.mapX(meanR)} y2={hydroPaths.mapY(0)} stroke="var(--diagram-amber)" strokeWidth={1.4} strokeDasharray="4 4" />
                    <path d={hydroPaths.path} fill="none" stroke="var(--diagram-blue)" strokeWidth={2.5} />
                  </g>
                  <text x={hydroPaths.mapX(meanR) + 5} y={padT + 15} fill="var(--diagram-amber)" fontSize={11} fontWeight={700}>
                    ⟨r⟩ = {meanR.toFixed(1)} a₀
                  </text>
                </>
              ) : (
                <>
                  <line x1={padL} y1={besselPaths.mapY(0)} x2={w - padR} y2={besselPaths.mapY(0)} stroke="var(--diagram-faint)" strokeWidth={1.2} />
                  <line x1={padL} y1={padT} x2={padL} y2={h - padB} stroke="var(--diagram-faint)" strokeWidth={1.2} />
                  <g clipPath="url(#ser4-clip)">
                    <path d={besselPaths.jPath} fill="none" stroke="var(--diagram-blue)" strokeWidth={2.5} />
                    <path d={besselPaths.yPath} fill="none" stroke="var(--diagram-rose)" strokeWidth={2.2} strokeDasharray="6 4" />
                  </g>
                </>
              )}
            </svg>
            <p className="mt-2 text-center text-[11.5px] leading-relaxed text-slate-500 dark:text-slate-400">
              {mode === 'hydrogen-radial' ? (
                <>
                  {showProb ? <KatexInline tex="r^2 |R_{n\ell}(r)|^2" /> : <KatexInline tex="R_{n\ell}(r)" />} vs{' '}
                  <KatexInline tex="r/a_0" /> with <KatexInline tex={`${radialNodes}`} /> finite radial node(s)
                </>
              ) : (
                <>
                  Regular <KatexInline tex={`J_{${besselNu}}(x)`} /> (blue) vs singular Neumann{' '}
                  <KatexInline tex={`Y_{${besselNu}}(x)`} /> (dashed rose) on <KatexInline tex="(0, 11.5]" />
                </>
              )}
            </p>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-1 gap-1.5">
            <button
              type="button"
              onClick={() => setMode('hydrogen-radial')}
              className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                mode === 'hydrogen-radial'
                  ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              Hydrogenic Radial Orbitals <KatexInline tex="R_{n\ell}(r)" />
            </button>
            <button
              type="button"
              onClick={() => setMode('bessel')}
              className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                mode === 'bessel'
                  ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              Bessel Functions <KatexInline tex="J_\nu(x), Y_\nu(x)" />
            </button>
          </div>

          {mode === 'hydrogen-radial' ? (
            <div className="space-y-3">
              <div className="grid grid-cols-3 gap-1.5">
                {(['1s', '2s', '2p', '3s', '3p', '3d'] as const).map((orb) => (
                  <button
                    key={orb}
                    type="button"
                    onClick={() => setOrbital(orb)}
                    className={`rounded-lg border px-2 py-1.5 text-center text-xs font-semibold transition-colors cursor-pointer ${
                      orbital === orb
                        ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                    }`}
                  >
                    <KatexInline tex={orb} />
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setShowProb((p) => !p)}
                className="w-full rounded-md border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                Plot: {showProb ? <KatexInline tex="r^2 |R_{n\ell}(r)|^2" /> : <KatexInline tex="R_{n\ell}(r)" />} (click to toggle)
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-1.5">
              {([0, 0.5, 1, 2] as const).map((nu) => (
                <button
                  key={nu}
                  type="button"
                  onClick={() => setBesselNu(nu)}
                  className={`rounded-lg border px-3 py-2 text-center text-xs font-semibold transition-colors cursor-pointer ${
                    besselNu === nu
                      ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                  }`}
                >
                  <KatexInline tex={`\\nu = ${nu === 0.5 ? '\\dfrac{1}{2}' : nu}`} />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

type SLBasisMode = 'legendre-sgn' | 'legendre-abs' | 'hermite-abs';

function SeriesSturmLiouvilleVisual() {
  const [basisMode, setBasisMode] = useState<SLBasisMode>('legendre-sgn');
  const [maxN, setMaxN] = useState(5);

  const w = 640;
  const h = 290;
  const padL = 48;
  const padR = 20;
  const padT = 22;
  const padB = 34;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const { exactPath, approxPath, parsevalPct, weightTex } = useMemo(() => {
    const isHermite = basisMode === 'hermite-abs';
    const xMin = isHermite ? -2.8 : -1;
    const xMax = isHermite ? 2.8 : 1;
    const yMin = basisMode === 'legendre-sgn' ? -1.35 : -0.25;
    const yMax = basisMode === 'legendre-sgn' ? 1.35 : isHermite ? 2.9 : 1.25;
    const mapX = (x: number) => padL + ((x - xMin) / (xMax - xMin)) * plotW;
    const mapY = (y: number) => padT + ((yMax - y) / (yMax - yMin)) * plotH;

    const targetFn = (x: number) => {
      if (basisMode === 'legendre-sgn') return x >= 0 ? 1 : -1;
      return Math.abs(x);
    };

    // Numerical Gauss-like Riemann quadrature for clean general coefficients
    const quadSteps = 260;
    const coeffs: number[] = [];
    let captured = 0;
    let totalNorm2 = 0;

    if (!isHermite) {
      for (let i = 0; i < quadSteps; i += 1) {
        const x = -1 + ((2 * (i + 0.5)) / quadSteps);
        const fx = targetFn(x);
        totalNorm2 += fx * fx * (2 / quadSteps);
      }
      for (let l = 0; l <= maxN; l += 1) {
        let dot = 0;
        for (let i = 0; i < quadSteps; i += 1) {
          const x = -1 + ((2 * (i + 0.5)) / quadSteps);
          dot += targetFn(x) * evalLegendreP(l, x) * (2 / quadSteps);
        }
        const norm2 = 2 / (2 * l + 1);
        const cl = dot / norm2;
        coeffs.push(cl);
        captured += cl * cl * norm2;
      }
    } else {
      const qMin = -4.2;
      const qMax = 4.2;
      const dq = (qMax - qMin) / quadSteps;
      const fact = (m: number) => {
        let r = 1;
        for (let i = 2; i <= m; i += 1) r *= i;
        return r;
      };
      for (let i = 0; i < quadSteps; i += 1) {
        const x = qMin + (i + 0.5) * dq;
        totalNorm2 += Math.exp(-x * x) * x * x * dq;
      }
      for (let n = 0; n <= maxN; n += 1) {
        let dot = 0;
        for (let i = 0; i < quadSteps; i += 1) {
          const x = qMin + (i + 0.5) * dq;
          dot += Math.exp(-x * x) * Math.abs(x) * evalHermitePoly(n, x) * dq;
        }
        const norm2 = Math.sqrt(Math.PI) * Math.pow(2, n) * fact(n);
        const cn = dot / norm2;
        coeffs.push(cn);
        captured += cn * cn * norm2;
      }
    }

    const exPts: string[] = [];
    const apPts: string[] = [];
    const plotSamples = 160;
    for (let i = 0; i <= plotSamples; i += 1) {
      const x = xMin + ((xMax - xMin) * i) / plotSamples;
      const ex = targetFn(x);
      let ap = 0;
      for (let n = 0; n <= maxN; n += 1) {
        ap += coeffs[n] * (isHermite ? evalHermitePoly(n, x) : evalLegendreP(n, x));
      }
      const cmdEx =
        basisMode === 'legendre-sgn' && i > 0 && Math.abs(ex - targetFn(xMin + ((xMax - xMin) * (i - 1)) / plotSamples)) > 1
          ? 'M'
          : i === 0
          ? 'M'
          : 'L';
      exPts.push(`${cmdEx} ${mapX(x).toFixed(1)} ${mapY(ex).toFixed(1)}`);
      apPts.push(`${i === 0 ? 'M' : 'L'} ${mapX(x).toFixed(1)} ${mapY(ap).toFixed(1)}`);
    }

    return {
      exactPath: exPts.join(' '),
      approxPath: apPts.join(' '),
      parsevalPct: Math.min(100, (captured / Math.max(1e-9, totalNorm2)) * 100),
      weightTex: isHermite ? String.raw`w(x) = e^{-x^2}` : String.raw`w(x) = 1`,
    };
  }, [basisMode, maxN, plotW, plotH]);

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph · Sturm–Liouville Generalized Fourier Expansion
          </p>
          <span className="text-[13px] font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
            Parseval Energy Captured: {parsevalPct.toFixed(1)}%
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[2.75rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={String.raw`S_{${maxN}}(x) = \sum_{n=0}^{${maxN}} c_n y_n(x), \qquad c_n = \dfrac{\langle y_n | f \rangle_w}{\langle y_n | y_n \rangle_w}, \qquad ${weightTex}`}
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
              aria-label="Generalized Sturm-Liouville orthogonal polynomial expansion compared against target function"
              className="h-auto w-full select-none"
            >
              <defs>
                <clipPath id="ser5-clip">
                  <rect x={padL} y={padT} width={plotW} height={plotH} />
                </clipPath>
              </defs>
              <line x1={padL} y1={padT + plotH * 0.5} x2={w - padR} y2={padT + plotH * 0.5} stroke="var(--diagram-faint)" strokeWidth={1.1} />
              <line x1={padL + plotW * 0.5} y1={padT} x2={padL + plotW * 0.5} y2={h - padB} stroke="var(--diagram-faint)" strokeWidth={1.1} />
              <g clipPath="url(#ser5-clip)">
                <path d={exactPath} fill="none" stroke="var(--diagram-muted)" strokeWidth={2} strokeDasharray="5 4" />
                <path d={approxPath} fill="none" stroke="var(--diagram-blue)" strokeWidth={2.5} />
              </g>
            </svg>
            <p className="mt-2 text-center text-[11.5px] leading-relaxed text-slate-500 dark:text-slate-400">
              Target <KatexInline tex="f(x)" /> (dashed gray) vs weighted Sturm–Liouville projection{' '}
              <KatexInline tex={`S_${maxN}(x)`} /> (blue)
            </p>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-1 gap-1.5">
            {(
              [
                ['legendre-sgn', String.raw`Legendre $P_\ell(x)$ on $\operatorname{sgn}(x)$`],
                ['legendre-abs', String.raw`Legendre $P_\ell(x)$ on $|x|$`],
                ['hermite-abs', String.raw`Hermite $H_n(x)$ ($w = e^{-x^2}$) on $|x|$`],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setBasisMode(id)}
                className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                  basisMode === id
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
              <label htmlFor="ser5-n" className="font-medium text-slate-700 dark:text-slate-200">
                Basis Cutoff <KatexInline tex="N" />
              </label>
              <span className="font-semibold tabular-nums">
                <KatexInline tex={`N = ${maxN}`} />
              </span>
            </div>
            <input
              id="ser5-n"
              type="range"
              min={0}
              max={9}
              step={1}
              value={maxN}
              onChange={(e) => setMaxN(parseInt(e.target.value, 10))}
              className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
            />
          </div>
        </div>
      </div>
    </div>
  );
}


export default function Ch13Visuals({ visualId }: { visualId: SectionVisualId }) {
  switch (visualId) {
    case 'series-frobenius-hermite':
      return <SeriesFrobeniusHermiteVisual />;
    case 'series-frobenius-indicial':
      return <SeriesFrobeniusIndicialVisual />;
    case 'series-legendre-harmonics':
      return <SeriesLegendreHarmonicsVisual />;
    case 'series-laguerre-bessel':
      return <SeriesLaguerreBesselVisual />;
    case 'series-sturm-liouville':
      return <SeriesSturmLiouvilleVisual />;
    default:
      return null;
  }
}
