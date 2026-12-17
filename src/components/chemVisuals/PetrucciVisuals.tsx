import { useState } from 'react';
import type { ChemistryVisualId } from '../../types/chemistryLectures';
import { KatexInline } from '../KatexInline';

function StoichiometryYieldVisual() {
  const [nN2, setNN2] = useState(2.0);
  const [nH2, setNH2] = useState(5.0);
  const xiN2 = nN2 / 1;
  const xiH2 = nH2 / 3;
  const xiMax = Math.min(xiN2, xiH2);
  const isTie = Math.abs(xiN2 - xiH2) < 1e-6;

  const usedN2 = xiMax;
  const usedH2 = 3 * xiMax;
  const remN2 = Math.max(0, nN2 - usedN2);
  const remH2 = Math.max(0, nH2 - usedH2);
  const nNH3 = 2 * xiMax;

  const massInit = nN2 * 28.014 + nH2 * 2.016;
  const massFinal = remN2 * 28.014 + remH2 * 2.016 + nNH3 * 17.031;

  const maxMolScale = Math.max(12, nH2, nNH3, nN2);
  const maxXiScale = 5.0;
  const xiBarPct = (val: number) => Math.min(100, (val / maxXiScale) * 100);
  const molBarH = (val: number) => (val / maxMolScale) * 124;

  return (
    <div className="my-5 rounded-xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
        <div>
          <span className="text-[13.5px] font-semibold text-slate-900 dark:text-slate-100">
            Limiting Reactant Extent &amp; ICE Mole Accounting (<KatexInline tex={String.raw`\ce{N2 + 3 H2 -> 2 NH3}`} />)
          </span>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            Adjust initial reactant feeds to watch <KatexInline tex={String.raw`\xi_{\max} = \min(\xi_{\ce{N2}}, \xi_{\ce{H2}})`} /> cap reaction progress and shift the ICE bars.
          </p>
        </div>
        <div className="flex flex-wrap gap-4 text-xs tabular-nums">
          <label className="flex items-center gap-2">
            <span><KatexInline tex={String.raw`n_0(\ce{N2})`} />:</span>
            <input
              type="range"
              min={0.5}
              max={5}
              step={0.5}
              value={nN2}
              onChange={(e) => setNN2(Number(e.target.value))}
              aria-label="Initial moles of N2"
              className="w-24 accent-blue-700 cursor-pointer dark:accent-blue-400"
            />
            <span className="font-semibold text-slate-900 dark:text-slate-100">
              <KatexInline tex={String.raw`${nN2.toFixed(1)}\;\mathrm{mol}`} />
            </span>
          </label>
          <label className="flex items-center gap-2">
            <span><KatexInline tex={String.raw`n_0(\ce{H2})`} />:</span>
            <input
              type="range"
              min={1}
              max={12}
              step={0.5}
              value={nH2}
              onChange={(e) => setNH2(Number(e.target.value))}
              aria-label="Initial moles of H2"
              className="w-24 accent-emerald-700 cursor-pointer dark:accent-emerald-400"
            />
            <span className="font-semibold text-slate-900 dark:text-slate-100">
              <KatexInline tex={String.raw`${nH2.toFixed(1)}\;\mathrm{mol}`} />
            </span>
          </label>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-center">
        <div className="rounded-lg border border-slate-200/80 bg-slate-50/70 p-3.5 lg:col-span-7 dark:border-slate-800 dark:bg-slate-950/60">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:items-stretch">
            <div className="flex flex-col justify-between sm:border-r sm:border-slate-200 sm:pr-4 dark:sm:border-slate-800">
              <p className="text-[12px] font-bold text-slate-800 dark:text-slate-200">
                1. Extent Threshold (<KatexInline tex={String.raw`\xi_i = \dfrac{n_{i,0}}{|\nu_i|}`} />)
              </p>

              <div className="my-3 space-y-2">
                <div className="flex items-center justify-between text-[11.5px] font-medium text-slate-700 dark:text-slate-300">
                  <KatexInline tex={String.raw`\xi_{\ce{N2}} = \dfrac{n_0(\ce{N2})}{1}`} />
                  <span className="font-semibold text-slate-900 dark:text-slate-100">
                    <KatexInline tex={String.raw`${xiN2.toFixed(2)}\;\mathrm{mol}`} />
                  </span>
                </div>
                <div className="flex items-center justify-between text-[11.5px] font-medium text-slate-700 dark:text-slate-300">
                  <KatexInline tex={String.raw`\xi_{\ce{H2}} = \dfrac{n_0(\ce{H2})}{3}`} />
                  <span className="font-semibold text-slate-900 dark:text-slate-100">
                    <KatexInline tex={String.raw`${xiH2.toFixed(2)}\;\mathrm{mol}`} />
                  </span>
                </div>

                <svg
                  viewBox="0 0 220 74"
                  role="img"
                  aria-label="Extent threshold horizontal comparison bars"
                  className="mt-1 h-auto w-full select-none"
                >
                  <rect x={4} y={10} width={212} height={18} rx={4} fill="var(--diagram-grid)" />
                  <rect
                    x={4}
                    y={10}
                    width={(xiBarPct(xiN2) / 100) * 212}
                    height={18}
                    rx={4}
                    fill={!isTie && xiN2 < xiH2 ? 'var(--diagram-rose)' : 'var(--diagram-blue)'}
                    fillOpacity={0.85}
                  />
                  <rect x={4} y={40} width={212} height={18} rx={4} fill="var(--diagram-grid)" />
                  <rect
                    x={4}
                    y={40}
                    width={(xiBarPct(xiH2) / 100) * 212}
                    height={18}
                    rx={4}
                    fill={!isTie && xiH2 < xiN2 ? 'var(--diagram-rose)' : 'var(--diagram-emerald)'}
                    fillOpacity={0.85}
                  />
                  <line
                    x1={4 + (xiBarPct(xiMax) / 100) * 212}
                    y1={2}
                    x2={4 + (xiBarPct(xiMax) / 100) * 212}
                    y2={68}
                    stroke="var(--diagram-rose)"
                    strokeWidth={2}
                    strokeDasharray="4 3"
                  />
                </svg>
              </div>

              <div className="text-[11.5px] font-semibold text-rose-700 dark:text-rose-400">
                <KatexInline tex={String.raw`\xi_{\max} = \min(\xi_{\ce{N2}}, \xi_{\ce{H2}}) = ${xiMax.toFixed(2)}\;\mathrm{mol}`} />
              </div>
            </div>

            <div className="flex flex-col justify-between">
              <p className="text-[12px] font-bold text-slate-800 dark:text-slate-200">
                2. ICE Mole Accounting (<KatexInline tex={String.raw`\mathrm{mol}`} />)
              </p>

              <div className="mt-2 grid grid-cols-3 gap-2 text-center text-[11px] font-medium text-slate-700 dark:text-slate-300 tabular-nums">
                <div>
                  <KatexInline tex={String.raw`${nN2.toFixed(1)} \to ${remN2.toFixed(2)}`} />
                </div>
                <div>
                  <KatexInline tex={String.raw`${nH2.toFixed(1)} \to ${remH2.toFixed(2)}`} />
                </div>
                <div className="font-semibold text-blue-700 dark:text-blue-400">
                  <KatexInline tex={String.raw`+${nNH3.toFixed(2)}`} />
                </div>
              </div>

              <svg
                viewBox="0 0 240 134"
                role="img"
                aria-label="ICE molar accounting vertical bar chart"
                className="h-auto w-full select-none"
              >
                <line x1={6} y1={130} x2={234} y2={130} stroke="var(--diagram-faint)" strokeWidth={1.1} />

                {(() => {
                  const bx = 20;
                  const hInit = molBarH(nN2);
                  const hRem = molBarH(remN2);
                  return (
                    <g>
                      <rect
                        x={bx}
                        y={130 - hInit}
                        width={44}
                        height={hInit}
                        rx={3}
                        fill="var(--diagram-blue)"
                        fillOpacity={0.18}
                        stroke="var(--diagram-blue)"
                        strokeWidth={1.2}
                        strokeDasharray="3 2"
                      />
                      {hRem > 0.5 && (
                        <rect
                          x={bx}
                          y={130 - hRem}
                          width={44}
                          height={hRem}
                          rx={3}
                          fill="var(--diagram-amber)"
                          fillOpacity={0.85}
                        />
                      )}
                    </g>
                  );
                })()}

                {(() => {
                  const bx = 98;
                  const hInit = molBarH(nH2);
                  const hRem = molBarH(remH2);
                  return (
                    <g>
                      <rect
                        x={bx}
                        y={130 - hInit}
                        width={44}
                        height={hInit}
                        rx={3}
                        fill="var(--diagram-emerald)"
                        fillOpacity={0.18}
                        stroke="var(--diagram-emerald)"
                        strokeWidth={1.2}
                        strokeDasharray="3 2"
                      />
                      {hRem > 0.5 && (
                        <rect
                          x={bx}
                          y={130 - hRem}
                          width={44}
                          height={hRem}
                          rx={3}
                          fill="var(--diagram-amber)"
                          fillOpacity={0.85}
                        />
                      )}
                    </g>
                  );
                })()}

                {(() => {
                  const bx = 176;
                  const hProd = molBarH(nNH3);
                  return (
                    <rect
                      x={bx}
                      y={130 - hProd}
                      width={44}
                      height={hProd}
                      rx={3}
                      fill="var(--diagram-blue)"
                      fillOpacity={0.85}
                    />
                  );
                })()}
              </svg>

              <div className="mt-1 grid grid-cols-3 gap-2 text-center text-[11.5px] font-semibold text-slate-900 dark:text-slate-100">
                <div><KatexInline tex={String.raw`\ce{N2}`} /></div>
                <div><KatexInline tex={String.raw`\ce{H2}`} /></div>
                <div><KatexInline tex={String.raw`\ce{NH3}`} /></div>
              </div>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-slate-200/70 pt-2.5 text-[11.5px] text-slate-600 dark:border-slate-800 dark:text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-3 border border-dashed border-blue-600 bg-blue-500/20" />
              Initial (<KatexInline tex="n_0" />) / Consumed (<KatexInline tex={String.raw`-|\nu_i|\,\xi_{\max}`} />)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-3 bg-amber-600/85 dark:bg-amber-400/85" />
              Excess Remaining (<KatexInline tex="n_f" />)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-3 bg-blue-700/85 dark:bg-blue-400/85" />
              Product Formed (<KatexInline tex={String.raw`\ce{NH3}`} />)
            </span>
          </div>
        </div>

        <div className="space-y-2.5 lg:col-span-5 text-xs tabular-nums">
          <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/50">
            <p className="text-slate-500 dark:text-slate-400">Limiting Reagent &amp; Max Extent</p>
            <p className="mt-0.5 text-sm font-bold text-rose-700 dark:text-rose-400">
              {isTie ? (
                <>Stoichiometric match (<KatexInline tex="n_f = 0" />)</>
              ) : xiN2 < xiH2 ? (
                <><KatexInline tex={String.raw`\ce{N2}`} /> is limiting</>
              ) : (
                <><KatexInline tex={String.raw`\ce{H2}`} /> is limiting</>
              )}{' '}
              · <KatexInline tex={String.raw`\xi_{\max} = ${xiMax.toFixed(2)}\;\mathrm{mol}`} />
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/50">
            <p className="text-slate-500 dark:text-slate-400">
              Theoretical Yield <KatexInline tex={String.raw`\ce{NH3}`} />
            </p>
            <p className="mt-0.5 text-sm font-bold text-emerald-700 dark:text-emerald-400">
              <KatexInline tex={String.raw`${nNH3.toFixed(2)}\;\mathrm{mol}\;(${(nNH3 * 17.031).toFixed(1)}\;\mathrm{g})`} />
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-800/50">
            <p className="text-slate-500 dark:text-slate-400">Unreacted Excess &amp; Mass Audit</p>
            <p className="mt-0.5 font-semibold text-slate-900 dark:text-slate-100">
              <KatexInline tex={String.raw`\ce{N2}:\;${remN2.toFixed(2)}\;\mathrm{mol}`} /> ·{' '}
              <KatexInline tex={String.raw`\ce{H2}:\;${remH2.toFixed(2)}\;\mathrm{mol}`} />
            </p>
            <p className="mt-1 text-[11.5px] text-slate-500 dark:text-slate-400">
              <KatexInline
                tex={String.raw`\sum m_{\mathrm{init}} = ${massInit.toFixed(1)}\;\mathrm{g} = \sum m_{\mathrm{final}} = ${massFinal.toFixed(1)}\;\mathrm{g}`}
              />
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function PetrucciVisuals({ visualId }: { visualId: ChemistryVisualId }) {
  if (visualId === 'chem-stoichiometry-yield') {
    return <StoichiometryYieldVisual />;
  }
  return null;
}
