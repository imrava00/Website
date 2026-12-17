import { useMemo, useState } from 'react';
import {
  evalRadialRnl,
  getMeanRadiusA0,
  type AtomicOrbitalSpec,
  type SubshellId,
} from '../data/orbitals';
import { KatexInline, KatexProse } from './KatexInline';
import { LatexSelect } from './LatexSelect';

interface OrbitalSubshellPanelProps {
  activeOrbital: AtomicOrbitalSpec;
  onSelectSubshell: (subshell: SubshellId) => void;
}

type ComparePresetId = 'n3' | 'n2' | 's-series' | 'nodeless';

interface CurveSpec {
  subshell: SubshellId;
  n: number;
  l: number;
  labelTex: string;
  color: string;
  dash?: string;
}

const PRESETS: Record<
  ComparePresetId,
  { label: string; labelTex: string; maxR: number; curves: CurveSpec[]; note: string }
> = {
  n3: {
    label: 'n = 3 Penetration',
    labelTex: 'n = 3\\text{ Penetration}',
    maxR: 24,
    curves: [
      { subshell: '3s', n: 3, l: 0, labelTex: '3s', color: 'var(--diagram-blue)' },
      { subshell: '3p', n: 3, l: 1, labelTex: '3p', color: 'var(--diagram-rose)', dash: '5 3' },
      { subshell: '3d', n: 3, l: 2, labelTex: '3d', color: 'var(--diagram-emerald)', dash: '2 2' },
    ],
    note: 'Although $3d$ has a smaller mean radius ($10.5\\;a_0$) than $3s$ ($13.5\\;a_0$), $3s$ exhibits two inner penetration maxima inside $5\\;a_0$, experiencing a higher effective nuclear charge and lower multi-electron energy ($E_{3s} < E_{3p} < E_{3d}$).',
  },
  n2: {
    label: 'n = 2 Penetration',
    labelTex: 'n = 2\\text{ Penetration}',
    maxR: 15,
    curves: [
      { subshell: '2s', n: 2, l: 0, labelTex: '2s', color: 'var(--diagram-blue)' },
      { subshell: '2p', n: 2, l: 1, labelTex: '2p', color: 'var(--diagram-rose)', dash: '5 3' },
    ],
    note: 'The $2s$ inner peak near $0.8\\;a_0$ penetrates inside the $1s$ core more effectively than $2p$, breaking the $n = 2$ degeneracy in all multi-electron atoms.',
  },
  's-series': {
    label: '1s / 2s / 3s Shells',
    labelTex: '1s / 2s / 3s\\text{ Shells}',
    maxR: 24,
    curves: [
      { subshell: '1s', n: 1, l: 0, labelTex: '1s', color: 'var(--diagram-ink)' },
      { subshell: '2s', n: 2, l: 0, labelTex: '2s', color: 'var(--diagram-blue)', dash: '5 3' },
      { subshell: '3s', n: 3, l: 0, labelTex: '3s', color: 'var(--diagram-rose)', dash: '2 2' },
    ],
    note: 'Each increase in principal quantum number $n$ adds one spherical radial node ($0 \\to 1 \\to 2$) while pushing the outermost probability maximum outward.',
  },
  nodeless: {
    label: 'Max-l (1s..4f)',
    labelTex: '\\text{Max-}l\\;(1s\\text{–}4f)',
    maxR: 30,
    curves: [
      { subshell: '1s', n: 1, l: 0, labelTex: '1s', color: 'var(--diagram-ink)' },
      { subshell: '2p', n: 2, l: 1, labelTex: '2p', color: 'var(--diagram-blue)', dash: '5 3' },
      { subshell: '3d', n: 3, l: 2, labelTex: '3d', color: 'var(--diagram-emerald)', dash: '2 2' },
      { subshell: '4f', n: 4, l: 3, labelTex: '4f', color: 'var(--diagram-amber)', dash: '6 2 2 2' },
    ],
    note: 'Circular Bohr-like orbitals with $l = n - 1$ have zero radial nodes and peak cleanly at $r = n^2 a_0$ ($1, 4, 9,$ and $16\\;a_0$).',
  },
};

const SUBSHELL_ROWS: Array<{
  subshell: SubshellId;
  n: number;
  l: number;
  degeneracy: number;
  radialNodes: number;
  angularNodes: number;
}> = [
  { subshell: '1s', n: 1, l: 0, degeneracy: 1, radialNodes: 0, angularNodes: 0 },
  { subshell: '2s', n: 2, l: 0, degeneracy: 1, radialNodes: 1, angularNodes: 0 },
  { subshell: '2p', n: 2, l: 1, degeneracy: 3, radialNodes: 0, angularNodes: 1 },
  { subshell: '3s', n: 3, l: 0, degeneracy: 1, radialNodes: 2, angularNodes: 0 },
  { subshell: '3p', n: 3, l: 1, degeneracy: 3, radialNodes: 1, angularNodes: 1 },
  { subshell: '3d', n: 3, l: 2, degeneracy: 5, radialNodes: 0, angularNodes: 2 },
  { subshell: '4f', n: 4, l: 3, degeneracy: 7, radialNodes: 0, angularNodes: 3 },
];

