import { useMemo, useState } from 'react';
import type { ChemistryVisualId } from '../../types/chemistryLectures';
import { KatexInline } from '../KatexInline';

function DensitySigFigsVisual() {
  const [mass, setMass] = useState(27.0);
  const [vol, setVol] = useState(10.0);
  const rho = mass / vol;
  const relErr = Math.sqrt(Math.pow(0.01 / mass, 2) + Math.pow(0.05 / vol, 2));
  const absErr = rho * relErr;

  return (
    <div className="my-5 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-950/60">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[13.5px] font-semibold text-slate-900 dark:text-slate-100">
          Density &amp; Propagated Uncertainty (<KatexInline tex={String.raw`\rho = \dfrac{m}{V}`} />)
        </span>
        <div className="flex flex-wrap gap-3 text-xs tabular-nums">
          <label className="flex items-center gap-2">
            <span>m (±0.01 g):</span>
            <input type="range" min={5} max={80} step={0.5} value={mass} onChange={(e) => setMass(Number(e.target.value))} className="w-20 accent-blue-700" />
            <span className="font-semibold">{mass.toFixed(2)} g</span>
          </label>
          <label className="flex items-center gap-2">
            <span>V (±0.05 mL):</span>
            <input type="range" min={2} max={30} step={0.5} value={vol} onChange={(e) => setVol(Number(e.target.value))} className="w-20 accent-emerald-700" />
            <span className="font-semibold">{vol.toFixed(2)} mL</span>
          </label>
        </div>
      </div>
      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3 rounded-lg border border-slate-200 bg-white p-4 text-xs dark:border-slate-800 dark:bg-slate-900 tabular-nums">
        <div>
          <p className="text-slate-500">Computed Density</p>
          <p className="text-base font-bold text-blue-700 dark:text-blue-400">{rho.toFixed(3)} ± {absErr.toFixed(3)} g/cm³</p>
        </div>
        <div>
          <p className="text-slate-500">Relative Uncertainty</p>
          <p className="text-base font-bold text-emerald-700 dark:text-emerald-400">{(relErr * 100).toFixed(2)}%</p>
        </div>
        <div>
          <p className="text-slate-500">Limiting Sig-Fig Term</p>
          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">{0.05 / vol > 0.01 / mass ? 'Volume measurement (0.05 mL)' : 'Mass balance (0.01 g)'}</p>
        </div>
      </div>
    </div>
  );
}

function AtomicMassIsotopesVisual() {
  const [f35, setF35] = useState(0.7576);
  const m35 = 34.96885;
  const m37 = 36.96590;
  const avg = f35 * m35 + (1 - f35) * m37;

  return (
    <div className="my-5 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-950/60">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[13.5px] font-semibold text-slate-900 dark:text-slate-100">
          Isotopic Abundance Weighting (<KatexInline tex={String.raw`A_r = \sum f_i m_i`} />, <KatexInline tex={String.raw`\ce{^{35}Cl / ^{37}Cl}`} />)
        </span>
        <label className="flex items-center gap-2 text-xs tabular-nums">
          <span>³⁵Cl fraction:</span>
          <input type="range" min={0} max={1} step={0.01} value={f35} onChange={(e) => setF35(Number(e.target.value))} className="w-28 accent-blue-700" />
          <span className="font-semibold">{(f35 * 100).toFixed(1)}%</span>
        </label>
      </div>
      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3 rounded-lg border border-slate-200 bg-white p-4 text-xs dark:border-slate-800 dark:bg-slate-900 tabular-nums">
        <div>
          <p className="text-slate-500">³⁵Cl ({m35.toFixed(4)} u)</p>
          <p className="text-base font-bold text-slate-900 dark:text-slate-100">{(f35 * 100).toFixed(1)}%</p>
        </div>
        <div>
          <p className="text-slate-500">³⁷Cl ({m37.toFixed(4)} u)</p>
          <p className="text-base font-bold text-slate-900 dark:text-slate-100">{((1 - f35) * 100).toFixed(1)}%</p>
        </div>
        <div>
          <p className="text-slate-500">Weighted Atomic Mass</p>
          <p className="text-base font-bold text-blue-700 dark:text-blue-400">{avg.toFixed(4)} u</p>
        </div>
      </div>
    </div>
  );
}

