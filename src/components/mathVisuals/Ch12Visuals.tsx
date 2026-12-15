import { useMemo, useState } from 'react';
import type { SectionVisualId } from '../../data/mathFoundationSyllabus';
import { KatexInline } from '../KatexInline';
import { gammaLanczos, erfApprox, ellipticKE, lowerGammaSimp } from './helpers';

type GammaVisualMode = 'continuation' | 'integrand';

function SpecGammaFactorialVisual() {
  const [mode, setMode] = useState<GammaVisualMode>('continuation');
  const [pVal, setPVal] = useState(3.5);

  const gammaP = gammaLanczos(pVal);
  const gammaPrev = gammaLanczos(pVal - 1);

  const w = 640;
  const h = 290;
  const padL = 52;
  const padR = 22;
  const padT = 22;
  const padB = 34;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const contPaths = useMemo(() => {
    const xMin = -3.6;
    const xMax = 4.4;
    const yMin = -6;
    const yMax = 10;
    const mapX = (x: number) => padL + ((x - xMin) / (xMax - xMin)) * plotW;
    const mapY = (y: number) => padT + ((yMax - y) / (yMax - yMin)) * plotH;

    // Split curve across poles at -3, -2, -1, 0
    const segments: Array<[number, number]> = [
      [-3.55, -3.03],
      [-2.97, -2.03],
      [-1.97, -1.03],
      [-0.97, -0.04],
      [0.08, 4.35],
    ];
    const paths = segments.map(([a, b]) => {
      const pts: string[] = [];
      const steps = 70;
      for (let i = 0; i <= steps; i += 1) {
        const x = a + ((b - a) * i) / steps;
        const y = gammaLanczos(x);
        if (!Number.isFinite(y) || y < yMin - 1 || y > yMax + 1) continue;
        const cmd = pts.length === 0 ? 'M' : 'L';
        pts.push(`${cmd} ${mapX(x).toFixed(1)} ${mapY(y).toFixed(1)}`);
      }
      return pts.join(' ');
    });
    return { paths, mapX, mapY, xMin, xMax, yMin, yMax };
  }, [plotW, plotH]);

  const intData = useMemo(() => {
    const tMax = 12;
    const peakT = Math.max(0.001, pVal - 1);
    const peakVal =
      pVal <= 1 ? 2.2 : Math.pow(peakT, pVal - 1) * Math.exp(-peakT);
    const yMax = Math.max(0.5, peakVal * 1.18);
    const mapX = (t: number) => padL + (t / tMax) * plotW;
    const mapY = (y: number) => padT + ((yMax - y) / yMax) * plotH;
    const pts: string[] = [];
    const areaPts: string[] = [`M ${mapX(0).toFixed(1)} ${mapY(0).toFixed(1)}`];
    const steps = 120;
    for (let i = 0; i <= steps; i += 1) {
      const t = (tMax * i) / steps;
      const val =
        t === 0
          ? pVal > 1
            ? 0
            : pVal === 1
            ? 1
            : yMax
          : Math.min(yMax * 1.1, Math.pow(t, pVal - 1) * Math.exp(-t));
      const sx = mapX(t).toFixed(1);
      const sy = mapY(val).toFixed(1);
      pts.push(`${i === 0 ? 'M' : 'L'} ${sx} ${sy}`);
      areaPts.push(`L ${sx} ${sy}`);
    }
    areaPts.push(`L ${mapX(tMax).toFixed(1)} ${mapY(0).toFixed(1)} Z`);
    return { linePath: pts.join(' '), areaPath: areaPts.join(' '), mapX, mapY, peakT, yMax };
  }, [pVal, plotW, plotH]);

  const factorialPts = [
    { x: 0.5, y: Math.sqrt(Math.PI), label: 'Γ(½)=√π' },
    { x: 1, y: 1, label: '0!' },
    { x: 2, y: 1, label: '1!' },
    { x: 3, y: 2, label: '2!' },
    { x: 4, y: 6, label: '3!' },
  ];

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph ·{' '}
            {mode === 'continuation' ? (
              'Analytic Continuation & Factorial Poles'
            ) : (
              <>
                Euler Integral Area <KatexInline tex="t^{p-1}e^{-t}" />
              </>
            )}
          </p>
          <span className="text-[13px] font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
            <KatexInline
              tex={`\\Gamma(${pVal.toFixed(2)}) = ${Number.isFinite(gammaP) ? gammaP.toFixed(4) : '\\infty'}`}
            />
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[2.75rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={
              Number.isFinite(gammaP) && Number.isFinite(gammaPrev)
                ? String.raw`\Gamma(${pVal.toFixed(2)}) = ${(pVal - 1).toFixed(2)}\,\Gamma(${(pVal - 1).toFixed(2)}) = ${gammaP.toFixed(4)} \qquad \left(\Gamma\!\left(\dfrac{1}{2}\right) = \sqrt{\pi} \approx 1.7725\right)`
                : String.raw`\Gamma(n) = (n-1)! \text{ for } n \in \mathbb{Z}_{>0}, \quad \text{simple poles at } 0, -1, -2, \dots`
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
              aria-label="Gamma function analytic continuation with poles or Euler integral integrand curve"
              className="h-auto w-full select-none"
            >
              <defs>
                <clipPath id="sp1-clip">
                  <rect x={padL} y={padT} width={plotW} height={plotH} />
                </clipPath>
              </defs>

              {mode === 'continuation' ? (
                <>
                  <line
                    x1={padL}
                    y1={contPaths.mapY(0)}
                    x2={w - padR}
                    y2={contPaths.mapY(0)}
                    stroke="var(--diagram-faint)"
                    strokeWidth={1.2}
                  />
                  <line
                    x1={contPaths.mapX(0)}
                    y1={padT}
                    x2={contPaths.mapX(0)}
                    y2={h - padB}
                    stroke="var(--diagram-faint)"
                    strokeWidth={1.2}
                  />
                  <g clipPath="url(#sp1-clip)">
                    {[-3, -2, -1, 0].map((pole) => (
                      <line
                        key={`pole-${pole}`}
                        x1={contPaths.mapX(pole)}
                        y1={padT}
                        x2={contPaths.mapX(pole)}
                        y2={h - padB}
                        stroke="var(--diagram-rose)"
                        strokeWidth={1.1}
                        strokeDasharray="4 4"
                      />
                    ))}
                    {contPaths.paths.map((d, idx) => (
                      <path
                        key={`gseg-${idx}`}
                        d={d}
                        fill="none"
                        stroke="var(--diagram-blue)"
                        strokeWidth={2.5}
                      />
                    ))}
                    {factorialPts.map((pt) => (
                      <g key={pt.label}>
                        <circle
                          cx={contPaths.mapX(pt.x)}
                          cy={contPaths.mapY(pt.y)}
                          r={4}
                          fill="var(--diagram-emerald)"
                        />
                        <text
                          x={contPaths.mapX(pt.x) + 5}
                          y={contPaths.mapY(pt.y) - 6}
                          fill="var(--diagram-emerald)"
                          fontSize={10.5}
                          fontWeight={700}
                        >
                          {pt.label}
                        </text>
                      </g>
                    ))}
                    {pVal >= -3.5 &&
                      pVal <= 4.3 &&
                      Number.isFinite(gammaP) &&
                      gammaP >= -6 &&
                      gammaP <= 10 && (
                        <circle
                          cx={contPaths.mapX(pVal)}
                          cy={contPaths.mapY(gammaP)}
                          r={5}
                          fill="var(--diagram-amber)"
                        />
                      )}
                  </g>
                  <text x={w / 2} y={h - 8} textAnchor="middle" fill="var(--diagram-muted)" fontSize={11}>
                    Simple poles at non-positive integers (dashed); factorial integers highlighted in green
                  </text>
                </>
              ) : (
                <>
                  <line
                    x1={padL}
                    y1={intData.mapY(0)}
                    x2={w - padR}
                    y2={intData.mapY(0)}
                    stroke="var(--diagram-faint)"
                    strokeWidth={1.2}
                  />
                  <line
                    x1={intData.mapX(0)}
                    y1={padT}
                    x2={intData.mapX(0)}
                    y2={h - padB}
                    stroke="var(--diagram-faint)"
                    strokeWidth={1.2}
                  />
                  <g clipPath="url(#sp1-clip)">
                    <path d={intData.areaPath} fill="var(--diagram-blue)" fillOpacity={0.14} />
                    <path d={intData.linePath} fill="none" stroke="var(--diagram-blue)" strokeWidth={2.5} />
                    {pVal > 1 && (
                      <>
                        <line
                          x1={intData.mapX(intData.peakT)}
                          y1={padT}
                          x2={intData.mapX(intData.peakT)}
                          y2={intData.mapY(0)}
                          stroke="var(--diagram-amber)"
                          strokeWidth={1.4}
                          strokeDasharray="4 4"
                        />
                        <text
                          x={intData.mapX(intData.peakT) + 6}
                          y={padT + 14}
                          fill="var(--diagram-amber)"
                          fontSize={11}
                          fontWeight={700}
                        >
                          Peak t = p − 1 = {(pVal - 1).toFixed(2)}
                        </text>
                      </>
                    )}
                  </g>
                  <text x={w / 2} y={h - 8} textAnchor="middle" fill="var(--diagram-muted)" fontSize={11}>
                    Shaded integrand area for positive p
                  </text>
                </>
              )}
            </svg>
            {mode === 'integrand' && (
              <p className="mt-2 text-center text-[11.5px] leading-relaxed text-slate-500 dark:text-slate-400">
                Shaded area under <KatexInline tex="t^{p-1}e^{-t}" /> equals{' '}
                <KatexInline
                  tex={`\\Gamma(${pVal.toFixed(2)}) = ${Number.isFinite(gammaP) ? gammaP.toFixed(3) : '\\infty'}`}
                />
              </p>
            )}
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-1 gap-1.5">
            <button
              type="button"
              onClick={() => {
                setMode('continuation');
                if (pVal < 0.5) setPVal(2.5);
              }}
              className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                mode === 'continuation'
                  ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              Analytic Continuation Curve <KatexInline tex="\Gamma(x)" />
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('integrand');
                if (pVal < 0.5) setPVal(3.0);
              }}
              className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                mode === 'integrand'
                  ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              Integrand Area <KatexInline tex="t^{p-1}e^{-t}" /> (<KatexInline tex="p > 0" />)
            </button>
          </div>

          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label htmlFor="sp1-p" className="font-medium text-slate-700 dark:text-slate-200">
                Parameter <KatexInline tex="p" />
              </label>
              <span className="font-semibold tabular-nums">{pVal.toFixed(2)}</span>
            </div>
            <input
              id="sp1-p"
              type="range"
              min={mode === 'continuation' ? -2.5 : 0.4}
              max={4.2}
              step={0.1}
              value={pVal}
              onChange={(e) => setPVal(parseFloat(e.target.value))}
              className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
            />
            <div className="mt-2 flex flex-wrap gap-1.5">
              {[0.5, 1.5, 2.5, 3.5].map((preset) => (
                <button
                  key={`gp-${preset}`}
                  type="button"
                  onClick={() => setPVal(preset)}
                  className="rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-[11.5px] font-medium text-slate-700 hover:bg-slate-100 cursor-pointer dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  <KatexInline tex={`p = ${preset}`} />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

type BetaEllipticMode = 'beta' | 'elliptic';

function SpecBetaEllipticVisual() {
  const [mode, setMode] = useState<BetaEllipticMode>('beta');
  const [pParam, setPParam] = useState(2.5);
  const [qParam, setQParam] = useState(3.5);
  const [ampDeg, setAmpDeg] = useState(90);

  const betaVal =
    (gammaLanczos(pParam) * gammaLanczos(qParam)) / gammaLanczos(pParam + qParam);
  const kMod = Math.sin(((ampDeg * Math.PI) / 180) * 0.5);
  const { K, E } = ellipticKE(kMod);
  const periodRatio = (2 / Math.PI) * K;

  const w = 640;
  const h = 290;
  const padL = 52;
  const padR = 22;
  const padT = 22;
  const padB = 34;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const betaCurve = useMemo(() => {
    const steps = 110;
    const vals: Array<{ x: number; y: number }> = [];
    let maxY = 0.6;
    for (let i = 0; i <= steps; i += 1) {
      const x = 0.008 + (0.984 * i) / steps;
      const pdf =
        (Math.pow(x, pParam - 1) * Math.pow(1 - x, qParam - 1)) / betaVal;
      const clamped = Math.min(6, pdf);
      vals.push({ x, y: clamped });
      if (clamped > maxY) maxY = clamped;
    }
    const yCeil = maxY * 1.15;
    const mapX = (x: number) => padL + x * plotW;
    const mapY = (y: number) => padT + ((yCeil - y) / yCeil) * plotH;
    const pts = vals.map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${mapX(pt.x).toFixed(1)} ${mapY(pt.y).toFixed(1)}`);
    const areaPts = [
      `M ${mapX(vals[0].x).toFixed(1)} ${mapY(0).toFixed(1)}`,
      ...vals.map((pt) => `L ${mapX(pt.x).toFixed(1)} ${mapY(pt.y).toFixed(1)}`),
      `L ${mapX(vals[vals.length - 1].x).toFixed(1)} ${mapY(0).toFixed(1)} Z`,
    ];
    return { linePath: pts.join(' '), areaPath: areaPts.join(' '), mapX, mapY };
  }, [pParam, qParam, betaVal, plotW, plotH]);

  const ellipCurves = useMemo(() => {
    const steps = 90;
    const maxY = 3.2;
    const mapX = (phi: number) => padL + (phi / (0.5 * Math.PI)) * plotW;
    const mapY = (y: number) => padT + ((maxY - y) / maxY) * plotH;
    const kPts: string[] = [];
    const ePts: string[] = [];
    for (let i = 0; i <= steps; i += 1) {
      const phi = (0.5 * Math.PI * i) / steps;
      const rad = Math.sqrt(Math.max(0.05, 1 - kMod * kMod * Math.sin(phi) * Math.sin(phi)));
      kPts.push(`${i === 0 ? 'M' : 'L'} ${mapX(phi).toFixed(1)} ${mapY(Math.min(maxY, 1 / rad)).toFixed(1)}`);
      ePts.push(`${i === 0 ? 'M' : 'L'} ${mapX(phi).toFixed(1)} ${mapY(rad).toFixed(1)}`);
    }
    return { kPath: kPts.join(' '), ePath: ePts.join(' '), mapX, mapY };
  }, [kMod, plotW, plotH]);

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph ·{' '}
            {mode === 'beta' ? (
              <>
                Normalized Beta Distribution &amp; Euler Beta <KatexInline tex="B(p, q)" />
              </>
            ) : (
              <>
                Complete Elliptic Integrals <KatexInline tex="K(k), E(k)" /> &amp; Nonlinear Pendulum
              </>
            )}
          </p>
          <span className="text-[13px] font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
            {mode === 'beta' ? (
              <KatexInline tex={`B(${pParam.toFixed(1)}, ${qParam.toFixed(1)}) = ${betaVal.toFixed(4)}`} />
            ) : (
              <>
                <KatexInline tex={`\\dfrac{T}{T_0} = ${periodRatio.toFixed(4)}`} /> (
                <KatexInline tex={`+${((periodRatio - 1) * 100).toFixed(1)}\\%`} />)
              </>
            )}
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[2.75rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={
              mode === 'beta'
                ? String.raw`B(p,q) = \dfrac{\Gamma(p)\Gamma(q)}{\Gamma(p+q)} = ${betaVal.toFixed(4)}, \qquad \mu = \dfrac{p}{p+q} = ${(pParam / (pParam + qParam)).toFixed(3)}`
                : String.raw`k = \sin(\theta_0/2) = ${kMod.toFixed(3)} \implies K(k) = ${K.toFixed(4)}, \quad E(k) = ${E.toFixed(4)}`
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
              aria-label="Beta probability density curve or elliptic integral integrands K and E"
              className="h-auto w-full select-none"
            >
              <defs>
                <clipPath id="sp2-clip">
                  <rect x={padL} y={padT} width={plotW} height={plotH} />
                </clipPath>
              </defs>

              {mode === 'beta' ? (
                <>
                  <line x1={padL} y1={betaCurve.mapY(0)} x2={w - padR} y2={betaCurve.mapY(0)} stroke="var(--diagram-faint)" strokeWidth={1.2} />
                  <line x1={padL} y1={padT} x2={padL} y2={h - padB} stroke="var(--diagram-faint)" strokeWidth={1.2} />
                  <g clipPath="url(#sp2-clip)">
                    <path d={betaCurve.areaPath} fill="var(--diagram-blue)" fillOpacity={0.14} />
                    <path d={betaCurve.linePath} fill="none" stroke="var(--diagram-blue)" strokeWidth={2.5} />
                    <line
                      x1={betaCurve.mapX(pParam / (pParam + qParam))}
                      y1={padT}
                      x2={betaCurve.mapX(pParam / (pParam + qParam))}
                      y2={betaCurve.mapY(0)}
                      stroke="var(--diagram-emerald)"
                      strokeWidth={1.5}
                      strokeDasharray="4 4"
                    />
                  </g>
                </>
              ) : (
                <>
                  <line x1={padL} y1={ellipCurves.mapY(0)} x2={w - padR} y2={ellipCurves.mapY(0)} stroke="var(--diagram-faint)" strokeWidth={1.2} />
                  <line x1={padL} y1={ellipCurves.mapY(1)} x2={w - padR} y2={ellipCurves.mapY(1)} stroke="var(--diagram-faint)" strokeWidth={1} strokeDasharray="3 4" />
                  <g clipPath="url(#sp2-clip)">
                    <path d={ellipCurves.kPath} fill="none" stroke="var(--diagram-rose)" strokeWidth={2.4} />
                    <path d={ellipCurves.ePath} fill="none" stroke="var(--diagram-emerald)" strokeWidth={2.4} />
                    <text x={padL + plotW - 145} y={padT + 18} fill="var(--diagram-rose)" fontSize={11.5} fontWeight={700}>
                      K integrand: (1 − k²sin²φ)^(-½)
                    </text>
                    <text x={padL + plotW - 145} y={ellipCurves.mapY(0.55)} fill="var(--diagram-emerald)" fontSize={11.5} fontWeight={700}>
                      E integrand: (1 − k²sin²φ)^(+½)
                    </text>
                  </g>
                </>
              )}
            </svg>
            <p className="mt-2 text-center text-[11.5px] leading-relaxed text-slate-500 dark:text-slate-400">
              {mode === 'beta' ? (
                <>
                  Normalized Beta density <KatexInline tex="\dfrac{x^{p-1}(1-x)^{q-1}}{B(p,q)}" /> on{' '}
                  <KatexInline tex="[0, 1]" /> with mean <KatexInline tex="\mu = \dfrac{p}{p+q}" />
                </>
              ) : (
                <>
                  Integrands over <KatexInline tex="\phi \in [0, \pi/2]" /> for amplitude{' '}
                  <KatexInline tex={`\\theta_0 = ${ampDeg}^\\circ`} /> (
                  <KatexInline tex={`k = ${kMod.toFixed(3)}`} />)
                </>
              )}
            </p>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-1 gap-1.5">
            <button
              type="button"
              onClick={() => setMode('beta')}
              className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                mode === 'beta'
                  ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              Euler Beta Function <KatexInline tex="B(p, q)" />
            </button>
            <button
              type="button"
              onClick={() => setMode('elliptic')}
              className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                mode === 'elliptic'
                  ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              Complete Elliptic <KatexInline tex="K(k)" /> &amp; <KatexInline tex="E(k)" />
            </button>
          </div>

          {mode === 'beta' ? (
            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label htmlFor="sp2-p" className="font-medium text-slate-700 dark:text-slate-200">
                    Exponent <KatexInline tex="p" />
                  </label>
                  <span className="font-semibold tabular-nums">{pParam.toFixed(1)}</span>
                </div>
                <input id="sp2-p" type="range" min={0.6} max={5.0} step={0.2} value={pParam} onChange={(e) => setPParam(parseFloat(e.target.value))} className="mt-1 w-full accent-blue-700 cursor-pointer dark:accent-blue-400" />
              </div>
              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label htmlFor="sp2-q" className="font-medium text-slate-700 dark:text-slate-200">
                    Exponent <KatexInline tex="q" />
                  </label>
                  <span className="font-semibold tabular-nums">{qParam.toFixed(1)}</span>
                </div>
                <input id="sp2-q" type="range" min={0.6} max={5.0} step={0.2} value={qParam} onChange={(e) => setQParam(parseFloat(e.target.value))} className="mt-1 w-full accent-emerald-700 cursor-pointer dark:accent-emerald-400" />
              </div>
            </div>
          ) : (
            <div>
              <div className="flex items-center justify-between text-[13px]">
                <label htmlFor="sp2-amp" className="font-medium text-slate-700 dark:text-slate-200">
                  Pendulum Swing <KatexInline tex="\theta_0" />
                </label>
                <span className="font-semibold tabular-nums">{ampDeg}&deg;</span>
              </div>
              <input id="sp2-amp" type="range" min={5} max={165} step={5} value={ampDeg} onChange={(e) => setAmpDeg(parseInt(e.target.value, 10))} className="mt-1.5 w-full accent-rose-600 cursor-pointer dark:accent-rose-400" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

type ErfMode = 'erf-diffusion' | 'incomplete-gamma';

function SpecErfIncompleteVisual() {
  const [mode, setMode] = useState<ErfMode>('erf-diffusion');
  const [probeX, setProbeX] = useState(1.1);
  const [diffDt, setDiffDt] = useState(0.5);
  const [sOrder, setSOrder] = useState(2.5);
  const [cutX, setCutX] = useState(2.2);

  const erfVal = erfApprox(probeX);
  const erfcVal = 1 - erfVal;

  const gammaTotal = gammaLanczos(sOrder);
  const gammaLow = lowerGammaSimp(sOrder, cutX);
  const gammaUp = Math.max(0, gammaTotal - gammaLow);

  const w = 640;
  const h = 290;
  const padL = 52;
  const padR = 22;
  const padT = 22;
  const padB = 34;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const erfPaths = useMemo(() => {
    const xMax = 3.0;
    const mapX = (x: number) => padL + (x / xMax) * plotW;
    const mapY = (y: number) => padT + ((1.1 - y) / 1.15) * plotH;
    const erfP: string[] = [];
    const erfcP: string[] = [];
    const cP: string[] = [];
    const sigma = 2 * Math.sqrt(diffDt);
    for (let i = 0; i <= 100; i += 1) {
      const x = (xMax * i) / 100;
      const e = erfApprox(x);
      erfP.push(`${i === 0 ? 'M' : 'L'} ${mapX(x).toFixed(1)} ${mapY(e).toFixed(1)}`);
      erfcP.push(`${i === 0 ? 'M' : 'L'} ${mapX(x).toFixed(1)} ${mapY(1 - e).toFixed(1)}`);
      cP.push(`${i === 0 ? 'M' : 'L'} ${mapX(x).toFixed(1)} ${mapY(1 - erfApprox(x / sigma)).toFixed(1)}`);
    }
    return { erfP: erfP.join(' '), erfcP: erfcP.join(' '), cP: cP.join(' '), mapX, mapY };
  }, [diffDt, plotW, plotH]);

  const incData = useMemo(() => {
    const tMax = 10;
    const peakT = Math.max(0.01, sOrder - 1);
    const peakVal = sOrder <= 1 ? 1.8 : Math.pow(peakT, sOrder - 1) * Math.exp(-peakT);
    const yMax = Math.max(0.4, peakVal * 1.18);
    const mapX = (t: number) => padL + (t / tMax) * plotW;
    const mapY = (y: number) => padT + ((yMax - y) / yMax) * plotH;

    const linePts: string[] = [];
    const lowArea: string[] = [`M ${mapX(0).toFixed(1)} ${mapY(0).toFixed(1)}`];
    const upArea: string[] = [`M ${mapX(cutX).toFixed(1)} ${mapY(0).toFixed(1)}`];

    for (let i = 0; i <= 120; i += 1) {
      const t = (tMax * i) / 120;
      const v = t === 0 ? (sOrder > 1 ? 0 : yMax) : Math.min(yMax * 1.05, Math.pow(t, sOrder - 1) * Math.exp(-t));
      const sx = mapX(t).toFixed(1);
      const sy = mapY(v).toFixed(1);
      linePts.push(`${i === 0 ? 'M' : 'L'} ${sx} ${sy}`);
      if (t <= cutX) {
        lowArea.push(`L ${sx} ${sy}`);
      }
      if (t >= cutX) {
        upArea.push(`L ${sx} ${sy}`);
      }
    }
    const cutVal = Math.min(yMax * 1.05, Math.pow(cutX, sOrder - 1) * Math.exp(-cutX));
    lowArea.push(`L ${mapX(cutX).toFixed(1)} ${mapY(cutVal).toFixed(1)}`, `L ${mapX(cutX).toFixed(1)} ${mapY(0).toFixed(1)} Z`);
    upArea.push(`L ${mapX(tMax).toFixed(1)} ${mapY(0).toFixed(1)} Z`);
    return { linePath: linePts.join(' '), lowArea: lowArea.join(' '), upArea: upArea.join(' '), mapX, mapY };
  }, [sOrder, cutX, plotW, plotH]);

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph ·{' '}
            {mode === 'erf-diffusion' ? (
              <>
                Error Function <KatexInline tex="\operatorname{erf}(x), \operatorname{erfc}(x)" /> &amp;
                Fickian Diffusion
              </>
            ) : (
              <>
                Lower <KatexInline tex="\gamma(s, x)" /> vs. Upper Tail{' '}
                <KatexInline tex="\Gamma(s, x)" />
              </>
            )}
          </p>
          <span className="text-[13px] font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
            {mode === 'erf-diffusion' ? (
              <KatexInline
                tex={`\\operatorname{erf}(${probeX.toFixed(2)}) = ${erfVal.toFixed(4)} \\;|\\; \\operatorname{erfc} = ${erfcVal.toFixed(4)}`}
              />
            ) : (
              <>
                Tail <KatexInline tex={`\\dfrac{\\Gamma(s,x)}{\\Gamma(s)} = ${((gammaUp / gammaTotal) * 100).toFixed(1)}\\%`} />
              </>
            )}
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[2.75rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={
              mode === 'erf-diffusion'
                ? String.raw`\operatorname{erf}(${probeX.toFixed(2)}) + \operatorname{erfc}(${probeX.toFixed(2)}) = 1, \qquad c(x,t)/c_0 = \operatorname{erfc}\!\left(\dfrac{x}{\sqrt{4Dt}}\right)`
                : String.raw`\gamma(${sOrder.toFixed(1)}, ${cutX.toFixed(1)}) = ${gammaLow.toFixed(3)}, \quad \Gamma(${sOrder.toFixed(1)}, ${cutX.toFixed(1)}) = ${gammaUp.toFixed(3)} \quad (\text{Sum } = ${gammaTotal.toFixed(3)})`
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
              aria-label="Error function curves or incomplete Gamma split into lower and upper shaded integrals"
              className="h-auto w-full select-none"
            >
              <defs>
                <clipPath id="sp3-clip">
                  <rect x={padL} y={padT} width={plotW} height={plotH} />
                </clipPath>
              </defs>

              {mode === 'erf-diffusion' ? (
                <>
                  <line x1={padL} y1={erfPaths.mapY(0)} x2={w - padR} y2={erfPaths.mapY(0)} stroke="var(--diagram-faint)" strokeWidth={1.2} />
                  <line x1={padL} y1={erfPaths.mapY(1)} x2={w - padR} y2={erfPaths.mapY(1)} stroke="var(--diagram-faint)" strokeWidth={1.1} strokeDasharray="4 4" />
                  <g clipPath="url(#sp3-clip)">
                    <path d={erfPaths.erfP} fill="none" stroke="var(--diagram-blue)" strokeWidth={2.5} />
                    <path d={erfPaths.erfcP} fill="none" stroke="var(--diagram-amber)" strokeWidth={2.2} strokeDasharray="5 4" />
                    <path d={erfPaths.cP} fill="none" stroke="var(--diagram-emerald)" strokeWidth={2.4} />
                    <circle cx={erfPaths.mapX(probeX)} cy={erfPaths.mapY(erfVal)} r={4.5} fill="var(--diagram-blue)" />
                    <circle cx={erfPaths.mapX(probeX)} cy={erfPaths.mapY(erfcVal)} r={4.5} fill="var(--diagram-amber)" />
                    <text x={padL + 12} y={erfPaths.mapY(1) - 6} fill="var(--diagram-blue)" fontSize={11} fontWeight={700}>erf(x) → 1</text>
                    <text x={w - padR - 140} y={padT + 20} fill="var(--diagram-emerald)" fontSize={11} fontWeight={700}>c(x,t)/c₀ = erfc(x/√(4Dt))</text>
                  </g>
                </>
              ) : (
                <>
                  <line x1={padL} y1={incData.mapY(0)} x2={w - padR} y2={incData.mapY(0)} stroke="var(--diagram-faint)" strokeWidth={1.2} />
                  <g clipPath="url(#sp3-clip)">
                    <path d={incData.lowArea} fill="var(--diagram-blue)" fillOpacity={0.22} />
                    <path d={incData.upArea} fill="var(--diagram-amber)" fillOpacity={0.28} />
                    <path d={incData.linePath} fill="none" stroke="var(--diagram-ink)" strokeWidth={2.3} />
                    <line x1={incData.mapX(cutX)} y1={padT} x2={incData.mapX(cutX)} y2={incData.mapY(0)} stroke="var(--diagram-rose)" strokeWidth={1.7} strokeDasharray="4 3" />
                    <text x={incData.mapX(cutX) + 6} y={padT + 16} fill="var(--diagram-rose)" fontSize={11} fontWeight={700}>
                      Cutoff x = {cutX.toFixed(1)}
                    </text>
                  </g>
                </>
              )}
            </svg>
            <p className="mt-2 text-center text-[11.5px] leading-relaxed text-slate-500 dark:text-slate-400">
              {mode === 'erf-diffusion' ? (
                <>
                  Fick diffusion front (green) broadens as <KatexInline tex="Dt" /> increases while{' '}
                  <KatexInline tex="\operatorname{erf} + \operatorname{erfc} = 1" />
                </>
              ) : (
                <>
                  Lower <KatexInline tex="\gamma(s, x)" /> (blue) <KatexInline tex="+" /> Upper tail{' '}
                  <KatexInline tex="\Gamma(s, x)" /> (amber) <KatexInline tex="= \Gamma(s)" />
                </>
              )}
            </p>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-1 gap-1.5">
            <button
              type="button"
              onClick={() => setMode('erf-diffusion')}
              className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                mode === 'erf-diffusion'
                  ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              Error Function &amp; Fick Diffusion
            </button>
            <button
              type="button"
              onClick={() => setMode('incomplete-gamma')}
              className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                mode === 'incomplete-gamma'
                  ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              Incomplete Gamma Split <KatexInline tex="\gamma(s, x) + \Gamma(s, x)" />
            </button>
          </div>

          {mode === 'erf-diffusion' ? (
            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label htmlFor="sp3-x" className="font-medium text-slate-700 dark:text-slate-200">
                    Probe <KatexInline tex="x" />
                  </label>
                  <span className="font-semibold tabular-nums">{probeX.toFixed(2)}</span>
                </div>
                <input id="sp3-x" type="range" min={0} max={2.8} step={0.05} value={probeX} onChange={(e) => setProbeX(parseFloat(e.target.value))} className="mt-1 w-full accent-blue-700 cursor-pointer dark:accent-blue-400" />
              </div>
              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label htmlFor="sp3-dt" className="font-medium text-slate-700 dark:text-slate-200">
                    Diffusion Progress <KatexInline tex="Dt" />
                  </label>
                  <span className="font-semibold tabular-nums">{diffDt.toFixed(2)}</span>
                </div>
                <input id="sp3-dt" type="range" min={0.08} max={1.5} step={0.04} value={diffDt} onChange={(e) => setDiffDt(parseFloat(e.target.value))} className="mt-1 w-full accent-emerald-700 cursor-pointer dark:accent-emerald-400" />
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label htmlFor="sp3-s" className="font-medium text-slate-700 dark:text-slate-200">
                    Order <KatexInline tex="s" />
                  </label>
                  <span className="font-semibold tabular-nums">{sOrder.toFixed(1)}</span>
                </div>
                <input id="sp3-s" type="range" min={1.0} max={4.5} step={0.25} value={sOrder} onChange={(e) => setSOrder(parseFloat(e.target.value))} className="mt-1 w-full accent-blue-700 cursor-pointer dark:accent-blue-400" />
              </div>
              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label htmlFor="sp3-cut" className="font-medium text-slate-700 dark:text-slate-200">
                    Threshold <KatexInline tex="x" />
                  </label>
                  <span className="font-semibold tabular-nums">{cutX.toFixed(1)}</span>
                </div>
                <input id="sp3-cut" type="range" min={0.2} max={7.0} step={0.2} value={cutX} onChange={(e) => setCutX(parseFloat(e.target.value))} className="mt-1 w-full accent-amber-600 cursor-pointer dark:accent-amber-400" />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

type StirlingMode = 'laplace' | 'bose-fermi';

function SpecStirlingLaplaceVisual() {
  const [mode, setMode] = useState<StirlingMode>('laplace');
  const [nVal, setNVal] = useState(8);
  const [sOrder, setSOrder] = useState(4);

  const lnExact = Math.log(gammaLanczos(nVal + 1));
  const lnCrude = nVal * Math.log(nVal) - nVal;
  const lnStirling = lnCrude + 0.5 * Math.log(2 * Math.PI * nVal);
  const relErrPct = (Math.abs(lnExact - lnStirling) / Math.max(1e-9, lnExact)) * 100;

  const w = 640;
  const h = 290;
  const padL = 52;
  const padR = 22;
  const padT = 22;
  const padB = 34;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const laplacePaths = useMemo(() => {
    const tMin = Math.max(0.01, nVal - 3.8 * Math.sqrt(nVal));
    const tMax = nVal + 3.8 * Math.sqrt(nVal);
    const mapX = (t: number) => padL + ((t - tMin) / (tMax - tMin)) * plotW;
    const mapY = (y: number) => padT + ((1.12 - y) / 1.16) * plotH;
    const exactPts: string[] = [];
    const gaussPts: string[] = [];
    for (let i = 0; i <= 110; i += 1) {
      const t = tMin + ((tMax - tMin) * i) / 110;
      const logRatio = nVal * Math.log(t / nVal) - (t - nVal);
      const exactY = Math.exp(logRatio);
      const gaussY = Math.exp(-((t - nVal) * (t - nVal)) / (2 * nVal));
      exactPts.push(`${i === 0 ? 'M' : 'L'} ${mapX(t).toFixed(1)} ${mapY(exactY).toFixed(1)}`);
      gaussPts.push(`${i === 0 ? 'M' : 'L'} ${mapX(t).toFixed(1)} ${mapY(gaussY).toFixed(1)}`);
    }
    return { exactPath: exactPts.join(' '), gaussPath: gaussPts.join(' '), mapX, mapY };
  }, [nVal, plotW, plotH]);

  const planckPaths = useMemo(() => {
    const xMax = 10;
    const steps = 110;
    const boseVals: number[] = [];
    const fermiVals: number[] = [];
    let maxY = 0.5;
    for (let i = 0; i <= steps; i += 1) {
      const x = 0.05 + ((xMax - 0.05) * i) / steps;
      const b = Math.pow(x, sOrder - 1) / (Math.exp(x) - 1);
      const f = Math.pow(x, sOrder - 1) / (Math.exp(x) + 1);
      boseVals.push(b);
      fermiVals.push(f);
      if (b > maxY) maxY = b;
    }
    const yCeil = maxY * 1.15;
    const mapX = (i: number) => padL + (i / steps) * plotW;
    const mapY = (y: number) => padT + ((yCeil - y) / yCeil) * plotH;
    const bPath = boseVals.map((v, i) => `${i === 0 ? 'M' : 'L'} ${mapX(i).toFixed(1)} ${mapY(v).toFixed(1)}`).join(' ');
    const fPath = fermiVals.map((v, i) => `${i === 0 ? 'M' : 'L'} ${mapX(i).toFixed(1)} ${mapY(v).toFixed(1)}`).join(' ');
    return { bPath, fPath, mapY };
  }, [sOrder, plotW, plotH]);

  const zetaValues: Record<number, string> = {
    2: String.raw`\Gamma(2)\zeta(2) = \dfrac{\pi^2}{6} \approx 1.6449`,
    3: String.raw`\Gamma(3)\zeta(3) = 2\zeta(3) \approx 2.4041`,
    4: String.raw`\Gamma(4)\zeta(4) = \dfrac{\pi^4}{15} \approx 6.4939`,
    5: String.raw`\Gamma(5)\zeta(5) = 24\zeta(5) \approx 24.886`,
  };

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph ·{' '}
            {mode === 'laplace'
              ? "Laplace's Gaussian Peak & Stirling Approximation"
              : 'Bose–Einstein & Fermi–Dirac Integrals'}
          </p>
          <span className="text-[13px] font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
            {mode === 'laplace' ? (
              <>
                <KatexInline tex={`\\ln(${nVal}!) = ${lnExact.toFixed(3)}`} /> | Stirling err ={' '}
                <KatexInline tex={`${relErrPct.toFixed(3)}\\%`} />
              </>
            ) : (
              <>
                Order <KatexInline tex={`s = ${sOrder}`} />
              </>
            )}
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[2.75rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={
              mode === 'laplace'
                ? String.raw`\ln(${nVal}!) = ${lnExact.toFixed(3)}, \quad N\ln N - N = ${lnCrude.toFixed(3)}, \quad + \dfrac{1}{2}\ln(2\pi N) = ${lnStirling.toFixed(3)}`
                : String.raw`\int_0^\infty \dfrac{x^{${sOrder - 1}}}{e^x - 1}\,dx = ${zetaValues[sOrder]}`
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
              aria-label="Laplace Gaussian saddle approximation to the factorial integral or Bose and Fermi integrands"
              className="h-auto w-full select-none"
            >
              <defs>
                <clipPath id="sp4-clip">
                  <rect x={padL} y={padT} width={plotW} height={plotH} />
                </clipPath>
              </defs>

              {mode === 'laplace' ? (
                <>
                  <line x1={padL} y1={laplacePaths.mapY(0)} x2={w - padR} y2={laplacePaths.mapY(0)} stroke="var(--diagram-faint)" strokeWidth={1.2} />
                  <g clipPath="url(#sp4-clip)">
                    <path d={laplacePaths.exactPath} fill="none" stroke="var(--diagram-blue)" strokeWidth={2.6} />
                    <path d={laplacePaths.gaussPath} fill="none" stroke="var(--diagram-amber)" strokeWidth={2.2} strokeDasharray="6 4" />
                    <line x1={laplacePaths.mapX(nVal)} y1={padT} x2={laplacePaths.mapX(nVal)} y2={laplacePaths.mapY(0)} stroke="var(--diagram-emerald)" strokeWidth={1.3} strokeDasharray="3 4" />
                    <text x={laplacePaths.mapX(nVal) + 8} y={padT + 18} fill="var(--diagram-blue)" fontSize={11} fontWeight={700}>Exact (t/N)^N e^(-(t-N))</text>
                    <text x={laplacePaths.mapX(nVal) + 8} y={padT + 34} fill="var(--diagram-amber)" fontSize={11} fontWeight={700}>Gaussian e^(-(t-N)²/2N)</text>
                  </g>
                </>
              ) : (
                <>
                  <line x1={padL} y1={planckPaths.mapY(0)} x2={w - padR} y2={planckPaths.mapY(0)} stroke="var(--diagram-faint)" strokeWidth={1.2} />
                  <g clipPath="url(#sp4-clip)">
                    <path d={planckPaths.bPath} fill="none" stroke="var(--diagram-rose)" strokeWidth={2.5} />
                    <path d={planckPaths.fPath} fill="none" stroke="var(--diagram-blue)" strokeWidth={2.5} />
                    <text x={w - padR - 140} y={padT + 20} fill="var(--diagram-rose)" fontSize={11.5} fontWeight={700}>
                      Bose: x^(s−1) / (e^x − 1)
                    </text>
                    <text x={w - padR - 140} y={padT + 38} fill="var(--diagram-blue)" fontSize={11.5} fontWeight={700}>
                      Fermi: x^(s−1) / (e^x + 1)
                    </text>
                  </g>
                </>
              )}
            </svg>
            <p className="mt-2 text-center text-[11.5px] leading-relaxed text-slate-500 dark:text-slate-400">
              {mode === 'laplace' ? (
                <>
                  As <KatexInline tex="N" /> grows, the skewed Gamma integrand sharpens into a
                  symmetric Gaussian around <KatexInline tex="t = N" />
                </>
              ) : (
                <>
                  Bose ratio to Fermi integral equals{' '}
                  <KatexInline tex="\dfrac{1}{1 - 2^{1-s}} = \dfrac{\Gamma(s)\zeta(s)}{(1 - 2^{1-s})\Gamma(s)\zeta(s)}" />
                </>
              )}
            </p>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-1 gap-1.5">
            <button
              type="button"
              onClick={() => setMode('laplace')}
              className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                mode === 'laplace'
                  ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              Laplace Peak &amp; Stirling <KatexInline tex="\ln(N!)" />
            </button>
            <button
              type="button"
              onClick={() => setMode('bose-fermi')}
              className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                mode === 'bose-fermi'
                  ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              Bose &amp; Fermi Polylog Integrals
            </button>
          </div>

          {mode === 'laplace' ? (
            <div>
              <div className="flex items-center justify-between text-[13px]">
                <label htmlFor="sp4-n" className="font-medium text-slate-700 dark:text-slate-200">
                  Integer <KatexInline tex="N" />
                </label>
                <span className="font-semibold tabular-nums">{nVal}</span>
              </div>
              <input id="sp4-n" type="range" min={2} max={40} step={1} value={nVal} onChange={(e) => setNVal(parseInt(e.target.value, 10))} className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400" />
            </div>
          ) : (
            <div>
              <div className="flex items-center justify-between text-[13px]">
                <label htmlFor="sp4-s" className="font-medium text-slate-700 dark:text-slate-200">
                  Integer Order <KatexInline tex="s" />
                </label>
                <span className="font-semibold tabular-nums">{sOrder}</span>
              </div>
              <input id="sp4-s" type="range" min={2} max={5} step={1} value={sOrder} onChange={(e) => setSOrder(parseInt(e.target.value, 10))} className="mt-1.5 w-full accent-rose-600 cursor-pointer dark:accent-rose-400" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}


export default function Ch12Visuals({ visualId }: { visualId: SectionVisualId }) {
  switch (visualId) {
    case 'spec-gamma-factorial':
      return <SpecGammaFactorialVisual />;
    case 'spec-beta-elliptic':
      return <SpecBetaEllipticVisual />;
    case 'spec-erf-incomplete':
      return <SpecErfIncompleteVisual />;
    case 'spec-stirling-laplace':
      return <SpecStirlingLaplaceVisual />;
    default:
      return null;
  }
}
