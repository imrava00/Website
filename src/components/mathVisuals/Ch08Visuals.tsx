import { useMemo, useState } from 'react';
import type { SectionVisualId } from '../../data/mathFoundationSyllabus';
import { KatexInline } from '../KatexInline';
import { LatexInlineText } from '../LatexDocument';

type FourierWavePreset = 'square' | 'sawtooth' | 'triangle';

function FourierPartialSumsVisual() {
  const [wave, setWave] = useState<FourierWavePreset>('square');
  const [numHarmonics, setNumHarmonics] = useState(5);
  const [periodScale, setPeriodScale] = useState(1.0);

  const L = Math.PI * periodScale;

  const { exactPts, approxPts, harmonics, rmsError } = useMemo(() => {
    const evalExact = (x: number): number => {
      const u = ((((x + L) % (2 * L)) + 2 * L) % (2 * L)) - L;
      if (wave === 'square') return u >= 0 ? 1 : -1;
      if (wave === 'sawtooth') return u / L;
      return 1 - (2 * Math.abs(u)) / L;
    };

    const coeffs: Array<{ n: number; amp: number; kind: 'cos' | 'sin' }> = [];
    for (let n = 1; n <= Math.max(numHarmonics, 8); n += 1) {
      if (wave === 'square') {
        coeffs.push({ n, amp: n % 2 === 1 ? 4 / (n * Math.PI) : 0, kind: 'sin' });
      } else if (wave === 'sawtooth') {
        coeffs.push({ n, amp: (2 * (n % 2 === 1 ? 1 : -1)) / (n * Math.PI), kind: 'sin' });
      } else {
        coeffs.push({ n, amp: n % 2 === 1 ? 8 / (Math.PI * Math.PI * n * n) : 0, kind: 'cos' });
      }
    }

    const evalApprox = (x: number): number => {
      let s = 0;
      for (let n = 1; n <= numHarmonics; n += 1) {
        const c = coeffs[n - 1];
        if (!c || c.amp === 0) continue;
        const arg = (n * Math.PI * x) / L;
        s += c.kind === 'sin' ? c.amp * Math.sin(arg) : c.amp * Math.cos(arg);
      }
      return s;
    };

    const samples = 240;
    const xMin = -1.25 * L;
    const xMax = 1.25 * L;
    const exPts: Array<[number, number]> = [];
    const apPts: Array<[number, number]> = [];
    let errSq = 0;
    for (let i = 0; i <= samples; i += 1) {
      const x = xMin + ((xMax - xMin) * i) / samples;
      const fx = evalExact(x);
      const sx = evalApprox(x);
      exPts.push([x, fx]);
      apPts.push([x, sx]);
      errSq += (fx - sx) * (fx - sx);
    }
    return {
      exactPts: exPts,
      approxPts: apPts,
      harmonics: coeffs.slice(0, 8),
      rmsError: Math.sqrt(errSq / (samples + 1)),
    };
  }, [wave, numHarmonics, L]);

  const w = 640;
  const h = 290;
  const padL = 44;
  const padR = 20;
  const padT = 22;
  const padB = 34;
  const xMin = -1.25 * L;
  const xMax = 1.25 * L;
  const yMin = -1.45;
  const yMax = 1.45;
  const sx = (x: number) => padL + ((x - xMin) / (xMax - xMin)) * (w - padL - padR);
  const sy = (y: number) => padT + ((yMax - y) / (yMax - yMin)) * (h - padT - padB);

  const toPath = (pts: Array<[number, number]>, breakJumps = false) =>
    pts
      .map(([x, y], idx) => {
        if (idx === 0) return `M ${sx(x).toFixed(1)} ${sy(y).toFixed(1)}`;
        const prevY = pts[idx - 1][1];
        const cmd = breakJumps && Math.abs(y - prevY) > 0.9 ? 'M' : 'L';
        return `${cmd} ${sx(x).toFixed(1)} ${sy(y).toFixed(1)}`;
      })
      .join(' ');

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph · Trigonometric Fourier Partial Sums <KatexInline tex="S_N(x)" />
          </p>
          <span className="text-[13px] font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
            RMS Error = {rmsError.toFixed(4)}
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[2.75rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={
              wave === 'square'
                ? String.raw`S_N(x) = \dfrac{4}{\pi}\sum_{k=0}^{\lfloor(N-1)/2\rfloor}\dfrac{\sin\!\bigl((2k+1)\pi x/L\bigr)}{2k+1}`
                : wave === 'sawtooth'
                ? String.raw`S_N(x) = \dfrac{2}{\pi}\sum_{n=1}^{N}\dfrac{(-1)^{n+1}}{n}\sin\!\left(\dfrac{n\pi x}{L}\right)`
                : String.raw`S_N(x) = \dfrac{8}{\pi^2}\sum_{k=0}^{\lfloor(N-1)/2\rfloor}\dfrac{\cos\!\bigl((2k+1)\pi x/L\bigr)}{(2k+1)^2}`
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
              aria-label="Target periodic waveform and Fourier partial sum S_N(x)"
              className="h-auto w-full select-none"
            >
              <line x1={padL} y1={sy(0)} x2={w - padR} y2={sy(0)} stroke="var(--diagram-faint)" strokeWidth={1.1} />
              <line x1={sx(0)} y1={padT} x2={sx(0)} y2={h - padB} stroke="var(--diagram-faint)" strokeWidth={1.1} />
              {[-L, L].map((xv) => (
                <line
                  key={xv}
                  x1={sx(xv)}
                  y1={padT}
                  x2={sx(xv)}
                  y2={h - padB}
                  stroke="var(--diagram-faint)"
                  strokeWidth={1.1}
                  strokeDasharray="4 4"
                />
              ))}

              <path d={toPath(exactPts, wave !== 'triangle')} fill="none" stroke="var(--diagram-muted)" strokeWidth={1.8} strokeDasharray="5 4" />
              <path d={toPath(approxPts)} fill="none" stroke="var(--diagram-blue)" strokeWidth={2.5} />

              <text x={sx(-L)} y={h - 12} textAnchor="middle" fill="var(--diagram-muted)" fontSize={11}>-L</text>
              <text x={sx(0)} y={h - 12} textAnchor="middle" fill="var(--diagram-muted)" fontSize={11}>0</text>
              <text x={sx(L)} y={h - 12} textAnchor="middle" fill="var(--diagram-muted)" fontSize={11}>+L</text>
              <text x={padL - 8} y={sy(1) + 4} textAnchor="end" fill="var(--diagram-muted)" fontSize={11}>+1</text>
              <text x={padL - 8} y={sy(-1) + 4} textAnchor="end" fill="var(--diagram-muted)" fontSize={11}>-1</text>
            </svg>

            <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1.5 border-t border-slate-200/70 pt-2 text-[12px] text-slate-600 dark:border-slate-800 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-0.5 w-4 border-t-2 border-dashed border-slate-500" />
                Target <KatexInline tex="f(x)" />
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-0.5 w-4 bg-blue-700 dark:bg-blue-400" />
                Partial Sum <KatexInline tex="S_N(x)" />
              </span>
            </div>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-3 gap-1.5 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
            {(
              [
                ['square', 'Square'],
                ['sawtooth', 'Sawtooth'],
                ['triangle', 'Triangle'],
              ] as const
            ).map(([wid, label]) => (
              <button
                key={wid}
                type="button"
                onClick={() => setWave(wid)}
                className={`rounded-md px-2 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  wave === wid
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
              <label htmlFor="fourier-n" className="font-medium text-slate-700 dark:text-slate-200">
                Harmonics <KatexInline tex="N" />
              </label>
              <span className="font-semibold tabular-nums">{numHarmonics}</span>
            </div>
            <input
              id="fourier-n"
              type="range"
              min={1}
              max={25}
              step={1}
              value={numHarmonics}
              onChange={(e) => setNumHarmonics(parseInt(e.target.value, 10))}
              className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label htmlFor="fourier-l" className="font-medium text-slate-700 dark:text-slate-200">
                Half-Period <KatexInline tex="L/\pi" />
              </label>
              <span className="font-semibold tabular-nums">{periodScale.toFixed(2)}</span>
            </div>
            <input
              id="fourier-l"
              type="range"
              min={0.6}
              max={1.5}
              step={0.05}
              value={periodScale}
              onChange={(e) => setPeriodScale(parseFloat(e.target.value))}
              className="mt-1.5 w-full accent-emerald-700 cursor-pointer dark:accent-emerald-400"
            />
          </div>

          <div className="space-y-1.5 rounded-lg border border-slate-200/80 bg-slate-50/70 px-3.5 py-3 text-[12px] tabular-nums dark:border-slate-800 dark:bg-slate-800/60">
            <p className="font-semibold text-slate-700 dark:text-slate-200">First 8 Harmonic Amplitudes</p>
            <div className="grid grid-cols-4 gap-1.5 pt-1">
              {harmonics.map((hm) => (
                <div key={hm.n} className="rounded bg-white px-2 py-1 text-center dark:bg-slate-900">
                  <div className="text-[10.5px] text-slate-500 dark:text-slate-400">n={hm.n}</div>
                  <div className={`font-semibold ${hm.n <= numHarmonics ? 'text-blue-700 dark:text-blue-400' : 'text-slate-400'}`}>
                    {Math.abs(hm.amp).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

type SymmetryExtMode = 'half-sine' | 'half-cosine' | 'gibbs-zoom';

function FourierSymmetryGibbsVisual() {
  const [extMode, setExtMode] = useState<SymmetryExtMode>('half-sine');
  const [nTerms, setNTerms] = useState(9);

  const { exactPts, seriesPts, maxOvershootPct, decayExponentTex } = useMemo(() => {
    const L = Math.PI;
    const evalBaseRamp = (x: number): number => {
      if (extMode === 'gibbs-zoom') {
        return x >= 0 ? 1 : -1;
      }
      if (extMode === 'half-sine') {
        const u = ((((x + L) % (2 * L)) + 2 * L) % (2 * L)) - L;
        return u / L;
      }
      const u = ((((x + L) % (2 * L)) + 2 * L) % (2 * L)) - L;
      return Math.abs(u) / L;
    };

    const evalSeries = (x: number): number => {
      if (extMode === 'gibbs-zoom') {
        let s = 0;
        for (let k = 0; k < nTerms; k += 1) {
          const m = 2 * k + 1;
          s += (4 / (m * Math.PI)) * Math.sin(m * x);
        }
        return s;
      }
      if (extMode === 'half-sine') {
        let s = 0;
        for (let n = 1; n <= nTerms; n += 1) {
          s += ((2 * (n % 2 === 1 ? 1 : -1)) / (n * Math.PI)) * Math.sin(n * x);
        }
        return s;
      }
      let s = 0.5;
      for (let n = 1; n <= nTerms; n += 1) {
        if (n % 2 === 1) {
          s += (-4 / (Math.PI * Math.PI * n * n)) * Math.cos(n * x);
        }
      }
      return s;
    };

    const xMin = extMode === 'gibbs-zoom' ? -1.1 : -Math.PI;
    const xMax = extMode === 'gibbs-zoom' ? 1.1 : Math.PI;
    const samples = 240;
    const ex: Array<[number, number]> = [];
    const sr: Array<[number, number]> = [];
    let peak = 0;
    for (let i = 0; i <= samples; i += 1) {
      const x = xMin + ((xMax - xMin) * i) / samples;
      const fx = evalBaseRamp(x);
      const sx = evalSeries(x);
      ex.push([x, fx]);
      sr.push([x, sx]);
      if (extMode === 'gibbs-zoom' && x > 0) peak = Math.max(peak, sx);
      if (extMode === 'half-sine' && x > 0 && x < Math.PI) peak = Math.max(peak, sx);
    }
    const overshoot =
      extMode === 'gibbs-zoom'
        ? Math.max(0, ((peak - 1) / 2) * 100)
        : extMode === 'half-sine'
        ? Math.max(0, ((peak - 1) / 2) * 100)
        : 0;
    return {
      exactPts: ex,
      seriesPts: sr,
      maxOvershootPct: overshoot,
      decayExponentTex: extMode === 'half-cosine' ? String.raw`O\!\left(\dfrac{1}{n^2}\right)` : String.raw`O\!\left(\dfrac{1}{n}\right)`,
    };
  }, [extMode, nTerms]);

  const w = 640;
  const h = 290;
  const padL = 44;
  const padR = 20;
  const padT = 22;
  const padB = 34;
  const xMin = extMode === 'gibbs-zoom' ? -1.1 : -Math.PI;
  const xMax = extMode === 'gibbs-zoom' ? 1.1 : Math.PI;
  const yMin = extMode === 'half-cosine' ? -0.15 : -1.35;
  const yMax = extMode === 'half-cosine' ? 1.25 : 1.35;
  const sx = (x: number) => padL + ((x - xMin) / (xMax - xMin)) * (w - padL - padR);
  const sy = (y: number) => padT + ((yMax - y) / (yMax - yMin)) * (h - padT - padB);

  const toPath = (pts: Array<[number, number]>, breakJumps = false) =>
    pts
      .map(([x, y], idx) => {
        if (idx === 0) return `M ${sx(x).toFixed(1)} ${sy(y).toFixed(1)}`;
        const prevY = pts[idx - 1][1];
        const cmd = breakJumps && Math.abs(y - prevY) > 0.7 ? 'M' : 'L';
        return `${cmd} ${sx(x).toFixed(1)} ${sy(y).toFixed(1)}`;
      })
      .join(' ');

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph · Half-Range Extensions &amp; Gibbs Overshoot
          </p>
          <span className="text-[13px] font-semibold text-amber-700 tabular-nums dark:text-amber-400">
            {extMode === 'half-cosine' ? (
              <>
                Continuous (<KatexInline tex="0\%" /> overshoot) · <KatexInline tex={decayExponentTex} />
              </>
            ) : (
              <>
                Overshoot <KatexInline tex={`\\approx ${maxOvershootPct.toFixed(2)}\\%`} /> of jump ·{' '}
                <KatexInline tex={decayExponentTex} />
              </>
            )}
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[2.75rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={
              extMode === 'half-sine'
                ? String.raw`\text{Odd Extension of } f(x) = x/\pi \text{ on } [0,\pi] \implies \text{jump at } x = \pm\pi, \;\; b_n = O(1/n)`
                : extMode === 'half-cosine'
                ? String.raw`\text{Even Extension of } f(x) = x/\pi \text{ on } [0,\pi] \implies |x|/\pi \text{ (continuous corners)}, \;\; a_n = O(1/n^2)`
                : String.raw`\text{Gibbs Peak near Jump } x=0^+: \; S_N(\pi/2N) \to \dfrac{2}{\pi}\operatorname{Si}(\pi) \approx 1.179 \;\; (\approx 8.95\% \text{ of jump})`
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
              aria-label="Half-range Fourier sine/cosine extensions and Gibbs overshoot near discontinuities"
              className="h-auto w-full select-none"
            >
              <line x1={padL} y1={sy(0)} x2={w - padR} y2={sy(0)} stroke="var(--diagram-faint)" strokeWidth={1.1} />
              <line x1={sx(0)} y1={padT} x2={sx(0)} y2={h - padB} stroke="var(--diagram-faint)" strokeWidth={1.1} />

              {extMode !== 'gibbs-zoom' && (
                <rect
                  x={sx(0)}
                  y={padT}
                  width={sx(Math.PI) - sx(0)}
                  height={h - padT - padB}
                  fill="var(--diagram-emerald)"
                  fillOpacity={0.07}
                />
              )}

              <path d={toPath(exactPts, extMode !== 'half-cosine')} fill="none" stroke="var(--diagram-muted)" strokeWidth={1.8} strokeDasharray="5 4" />
              <path d={toPath(seriesPts)} fill="none" stroke="var(--diagram-blue)" strokeWidth={2.4} />

              {/* Dirichlet midpoint marker at x = 0 */}
              {extMode === 'gibbs-zoom' && (
                <>
                  <circle cx={sx(0)} cy={sy(0)} r={4.5} fill="var(--diagram-rose)" stroke="var(--diagram-surface)" strokeWidth={1.5} />
                  <line x1={padL} y1={sy(1.17898)} x2={w - padR} y2={sy(1.17898)} stroke="var(--diagram-amber)" strokeWidth={1.2} strokeDasharray="4 4" />
                  <text x={w - padR - 4} y={sy(1.17898) - 5} textAnchor="end" fill="var(--diagram-amber)" fontSize={11} fontWeight={600}>
                    Gibbs limit 1.179
                  </text>
                </>
              )}

              <text x={sx(0)} y={h - 12} textAnchor="middle" fill="var(--diagram-muted)" fontSize={11}>0</text>
              <text x={padL - 8} y={sy(1) + 4} textAnchor="end" fill="var(--diagram-muted)" fontSize={11}>+1</text>
              <text x={padL - 8} y={sy(0) + 4} textAnchor="end" fill="var(--diagram-muted)" fontSize={11}>0</text>
              {extMode !== 'half-cosine' && (
                <text x={padL - 8} y={sy(-1) + 4} textAnchor="end" fill="var(--diagram-muted)" fontSize={11}>-1</text>
              )}
              {extMode !== 'gibbs-zoom' && (
                <>
                  <text x={sx(-Math.PI)} y={h - 12} textAnchor="middle" fill="var(--diagram-muted)" fontSize={11}>-L</text>
                  <text x={sx(Math.PI)} y={h - 12} textAnchor="middle" fill="var(--diagram-muted)" fontSize={11}>+L</text>
                  <text x={sx(Math.PI / 2)} y={padT + 14} textAnchor="middle" fill="var(--diagram-emerald)" fontSize={11} fontWeight={600}>
                    Physical Domain [0, L]
                  </text>
                  <text x={sx(-Math.PI / 2)} y={padT + 14} textAnchor="middle" fill="var(--diagram-muted)" fontSize={11}>
                    {extMode === 'half-sine' ? 'Odd Extension' : 'Even Extension'}
                  </text>
                </>
              )}
            </svg>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-1 gap-1.5">
            {(
              [
                ['half-sine', 'Odd Half-Range (Sine)'],
                ['half-cosine', 'Even Half-Range (Cosine)'],
                ['gibbs-zoom', 'Gibbs Jump Zoom ($x = 0$)'],
              ] as const
            ).map(([m, label]) => (
              <button
                key={m}
                type="button"
                onClick={() => setExtMode(m)}
                className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                  extMode === m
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
              <label htmlFor="gibbs-n" className="font-medium text-slate-700 dark:text-slate-200">
                Harmonic Terms <KatexInline tex="N" />
              </label>
              <span className="font-semibold tabular-nums">{nTerms}</span>
            </div>
            <input
              id="gibbs-n"
              type="range"
              min={1}
              max={35}
              step={1}
              value={nTerms}
              onChange={(e) => setNTerms(parseInt(e.target.value, 10))}
              className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
            />
          </div>

          <div className="space-y-1.5 rounded-lg border border-slate-200/80 bg-slate-50/70 px-3.5 py-3 text-[12.5px] text-slate-600 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-300">
            <div className="flex items-center justify-between">
              <span>Boundary at <KatexInline tex="0, L" /></span>
              <span className="font-semibold text-blue-700 dark:text-blue-400">
                <KatexInline tex={extMode === 'half-cosine' ? "f'(0)=f'(L)=0" : 'f(0)=f(L)=0'} />
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span>Decay Rate</span>
              <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                {extMode === 'half-cosine' ? (
                  <>
                    <KatexInline tex="\dfrac{1}{n^2}" /> (fast)
                  </>
                ) : (
                  <>
                    <KatexInline tex="\dfrac{1}{n}" /> (slow)
                  </>
                )}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

type ComplexSignalId = 'pulse' | 'exponential' | 'cosine';

function FourierComplexParsevalVisual() {
  const [sigId, setSigId] = useState<ComplexSignalId>('pulse');
  const [cutoffN, setCutoffN] = useState(5);
  const [shiftX0, setShiftX0] = useState(0);

  const { spectrum, totalEnergy, capturedEnergy, pctCaptured } = useMemo(() => {
    const computeCn = (n: number): { re: number; im: number } => {
      if (sigId === 'pulse') {
        const c0 = n === 0 ? 0.5 : Math.sin((n * Math.PI) / 2) / (n * Math.PI);
        const phase = -n * shiftX0;
        return { re: c0 * Math.cos(phase), im: c0 * Math.sin(phase) };
      }
      if (sigId === 'exponential') {
        // f(x) = e^{-|x|} on [-pi, pi]
        const denom = 1 + n * n;
        const c0 = ((1 - Math.exp(-Math.PI) * (n % 2 === 0 ? 1 : -1)) / (Math.PI * denom));
        const phase = -n * shiftX0;
        return { re: c0 * Math.cos(phase), im: c0 * Math.sin(phase) };
      }
      const c0 = Math.abs(n) === 2 ? 0.5 : Math.abs(n) === 1 ? 0.25 : 0;
      const phase = -n * shiftX0;
      return { re: c0 * Math.cos(phase), im: c0 * Math.sin(phase) };
    };

    const items: Array<{ n: number; mag: number; phase: number }> = [];
    let cap = 0;
    for (let n = -8; n <= 8; n += 1) {
      const { re, im } = computeCn(n);
      const mag = Math.hypot(re, im);
      const phase = Math.atan2(im, re);
      items.push({ n, mag, phase });
      if (Math.abs(n) <= cutoffN) cap += mag * mag;
    }

    let fullEnergy = 0;
    if (sigId === 'pulse') {
      fullEnergy = 0.5;
    } else if (sigId === 'exponential') {
      fullEnergy = (1 - Math.exp(-2 * Math.PI)) / (2 * Math.PI);
    } else {
      fullEnergy = 2 * (0.25 * 0.25 + 0.5 * 0.5);
    }
    const pct = fullEnergy > 0 ? Math.min(100, (cap / fullEnergy) * 100) : 100;
    return { spectrum: items, totalEnergy: fullEnergy, capturedEnergy: cap, pctCaptured: pct };
  }, [sigId, cutoffN, shiftX0]);

  const w = 640;
  const h = 285;
  const padL = 46;
  const padR = 24;
  const padT = 26;
  const padB = 40;
  const barStep = (w - padL - padR) / 17;
  const maxMag = Math.max(...spectrum.map((s) => s.mag), 0.55);
  const baseLine = h - padB;
  const plotH = baseLine - padT;

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph · Two-Sided Complex Spectrum <KatexInline tex="|c_n|" /> &amp; Parseval Power
          </p>
          <span className="text-[13px] font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
            Captured Power = {pctCaptured.toFixed(1)}%
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[2.75rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={String.raw`f(x - x_0) = \sum_{n=-\infty}^{\infty} \bigl(c_n e^{-i n x_0}\bigr)e^{i n x}, \qquad \dfrac{1}{2\pi}\int_{-\pi}^{\pi} |f(x)|^2\,dx = \sum_{n=-\infty}^{\infty} |c_n|^2`}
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
              aria-label="Two-sided Fourier magnitude spectrum for modes n = -8 to +8"
              className="h-auto w-full select-none"
            >
              <line x1={padL} y1={baseLine} x2={w - padR} y2={baseLine} stroke="var(--diagram-faint)" strokeWidth={1.2} />
              <line x1={padL + 8.5 * barStep} y1={padT} x2={padL + 8.5 * barStep} y2={baseLine} stroke="var(--diagram-faint)" strokeWidth={1.1} strokeDasharray="4 4" />

              {spectrum.map((item, idx) => {
                const bx = padL + idx * barStep + barStep * 0.2;
                const bw = barStep * 0.6;
                const bh = (item.mag / maxMag) * (plotH - 12);
                const active = Math.abs(item.n) <= cutoffN;
                return (
                  <g key={item.n}>
                    <rect
                      x={bx}
                      y={baseLine - bh}
                      width={bw}
                      height={Math.max(2, bh)}
                      rx={2}
                      fill={active ? 'var(--diagram-blue)' : 'var(--diagram-faint)'}
                      fillOpacity={active ? 0.85 : 0.45}
                    />
                    <text
                      x={bx + bw / 2}
                      y={baseLine + 14}
                      textAnchor="middle"
                      fill={active ? 'var(--diagram-blue)' : 'var(--diagram-muted)'}
                      fontSize={10.5}
                      fontWeight={active ? 700 : 400}
                    >
                      {item.n}
                    </text>
                  </g>
                );
              })}

              <text x={w / 2} y={h - 6} textAnchor="middle" fill="var(--diagram-muted)" fontSize={11}>
                Mode index n (Conjugate symmetry: |c₋ₙ| = |cₙ| for real signals)
              </text>
            </svg>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-1 gap-1.5">
            {(
              [
                ['pulse', 'Boxcar Pulse (50% Duty)'],
                ['exponential', 'Symmetric Exponential'],
                ['cosine', 'Dual-Mode Beat cos(x)/2 + cos(2x)'],
              ] as const
            ).map(([sid, label]) => (
              <button
                key={sid}
                type="button"
                onClick={() => setSigId(sid)}
                className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                  sigId === sid
                    ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                }`}
              >
                {label}
                {sid === 'exponential' && (
                  <>
                    {' '}
                    <KatexInline tex="e^{-|x|}" />
                  </>
                )}
              </button>
            ))}
          </div>

          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label htmlFor="parseval-n" className="font-medium text-slate-700 dark:text-slate-200">
                Bandwidth Cutoff <KatexInline tex="|n| \le N" />
              </label>
              <span className="font-semibold tabular-nums">{cutoffN}</span>
            </div>
            <input
              id="parseval-n"
              type="range"
              min={0}
              max={8}
              step={1}
              value={cutoffN}
              onChange={(e) => setCutoffN(parseInt(e.target.value, 10))}
              className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label htmlFor="parseval-shift" className="font-medium text-slate-700 dark:text-slate-200">
                Spatial Shift <KatexInline tex="x_0" />
              </label>
              <span className="font-semibold tabular-nums">{shiftX0.toFixed(2)} rad</span>
            </div>
            <input
              id="parseval-shift"
              type="range"
              min={-1.5}
              max={1.5}
              step={0.1}
              value={shiftX0}
              onChange={(e) => setShiftX0(parseFloat(e.target.value))}
              className="mt-1.5 w-full accent-emerald-700 cursor-pointer dark:accent-emerald-400"
            />
          </div>

          <div className="space-y-1.5 rounded-lg border border-slate-200/80 bg-slate-50/70 px-3.5 py-3 text-[12.5px] tabular-nums dark:border-slate-800 dark:bg-slate-800/60">
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>Sum <KatexInline tex="\sum_{-N}^N |c_n|^2" /></span>
              <span className="font-semibold text-blue-700 dark:text-blue-400">{capturedEnergy.toFixed(4)}</span>
            </div>
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>Exact Mean Power</span>
              <span className="font-semibold text-emerald-700 dark:text-emerald-400">{totalEnergy.toFixed(4)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

type FTTransformPreset = 'gaussian' | 'fid-lorentzian' | 'boxcar-sinc';

function FourierTransformPairsVisual() {
  const [preset, setPreset] = useState<FTTransformPreset>('fid-lorentzian');
  const [decayA, setDecayA] = useState(0.8);
  const [omega0, setOmega0] = useState(2.8);

  const { timePts, freqPts, fwhm } = useMemo(() => {
    const tPts: Array<[number, number]> = [];
    const fPts: Array<[number, number]> = [];
    const n = 200;

    if (preset === 'gaussian') {
      for (let i = 0; i <= n; i += 1) {
        const t = -3.6 + (7.2 * i) / n;
        tPts.push([t, Math.exp(-decayA * t * t)]);
        const w = -6 + (12 * i) / n;
        const gHat = Math.sqrt(Math.PI / decayA) * Math.exp(-(w * w) / (4 * decayA));
        fPts.push([w, gHat]);
      }
      return {
        timePts: tPts,
        freqPts: fPts,
        fwhm: 4 * Math.sqrt(decayA * Math.LN2),
      };
    }

    if (preset === 'fid-lorentzian') {
      for (let i = 0; i <= n; i += 1) {
        const t = -0.4 + (4.4 * i) / n;
        const val = t >= 0 ? Math.exp(-decayA * t) * Math.cos(omega0 * t) : 0;
        tPts.push([t, val]);
        const w = -6 + (12 * i) / n;
        // Real absorption part of 1/(a + i(w - w0)) + 1/(a + i(w + w0))
        const absPlus = decayA / (decayA * decayA + Math.pow(w - omega0, 2));
        const absMinus = decayA / (decayA * decayA + Math.pow(w + omega0, 2));
        fPts.push([w, 0.5 * (absPlus + absMinus)]);
      }
      return {
        timePts: tPts,
        freqPts: fPts,
        fwhm: 2 * decayA,
      };
    }

    // boxcar-sinc: rect of half-width T = 1 / decayA
    const halfT = Math.min(2.6, 1.4 / decayA);
    for (let i = 0; i <= n; i += 1) {
      const t = -3.2 + (6.4 * i) / n;
      tPts.push([t, Math.abs(t) <= halfT ? 1 : 0]);
      const w = -6 + (12 * i) / n;
      const val = Math.abs(w) < 1e-4 ? 2 * halfT : (2 * Math.sin(w * halfT)) / w;
      fPts.push([w, val]);
    }
    return {
      timePts: tPts,
      freqPts: fPts,
      fwhm: (3.79 / halfT),
    };
  }, [preset, decayA, omega0]);

  const w = 640;
  const h = 290;
  const midX = 320;

  const mapBox = (pts: Array<[number, number]>, x0: number, x1: number, yMin: number, yMax: number) => {
    const txMin = pts[0][0];
    const txMax = pts[pts.length - 1][0];
    return pts
      .map(([xv, yv], i) => {
        const px = x0 + ((xv - txMin) / (txMax - txMin)) * (x1 - x0);
        const py = 30 + ((yMax - yv) / (yMax - yMin)) * (h - 68);
        return `${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`;
      })
      .join(' ');
  };

  const maxFreqY = Math.max(...freqPts.map((p) => p[1]), 1.2);
  const minFreqY = Math.min(...freqPts.map((p) => p[1]), -0.15);

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph · Time-Domain Signal vs. Continuous Fourier Spectrum
          </p>
          <span className="text-[13px] font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
            Linewidth <KatexInline tex={`\\Delta\\omega \\approx ${fwhm.toFixed(2)}`} /> rad/s
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[2.75rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={
              preset === 'fid-lorentzian'
                ? String.raw`\mathcal{F}\!\bigl\{u(t)e^{-a t}\cos(\omega_0 t)\bigr\} \;\xrightarrow{\;\mathrm{Re}\;}\; \text{Lorentzian NMR Peaks at } \pm\omega_0 \text{ (FWHM} = 2a\text{)}`
                : preset === 'gaussian'
                ? String.raw`e^{-a t^2} \;\xleftrightarrow{\;\mathcal{F}\;}\; \sqrt{\dfrac{\pi}{a}}\,e^{-\omega^2 / (4a)} \qquad (\text{narrow time} \iff \text{wide spectrum})`
                : String.raw`\Pi(t/2T) \;\xleftrightarrow{\;\mathcal{F}\;}\; 2T\,\operatorname{sinc}(\omega T) = \dfrac{2\sin(\omega T)}{\omega}`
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
              aria-label="Dual panel showing time-domain signal f(t) and frequency-domain Fourier transform"
              className="h-auto w-full select-none"
            >
              <line x1={midX} y1={14} x2={midX} y2={h - 14} stroke="var(--diagram-faint)" strokeWidth={1.3} />
              <text x={155} y={20} textAnchor="middle" fill="var(--diagram-blue)" fontSize={11.5} fontWeight={700}>
                Time Domain f(t)
              </text>
              <text x={485} y={20} textAnchor="middle" fill="var(--diagram-emerald)" fontSize={11.5} fontWeight={700}>
                Frequency Domain Re F(ω)
              </text>

              <line x1={22} y1={30 + ((1.15 - 0) / (1.15 - (-1.1))) * (h - 68)} x2={midX - 18} y2={30 + ((1.15 - 0) / (1.15 - (-1.1))) * (h - 68)} stroke="var(--diagram-faint)" strokeWidth={1} />
              <line x1={midX + 18} y1={30 + ((maxFreqY * 1.1 - 0) / (maxFreqY * 1.1 - (minFreqY - 0.1))) * (h - 68)} x2={w - 20} y2={30 + ((maxFreqY * 1.1 - 0) / (maxFreqY * 1.1 - (minFreqY - 0.1))) * (h - 68)} stroke="var(--diagram-faint)" strokeWidth={1} />
              <line
                x1={22 + ((0 - timePts[0][0]) / (timePts[timePts.length - 1][0] - timePts[0][0])) * (midX - 40)}
                y1={28}
                x2={22 + ((0 - timePts[0][0]) / (timePts[timePts.length - 1][0] - timePts[0][0])) * (midX - 40)}
                y2={h - 28}
                stroke="var(--diagram-faint)"
                strokeWidth={1}
                strokeDasharray="3 3"
              />
              <line x1={(midX + 18 + w - 20) / 2} y1={28} x2={(midX + 18 + w - 20) / 2} y2={h - 28} stroke="var(--diagram-faint)" strokeWidth={1} strokeDasharray="3 3" />
              <path d={mapBox(timePts, 22, midX - 18, -1.1, 1.15)} fill="none" stroke="var(--diagram-blue)" strokeWidth={2.3} />
              <path d={mapBox(freqPts, midX + 18, w - 20, minFreqY - 0.1, maxFreqY * 1.1)} fill="none" stroke="var(--diagram-emerald)" strokeWidth={2.3} />

              <text x={155} y={h - 10} textAnchor="middle" fill="var(--diagram-muted)" fontSize={11}>t</text>
              <text x={485} y={h - 10} textAnchor="middle" fill="var(--diagram-muted)" fontSize={11}>ω</text>
            </svg>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-1 gap-1.5">
            {(
              [
                ['fid-lorentzian', String.raw`Damped FID $\leftrightarrow$ Lorentzian (NMR)`],
                ['gaussian', String.raw`Gaussian $\leftrightarrow$ Gaussian`],
                ['boxcar-sinc', String.raw`Rect Pulse $\leftrightarrow$ Sinc Spectrum`],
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
              <label htmlFor="ft-decay" className="font-medium text-slate-700 dark:text-slate-200">
                {preset === 'fid-lorentzian' ? 'Relaxation Rate a' : preset === 'gaussian' ? 'Compression a' : 'Inverse Width a'}
              </label>
              <span className="font-semibold tabular-nums">{decayA.toFixed(2)}</span>
            </div>
            <input
              id="ft-decay"
              type="range"
              min={0.3}
              max={2.0}
              step={0.05}
              value={decayA}
              onChange={(e) => setDecayA(parseFloat(e.target.value))}
              className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
            />
          </div>

          {preset === 'fid-lorentzian' && (
            <div>
              <div className="flex items-center justify-between text-[13px]">
                <label htmlFor="ft-w0" className="font-medium text-slate-700 dark:text-slate-200">
                  Resonance <KatexInline tex="\omega_0" />
                </label>
                <span className="font-semibold tabular-nums">{omega0.toFixed(2)} rad/s</span>
              </div>
              <input
                id="ft-w0"
                type="range"
                min={0.5}
                max={4.5}
                step={0.1}
                value={omega0}
                onChange={(e) => setOmega0(parseFloat(e.target.value))}
                className="mt-1.5 w-full accent-emerald-700 cursor-pointer dark:accent-emerald-400"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

type ConvUncMode = 'uncertainty' | 'convolution';

function FourierConvolutionUncertaintyVisual() {
  const [mode, setMode] = useState<ConvUncMode>('uncertainty');
  const [sigmaX, setSigmaX] = useState(0.85);
  const [convWidth, setConvWidth] = useState(0.9);

  const sigmaP = 0.5 / sigmaX;

  const { leftPts, rightPts } = useMemo(() => {
    const n = 180;
    const lPts: Array<[number, number]> = [];
    const rPts: Array<[number, number]> = [];

    if (mode === 'uncertainty') {
      for (let i = 0; i <= n; i += 1) {
        const x = -3.4 + (6.8 * i) / n;
        const probX = (1 / (Math.sqrt(2 * Math.PI) * sigmaX)) * Math.exp(-(x * x) / (2 * sigmaX * sigmaX));
        lPts.push([x, probX]);

        const p = -3.4 + (6.8 * i) / n;
        const probP = (1 / (Math.sqrt(2 * Math.PI) * sigmaP)) * Math.exp(-(p * p) / (2 * sigmaP * sigmaP));
        rPts.push([p, probP]);
      }
      return { leftPts: lPts, rightPts: rPts };
    }

    // Convolution: Rect[-1, 1] * Rect[-convWidth, convWidth] / (2*convWidth)
    const a = 1.0;
    const b = convWidth;
    for (let i = 0; i <= n; i += 1) {
      const t = -2.6 + (5.2 * i) / n;
      lPts.push([t, Math.abs(t) <= a ? 1 : 0]);
      // Normalized box kernel smoothed output
      const lo = Math.max(-a, t - b);
      const hi = Math.min(a, t + b);
      const conv = hi > lo ? (hi - lo) / (2 * b) : 0;
      rPts.push([t, conv]);
    }
    return { leftPts: lPts, rightPts: rPts };
  }, [mode, sigmaX, sigmaP, convWidth]);

  const w = 640;
  const h = 290;
  const midX = 320;
  const maxY = mode === 'uncertainty' ? Math.max(1.05, ...leftPts.map((p) => p[1]), ...rightPts.map((p) => p[1])) : 1.25;

  const mapPanel = (pts: Array<[number, number]>, x0: number, x1: number) => {
    const xMin = pts[0][0];
    const xMax = pts[pts.length - 1][0];
    return pts
      .map(([xv, yv], i) => {
        const px = x0 + ((xv - xMin) / (xMax - xMin)) * (x1 - x0);
        const py = 32 + ((maxY - yv) / maxY) * (h - 70);
        return `${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`;
      })
      .join(' ');
  };

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph ·{' '}
            {mode === 'uncertainty' ? (
              <>
                Fourier Duality &amp; Heisenberg Uncertainty (<KatexInline tex="\hbar = 1" />)
              </>
            ) : (
              'Slit-Function Convolution Broadening'
            )}
          </p>
          <span className="text-[13px] font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
            {mode === 'uncertainty' ? (
              <KatexInline
                tex={`\\Delta x \\cdot \\Delta p = ${(sigmaX * sigmaP).toFixed(2)} = \\dfrac{\\hbar}{2}`}
              />
            ) : (
              `Output Base Half-Width = ${(1 + convWidth).toFixed(2)}`
            )}
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[2.75rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={
              mode === 'uncertainty'
                ? String.raw`\Delta x\,\Delta p \ge \dfrac{\hbar}{2}, \qquad \sigma_p = \dfrac{\hbar}{2\sigma_x} \;\; (\text{minimum uncertainty for Gaussians})`
                : String.raw`(f * g)(t) = \int_{-\infty}^{\infty} f(\tau)g(t-\tau)\,d\tau \;\xleftrightarrow{\;\mathcal{F}\;}\; \hat{f}(\omega)\,\hat{g}(\omega)`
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
              aria-label="Position vs momentum probability distributions or convolution broadening"
              className="h-auto w-full select-none"
            >
              <line x1={midX} y1={14} x2={midX} y2={h - 14} stroke="var(--diagram-faint)" strokeWidth={1.3} />
              <line x1={22} y1={h - 38} x2={midX - 18} y2={h - 38} stroke="var(--diagram-faint)" strokeWidth={1} />
              <line x1={midX + 18} y1={h - 38} x2={w - 22} y2={h - 38} stroke="var(--diagram-faint)" strokeWidth={1} />
              <line x1={(22 + midX - 18) / 2} y1={28} x2={(22 + midX - 18) / 2} y2={h - 38} stroke="var(--diagram-faint)" strokeWidth={1} strokeDasharray="3 3" />
              <line x1={(midX + 18 + w - 22) / 2} y1={28} x2={(midX + 18 + w - 22) / 2} y2={h - 38} stroke="var(--diagram-faint)" strokeWidth={1} strokeDasharray="3 3" />

              <text x={155} y={20} textAnchor="middle" fill="var(--diagram-blue)" fontSize={11.5} fontWeight={700}>
                {mode === 'uncertainty' ? 'Position |ψ(x)|²' : 'Raw Spectrum f(t)'}
              </text>
              <text x={485} y={20} textAnchor="middle" fill="var(--diagram-emerald)" fontSize={11.5} fontWeight={700}>
                {mode === 'uncertainty' ? 'Momentum |φ(p)|²' : 'Convolved (f * g)(t)'}
              </text>

              <path d={mapPanel(leftPts, 22, midX - 18)} fill="none" stroke="var(--diagram-blue)" strokeWidth={2.4} />
              <path d={mapPanel(rightPts, midX + 18, w - 22)} fill="none" stroke="var(--diagram-emerald)" strokeWidth={2.4} />

              <text x={155} y={h - 10} textAnchor="middle" fill="var(--diagram-muted)" fontSize={11}>
                {mode === 'uncertainty' ? `x (Δx = ${sigmaX.toFixed(2)})` : 't (box width = 2.00)'}
              </text>
              <text x={485} y={h - 10} textAnchor="middle" fill="var(--diagram-muted)" fontSize={11}>
                {mode === 'uncertainty' ? `p (Δp = ${sigmaP.toFixed(2)})` : `t (slit half-width = ${convWidth.toFixed(2)})`}
              </text>
            </svg>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-2 gap-1.5 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
            {(
              [
                ['uncertainty', 'Uncertainty'],
                ['convolution', 'Convolution'],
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

          {mode === 'uncertainty' ? (
            <div>
              <div className="flex items-center justify-between text-[13px]">
                <label htmlFor="unc-sx" className="font-medium text-slate-700 dark:text-slate-200">
                  Position Spread <KatexInline tex="\Delta x" />
                </label>
                <span className="font-semibold tabular-nums">{sigmaX.toFixed(2)}</span>
              </div>
              <input
                id="unc-sx"
                type="range"
                min={0.35}
                max={1.7}
                step={0.05}
                value={sigmaX}
                onChange={(e) => setSigmaX(parseFloat(e.target.value))}
                className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
              />
            </div>
          ) : (
            <div>
              <div className="flex items-center justify-between text-[13px]">
                <label htmlFor="conv-b" className="font-medium text-slate-700 dark:text-slate-200">
                  Slit Kernel Half-Width <KatexInline tex="b" />
                </label>
                <span className="font-semibold tabular-nums">{convWidth.toFixed(2)}</span>
              </div>
              <input
                id="conv-b"
                type="range"
                min={0.2}
                max={1.4}
                step={0.05}
                value={convWidth}
                onChange={(e) => setConvWidth(parseFloat(e.target.value))}
                className="mt-1.5 w-full accent-emerald-700 cursor-pointer dark:accent-emerald-400"
              />
            </div>
          )}

          <div className="space-y-1.5 rounded-lg border border-slate-200/80 bg-slate-50/70 px-3.5 py-3 text-[12.5px] tabular-nums dark:border-slate-800 dark:bg-slate-800/60">
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>{mode === 'uncertainty' ? <>Position <KatexInline tex="\Delta x" /></> : 'Signal Half-Width'}</span>
              <span className="font-semibold text-blue-700 dark:text-blue-400">
                {mode === 'uncertainty' ? sigmaX.toFixed(3) : '1.000'}
              </span>
            </div>
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>{mode === 'uncertainty' ? <>Momentum <KatexInline tex="\Delta p" /></> : 'Total Support Half-Width'}</span>
              <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                {mode === 'uncertainty' ? sigmaP.toFixed(3) : (1 + convWidth).toFixed(3)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


export default function Ch08Visuals({ visualId }: { visualId: SectionVisualId }) {
  switch (visualId) {
    case 'fourier-partial-sums':
      return <FourierPartialSumsVisual />;
    case 'fourier-symmetry-gibbs':
      return <FourierSymmetryGibbsVisual />;
    case 'fourier-complex-parseval':
      return <FourierComplexParsevalVisual />;
    case 'fourier-transform-pairs':
      return <FourierTransformPairsVisual />;
    case 'fourier-convolution-uncertainty':
      return <FourierConvolutionUncertaintyVisual />;
    default:
      return null;
  }
}