export function OrbitalSubshellPanel({
  activeOrbital,
  onSelectSubshell,
}: OrbitalSubshellPanelProps) {
  const [presetId, setPresetId] = useState<ComparePresetId>('n3');
  const preset = PRESETS[presetId];

  const chart = useMemo(() => {
    const W = 520;
    const H = 196;
    const padL = 38;
    const padR = 16;
    const padT = 16;
    const padB = 30;
    const innerW = W - padL - padR;
    const innerH = H - padT - padB;
    const maxR = preset.maxR;
    const steps = 160;

    let maxVal = 0;
    const curveSamples = preset.curves.map((c) => {
      const pts: Array<{ r: number; val: number }> = [];
      for (let i = 0; i <= steps; i++) {
        const r = (i / steps) * maxR;
        const rnl = evalRadialRnl(c.n, c.l, r);
        const val = r * r * rnl * rnl;
        if (val > maxVal) maxVal = val;
        pts.push({ r, val });
      }
      return { ...c, pts };
    });

    const ySpan = Math.max(1e-6, maxVal * 1.1);
    const toX = (r: number) => padL + (r / maxR) * innerW;
    const toY = (v: number) => padT + innerH - (v / ySpan) * innerH;

    const paths = curveSamples.map((cs) => ({
      ...cs,
      d: cs.pts
        .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${toX(p.r).toFixed(2)} ${toY(p.val).toFixed(2)}`)
        .join(' '),
    }));

    const tickStep = maxR <= 16 ? 3 : 6;
    const ticks: number[] = [];
    for (let t = 0; t <= maxR; t += tickStep) ticks.push(t);

    return { W, H, padL, padR, padT, padB, paths, ticks, toX, toY, zeroY: toY(0), maxVal };
  }, [preset]);

  return (
    <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Left: Multi-Orbital Radial Penetration Overlay */}
      <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-5 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
        <div>
          <div className="flex flex-col gap-3">
            <div>
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Shell Penetration &amp; Radial Comparison
              </h3>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                Overlaid <KatexInline tex="P_{n,l}(r) = r^2 R_{n,l}^2(r)" /> showing inner-core penetration vs. nodal structure
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <label
                htmlFor="subshell-preset-select"
                className="text-[11px] font-medium text-slate-500 dark:text-slate-400"
              >
                Comparison Series
              </label>
              <LatexSelect
                id="subshell-preset-select"
                ariaLabel="Subshell comparison series"
                compact
                value={presetId}
                onChange={(val) => setPresetId(val as ComparePresetId)}
                className="min-w-[175px]"
                options={(Object.keys(PRESETS) as ComparePresetId[]).map((id) => ({
                  value: id,
                  label: <KatexInline tex={PRESETS[id].labelTex} />,
                }))}
              />
            </div>
          </div>

          <div className="mt-3 rounded-lg border border-slate-200 bg-white p-2.5 dark:border-slate-800 dark:bg-slate-950">
            <svg
              viewBox={`0 0 ${chart.W} ${chart.H}`}
              className="h-auto w-full select-none"
              role="img"
              aria-label={`Radial distribution comparison for ${preset.label}`}
            >
              <line
                x1={chart.padL}
                y1={chart.zeroY}
                x2={chart.W - chart.padR}
                y2={chart.zeroY}
                stroke="var(--diagram-border)"
                strokeWidth="1.2"
              />
              <line
                x1={chart.padL}
                y1={chart.padT}
                x2={chart.padL}
                y2={chart.H - chart.padB}
                stroke="var(--diagram-border)"
                strokeWidth="1.2"
              />
              <text
                x={chart.padL - 6}
                y={chart.padT + 6}
                textAnchor="end"
                className="fill-slate-400 text-[9px] tabular-nums"
              >
                {chart.maxVal.toFixed(2)}
              </text>
              <text
                x={chart.padL - 6}
                y={chart.zeroY + 3}
                textAnchor="end"
                className="fill-slate-400 text-[9px] tabular-nums"
              >
                0
              </text>

              {chart.paths.map((curve) => {
                const isCurrent = curve.subshell === activeOrbital.subshell;
                return (
                  <path
                    key={curve.subshell}
                    d={curve.d}
                    fill="none"
                    stroke={curve.color}
                    strokeWidth={isCurrent ? 2.6 : 1.8}
                    strokeDasharray={curve.dash}
                    strokeOpacity={isCurrent ? 1 : 0.78}
                    strokeLinejoin="round"
                  />
                );
              })}

              {chart.ticks.map((t) => {
                const x = chart.toX(t);
                return (
                  <g key={t}>
                    <line
                      x1={x}
                      y1={chart.H - chart.padB}
                      x2={x}
                      y2={chart.H - chart.padB + 4}
                      stroke="var(--diagram-faint)"
                      strokeWidth="1"
                    />
                    <text
                      x={x}
                      y={chart.H - chart.padB + 15}
                      textAnchor="middle"
                      className="fill-slate-500 text-[10px] dark:fill-slate-400"
                      style={{ fontFamily: '"CMU Serif", "KaTeX_Main", Georgia, serif' }}
                    >
                      {t}
                    </text>
                  </g>
                );
              })}

            </svg>
            <div className="flex justify-end pr-2 text-[11px] font-medium text-slate-600 dark:text-slate-400">
              <KatexInline tex="r / a_0" />
            </div>

            {/* Curve Legend */}
            <div className="mt-2 flex flex-wrap items-center gap-4 border-t border-slate-100 px-1 pt-2 text-[11px] dark:border-slate-800">
              {chart.paths.map((curve) => {
                const active = curve.subshell === activeOrbital.subshell;
                return (
                  <span
                    key={curve.subshell}
                    className={`inline-flex items-center gap-1.5 rounded px-1.5 py-0.5 ${
                      active
                        ? 'bg-slate-100 font-semibold text-slate-900 dark:bg-slate-800 dark:text-slate-100'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    <svg width="20" height="6" aria-hidden="true">
                      <line
                        x1="0"
                        y1="3"
                        x2="20"
                        y2="3"
                        stroke={curve.color}
                        strokeWidth="2.2"
                        strokeDasharray={curve.dash}
                      />
                    </svg>
                    <KatexInline tex={curve.labelTex} />
                  </span>
                );
              })}
            </div>
          </div>
        </div>

        <p className="mt-3 min-h-[3.75rem] text-xs leading-relaxed text-slate-600 dark:text-slate-400">
          <KatexProse text={preset.note} />
        </p>
      </div>

      {/* Right: Subshell Properties & Expectation Values Table */}
      <div className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 p-5 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
        <div>
          <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            Subshell Expectations &amp; Nodal Rules
          </h3>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            Click any subshell row to jump directly to its wavefunctions and 3D phase lobes.
          </p>

          <div className="mt-3 overflow-x-auto rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-semibold text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
                  <th className="px-3 py-2.5">Subshell</th>
                  <th className="px-2 py-2.5 text-center">Orbitals</th>
                  <th className="px-2 py-2.5 text-center">Rad / Ang</th>
                  <th className="px-2.5 py-2.5 text-right">
                    <KatexInline tex="\langle r \rangle\,(a_0)" />
                  </th>
                  <th className="px-3 py-2.5 text-right">
                    <KatexInline tex="E_n\,(\mathrm{eV})" />
                  </th>
                </tr>
              </thead>
              <tbody>
                {SUBSHELL_ROWS.map((row) => {
                  const isSelected = row.subshell === activeOrbital.subshell;
                  const meanR = getMeanRadiusA0(row.n, row.l);
                  const ev = -13.6057 / (row.n * row.n);
                  return (
                    <tr
                      key={row.subshell}
                      onClick={() => onSelectSubshell(row.subshell)}
                      className={`cursor-pointer border-b border-slate-100 last:border-b-0 transition-colors dark:border-slate-800 ${
                        isSelected
                          ? 'bg-blue-50/85 font-semibold text-slate-900 dark:bg-blue-950/60 dark:text-blue-200'
                          : 'text-slate-700 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-900'
                      }`}
                    >
                      <td className="px-3 py-2.5">
                        <KatexInline tex={row.subshell} />
                      </td>
                      <td className="px-2 py-2.5 text-center font-latex tabular-nums">
                        {row.degeneracy}
                      </td>
                      <td className="px-2 py-2.5 text-center font-latex tabular-nums">
                        {row.radialNodes} / {row.angularNodes}
                      </td>
                      <td className="px-2.5 py-2.5 text-right font-latex tabular-nums">
                        {meanR.toFixed(1)}
                      </td>
                      <td className="px-3 py-2.5 text-right font-latex tabular-nums text-slate-600 dark:text-slate-400">
                        {ev.toFixed(2)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-3.5 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
          <p className="text-[11px] font-semibold text-slate-900 dark:text-slate-100">Expectation Radius Formula</p>
          <div className="mt-1.5 text-slate-900 dark:text-slate-100">
            <KatexInline tex="\langle r \rangle_{n,l} = \dfrac{a_0}{2}\left[3n^2 - l(l + 1)\right]" />
          </div>
        </div>
      </div>
    </div>
  );
}
