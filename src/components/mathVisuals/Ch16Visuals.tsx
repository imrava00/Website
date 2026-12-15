import { useMemo, useState } from 'react';
import type { SectionVisualId } from '../../data/mathFoundationSyllabus';
import { KatexInline } from '../KatexInline';
import { LatexInlineText } from '../LatexDocument';

function ProbCombinatoricsBayesVisual() {
  const [mode, setMode] = useState<'microstates' | 'bayes-update'>('microstates');
  const [particleN, setParticleN] = useState(12);
  const [priorPct, setPriorPct] = useState(5);
  const [sensPct, setSensPct] = useState(95);

  const w = 640;
  const h = 290;
  const padL = 52;
  const padR = 24;
  const padT = 26;
  const padB = 42;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const microData = useMemo(() => {
    const probs: number[] = [];
    const pow2 = Math.pow(2, -particleN);
    let binom = 1;
    let maxP = 0;
    for (let k = 0; k <= particleN; k += 1) {
      if (k > 0) {
        binom = (binom * (particleN - k + 1)) / k;
      }
      const p = binom * pow2;
      probs.push(p);
      if (p > maxP) maxP = p;
    }
    const mu = particleN / 2;
    const sigma = Math.sqrt(particleN) / 2;
    const relWidth = 1 / Math.sqrt(particleN);
    return { probs, maxP, mu, sigma, relWidth };
  }, [particleN]);

  const bayesData = useMemo(() => {
    const prior = priorPct / 100;
    const sens = sensPct / 100;
    const fp = 0.04;
    const pPos = sens * prior + fp * (1 - prior);
    const post1 = (sens * prior) / pPos;
    const num2 = sens * sens * prior;
    const post2 = num2 / (num2 + fp * fp * (1 - prior));
    return { prior, sens, fp, pPos, post1, post2 };
  }, [priorPct, sensPct]);

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph · Microstate Multiplicities &amp; Bayesian Updating
          </p>
          <span className="text-[13px] font-semibold tabular-nums text-slate-700 dark:text-slate-300">
            {mode === 'microstates' ? (
              <KatexInline tex={`\\dfrac{\\sigma}{\\mu} = \\dfrac{1}{\\sqrt{${particleN}}} = ${microData.relWidth.toFixed(3)}`} />
            ) : (
              <KatexInline tex={`P(D \\mid +) = ${(bayesData.post1 * 100).toFixed(1)}\\%`} />
            )}
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[2.75rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={
              mode === 'microstates'
                ? String.raw`\Omega(n_1) = \dfrac{N!}{n_1!(N - n_1)!},\qquad P(n_1) = \Omega(n_1)\,2^{-N},\qquad \mu = ${microData.mu.toFixed(1)},\;\sigma = ${microData.sigma.toFixed(2)}`
                : String.raw`P(D \mid +) = \dfrac{P(+\mid D)\,P(D)}{P(+\mid D)\,P(D) + P(+\mid D^c)\,P(D^c)} = ${(bayesData.post1).toFixed(4)},\qquad P(D \mid +,+) = ${(bayesData.post2).toFixed(4)}`
            }
            className="katex-wrap"
          />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            {mode === 'microstates' ? (
              <svg
                viewBox={`0 0 ${w} ${h}`}
                role="img"
                aria-label="Symmetric binomial probability distribution over lattice microstates showing relative width narrowing as particle count N increases"
                className="h-auto w-full select-none"
              >
                <line x1={padL} y1={h - padB} x2={w - padR} y2={h - padB} stroke="var(--diagram-faint)" strokeWidth={1.3} />
                <line x1={padL} y1={padT} x2={padL} y2={h - padB} stroke="var(--diagram-faint)" strokeWidth={1.3} />
                {microData.probs.map((p, k) => {
                  const barSlot = plotW / (particleN + 1);
                  const barW = Math.max(6, barSlot * 0.72);
                  const cx = padL + (k + 0.5) * barSlot;
                  const barH = (p / (microData.maxP * 1.12)) * plotH;
                  const isPeak = k === particleN / 2;
                  return (
                    <g key={k}>
                      <rect
                        x={cx - barW / 2}
                        y={h - padB - barH}
                        width={barW}
                        height={barH}
                        rx={2}
                        fill={isPeak ? 'var(--diagram-emerald)' : 'var(--diagram-blue)'}
                        fillOpacity={isPeak ? 0.88 : 0.68}
                      />
                      {(particleN <= 14 || k % 2 === 0) && (
                        <text
                          x={cx}
                          y={h - padB + 16}
                          textAnchor="middle"
                          fill="var(--diagram-muted)"
                          fontSize={10.5}
                          fontWeight={600}
                        >
                          {k}
                        </text>
                      )}
                    </g>
                  );
                })}
                {[-1, 1].map((sign) => {
                  const kBound = microData.mu + sign * microData.sigma;
                  const barSlot = plotW / (particleN + 1);
                  const xLine = padL + (kBound + 0.5) * barSlot;
                  return (
                    <line
                      key={sign}
                      x1={xLine}
                      y1={padT}
                      x2={xLine}
                      y2={h - padB}
                      stroke="var(--diagram-amber)"
                      strokeWidth={1.5}
                      strokeDasharray="4 4"
                    />
                  );
                })}
                <text x={padL + plotW * 0.5} y={h - 6} textAnchor="middle" fill="var(--diagram-muted)" fontSize={11} fontWeight={600}>
                  Left-side count n₁ (dashed lines: μ ± σ)
                </text>
                <text x={padL + 8} y={padT + 10} fill="var(--diagram-emerald)" fontSize={11} fontWeight={700}>
                  Peak P({particleN / 2}) = {microData.maxP.toFixed(3)}
                </text>
              </svg>
            ) : (
              <svg
                viewBox={`0 0 ${w} ${h}`}
                role="img"
                aria-label="Comparison of prior probability, single positive test posterior, and two-test sequential posterior"
                className="h-auto w-full select-none"
              >
                {[0, 0.25, 0.5, 0.75, 1.0].map((tick) => {
                  const x = 148 + tick * (w - 196);
                  return (
                    <g key={tick}>
                      <line x1={x} y1={34} x2={x} y2={h - 46} stroke="var(--diagram-faint)" strokeWidth={1} strokeDasharray="3 3" />
                      <text x={x} y={h - 24} textAnchor="middle" fill="var(--diagram-muted)" fontSize={10.5} fontWeight={600}>
                        {Math.round(tick * 100)}%
                      </text>
                    </g>
                  );
                })}
                {(
                  [
                    { label: 'Prior P(D)', val: bayesData.prior, color: 'var(--diagram-muted)', y: 58 },
                    { label: 'After 1 Test P(D|+)', val: bayesData.post1, color: 'var(--diagram-blue)', y: 120 },
                    { label: 'After 2 Tests P(D|+,+)', val: bayesData.post2, color: 'var(--diagram-emerald)', y: 182 },
                  ] as const
                ).map((row) => {
                  const maxBarW = w - 196;
                  const barW = Math.max(4, row.val * maxBarW);
                  return (
                    <g key={row.label}>
                      <text x={136} y={row.y + 20} textAnchor="end" fill="var(--diagram-ink)" fontSize={11.5} fontWeight={700}>
                        {row.label}
                      </text>
                      <rect x={148} y={row.y} width={maxBarW} height={30} rx={5} fill="var(--diagram-faint)" fillOpacity={0.25} />
                      <rect x={148} y={row.y} width={barW} height={30} rx={5} fill={row.color} fillOpacity={0.85} />
                      <text
                        x={Math.min(148 + barW + 8, w - 42)}
                        y={row.y + 20}
                        fill="var(--diagram-ink)"
                        fontSize={11.5}
                        fontWeight={700}
                      >
                        {(row.val * 100).toFixed(1)}%
                      </text>
                    </g>
                  );
                })}
                <text x={w * 0.56} y={h - 6} textAnchor="middle" fill="var(--diagram-muted)" fontSize={10.5} fontWeight={600}>
                  False positive rate fixed at P(+ | Dᶜ) = 4.0% per test
                </text>
              </svg>
            )}
            <p className="mt-2 text-center text-[11.5px] leading-relaxed text-slate-500 dark:text-slate-400">
              {mode === 'microstates' ? (
                <>
                  Symmetric binomial occupancy sharpens as <KatexInline tex="N" /> grows, suppressing relative fluctuations as <KatexInline tex="N^{-1/2}" />
                </>
              ) : (
                <>
                  Even with high test sensitivity, a rare prior <KatexInline tex="P(D)" /> requires a second independent test to raise posterior confidence
                </>
              )}
            </p>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-1 gap-1.5">
            <button
              type="button"
              onClick={() => setMode('microstates')}
              className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                mode === 'microstates'
                  ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              <LatexInlineText text={String.raw`Two-State Microstates ($\Omega(n_1)$)`} />
            </button>
            <button
              type="button"
              onClick={() => setMode('bayes-update')}
              className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                mode === 'bayes-update'
                  ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              <LatexInlineText text={String.raw`Sequential Bayes' Updating ($P(D\mid +)$)`} />
            </button>
          </div>

          {mode === 'microstates' ? (
            <div>
              <div className="flex items-center justify-between text-[13px]">
                <label htmlFor="c16-1-n" className="font-medium text-slate-700 dark:text-slate-200">
                  Particle Count <KatexInline tex="N" />
                </label>
                <span className="font-semibold tabular-nums">
                  <KatexInline tex={`N = ${particleN}`} />
                </span>
              </div>
              <input
                id="c16-1-n"
                type="range"
                min={4}
                max={24}
                step={2}
                value={particleN}
                onChange={(e) => setParticleN(parseInt(e.target.value, 10))}
                className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
              />
            </div>
          ) : (
            <>
              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label htmlFor="c16-1-prior" className="font-medium text-slate-700 dark:text-slate-200">
                    Prior Prevalence <KatexInline tex="P(D)" />
                  </label>
                  <span className="font-semibold tabular-nums">
                    <KatexInline tex={`${priorPct}\\%`} />
                  </span>
                </div>
                <input
                  id="c16-1-prior"
                  type="range"
                  min={1}
                  max={30}
                  step={1}
                  value={priorPct}
                  onChange={(e) => setPriorPct(parseInt(e.target.value, 10))}
                  className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
                />
              </div>
              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label htmlFor="c16-1-sens" className="font-medium text-slate-700 dark:text-slate-200">
                    Sensitivity <KatexInline tex="P(+\mid D)" />
                  </label>
                  <span className="font-semibold tabular-nums">
                    <KatexInline tex={`${sensPct}\\%`} />
                  </span>
                </div>
                <input
                  id="c16-1-sens"
                  type="range"
                  min={70}
                  max={99}
                  step={1}
                  value={sensPct}
                  onChange={(e) => setSensPct(parseInt(e.target.value, 10))}
                  className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
                />
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function ProbDistributionsMomentsVisual() {
  const [mode, setMode] = useState<'poisson-vs-binomial' | 'maxwell-boltzmann'>('poisson-vs-binomial');
  const [trialsN, setTrialsN] = useState(12);
  const [lambdaVal, setLambdaVal] = useState(4.0);
  const [scaleA, setScaleA] = useState(0.9);

  const w = 640;
  const h = 290;
  const padL = 48;
  const padR = 22;
  const padT = 24;
  const padB = 38;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const discreteData = useMemo(() => {
    const maxK = 12;
    const p = lambdaVal / trialsN;
    const rows: Array<{ k: number; binom: number; pois: number }> = [];
    let maxProb = 0;
    let maxDiff = 0;
    let fact = 1;
    for (let k = 0; k <= maxK; k += 1) {
      if (k > 0) fact *= k;
      const pois = (Math.pow(lambdaVal, k) * Math.exp(-lambdaVal)) / fact;
      let binom = 0;
      if (k <= trialsN) {
        let c = 1;
        for (let j = 1; j <= k; j += 1) {
          c = (c * (trialsN - j + 1)) / j;
        }
        binom = c * Math.pow(p, k) * Math.pow(1 - p, trialsN - k);
      }
      rows.push({ k, binom, pois });
      maxProb = Math.max(maxProb, binom, pois);
      maxDiff = Math.max(maxDiff, Math.abs(binom - pois));
    }
    return { rows, maxProb: Math.max(0.22, maxProb * 1.12), maxDiff, p };
  }, [trialsN, lambdaVal]);

  const mbData = useMemo(() => {
    const vMax = 4.6;
    const vMp = Math.SQRT2 * scaleA;
    const vMean = Math.sqrt(8 / Math.PI) * scaleA;
    const vRms = Math.sqrt(3) * scaleA;
    const pdf = (v: number) =>
      Math.sqrt(2 / Math.PI) * ((v * v) / Math.pow(scaleA, 3)) * Math.exp(-(v * v) / (2 * scaleA * scaleA));
    const yPeak = pdf(vMp);
    const yMax = Math.max(0.9, yPeak * 1.16);
    const mapX = (v: number) => padL + (v / vMax) * plotW;
    const mapY = (y: number) => padT + (1 - y / yMax) * plotH;
    const pts: string[] = [];
    const steps = 160;
    for (let i = 0; i <= steps; i += 1) {
      const v = (vMax * i) / steps;
      pts.push(`${i === 0 ? 'M' : 'L'} ${mapX(v).toFixed(1)} ${mapY(pdf(v)).toFixed(1)}`);
    }
    return { path: pts.join(' '), vMp, vMean, vRms, mapX, mapY, pdf };
  }, [scaleA, plotW, plotH]);

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph · Poisson Rare-Event Limit &amp; Maxwell–Boltzmann Speeds
          </p>
          <span className="text-[13px] font-semibold tabular-nums text-slate-700 dark:text-slate-300">
            {mode === 'poisson-vs-binomial' ? (
              <KatexInline tex={`\\max_k |P_B(k) - P_P(k)| = ${discreteData.maxDiff.toFixed(4)}`} />
            ) : (
              <KatexInline tex={`v_{\\text{mp}} = ${mbData.vMp.toFixed(2)},\\;v_{\\text{rms}} = ${mbData.vRms.toFixed(2)}`} />
            )}
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[2.75rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={
              mode === 'poisson-vs-binomial'
                ? String.raw`B(N=${trialsN},\,p=${discreteData.p.toFixed(3)}) \longrightarrow \operatorname{Pois}(\lambda = ${lambdaVal.toFixed(1)}),\qquad P(k) = \dfrac{\lambda^k e^{-\lambda}}{k!}`
                : String.raw`f(v) = \sqrt{\dfrac{2}{\pi}}\,\dfrac{v^2}{a^3}\,e^{-v^2/(2a^2)},\qquad v_{\text{mp}} = \sqrt{2}\,a < \langle v \rangle = \sqrt{\dfrac{8}{\pi}}\,a < v_{\text{rms}} = \sqrt{3}\,a`
            }
            className="katex-wrap"
          />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            {mode === 'poisson-vs-binomial' ? (
              <svg
                viewBox={`0 0 ${w} ${h}`}
                role="img"
                aria-label="Overlay of Binomial bars and Poisson limit dots as trial count N grows at fixed mean lambda"
                className="h-auto w-full select-none"
              >
                <line x1={padL} y1={h - padB} x2={w - padR} y2={h - padB} stroke="var(--diagram-faint)" strokeWidth={1.3} />
                <line x1={padL} y1={padT} x2={padL} y2={h - padB} stroke="var(--diagram-faint)" strokeWidth={1.3} />
                {discreteData.rows.map((row) => {
                  const slot = plotW / discreteData.rows.length;
                  const cx = padL + (row.k + 0.5) * slot;
                  const barW = slot * 0.58;
                  const barH = (row.binom / discreteData.maxProb) * plotH;
                  const dotY = h - padB - (row.pois / discreteData.maxProb) * plotH;
                  return (
                    <g key={row.k}>
                      <rect
                        x={cx - barW / 2}
                        y={h - padB - barH}
                        width={barW}
                        height={barH}
                        rx={2}
                        fill="var(--diagram-blue)"
                        fillOpacity={0.55}
                      />
                      <circle cx={cx} cy={dotY} r={4.5} fill="var(--diagram-emerald)" stroke="white" strokeWidth={1.3} />
                      <text x={cx} y={h - padB + 16} textAnchor="middle" fill="var(--diagram-muted)" fontSize={10.5} fontWeight={600}>
                        {row.k}
                      </text>
                    </g>
                  );
                })}
                <text x={w - padR - 4} y={padT + 12} textAnchor="end" fill="var(--diagram-blue)" fontSize={11} fontWeight={700}>
                  Bars: Binomial(N, λ/N)
                </text>
                <text x={w - padR - 4} y={padT + 28} textAnchor="end" fill="var(--diagram-emerald)" fontSize={11} fontWeight={700}>
                  Dots: Poisson(λ)
                </text>
              </svg>
            ) : (
              <svg
                viewBox={`0 0 ${w} ${h}`}
                role="img"
                aria-label="Maxwell-Boltzmann molecular speed distribution with most probable, mean, and root-mean-square speed markers"
                className="h-auto w-full select-none"
              >
                <line x1={padL} y1={h - padB} x2={w - padR} y2={h - padB} stroke="var(--diagram-faint)" strokeWidth={1.3} />
                <line x1={padL} y1={padT} x2={padL} y2={h - padB} stroke="var(--diagram-faint)" strokeWidth={1.3} />
                <path d={mbData.path} fill="none" stroke="var(--diagram-blue)" strokeWidth={2.8} />
                {(
                  [
                    { label: 'v_mp', v: mbData.vMp, color: 'var(--diagram-amber)', yOff: 12 },
                    { label: '<v>', v: mbData.vMean, color: 'var(--diagram-emerald)', yOff: 27 },
                    { label: 'v_rms', v: mbData.vRms, color: 'var(--diagram-rose)', yOff: 42 },
                  ] as const
                ).map((m) => (
                  <g key={m.label}>
                    <line
                      x1={mbData.mapX(m.v)}
                      y1={mbData.mapY(mbData.pdf(m.v))}
                      x2={mbData.mapX(m.v)}
                      y2={h - padB}
                      stroke={m.color}
                      strokeWidth={1.8}
                      strokeDasharray="4 4"
                    />
                    <circle cx={mbData.mapX(m.v)} cy={mbData.mapY(mbData.pdf(m.v))} r={4} fill={m.color} />
                    <text x={w - padR - 4} y={padT + m.yOff} textAnchor="end" fill={m.color} fontSize={11} fontWeight={700}>
                      {m.label} = {m.v.toFixed(2)}
                    </text>
                  </g>
                ))}
                <text x={padL + plotW * 0.5} y={h - 8} textAnchor="middle" fill="var(--diagram-muted)" fontSize={11} fontWeight={600}>
                  Dimensionless Speed v
                </text>
              </svg>
            )}
            <p className="mt-2 text-center text-[11.5px] leading-relaxed text-slate-500 dark:text-slate-400">
              {mode === 'poisson-vs-binomial' ? (
                <>
                  Increasing <KatexInline tex="N" /> at fixed <KatexInline tex="\lambda = Np" /> drives the binomial bars onto the limiting Poisson dots
                </>
              ) : (
                <>
                  Rightward skew of <KatexInline tex="v^2 e^{-v^2/(2a^2)}" /> enforces the invariant ordering <KatexInline tex="v_{\text{mp}} < \langle v \rangle < v_{\text{rms}}" />
                </>
              )}
            </p>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-1 gap-1.5">
            <button
              type="button"
              onClick={() => setMode('poisson-vs-binomial')}
              className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                mode === 'poisson-vs-binomial'
                  ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              <LatexInlineText text={String.raw`Poisson Limit of $B(N, \lambda/N)$`} />
            </button>
            <button
              type="button"
              onClick={() => setMode('maxwell-boltzmann')}
              className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                mode === 'maxwell-boltzmann'
                  ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              <LatexInlineText text={String.raw`Maxwell–Boltzmann Speed PDF`} />
            </button>
          </div>

          {mode === 'poisson-vs-binomial' ? (
            <>
              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label htmlFor="c16-2-n" className="font-medium text-slate-700 dark:text-slate-200">
                    Trials <KatexInline tex="N" />
                  </label>
                  <span className="font-semibold tabular-nums">
                    <KatexInline tex={`N = ${trialsN}`} />
                  </span>
                </div>
                <input
                  id="c16-2-n"
                  type="range"
                  min={8}
                  max={40}
                  step={1}
                  value={trialsN}
                  onChange={(e) => setTrialsN(parseInt(e.target.value, 10))}
                  className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
                />
              </div>
              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label htmlFor="c16-2-lam" className="font-medium text-slate-700 dark:text-slate-200">
                    Mean Rate <KatexInline tex="\lambda" />
                  </label>
                  <span className="font-semibold tabular-nums">
                    <KatexInline tex={`\\lambda = ${lambdaVal.toFixed(1)}`} />
                  </span>
                </div>
                <input
                  id="c16-2-lam"
                  type="range"
                  min={2}
                  max={6}
                  step={0.5}
                  value={lambdaVal}
                  onChange={(e) => setLambdaVal(parseFloat(e.target.value))}
                  className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
                />
              </div>
            </>
          ) : (
            <div>
              <div className="flex items-center justify-between text-[13px]">
                <label htmlFor="c16-2-a" className="font-medium text-slate-700 dark:text-slate-200">
                  Thermal Scale <KatexInline tex="a = \sqrt{k_B T / m}" />
                </label>
                <span className="font-semibold tabular-nums">
                  <KatexInline tex={`a = ${scaleA.toFixed(2)}`} />
                </span>
              </div>
              <input
                id="c16-2-a"
                type="range"
                min={0.55}
                max={1.35}
                step={0.05}
                value={scaleA}
                onChange={(e) => setScaleA(parseFloat(e.target.value))}
                className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ProbCltBoltzmannVisual() {
  const [mode, setMode] = useState<'clt-uniform' | 'boltzmann-levels'>('clt-uniform');
  const [cltN, setCltN] = useState(2);
  const [tempTheta, setTempTheta] = useState(1.1);

  const w = 640;
  const h = 290;
  const padL = 48;
  const padR = 22;
  const padT = 24;
  const padB = 38;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const cltData = useMemo(() => {
    const zMin = -3.4;
    const zMax = 3.4;
    const yMax = 0.56;
    const mapX = (z: number) => padL + ((z - zMin) / (zMax - zMin)) * plotW;
    const mapY = (y: number) => padT + (1 - y / yMax) * plotH;

    const fact = (n: number) => {
      let res = 1;
      for (let i = 2; i <= n; i += 1) res *= i;
      return res;
    };
    const binom = (n: number, k: number) => fact(n) / (fact(k) * fact(n - k));
    const irwinHall = (u: number, n: number) => {
      if (u <= 0 || u >= n) return 0;
      let sum = 0;
      const limit = Math.floor(u);
      const signFact = 1 / fact(n - 1);
      for (let k = 0; k <= limit; k += 1) {
        const term = binom(n, k) * Math.pow(u - k, n - 1);
        sum += k % 2 === 0 ? term : -term;
      }
      return Math.max(0, sum * signFact);
    };

    const sigma = Math.sqrt(cltN / 12);
    const exactPts: string[] = [];
    const gaussPts: string[] = [];
    const steps = 170;
    let maxErr = 0;
    for (let i = 0; i <= steps; i += 1) {
      const z = zMin + ((zMax - zMin) * i) / steps;
      const u = cltN / 2 + sigma * z;
      const fExact = cltN === 1 ? (Math.abs(z) <= Math.sqrt(3) ? sigma : 0) : sigma * irwinHall(u, cltN);
      const fGauss = Math.exp(-0.5 * z * z) / Math.sqrt(2 * Math.PI);
      maxErr = Math.max(maxErr, Math.abs(fExact - fGauss));
      const cmd = i === 0 ? 'M' : 'L';
      exactPts.push(`${cmd} ${mapX(z).toFixed(1)} ${mapY(Math.min(yMax, fExact)).toFixed(1)}`);
      gaussPts.push(`${cmd} ${mapX(z).toFixed(1)} ${mapY(fGauss).toFixed(1)}`);
    }
    return { exactPath: exactPts.join(' '), gaussPath: gaussPts.join(' '), maxErr };
  }, [cltN, plotW, plotH]);

  const boltzData = useMemo(() => {
    const levels = [0, 1, 2, 3, 4];
    const weights = levels.map((n) => Math.exp(-n / tempTheta));
    const Z = weights.reduce((acc, val) => acc + val, 0);
    const probs = weights.map((val) => val / Z);
    const meanE = probs.reduce((acc, p, n) => acc + n * p, 0);
    const meanE2 = probs.reduce((acc, p, n) => acc + n * n * p, 0);
    const sigmaE = Math.sqrt(Math.max(0, meanE2 - meanE * meanE));
    return { levels, probs, Z, meanE, sigmaE };
  }, [tempTheta]);

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph · Central Limit Convergence &amp; Canonical Boltzmann Ladder
          </p>
          <span className="text-[13px] font-semibold tabular-nums text-slate-700 dark:text-slate-300">
            {mode === 'clt-uniform' ? (
              <KatexInline tex={`N = ${cltN},\\;\\max |f_{Z_N} - \\phi| = ${cltData.maxErr.toFixed(3)}`} />
            ) : (
              <KatexInline tex={`\\langle E \\rangle/\\varepsilon = ${boltzData.meanE.toFixed(2)},\\;\\sigma_E/\\varepsilon = ${boltzData.sigmaE.toFixed(2)}`} />
            )}
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[2.75rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={
              mode === 'clt-uniform'
                ? String.raw`Z_N = \dfrac{\sum_{i=1}^{N} X_i}{\sqrt{N/12}} \xrightarrow{\,d\,} \mathcal{N}(0, 1),\qquad X_i \stackrel{\text{i.i.d.}}{\sim} \operatorname{Uniform}\!\left[-\dfrac{1}{2}, \dfrac{1}{2}\right]`
                : String.raw`p_n = \dfrac{e^{-n\varepsilon/(k_B T)}}{Z},\qquad Z = \sum_{n=0}^{4} e^{-n\varepsilon/(k_B T)} = ${boltzData.Z.toFixed(2)},\qquad \dfrac{k_B T}{\varepsilon} = ${tempTheta.toFixed(2)}`
            }
            className="katex-wrap"
          />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            {mode === 'clt-uniform' ? (
              <svg
                viewBox={`0 0 ${w} ${h}`}
                role="img"
                aria-label="Exact standardized Irwin-Hall sum density converging rapidly to the standard normal Gaussian curve"
                className="h-auto w-full select-none"
              >
                <line x1={padL} y1={h - padB} x2={w - padR} y2={h - padB} stroke="var(--diagram-faint)" strokeWidth={1.3} />
                <line x1={padL + plotW * 0.5} y1={padT} x2={padL + plotW * 0.5} y2={h - padB} stroke="var(--diagram-faint)" strokeWidth={1.2} />
                <path d={cltData.gaussPath} fill="none" stroke="var(--diagram-emerald)" strokeWidth={2.2} strokeDasharray="5 4" />
                <path d={cltData.exactPath} fill="none" stroke="var(--diagram-blue)" strokeWidth={2.8} />
                <text x={w - padR - 4} y={padT + 12} textAnchor="end" fill="var(--diagram-blue)" fontSize={11} fontWeight={700}>
                  Exact sum density (N = {cltN})
                </text>
                <text x={w - padR - 4} y={padT + 28} textAnchor="end" fill="var(--diagram-emerald)" fontSize={11} fontWeight={700}>
                  Standard Normal N(0, 1)
                </text>
                <text x={padL + plotW * 0.5} y={h - 8} textAnchor="middle" fill="var(--diagram-muted)" fontSize={11} fontWeight={600}>
                  Standardized Variable z
                </text>
              </svg>
            ) : (
              <svg
                viewBox={`0 0 ${w} ${h}`}
                role="img"
                aria-label="Canonical Boltzmann occupation probabilities across five equally spaced energy levels"
                className="h-auto w-full select-none"
              >
                <line x1={padL} y1={h - padB} x2={w - padR} y2={h - padB} stroke="var(--diagram-faint)" strokeWidth={1.3} />
                <line x1={padL} y1={padT} x2={padL} y2={h - padB} stroke="var(--diagram-faint)" strokeWidth={1.3} />
                <line
                  x1={padL}
                  y1={h - padB - 0.2 * plotH}
                  x2={w - padR}
                  y2={h - padB - 0.2 * plotH}
                  stroke="var(--diagram-amber)"
                  strokeWidth={1.3}
                  strokeDasharray="4 4"
                />
                <text x={w - padR - 4} y={h - padB - 0.2 * plotH - 6} textAnchor="end" fill="var(--diagram-amber)" fontSize={10.5} fontWeight={700}>
                  High-T uniform limit (1/5 = 0.20)
                </text>
                {boltzData.probs.map((p, n) => {
                  const slot = plotW / 5;
                  const barW = slot * 0.5;
                  const cx = padL + (n + 0.5) * slot;
                  const barH = p * plotH;
                  return (
                    <g key={n}>
                      <rect
                        x={cx - barW / 2}
                        y={h - padB - barH}
                        width={barW}
                        height={barH}
                        rx={3}
                        fill="var(--diagram-blue)"
                        fillOpacity={0.82}
                      />
                      <text x={cx} y={h - padB - barH - 7} textAnchor="middle" fill="var(--diagram-ink)" fontSize={11} fontWeight={700}>
                        {p.toFixed(3)}
                      </text>
                      <text x={cx} y={h - padB + 17} textAnchor="middle" fill="var(--diagram-muted)" fontSize={11} fontWeight={600}>
                        E = {n}ε
                      </text>
                    </g>
                  );
                })}
              </svg>
            )}
            <p className="mt-2 text-center text-[11.5px] leading-relaxed text-slate-500 dark:text-slate-400">
              {mode === 'clt-uniform' ? (
                <>
                  Even starting from a flat <KatexInline tex="\operatorname{Uniform}[-0.5, 0.5]" /> box, <KatexInline tex="N = 4" /> terms already mimic <KatexInline tex="\mathcal{N}(0, 1)" />
                </>
              ) : (
                <>
                  Raising <KatexInline tex="k_B T / \varepsilon" /> flattens the exponential Boltzmann ladder toward maximum-entropy equipartition
                </>
              )}
            </p>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-1 gap-1.5">
            <button
              type="button"
              onClick={() => setMode('clt-uniform')}
              className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                mode === 'clt-uniform'
                  ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              <LatexInlineText text={String.raw`Central Limit Theorem ($N$ Uniforms)`} />
            </button>
            <button
              type="button"
              onClick={() => setMode('boltzmann-levels')}
              className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                mode === 'boltzmann-levels'
                  ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              <LatexInlineText text={String.raw`Boltzmann Population Ladder ($p_n$)`} />
            </button>
          </div>

          {mode === 'clt-uniform' ? (
            <div>
              <p className="mb-2 text-[13px] font-medium text-slate-700 dark:text-slate-200">
                Summands <KatexInline tex="N" />
              </p>
              <div className="grid grid-cols-4 gap-1.5">
                {[1, 2, 4, 8].map((nVal) => (
                  <button
                    key={nVal}
                    type="button"
                    onClick={() => setCltN(nVal)}
                    className={`rounded-lg border py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                      cltN === nVal
                        ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                    }`}
                  >
                    <KatexInline tex={`${nVal}`} />
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div>
              <div className="flex items-center justify-between text-[13px]">
                <label htmlFor="c16-3-t" className="font-medium text-slate-700 dark:text-slate-200">
                  Thermal Ratio <KatexInline tex="k_B T / \varepsilon" />
                </label>
                <span className="font-semibold tabular-nums">
                  <KatexInline tex={`${tempTheta.toFixed(2)}`} />
                </span>
              </div>
              <input
                id="c16-3-t"
                type="range"
                min={0.3}
                max={4.0}
                step={0.05}
                value={tempTheta}
                onChange={(e) => setTempTheta(parseFloat(e.target.value))}
                className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ProbRegressionErrorsVisual() {
  const [noiseAmp, setNoiseAmp] = useState(0);
  const [withOutlier, setWithOutlier] = useState(false);

  const w = 640;
  const h = 290;
  const padL = 52;
  const padR = 24;
  const padT = 24;
  const padB = 38;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const fit = useMemo(() => {
    const xs = [1, 2, 3, 4, 5];
    const baseYs = [0.21, 0.39, 0.62, 0.78, 1.0];
    const signs = [-1, 1, -1, 1, -0.5];
    const ys = baseYs.map((y, i) => {
      const outlierBoost = withOutlier && i === 3 ? 0.14 : 0;
      return y + signs[i] * noiseAmp + outlierBoost;
    });

    const n = xs.length;
    const meanX = xs.reduce((a, b) => a + b, 0) / n;
    const meanY = ys.reduce((a, b) => a + b, 0) / n;
    let sxx = 0;
    let sxy = 0;
    let syy = 0;
    for (let i = 0; i < n; i += 1) {
      const dx = xs[i] - meanX;
      const dy = ys[i] - meanY;
      sxx += dx * dx;
      sxy += dx * dy;
      syy += dy * dy;
    }
    const mHat = sxy / sxx;
    const bHat = meanY - mHat * meanX;
    const yHats = xs.map((x) => mHat * x + bHat);
    let sse = 0;
    for (let i = 0; i < n; i += 1) {
      const r = ys[i] - yHats[i];
      sse += r * r;
    }
    const sy = Math.sqrt(sse / (n - 2));
    const sigmaM = sy / Math.sqrt(sxx);
    const sigmaB = sy * Math.sqrt(1 / n + (meanX * meanX) / sxx);
    const r2 = 1 - sse / syy;

    const xMin = 0.5;
    const xMax = 5.5;
    const yMin = 0;
    const yMax = 1.25;
    const mapX = (x: number) => padL + ((x - xMin) / (xMax - xMin)) * plotW;
    const mapY = (y: number) => padT + (1 - (y - yMin) / (yMax - yMin)) * plotH;

    return { xs, ys, yHats, mHat, bHat, sy, sigmaM, sigmaB, r2, mapX, mapY, xMin, xMax };
  }, [noiseAmp, withOutlier, plotW, plotH]);

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph · Beer–Lambert Least-Squares Fit &amp; Parameter Uncertainties
          </p>
          <span className="text-[13px] font-semibold tabular-nums text-slate-700 dark:text-slate-300">
            <KatexInline tex={`R^2 = ${fit.r2.toFixed(4)}`} />
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[2.75rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={String.raw`\hat{m} = ${fit.mHat.toFixed(4)} \pm ${fit.sigmaM.toFixed(4)},\qquad \hat{b} = ${fit.bHat.toFixed(4)} \pm ${fit.sigmaB.toFixed(4)},\qquad s_y = ${fit.sy.toFixed(4)}`}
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
              aria-label="Beer-Lambert ordinary least-squares line fit showing measured absorbance points and vertical residual segments"
              className="h-auto w-full select-none"
            >
              <line x1={padL} y1={h - padB} x2={w - padR} y2={h - padB} stroke="var(--diagram-faint)" strokeWidth={1.3} />
              <line x1={padL} y1={padT} x2={padL} y2={h - padB} stroke="var(--diagram-faint)" strokeWidth={1.3} />
              <line
                x1={fit.mapX(fit.xMin)}
                y1={fit.mapY(fit.mHat * fit.xMin + fit.bHat)}
                x2={fit.mapX(fit.xMax)}
                y2={fit.mapY(fit.mHat * fit.xMax + fit.bHat)}
                stroke="var(--diagram-blue)"
                strokeWidth={2.5}
              />
              {fit.xs.map((x, i) => {
                const px = fit.mapX(x);
                const py = fit.mapY(fit.ys[i]);
                const pyHat = fit.mapY(fit.yHats[i]);
                const isOutlier = withOutlier && i === 3;
                return (
                  <g key={x}>
                    <line x1={px} y1={py} x2={px} y2={pyHat} stroke="var(--diagram-rose)" strokeWidth={2} />
                    <circle
                      cx={px}
                      cy={py}
                      r={5}
                      fill={isOutlier ? 'var(--diagram-rose)' : 'var(--diagram-emerald)'}
                      stroke="white"
                      strokeWidth={1.4}
                    />
                    <text x={px} y={h - padB + 16} textAnchor="middle" fill="var(--diagram-muted)" fontSize={11} fontWeight={600}>
                      {x}
                    </text>
                  </g>
                );
              })}
              <text x={padL + plotW * 0.5} y={h - 6} textAnchor="middle" fill="var(--diagram-muted)" fontSize={11} fontWeight={600}>
                Concentration c (mM): vertical rose bars show residuals yᵢ − ŷᵢ
              </text>
            </svg>
            <p className="mt-2 text-center text-[11.5px] leading-relaxed text-slate-500 dark:text-slate-400">
              Minimizing <KatexInline tex="\sum_i (y_i - \hat{m}x_i - \hat{b})^2" /> determines both the Beer–Lambert slope and its standard error{' '}
              <KatexInline tex="\sigma_m = \dfrac{s_y}{\sqrt{S_{xx}}}" />
            </p>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <button
            type="button"
            onClick={() => setWithOutlier((prev) => !prev)}
            className={`w-full rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
              withOutlier
                ? 'border-rose-600 bg-rose-50 text-rose-900 dark:border-rose-500 dark:bg-rose-950/60 dark:text-rose-100'
                : 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
            }`}
          >
            <LatexInlineText
              text={
                withOutlier
                  ? String.raw`Outlier Active at $c = 4\text{ mM}$ ($+0.14$)`
                  : String.raw`Toggle Outlier at $c = 4\text{ mM}$`
              }
            />
          </button>

          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label htmlFor="c16-4-noise" className="font-medium text-slate-700 dark:text-slate-200">
                Noise Perturbation <KatexInline tex="\eta" />
              </label>
              <span className="font-semibold tabular-nums">
                <KatexInline tex={`\\eta = ${noiseAmp.toFixed(2)}`} />
              </span>
            </div>
            <input
              id="c16-4-noise"
              type="range"
              min={0}
              max={0.08}
              step={0.01}
              value={noiseAmp}
              onChange={(e) => setNoiseAmp(parseFloat(e.target.value))}
              className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
            />
          </div>
        </div>
      </div>
    </div>
  );
}


export default function Ch16Visuals({ visualId }: { visualId: SectionVisualId }) {
  switch (visualId) {
    case 'prob-combinatorics-bayes':
      return <ProbCombinatoricsBayesVisual />;
    case 'prob-distributions-moments':
      return <ProbDistributionsMomentsVisual />;
    case 'prob-clt-boltzmann':
      return <ProbCltBoltzmannVisual />;
    case 'prob-regression-errors':
      return <ProbRegressionErrorsVisual />;
    default:
      return null;
  }
}