function StoichiometryYieldVisual() {
  const [nN2, setNN2] = useState(2.0);
  const [nH2, setNH2] = useState(5.0);
  // N2 + 3 H2 -> 2 NH3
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

  // SVG bar scales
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
            {/* Left panel: Extent Threshold Comparison */}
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

            {/* Right panel: ICE Stoichiometric Bars */}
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

                {/* Column 1: N2 */}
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

                {/* Column 2: H2 */}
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

                {/* Column 3: NH3 */}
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

function IdealRealGasVisual() {
  const [vm, setVm] = useState(0.5); // L/mol
  const [tempK, setTempK] = useState(300);
  // CO2: a = 3.658 bar·L²/mol², b = 0.04286 L/mol, R = 0.083145 bar·L/(mol·K)
  const R = 0.083145;
  const a = 3.658;
  const b = 0.04286;
  const pIdeal = (R * tempK) / vm;
  const pVdw = (R * tempK) / Math.max(0.01, vm - b) - a / (vm * vm);
  const zFactor = pVdw / pIdeal;

  return (
    <div className="my-5 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-950/60">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[13.5px] font-semibold text-slate-900 dark:text-slate-100">
          Ideal Gas vs. van der Waals <KatexInline tex={String.raw`\ce{CO2}`} /> (<KatexInline tex={String.raw`Z = \dfrac{PV_m}{RT}`} />)
        </span>
        <div className="flex flex-wrap gap-3 text-xs tabular-nums">
          <label className="flex items-center gap-2">
            <span>V_m (L/mol):</span>
            <input type="range" min={0.12} max={3.0} step={0.04} value={vm} onChange={(e) => setVm(Number(e.target.value))} className="w-24 accent-blue-700" />
            <span className="font-semibold">{vm.toFixed(2)}</span>
          </label>
          <label className="flex items-center gap-2">
            <span>T (K):</span>
            <input type="range" min={250} max={700} step={10} value={tempK} onChange={(e) => setTempK(Number(e.target.value))} className="w-20 accent-emerald-700" />
            <span className="font-semibold">{tempK} K</span>
          </label>
        </div>
      </div>
      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3 rounded-lg border border-slate-200 bg-white p-4 text-xs dark:border-slate-800 dark:bg-slate-900 tabular-nums">
        <div>
          <p className="text-slate-500">Ideal Gas Pressure</p>
          <p className="text-base font-bold text-slate-900 dark:text-slate-100">{pIdeal.toFixed(1)} bar</p>
        </div>
        <div>
          <p className="text-slate-500">van der Waals Pressure</p>
          <p className="text-base font-bold text-blue-700 dark:text-blue-400">{pVdw.toFixed(1)} bar</p>
        </div>
        <div>
          <p className="text-slate-500">Compressibility Z</p>
          <p className="text-base font-bold text-emerald-700 dark:text-emerald-400">{zFactor.toFixed(3)} ({zFactor < 1 ? 'attraction-dominated' : 'repulsion b-dominated'})</p>
        </div>
      </div>
    </div>
  );
}

function ClausiusPhaseVisual() {
  const [tC, setTC] = useState(60);
  // Water: P(100 C) = 101.325 kPa, dHvap = 40.66 kJ/mol
  const tK = tC + 273.15;
  const pKpa = 101.325 * Math.exp((-40660 / 8.3145) * (1 / tK - 1 / 373.15));

  const curve = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 50; i += 1) {
      const temp = 273.15 + i * 2.2;
      const p = 101.325 * Math.exp((-40660 / 8.3145) * (1 / temp - 1 / 373.15));
      const x = 40 + (i / 50) * 290;
      const y = 175 - Math.min(145, (p / 140) * 140);
      pts.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return pts.join(' ');
  }, []);

  return (
    <div className="my-5 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-950/60">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[13.5px] font-semibold text-slate-900 dark:text-slate-100">
          Clausius–Clapeyron Vapor Pressure Curve (<KatexInline tex={String.raw`\ce{H2O},\;\Delta_{\mathrm{vap}}H = 40.66\;\mathrm{kJ\cdot mol^{-1}}`} />)
        </span>
        <label className="flex items-center gap-2 text-xs tabular-nums">
          <span>T:</span>
          <input type="range" min={10} max={105} step={5} value={tC} onChange={(e) => setTC(Number(e.target.value))} className="w-28 accent-blue-700" />
          <span className="font-semibold">{tC} °C ({tK.toFixed(1)} K)</span>
        </label>
      </div>
      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-12 md:items-center">
        <svg viewBox="0 0 360 190" className="h-40 w-full md:col-span-7" role="img" aria-label="Water vapor pressure exponential curve">
          <line x1={40} y1={175} x2={335} y2={175} stroke="currentColor" className="text-slate-400" />
          <line x1={40} y1={25} x2={40} y2={175} stroke="currentColor" className="text-slate-400" />
          <path d={curve} fill="none" stroke="#1d4ed8" strokeWidth={2.4} />
        </svg>
        <div className="space-y-1.5 rounded-lg border border-slate-200 bg-white p-3.5 text-xs text-slate-700 md:col-span-5 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 tabular-nums">
          <p className="font-semibold text-slate-900 dark:text-slate-100">Vapor Pressure at {tC} °C</p>
          <p className="text-base font-bold text-blue-700 dark:text-blue-400">{pKpa.toFixed(2)} kPa ({(pKpa * 7.5006).toFixed(0)} Torr)</p>
          <p className="text-slate-500 dark:text-slate-400">Normal boiling point occurs where vapor pressure equals 101.325 kPa (1 atm).</p>
        </div>
      </div>
    </div>
  );
}

function ColligativePropsVisual() {
  const [molality, setMolality] = useState(1.0);
  const [vanHoffI, setVanHoffI] = useState(2);
  const dTb = vanHoffI * 0.512 * molality;
  const dTf = vanHoffI * 1.86 * molality;

  return (
    <div className="my-5 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-950/60">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[13.5px] font-semibold text-slate-900 dark:text-slate-100">
          Aqueous Colligative Shifts (<KatexInline tex={String.raw`\Delta T_b,\;\Delta T_f`} />)
        </span>
        <div className="flex flex-wrap gap-3 text-xs tabular-nums">
          <label className="flex items-center gap-2">
            <span>Molality m:</span>
            <input type="range" min={0.2} max={3.0} step={0.2} value={molality} onChange={(e) => setMolality(Number(e.target.value))} className="w-20 accent-blue-700" />
            <span className="font-semibold">{molality.toFixed(1)} m</span>
          </label>
          <label className="flex items-center gap-2">
            <span>van’t Hoff i:</span>
            <input type="range" min={1} max={3} step={1} value={vanHoffI} onChange={(e) => setVanHoffI(Number(e.target.value))} className="w-20 accent-emerald-700" />
            <span className="font-semibold">{vanHoffI}</span>
          </label>
        </div>
      </div>
      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 rounded-lg border border-slate-200 bg-white p-4 text-xs dark:border-slate-800 dark:bg-slate-900 tabular-nums">
        <div>
          <p className="text-slate-500">Elevated Boiling Point (100 °C + ΔT_b)</p>
          <p className="text-base font-bold text-blue-700 dark:text-blue-400">{(100 + dTb).toFixed(2)} °C (+{dTb.toFixed(2)} K)</p>
        </div>
        <div>
          <p className="text-slate-500">Depressed Freezing Point (0 °C − ΔT_f)</p>
          <p className="text-base font-bold text-emerald-700 dark:text-emerald-400">{(0 - dTf).toFixed(2)} °C (−{dTf.toFixed(2)} K)</p>
        </div>
      </div>
    </div>
  );
}

function NuclearDecayVisual() {
  const [halfLives, setHalfLives] = useState(2.5);
  const frac = Math.pow(0.5, halfLives);

  return (
    <div className="my-5 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-950/60">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[13.5px] font-semibold text-slate-900 dark:text-slate-100">
          First-Order Radiometric Decay (<KatexInline tex={String.raw`N(t)/N_0 = e^{-\lambda t} = 2^{-t/t_{1/2}}`} />)
        </span>
        <label className="flex items-center gap-2 text-xs tabular-nums">
          <span>Elapsed Half-Lives t / t_1/2:</span>
          <input type="range" min={0} max={8} step={0.25} value={halfLives} onChange={(e) => setHalfLives(Number(e.target.value))} className="w-28 accent-blue-700" />
          <span className="font-semibold">{halfLives.toFixed(2)}</span>
        </label>
      </div>
      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3 rounded-lg border border-slate-200 bg-white p-4 text-xs dark:border-slate-800 dark:bg-slate-900 tabular-nums">
        <div>
          <p className="text-slate-500">Remaining Parent Fraction N/N₀</p>
          <p className="text-base font-bold text-blue-700 dark:text-blue-400">{(frac * 100).toFixed(2)}%</p>
        </div>
        <div>
          <p className="text-slate-500">Decayed Daughter Fraction</p>
          <p className="text-base font-bold text-emerald-700 dark:text-emerald-400">{((1 - frac) * 100).toFixed(2)}%</p>
        </div>
        <div>
          <p className="text-slate-500">Carbon-14 Equivalent Age (t_1/2 = 5730 y)</p>
          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">{Math.round(halfLives * 5730).toLocaleString()} years</p>
        </div>
      </div>
    </div>
  );
}

export default function PetrucciVisuals({ visualId }: { visualId: ChemistryVisualId }) {
  switch (visualId) {
    case 'chem-density-sigfigs':
      return <DensitySigFigsVisual />;
    case 'chem-atomic-mass-isotopes':
      return <AtomicMassIsotopesVisual />;
    case 'chem-stoichiometry-yield':
      return <StoichiometryYieldVisual />;
    case 'chem-ideal-real-gas':
      return <IdealRealGasVisual />;
    case 'chem-clausius-phase':
      return <ClausiusPhaseVisual />;
    case 'chem-colligative-props':
      return <ColligativePropsVisual />;
    case 'chem-nuclear-decay':
      return <NuclearDecayVisual />;
    default:
      return null;
  }
}
