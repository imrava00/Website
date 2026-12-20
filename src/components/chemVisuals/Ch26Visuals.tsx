import { useState } from 'react';
import type { ChemistryVisualId } from '../../types/chemistryLectures';
import { KatexInline, KatexProse } from '../KatexInline';

/* -------------------------------------------------------------------------- */
/* Shared SVG KaTeX Label Helper                                              */
/* -------------------------------------------------------------------------- */

function SvgKatex({
  x,
  y,
  width,
  height = 24,
  tex,
  align = 'center',
  colorClass = 'text-slate-900 dark:text-slate-100',
  sizeClass = 'text-[10.5px]',
}: {
  x: number;
  y: number;
  width: number;
  height?: number;
  tex: string;
  align?: 'left' | 'center' | 'right';
  colorClass?: string;
  sizeClass?: string;
}) {
  const justify =
    align === 'left' ? 'justify-start' : align === 'right' ? 'justify-end' : 'justify-center';
  return (
    <foreignObject x={x} y={y} width={width} height={height} className="pointer-events-none overflow-visible">
      <div
        className={`flex h-full w-full items-center ${justify} whitespace-nowrap leading-none ${sizeClass} ${colorClass}`}
      >
        <KatexInline tex={tex} className="[&_.katex]:text-[1em]" />
      </div>
    </foreignObject>
  );
}

/* -------------------------------------------------------------------------- */
/* Chapter 26.1: Newman Projections & Chair Cyclohexane Equilibrium           */
/* -------------------------------------------------------------------------- */

type ConformMode = 'newman' | 'chair';

interface ChairSubstituent {
  key: string;
  name: string;
  formulaTex: string;
  aValue: number; // kJ/mol
  noteTex: string;
}

const CHAIR_SUBSTITUENTS: ChairSubstituent[] = [
  {
    key: 'cl',
    name: 'Chloro',
    formulaTex: String.raw`\ce{-Cl}`,
    aValue: 2.1,
    noteTex: String.raw`Long $\ce{C-Cl}$ bond ($178\;\mathrm{pm}$) reduces steric clash with axial $\ce{H}$ atoms at $\ce{C3}$ and $\ce{C5}$, leaving a modest equatorial preference.`,
  },
  {
    key: 'oh',
    name: 'Hydroxyl',
    formulaTex: String.raw`\ce{-OH}`,
    aValue: 3.8,
    noteTex: String.raw`Compact oxygen atom produces a small $A$-value in aprotic media ($3.8\;\mathrm{kJ\cdot mol^{-1}}$), though hydrogen-bonding solvents enlarge the effective steric size.`,
  },
  {
    key: 'me',
    name: 'Methyl',
    formulaTex: String.raw`\ce{-CH3}`,
    aValue: 7.3,
    noteTex: String.raw`An axial methyl group experiences two gauche butane-like $1,3$-diaxial $\ce{CH3 \cdots H}$ interactions ($2 \times 3.65 \approx 7.3\;\mathrm{kJ\cdot mol^{-1}}$), giving a $95 : 5$ equatorial bias at $298\;\mathrm{K}$.`,
  },
  {
    key: 'ipr',
    name: 'Isopropyl',
    formulaTex: String.raw`\ce{-CH(CH3)2}`,
    aValue: 9.2,
    noteTex: String.raw`Rotating the single methine $\ce{C-H}$ inward toward the ring keeps the two methyl groups pointed away, so $A$ rises only modestly above methyl.`,
  },
  {
    key: 'tbu',
    name: 'tert-Butyl',
    formulaTex: String.raw`\ce{-C(CH3)3}`,
    aValue: 20.5,
    noteTex: String.raw`No rotation can avoid shoving a methyl group straight over the axial $\ce{C3/C5}$ hydrogens; $K_{\mathrm{eq}} \approx 3.9 \times 10^3$ acts as a conformational lock ($99.97\%$ equatorial).`,
  },
];

// Exact 3-term Fourier potential matching butane conformational energies:
// E(0)=19.0 (syn-eclipsed), E(60)=3.8 (gauche), E(120)=16.0 (eclipsed CH3/H), E(180)=0.0 (anti)
function butaneEnergy(deg: number): number {
  const rad = (deg * Math.PI) / 180;
  const v1 = 68 / 15; // 4.5333
  const v2 = 8 / 15; // 0.5333
  const v3 = 217 / 15; // 14.4667
  return (v1 / 2) * (1 + Math.cos(rad)) + (v2 / 2) * (1 - Math.cos(2 * rad)) + (v3 / 2) * (1 + Math.cos(3 * rad));
}

function classifyButaneAngle(deg: number): {
  name: string;
  strainTex: string;
  toneClass: string;
  accentColor: string;
} {
  const d = ((deg % 360) + 360) % 360;
  const dist0 = Math.min(d, 360 - d);
  const dist180 = Math.abs(d - 180);
  const dist60 = Math.min(Math.abs(d - 60), Math.abs(d - 300));
  const dist120 = Math.min(Math.abs(d - 120), Math.abs(d - 240));

  if (dist180 <= 12) {
    return {
      name: 'Anti (Staggered Minimum)',
      strainTex: String.raw`\text{Zero torsional strain, zero steric clash } (\Delta E = 0.0\;\mathrm{kJ\cdot mol^{-1}})`,
      toneClass: 'text-emerald-700 dark:text-emerald-300',
      accentColor: 'var(--diagram-emerald)',
    };
  }
  if (dist60 <= 12) {
    return {
      name: 'Gauche (Staggered Local Minimum)',
      strainTex: String.raw`\text{Staggered bonds, one }\ce{CH3 \cdots CH3}\text{ steric clash } (\Delta E = 3.8\;\mathrm{kJ\cdot mol^{-1}})`,
      toneClass: 'text-blue-700 dark:text-blue-300',
      accentColor: 'var(--diagram-blue)',
    };
  }
  if (dist0 <= 12) {
    return {
      name: 'Syn-periplanar (Global Maximum)',
      strainTex: String.raw`1\;\ce{CH3/CH3}\text{ clash } (11\;\mathrm{kJ\cdot mol^{-1}}) + 2\;\ce{H/H}\text{ eclipsing } (8\;\mathrm{kJ\cdot mol^{-1}})`,
      toneClass: 'text-rose-700 dark:text-rose-300',
      accentColor: 'var(--diagram-rose)',
    };
  }
  if (dist120 <= 12) {
    return {
      name: 'Eclipsed (CH3 / H Barrier)',
      strainTex: String.raw`2\;\ce{CH3/H}\text{ eclipsing } (12\;\mathrm{kJ\cdot mol^{-1}}) + 1\;\ce{H/H}\text{ eclipsing } (4\;\mathrm{kJ\cdot mol^{-1}})`,
      toneClass: 'text-amber-700 dark:text-amber-300',
      accentColor: 'var(--diagram-amber)',
    };
  }
  return {
    name: 'Intermediate Skew Conformation',
    strainTex: String.raw`\text{Partial torsional overlap along the }\ce{C2-C3}\text{ bond rotation}`,
    toneClass: 'text-slate-700 dark:text-slate-300',
    accentColor: 'var(--diagram-violet)',
  };
}

function NewmanButanePanel({ dihedral, setDihedral }: { dihedral: number; setDihedral: (v: number) => void }) {
  const energy = butaneEnergy(dihedral);
  const info = classifyButaneAngle(dihedral);

  // Newman projection geometry
  const ncx = 118;
  const ncy = 122;
  const ringR = 30;
  const frontLen = 58;
  const backLen = 62;

  // Offset slightly when nearly eclipsed so rear bonds stay legible
  const mod120 = ((dihedral % 120) + 120) % 120;
  const nearEclipsed = Math.min(mod120, 120 - mod120) < 9;
  const visualBackOffset = nearEclipsed ? 8 : 0;

  const polarPt = (degFromTop: number, r: number) => {
    const rad = ((degFromTop - 90) * Math.PI) / 180;
    return { x: ncx + r * Math.cos(rad), y: ncy + r * Math.sin(rad) };
  };

  const frontGroups = [
    { deg: 0, tex: String.raw`\ce{CH3}`, isMe: true },
    { deg: 120, tex: String.raw`\ce{H}`, isMe: false },
    { deg: 240, tex: String.raw`\ce{H}`, isMe: false },
  ];
  const backGroups = [
    { deg: dihedral + visualBackOffset, tex: String.raw`\ce{CH3}`, isMe: true },
    { deg: dihedral + 120 + visualBackOffset, tex: String.raw`\ce{H}`, isMe: false },
    { deg: dihedral + 240 + visualBackOffset, tex: String.raw`\ce{H}`, isMe: false },
  ];

  // Potential energy curve geometry
  const gx0 = 278;
  const gy0 = 32;
  const gw = 266;
  const gh = 160;
  const xForDeg = (d: number) => gx0 + (d / 360) * gw;
  const yForE = (e: number) => gy0 + gh - (e / 22) * gh;

  const curvePts: string[] = [];
  for (let d = 0; d <= 360; d += 3) {
    curvePts.push(`${xForDeg(d).toFixed(1)},${yForE(butaneEnergy(d)).toFixed(1)}`);
  }

  // Dihedral arc from 0 to dihedral
  const arcR = 44;
  const clampedArcDeg = Math.max(0, Math.min(359, dihedral));
  const arcStart = polarPt(0, arcR);
  const arcEnd = polarPt(clampedArcDeg, arcR);
  const largeArc = clampedArcDeg > 180 ? 1 : 0;

  const showClash = dihedral <= 75 || dihedral >= 285;
  const frontMePt = polarPt(0, frontLen);
  const backMePt = polarPt(dihedral + visualBackOffset, backLen);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5 text-xs">
          {[
            { label: 'Syn', deg: 0 },
            { label: 'Gauche', deg: 60 },
            { label: 'Eclipsed', deg: 120 },
            { label: 'Anti', deg: 180 },
            { label: 'Gauche', deg: 300 },
          ].map((preset) => (
            <button
              key={`${preset.label}-${preset.deg}`}
              type="button"
              onClick={() => setDihedral(preset.deg)}
              className={`cursor-pointer whitespace-nowrap rounded-lg border px-2.5 py-1 font-medium transition ${
                dihedral === preset.deg
                  ? 'border-blue-600 bg-blue-50 text-blue-800 dark:border-blue-400 dark:bg-blue-950/60 dark:text-blue-200'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              {preset.label} (<KatexInline tex={String.raw`${preset.deg}^\circ`} />)
            </button>
          ))}
        </div>

        <label className="flex items-center gap-2 text-xs tabular-nums text-slate-700 dark:text-slate-300">
          <span>
            Dihedral <KatexInline tex={String.raw`\theta`} />:
          </span>
          <input
            type="range"
            min={0}
            max={360}
            step={5}
            value={dihedral}
            onChange={(e) => setDihedral(Number(e.target.value))}
            aria-label="Butane C2-C3 dihedral angle in degrees"
            className="w-32 cursor-pointer accent-blue-700 dark:accent-blue-400"
          />
          <span className="w-11 font-semibold text-slate-900 dark:text-slate-100">
            <KatexInline tex={String.raw`${dihedral}^\circ`} />
          </span>
        </label>
      </div>

      <svg
        viewBox="0 0 568 232"
        className="w-full rounded-lg border border-slate-100 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-950/60"
        role="img"
        aria-label="Interactive butane Newman projection and torsional potential energy curve"
      >
        {/* Left title */}
        <SvgKatex
          x={14}
          y={8}
          width={210}
          height={20}
          tex={String.raw`\text{Newman Projection (down }\ce{C2-C3}\text{)}`}
          sizeClass="text-[10.5px] font-semibold"
          colorClass="text-slate-700 dark:text-slate-300"
        />

        {/* Steric clash dashed highlight between CH3 groups */}
        {showClash && (
          <line
            x1={frontMePt.x}
            y1={frontMePt.y}
            x2={backMePt.x}
            y2={backMePt.y}
            stroke="var(--diagram-rose)"
            strokeWidth={2.2}
            strokeDasharray="4 3"
            opacity={0.85}
          />
        )}

        {/* Dihedral angle arc */}
        {clampedArcDeg > 4 && (
          <path
            d={`M ${arcStart.x.toFixed(1)} ${arcStart.y.toFixed(1)} A ${arcR} ${arcR} 0 ${largeArc} 1 ${arcEnd.x.toFixed(1)} ${arcEnd.y.toFixed(1)}`}
            fill="none"
            stroke="var(--diagram-violet)"
            strokeWidth={1.6}
            strokeDasharray="3 2.5"
          />
        )}

        {/* Back carbon bonds (starting at ring edge) */}
        {backGroups.map((g, idx) => {
          const p0 = polarPt(g.deg, ringR);
          const p1 = polarPt(g.deg, backLen);
          const lbl = polarPt(g.deg, backLen + 18);
          return (
            <g key={`back-${idx}`}>
              <line
                x1={p0.x}
                y1={p0.y}
                x2={p1.x}
                y2={p1.y}
                stroke={g.isMe ? 'var(--diagram-emerald)' : 'var(--diagram-muted)'}
                strokeWidth={g.isMe ? 2.6 : 1.9}
                strokeLinecap="round"
              />
              {g.isMe && (
                <circle
                  cx={p1.x}
                  cy={p1.y}
                  r={4.2}
                  fill="var(--diagram-emerald)"
                  stroke="var(--diagram-surface)"
                  strokeWidth={1.2}
                />
              )}
              <SvgKatex
                x={lbl.x - 22}
                y={lbl.y - 10}
                width={44}
                height={20}
                tex={g.tex}
                sizeClass={g.isMe ? 'text-[10.5px] font-semibold' : 'text-[10px]'}
                colorClass={
                  g.isMe ? 'text-emerald-700 dark:text-emerald-300' : 'text-slate-500 dark:text-slate-400'
                }
              />
            </g>
          );
        })}

        {/* Rear carbon circle */}
        <circle
          cx={ncx}
          cy={ncy}
          r={ringR}
          fill="var(--diagram-surface)"
          stroke="var(--diagram-ink-soft)"
          strokeWidth={2}
        />

        {/* Front carbon bonds */}
        {frontGroups.map((g, idx) => {
          const p1 = polarPt(g.deg, frontLen);
          const lbl = polarPt(g.deg, frontLen + 17);
          return (
            <g key={`front-${idx}`}>
              <line
                x1={ncx}
                y1={ncy}
                x2={p1.x}
                y2={p1.y}
                stroke={g.isMe ? 'var(--diagram-blue)' : 'var(--diagram-ink)'}
                strokeWidth={g.isMe ? 2.8 : 2.1}
                strokeLinecap="round"
              />
              {g.isMe && (
                <circle
                  cx={p1.x}
                  cy={p1.y}
                  r={4.2}
                  fill="var(--diagram-blue)"
                  stroke="var(--diagram-surface)"
                  strokeWidth={1.2}
                />
              )}
              <SvgKatex
                x={lbl.x - 22}
                y={lbl.y - 10}
                width={44}
                height={20}
                tex={g.tex}
                sizeClass={g.isMe ? 'text-[10.5px] font-semibold' : 'text-[10px]'}
                colorClass={
                  g.isMe ? 'text-blue-700 dark:text-blue-300' : 'text-slate-800 dark:text-slate-200'
                }
              />
            </g>
          );
        })}

        {/* Front carbon center dot */}
        <circle cx={ncx} cy={ncy} r={3.5} fill="var(--diagram-ink)" />

        {/* Live dihedral caption under Newman */}
        <SvgKatex
          x={26}
          y={205}
          width={186}
          height={20}
          tex={String.raw`\theta = ${dihedral}^\circ,\quad \Delta E = ${energy.toFixed(1)}\;\mathrm{kJ\cdot mol^{-1}}`}
          sizeClass="text-[10px] font-semibold"
          colorClass="text-slate-800 dark:text-slate-200"
        />

        {/* Divider */}
        <line
          x1={236}
          y1={16}
          x2={236}
          y2={216}
          stroke="var(--diagram-border)"
          strokeWidth={1}
          strokeDasharray="4 4"
        />

        {/* Right title */}
        <SvgKatex
          x={276}
          y={8}
          width={270}
          height={20}
          tex={String.raw`\text{Torsional Potential Energy } E(\theta)\;\text{of } n\text{-Butane}`}
          sizeClass="text-[10.5px] font-semibold"
          colorClass="text-slate-700 dark:text-slate-300"
        />

        {/* Horizontal reference gridlines at 3.8, 16.0, 19.0 */}
        {[
          { val: 3.8, label: '3.8' },
          { val: 16.0, label: '16' },
          { val: 19.0, label: '19' },
        ].map((ref) => {
          const yy = yForE(ref.val);
          return (
            <g key={ref.label}>
              <line
                x1={gx0}
                y1={yy}
                x2={gx0 + gw}
                y2={yy}
                stroke="var(--diagram-grid)"
                strokeWidth={1}
                strokeDasharray="3 3"
              />
              <SvgKatex
                x={gx0 - 34}
                y={yy - 9}
                width={30}
                height={18}
                tex={ref.label}
                align="right"
                sizeClass="text-[9px]"
                colorClass="text-slate-500 dark:text-slate-400"
              />
            </g>
          );
        })}

        {/* Axes */}
        <line x1={gx0} y1={gy0} x2={gx0} y2={gy0 + gh} stroke="var(--diagram-ink-soft)" strokeWidth={1.5} />
        <line x1={gx0} y1={gy0 + gh} x2={gx0 + gw + 6} y2={gy0 + gh} stroke="var(--diagram-ink-soft)" strokeWidth={1.5} />
        <SvgKatex
          x={gx0 - 34}
          y={gy0 + gh - 9}
          width={30}
          height={18}
          tex={String.raw`0`}
          align="right"
          sizeClass="text-[9px]"
          colorClass="text-slate-500 dark:text-slate-400"
        />
        <SvgKatex
          x={gx0 - 38}
          y={gy0 - 16}
          width={70}
          height={16}
          tex={String.raw`\mathrm{kJ\cdot mol^{-1}}`}
          align="left"
          sizeClass="text-[8.5px]"
          colorClass="text-slate-500 dark:text-slate-400"
        />

        {/* X ticks */}
        {[0, 60, 120, 180, 240, 300, 360].map((d) => {
          const xx = xForDeg(d);
          return (
            <g key={d}>
              <line x1={xx} y1={gy0 + gh} x2={xx} y2={gy0 + gh + 4} stroke="var(--diagram-ink-soft)" strokeWidth={1.2} />
              <SvgKatex
                x={xx - 16}
                y={gy0 + gh + 5}
                width={32}
                height={16}
                tex={String.raw`${d}^\circ`}
                sizeClass="text-[8.5px]"
                colorClass="text-slate-500 dark:text-slate-400"
              />
            </g>
          );
        })}

        {/* Curve polyline */}
        <polyline
          points={curvePts.join(' ')}
          fill="none"
          stroke="var(--diagram-blue)"
          strokeWidth={2.4}
          strokeLinejoin="round"
        />

        {/* Key conformer labels */}
        <SvgKatex
          x={xForDeg(180) - 24}
          y={yForE(0) - 20}
          width={48}
          height={16}
          tex={String.raw`\text{Anti}`}
          sizeClass="text-[8.5px] font-semibold"
          colorClass="text-emerald-700 dark:text-emerald-300"
        />
        <SvgKatex
          x={xForDeg(60) - 26}
          y={yForE(3.8) - 20}
          width={52}
          height={16}
          tex={String.raw`\text{Gauche}`}
          sizeClass="text-[8.5px] font-semibold"
          colorClass="text-blue-700 dark:text-blue-300"
        />
        <SvgKatex
          x={xForDeg(300) - 26}
          y={yForE(3.8) - 20}
          width={52}
          height={16}
          tex={String.raw`\text{Gauche}`}
          sizeClass="text-[8.5px] font-semibold"
          colorClass="text-blue-700 dark:text-blue-300"
        />

        {/* Vertical tracker & live point */}
        <line
          x1={xForDeg(dihedral)}
          y1={yForE(energy)}
          x2={xForDeg(dihedral)}
          y2={gy0 + gh}
          stroke={info.accentColor}
          strokeWidth={1.4}
          strokeDasharray="3 2.5"
        />
        <circle
          cx={xForDeg(dihedral)}
          cy={yForE(energy)}
          r={5.5}
          fill={info.accentColor}
          stroke="var(--diagram-surface)"
          strokeWidth={2}
        />
      </svg>

      {/* Clean unboxed summary footer */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-2.5 text-xs dark:border-slate-800">
        <span className={`font-semibold ${info.toneClass}`}>{info.name}</span>
        <span className="text-slate-600 dark:text-slate-300">
          <KatexInline tex={info.strainTex} />
        </span>
      </div>
    </div>
  );
}

function ChairFlipPanel({ subKey, setSubKey }: { subKey: string; setSubKey: (k: string) => void }) {
  const sub = CHAIR_SUBSTITUENTS.find((s) => s.key === subKey) ?? CHAIR_SUBSTITUENTS[2];
  const RT = 2.47896; // kJ/mol at 298.15 K
  const kEq = Math.exp(sub.aValue / RT);
  const eqPct = (kEq / (1 + kEq)) * 100;
  const axPct = 100 - eqPct;
  const kDisplay = kEq >= 100 ? `${(kEq / 1000).toFixed(2)} \\times 10^3` : kEq.toFixed(1);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-1.5 text-xs">
        {CHAIR_SUBSTITUENTS.map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => setSubKey(item.key)}
            className={`cursor-pointer whitespace-nowrap rounded-lg border px-2.5 py-1.5 font-medium transition ${
              subKey === item.key
                ? 'border-blue-600 bg-blue-50 text-blue-800 dark:border-blue-400 dark:bg-blue-950/60 dark:text-blue-200'
                : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
            }`}
          >
            <KatexInline tex={item.formulaTex} />{' '}
            <span className="text-[11px] opacity-75">
              (<KatexInline tex={String.raw`A = ${item.aValue.toFixed(1)}`} />)
            </span>
          </button>
        ))}
      </div>

      <svg
        viewBox="0 0 568 228"
        className="w-full rounded-lg border border-slate-100 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-950/60"
        role="img"
        aria-label="Chair cyclohexane ring flip equilibrium comparing axial 1,3-diaxial steric clash against equatorial conformer"
      >
        {/* Left Chair: Axial R (higher energy) */}
        <g>
          <SvgKatex
            x={20}
            y={10}
            width={208}
            height={20}
            tex={String.raw`\text{Axial Conformer (1,3-Diaxial Clash)}`}
            sizeClass="text-[10.5px] font-semibold"
            colorClass="text-rose-700 dark:text-rose-300"
          />

          {/* Chair A coordinates: C1(172,102) top-right peak, C2(150,148) front-right, C3(82,134) front-left, C4(52,152) bottom-left, C5(74,106) back-left, C6(142,120) back-right */}
          {/* Back ring edges */}
          <polyline
            points="52,152 74,106 142,120 172,102"
            fill="none"
            stroke="var(--diagram-ink-soft)"
            strokeWidth={2.1}
            strokeLinejoin="round"
          />
          {/* Front ring edges (slightly bolder for 3D depth) */}
          <polyline
            points="172,102 150,148 82,134 52,152"
            fill="none"
            stroke="var(--diagram-ink)"
            strokeWidth={2.8}
            strokeLinejoin="round"
          />

          {/* Axial bonds up at C1 (R), C3 (H), C5 (H) */}
          <line x1={172} y1={102} x2={172} y2={58} stroke="var(--diagram-rose)" strokeWidth={2.8} strokeLinecap="round" />
          <line x1={82} y1={134} x2={82} y2={92} stroke="var(--diagram-muted)" strokeWidth={1.9} strokeLinecap="round" />
          <line x1={74} y1={106} x2={74} y2={64} stroke="var(--diagram-muted)" strokeWidth={1.9} strokeLinecap="round" />

          {/* 1,3-diaxial steric clash dashed arcs */}
          <path
            d="M 164 60 Q 124 44 82 62"
            fill="none"
            stroke="var(--diagram-rose)"
            strokeWidth={1.8}
            strokeDasharray="4 3"
          />
          <path
            d="M 164 68 Q 126 74 88 89"
            fill="none"
            stroke="var(--diagram-rose)"
            strokeWidth={1.8}
            strokeDasharray="4 3"
          />

          {/* Substituent labels */}
          <circle cx={172} cy={58} r={4.5} fill="var(--diagram-rose)" />
          <SvgKatex
            x={140}
            y={34}
            width={74}
            height={20}
            tex={sub.formulaTex}
            sizeClass="text-[11px] font-semibold"
            colorClass="text-rose-700 dark:text-rose-300"
          />
          <SvgKatex
            x={60}
            y={46}
            width={28}
            height={18}
            tex={String.raw`\ce{H}`}
            sizeClass="text-[10px] font-semibold"
            colorClass="text-slate-600 dark:text-slate-300"
          />
          <SvgKatex
            x={68}
            y={75}
            width={28}
            height={18}
            tex={String.raw`\ce{H}`}
            sizeClass="text-[10px] font-semibold"
            colorClass="text-slate-600 dark:text-slate-300"
          />

          {/* Carbon indices C1, C3, C5 */}
          <SvgKatex x={176} y={96} width={22} height={16} tex={String.raw`\mathrm{C1}`} align="left" sizeClass="text-[8.5px]" colorClass="text-slate-500 dark:text-slate-400" />
          <SvgKatex x={74} y={138} width={24} height={16} tex={String.raw`\mathrm{C3}`} sizeClass="text-[8.5px]" colorClass="text-slate-500 dark:text-slate-400" />
          <SvgKatex x={46} y={96} width={24} height={16} tex={String.raw`\mathrm{C5}`} sizeClass="text-[8.5px]" colorClass="text-slate-500 dark:text-slate-400" />

          <SvgKatex
            x={28}
            y={182}
            width={184}
            height={20}
            tex={String.raw`\text{Axial fraction} = ${axPct < 0.1 ? axPct.toFixed(2) : axPct.toFixed(1)}\%`}
            sizeClass="text-[10px] font-semibold"
            colorClass="text-rose-700 dark:text-rose-300"
          />
        </g>

        {/* Center Equilibrium Arrows */}
        <g>
          <SvgKatex
            x={224}
            y={82}
            width={120}
            height={20}
            tex={String.raw`\text{Ring Flip}`}
            sizeClass="text-[9.5px] font-semibold"
            colorClass="text-slate-600 dark:text-slate-300"
          />
          {/* Top forward arrow (bold, pointing to equatorial) */}
          <line x1={242} y1={112} x2={322} y2={112} stroke="var(--diagram-emerald)" strokeWidth={2.8} strokeLinecap="round" />
          <polyline
            points="314,106 324,112 314,118"
            fill="none"
            stroke="var(--diagram-emerald)"
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Bottom reverse arrow (short/thin when K is large) */}
          <line
            x1={254 + Math.min(28, sub.aValue * 1.1)}
            y1={124}
            x2={312}
            y2={124}
            stroke="var(--diagram-muted)"
            strokeWidth={1.5}
            strokeLinecap="round"
          />
          <polyline
            points={`${261 + Math.min(28, sub.aValue * 1.1)},120 ${253 + Math.min(28, sub.aValue * 1.1)},124 ${261 + Math.min(28, sub.aValue * 1.1)},128`}
            fill="none"
            stroke="var(--diagram-muted)"
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <SvgKatex
            x={216}
            y={136}
            width={136}
            height={20}
            tex={String.raw`\Delta G^\circ = -${sub.aValue.toFixed(1)}\;\mathrm{kJ\cdot mol^{-1}}`}
            sizeClass="text-[9.5px] font-semibold"
            colorClass="text-slate-800 dark:text-slate-200"
          />
          <SvgKatex
            x={220}
            y={156}
            width={128}
            height={20}
            tex={String.raw`K_{\mathrm{eq}} = ${kDisplay}`}
            sizeClass="text-[9.5px]"
            colorClass="text-emerald-700 dark:text-emerald-300"
          />
        </g>

        {/* Right Chair: Flipped Chair with Equatorial R (lower energy, staggered outward) */}
        <g>
          <SvgKatex
            x={344}
            y={10}
            width={204}
            height={20}
            tex={String.raw`\text{Equatorial Conformer (Preferred)}`}
            sizeClass="text-[10.5px] font-semibold"
            colorClass="text-emerald-700 dark:text-emerald-300"
          />

          {/* Flipped Chair B: C1(496,152) bottom-right, C2(474,106) back-right, C3(406,120) back-left, C4(376,102) top-left peak, C5(398,148) front-left, C6(466,134) front-right */}
          {/* Back edges */}
          <polyline
            points="376,102 406,120 474,106 496,152"
            fill="none"
            stroke="var(--diagram-ink-soft)"
            strokeWidth={2.1}
            strokeLinejoin="round"
          />
          {/* Front edges */}
          <polyline
            points="496,152 466,134 398,148 376,102"
            fill="none"
            stroke="var(--diagram-ink)"
            strokeWidth={2.8}
            strokeLinejoin="round"
          />

          {/* Equatorial bond on C1 pointing outward-up-right (still UP face, now equatorial!) */}
          <line x1={496} y1={152} x2={528} y2={132} stroke="var(--diagram-emerald)" strokeWidth={2.9} strokeLinecap="round" />
          <circle cx={528} cy={132} r={4.5} fill="var(--diagram-emerald)" />
          <SvgKatex
            x={494}
            y={104}
            width={72}
            height={20}
            tex={sub.formulaTex}
            sizeClass="text-[11px] font-semibold"
            colorClass="text-emerald-700 dark:text-emerald-300"
          />

          {/* Axial down H on C1 */}
          <line x1={496} y1={152} x2={496} y2={182} stroke="var(--diagram-muted)" strokeWidth={1.7} strokeLinecap="round" />
          <SvgKatex x={483} y={182} width={26} height={16} tex={String.raw`\ce{H}`} sizeClass="text-[9.5px]" colorClass="text-slate-500 dark:text-slate-400" />

          {/* Equatorial up H on C3 & C5 (now flipped to equatorial) */}
          <SvgKatex x={476} y={154} width={24} height={16} tex={String.raw`\mathrm{C1}`} align="left" sizeClass="text-[8.5px]" colorClass="text-slate-500 dark:text-slate-400" />
          <SvgKatex x={368} y={84} width={24} height={16} tex={String.raw`\mathrm{C4}`} sizeClass="text-[8.5px]" colorClass="text-slate-500 dark:text-slate-400" />

          <SvgKatex
            x={354}
            y={182}
            width={186}
            height={20}
            tex={String.raw`\text{Equatorial fraction} = ${eqPct > 99.9 ? eqPct.toFixed(2) : eqPct.toFixed(1)}\%`}
            sizeClass="text-[10px] font-semibold"
            colorClass="text-emerald-700 dark:text-emerald-300"
          />
        </g>

        {/* Bottom population bar */}
        <rect x={44} y={208} width={480} height={8} rx={4} fill="var(--diagram-emerald)" opacity={0.85} />
        <rect
          x={44}
          y={208}
          width={Math.max(3, (axPct / 100) * 480)}
          height={8}
          rx={4}
          fill="var(--diagram-rose)"
          opacity={0.9}
        />
      </svg>

      <div className="border-t border-slate-100 pt-2.5 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-300">
        <KatexProse text={sub.noteTex} />
      </div>
    </div>
  );
}

function AlkaneConformationsVisual() {
  const [mode, setMode] = useState<ConformMode>('newman');
  const [dihedral, setDihedral] = useState<number>(60);
  const [subKey, setSubKey] = useState<string>('me');

  return (
    <div className="my-5 rounded-xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3 dark:border-slate-800">
        <div>
          <span className="text-[13.5px] font-semibold text-slate-900 dark:text-slate-100">
            Interactive Conformational Explorer: Newman Projections &amp; Chair Cyclohexane Flip
          </span>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            Rotate the <KatexInline tex={String.raw`\ce{C2-C3}`} /> bond of <KatexInline tex={String.raw`n`} />-butane or test cyclohexane <KatexInline tex={String.raw`1,3`} />-diaxial <KatexInline tex={String.raw`A`} />-values at <KatexInline tex={String.raw`298\;\mathrm{K}`} />.
          </p>
        </div>

        <div className="inline-flex rounded-lg border border-slate-200 bg-slate-100/80 p-0.5 text-xs dark:border-slate-700 dark:bg-slate-800/80">
          <button
            type="button"
            onClick={() => setMode('newman')}
            className={`cursor-pointer whitespace-nowrap rounded-md px-2.5 py-1 font-medium transition ${
              mode === 'newman'
                ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
            }`}
          >
            Newman &amp; <KatexInline tex={String.raw`E(\theta)`} />
          </button>
          <button
            type="button"
            onClick={() => setMode('chair')}
            className={`cursor-pointer whitespace-nowrap rounded-md px-2.5 py-1 font-medium transition ${
              mode === 'chair'
                ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
            }`}
          >
            Chair Flip &amp; <KatexInline tex={String.raw`A`} />-Values
          </button>
        </div>
      </div>

      <div className="mt-3">
        {mode === 'newman' ? (
          <NewmanButanePanel dihedral={dihedral} setDihedral={setDihedral} />
        ) : (
          <ChairFlipPanel subKey={subKey} setSubKey={setSubKey} />
        )}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Chapter 26.2: Organic Stereochemistry: CIP (R)/(S), Meso & (E)/(Z)         */
/* -------------------------------------------------------------------------- */

type StereoTab = 'cip-rs' | 'meso' | 'ez';

interface ChiralMoleculeSpec {
  key: string;
  label: string;
  chiral: boolean;
  topTex: string;
  wedgeTex: string;
  planeTex: string;
  dashTex: string;
  leftTitleTex: string;
  rightTitleTex: string;
  leftSubTex: string;
  rightSubTex: string;
  priorityTex: string;
  noteTex: string;
}

const CHIRAL_MOLECULES: ChiralMoleculeSpec[] = [
  {
    key: 'lactic',
    label: 'Lactic Acid',
    chiral: true,
    topTex: String.raw`\ce{OH}`,
    wedgeTex: String.raw`\ce{COOH}`,
    planeTex: String.raw`\ce{CH3}`,
    dashTex: String.raw`\ce{H}`,
    leftTitleTex: String.raw`(R)\text{-Lactic acid}`,
    rightTitleTex: String.raw`(S)\text{-Lactic acid}`,
    leftSubTex: String.raw`\text{Clockwise } (1 \to 2 \to 3)`,
    rightSubTex: String.raw`\text{Counterclockwise } (1 \to 2 \to 3)`,
    priorityTex: String.raw`\text{CIP Priority: }\; 1\;\ce{-OH}\;(Z=8) \;>\; 2\;\ce{-COOH} \;>\; 3\;\ce{-CH3} \;>\; 4\;\ce{-H}\;(Z=1)`,
    noteTex: String.raw`With lowest-priority $\ce{-H}$ ($4$) pointing away on the hashed wedge, tracing $1 \to 2 \to 3$ runs clockwise in $(R)$-lactic acid and counterclockwise in its non-superimposable $(S)$ mirror image.`,
  },
  {
    key: 'bromobutane',
    label: '2-Bromobutane',
    chiral: true,
    topTex: String.raw`\ce{Br}`,
    wedgeTex: String.raw`\ce{CH2CH3}`,
    planeTex: String.raw`\ce{CH3}`,
    dashTex: String.raw`\ce{H}`,
    leftTitleTex: String.raw`(R)\text{-}2\text{-Bromobutane}`,
    rightTitleTex: String.raw`(S)\text{-}2\text{-Bromobutane}`,
    leftSubTex: String.raw`\text{Clockwise } (1 \to 2 \to 3)`,
    rightSubTex: String.raw`\text{Counterclockwise } (1 \to 2 \to 3)`,
    priorityTex: String.raw`\text{CIP Priority: }\; 1\;\ce{-Br}\;(Z=35) \;>\; 2\;\ce{-CH2CH3} \;>\; 3\;\ce{-CH3} \;>\; 4\;\ce{-H}\;(Z=1)`,
    noteTex: String.raw`Bromine ($Z = 35$) takes Priority $1$, and ethyl outranks methyl at the next bonded atom ($\ce{C}$ vs. $\ce{H}$). Reflecting across $\sigma$ inverts $(R) \leftrightarrow (S)$ with equal-and-opposite specific rotations ($+23.1^\circ$ vs. $-23.1^\circ$).`,
  },
  {
    key: 'propanoic',
    label: 'Propanoic Acid (Achiral)',
    chiral: false,
    topTex: String.raw`\ce{COOH}`,
    wedgeTex: String.raw`\ce{H}`,
    planeTex: String.raw`\ce{CH3}`,
    dashTex: String.raw`\ce{H}`,
    leftTitleTex: String.raw`\text{Propanoic acid}`,
    rightTitleTex: String.raw`\text{Mirror image (identical)}`,
    leftSubTex: String.raw`\text{Internal mirror plane }\sigma`,
    rightSubTex: String.raw`\text{Superimposable, } [\alpha]_D = 0^\circ`,
    priorityTex: String.raw`\text{Symmetry Test: }\;\ce{C2}\text{ bears two identical }\ce{-H}\text{ atoms }\implies\text{ achiral (no stereocenter)}`,
    noteTex: String.raw`Because $\ce{C2}$ carries two identical $\ce{-H}$ atoms, the plane through $\ce{COOH}$, $\ce{C2}$, and $\ce{CH3}$ bisects the molecule as an internal mirror plane $\sigma$, making the mirror image completely superimposable.`,
  },
];

function PriorityTag({
  x,
  y,
  num,
  muted = false,
  accent = 'var(--diagram-blue)',
}: {
  x: number;
  y: number;
  num: string;
  muted?: boolean;
  accent?: string;
}) {
  return (
    <g>
      <circle
        cx={x}
        cy={y}
        r={7.2}
        fill="var(--diagram-surface)"
        stroke={muted ? 'var(--diagram-border)' : accent}
        strokeWidth={1.3}
      />
      <text
        x={x}
        y={y + 3}
        textAnchor="middle"
        fontSize="8.5"
        fontWeight="700"
        fill={muted ? 'var(--diagram-muted)' : accent}
        className="select-none"
      >
        {num}
      </text>
    </g>
  );
}

function TetrahedralCenterSvg({
  cx,
  cy,
  mirrored,
  spec,
  showPriority,
}: {
  cx: number;
  cy: number;
  mirrored: boolean;
  spec: ChiralMoleculeSpec;
  showPriority: boolean;
}) {
  // Exact 3D mirror symmetry + CIP (R) on left vs. (S) on right:
  // Looking down C -> 4 (back hashed dash):
  // Left (s = +1):  1 (12 o'clock) -> 2 (front-right wedge, 4 o'clock) -> 3 (in-plane left, 8 o'clock) = Clockwise (R)
  // Right (s = -1): 1 (12 o'clock) -> 2 (front-left wedge, 8 o'clock) -> 3 (in-plane right, 4 o'clock) = Counterclockwise (S)
  const s = mirrored ? -1 : 1;

  const p1 = { x: cx, y: cy - 58 };
  const p2 = { x: cx + s * 54, y: cy + 38 };
  const p3 = { x: cx - s * 56, y: cy + 34 };
  const p4 = { x: cx - s * 36, y: cy - 26 };

  // Tapered solid front wedge from center to p2
  const dx2 = p2.x - cx;
  const dy2 = p2.y - cy;
  const len2 = Math.hypot(dx2, dy2) || 1;
  const nx2 = (-dy2 / len2) * 5.0;
  const ny2 = (dx2 / len2) * 5.0;
  const wedgePts = `${cx},${cy} ${(p2.x + nx2).toFixed(1)},${(p2.y + ny2).toFixed(1)} ${(p2.x - nx2).toFixed(1)},${(p2.y - ny2).toFixed(1)}`;

  // Tapered hashed back wedge from center to p4
  const dashSegments = [0.28, 0.44, 0.6, 0.76, 0.92].map((frac) => {
    const mx = cx + frac * (p4.x - cx);
    const my = cy + frac * (p4.y - cy);
    const dx4 = p4.x - cx;
    const dy4 = p4.y - cy;
    const len4 = Math.hypot(dx4, dy4) || 1;
    const halfW = 1.4 + frac * 3.8;
    const nx4 = (-dy4 / len4) * halfW;
    const ny4 = (dx4 / len4) * halfW;
    return { x1: mx - nx4, y1: my - ny4, x2: mx + nx4, y2: my + ny4 };
  });

  const accent = !spec.chiral
    ? 'var(--diagram-muted)'
    : mirrored
      ? 'var(--diagram-emerald)'
      : 'var(--diagram-blue)';

  // Clean inner directional arc (r = 25 around center, sweeping 1 -> 2 -> 3 without touching labels)
  const arcR = 25;
  const arcStartX = cx + s * 11;
  const arcStartY = cy - 22;
  const arcEndX = cx - s * 22;
  const arcEndY = cy + 12;

  return (
    <g>
      {/* Back hashed dash bond (Group 4) */}
      {dashSegments.map((seg, i) => (
        <line
          key={i}
          x1={seg.x1}
          y1={seg.y1}
          x2={seg.x2}
          y2={seg.y2}
          stroke="var(--diagram-muted)"
          strokeWidth={1.6}
          strokeLinecap="round"
        />
      ))}

      {/* Clean subtle inner rotation arc (1 -> 2 -> 3) */}
      {spec.chiral && showPriority && (
        <g opacity={0.9}>
          <path
            d={`M ${arcStartX} ${arcStartY} A ${arcR} ${arcR} 0 1 ${mirrored ? 0 : 1} ${arcEndX} ${arcEndY}`}
            fill="none"
            stroke={accent}
            strokeWidth={1.7}
            strokeDasharray="3.5 2.5"
          />
          <polyline
            points={
              mirrored
                ? `${arcEndX - 5},${arcEndY + 3} ${arcEndX + 1},${arcEndY} ${arcEndX - 1},${arcEndY - 6}`
                : `${arcEndX + 5},${arcEndY + 3} ${arcEndX - 1},${arcEndY} ${arcEndX + 1},${arcEndY - 6}`
            }
            fill="none"
            stroke={accent}
            strokeWidth={1.7}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      )}

      {/* In-plane bonds (1 top, 3 side) */}
      <line x1={cx} y1={cy} x2={p1.x} y2={p1.y} stroke="var(--diagram-ink)" strokeWidth={2.2} strokeLinecap="round" />
      <line x1={cx} y1={cy} x2={p3.x} y2={p3.y} stroke="var(--diagram-ink)" strokeWidth={2.2} strokeLinecap="round" />

      {/* Solid front wedge bond (2) */}
      <polygon points={wedgePts} fill="var(--diagram-ink)" />

      {/* Central tetrahedral carbon */}
      <circle cx={cx} cy={cy} r={9} fill="var(--diagram-surface)" stroke={accent} strokeWidth={1.8} />
      <SvgKatex
        x={cx - 10}
        y={cy - 8}
        width={20}
        height={16}
        tex={spec.chiral ? String.raw`\mathrm{C}^*` : String.raw`\mathrm{C}`}
        sizeClass="text-[9.5px] font-semibold"
        colorClass="text-slate-900 dark:text-slate-100"
      />

      {/* Substituent chemical labels (clean, uniform ink with subtle emphasis) */}
      <SvgKatex
        x={p1.x - 32}
        y={p1.y - 24}
        width={64}
        height={20}
        tex={spec.topTex}
        sizeClass="text-[11px] font-semibold"
        colorClass="text-slate-900 dark:text-slate-100"
      />
      <SvgKatex
        x={p2.x + (mirrored ? -74 : 8)}
        y={p2.y - 8}
        width={66}
        height={20}
        tex={spec.wedgeTex}
        align={mirrored ? 'right' : 'left'}
        sizeClass="text-[11px] font-semibold"
        colorClass="text-slate-900 dark:text-slate-100"
      />
      <SvgKatex
        x={p3.x + (mirrored ? 8 : -74)}
        y={p3.y - 8}
        width={66}
        height={20}
        tex={spec.planeTex}
        align={mirrored ? 'left' : 'right'}
        sizeClass="text-[11px] font-semibold"
        colorClass="text-slate-900 dark:text-slate-100"
      />
      <SvgKatex
        x={p4.x + (mirrored ? 6 : -34)}
        y={p4.y - 16}
        width={28}
        height={18}
        tex={spec.dashTex}
        sizeClass="text-[10.5px]"
        colorClass="text-slate-500 dark:text-slate-400"
      />

      {/* Clean, collision-free priority numbers tucked neatly near each substituent */}
      {spec.chiral && showPriority && (
        <g>
          <PriorityTag x={p1.x + s * 28} y={p1.y - 14} num="1" accent={accent} />
          <PriorityTag x={p2.x - s * 8} y={p2.y + 19} num="2" accent={accent} />
          <PriorityTag x={p3.x + s * 8} y={p3.y + 19} num="3" accent={accent} />
          <PriorityTag x={p4.x - s * 10} y={p4.y - 22} num="4" muted={true} />
        </g>
      )}
    </g>
  );
}

function CipRsPanel({
  molKey,
  setMolKey,
  showPriority,
  setShowPriority,
}: {
  molKey: string;
  setMolKey: (k: string) => void;
  showPriority: boolean;
  setShowPriority: (v: boolean) => void;
}) {
  const spec = CHIRAL_MOLECULES.find((m) => m.key === molKey) ?? CHIRAL_MOLECULES[0];

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5 text-xs">
          {CHIRAL_MOLECULES.map((m) => (
            <button
              key={m.key}
              type="button"
              onClick={() => setMolKey(m.key)}
              className={`cursor-pointer whitespace-nowrap rounded-lg border px-2.5 py-1.5 font-medium transition ${
                molKey === m.key
                  ? 'border-blue-600 bg-blue-50 text-blue-800 dark:border-blue-400 dark:bg-blue-950/60 dark:text-blue-200'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        {spec.chiral && (
          <button
            type="button"
            onClick={() => setShowPriority(!showPriority)}
            className="cursor-pointer whitespace-nowrap rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 transition hover:border-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
          >
            {showPriority ? 'Hide CIP Numbers' : 'Show CIP Numbers'}
          </button>
        )}
      </div>

      <svg
        viewBox="0 0 620 246"
        className="w-full rounded-lg border border-slate-100 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-950/50"
        role="img"
        aria-label="Tetrahedral chirality mirror plane and CIP R/S configuration diagram"
      >
        {/* Subtle vertical glass mirror plane */}
        <rect x={307} y={32} width={6} height={178} rx={3} fill="var(--diagram-violet)" fillOpacity={0.09} />
        <line
          x1={310}
          y1={30}
          x2={310}
          y2={212}
          stroke="var(--diagram-violet)"
          strokeWidth={1.6}
          strokeDasharray="5 4"
        />
        <SvgKatex
          x={256}
          y={218}
          width={108}
          height={18}
          tex={String.raw`\text{Mirror plane }\sigma`}
          sizeClass="text-[9.5px] font-semibold"
          colorClass="text-violet-700 dark:text-violet-300"
        />

        {/* Left molecule */}
        <SvgKatex
          x={28}
          y={12}
          width={248}
          height={20}
          tex={spec.leftTitleTex}
          sizeClass="text-[11px] font-semibold"
          colorClass="text-blue-700 dark:text-blue-300"
        />
        <TetrahedralCenterSvg cx={152} cy={132} mirrored={false} spec={spec} showPriority={showPriority} />
        <SvgKatex
          x={28}
          y={218}
          width={248}
          height={18}
          tex={spec.leftSubTex}
          sizeClass="text-[9.5px]"
          colorClass="text-slate-600 dark:text-slate-400"
        />

        {/* Right mirror image */}
        <SvgKatex
          x={344}
          y={12}
          width={248}
          height={20}
          tex={spec.rightTitleTex}
          sizeClass="text-[11px] font-semibold"
          colorClass={spec.chiral ? 'text-emerald-700 dark:text-emerald-300' : 'text-slate-700 dark:text-slate-300'}
        />
        <TetrahedralCenterSvg cx={468} cy={132} mirrored={true} spec={spec} showPriority={showPriority} />
        <SvgKatex
          x={344}
          y={218}
          width={248}
          height={18}
          tex={spec.rightSubTex}
          sizeClass="text-[9.5px]"
          colorClass="text-slate-600 dark:text-slate-400"
        />
      </svg>

      {/* Clean structured CIP ranking strip outside the SVG */}
      <div className="space-y-1.5 border-t border-slate-100 pt-2.5 text-xs dark:border-slate-800">
        <div className="text-slate-800 dark:text-slate-200">
          <KatexInline tex={spec.priorityTex} />
        </div>
        <div className="text-slate-600 dark:text-slate-400">
          <KatexProse text={spec.noteTex} />
        </div>
      </div>
    </div>
  );
}

type TartaricFocus = 'enantiomers' | 'diastereomers' | 'meso';

function FischerTartaric({
  cx,
  cy,
  c2RightOH,
  c3RightOH,
  titleTex,
  rotTex,
  mpTex,
  active,
  accentColor,
  showMirrorPlane,
}: {
  cx: number;
  cy: number;
  c2RightOH: boolean;
  c3RightOH: boolean;
  titleTex: string;
  rotTex: string;
  mpTex: string;
  active: boolean;
  accentColor: string;
  showMirrorPlane?: boolean;
}) {
  const c2y = cy - 22;
  const c3y = cy + 22;

  return (
    <g opacity={active ? 1 : 0.34}>
      {/* Soft framing backdrop for focused stereoisomers */}
      {active && (
        <rect
          x={cx - 86}
          y={34}
          width={172}
          height={182}
          rx={10}
          fill={accentColor}
          fillOpacity={0.05}
          stroke={accentColor}
          strokeOpacity={0.28}
          strokeWidth={1.1}
        />
      )}

      <SvgKatex
        x={cx - 86}
        y={10}
        width={172}
        height={18}
        tex={titleTex}
        sizeClass="text-[10.5px] font-semibold"
        colorClass="text-slate-900 dark:text-slate-100"
      />

      {/* Crisp neutral Fischer cross */}
      <line x1={cx} y1={cy - 52} x2={cx} y2={cy + 52} stroke="var(--diagram-ink)" strokeWidth={2.1} strokeLinecap="round" />
      <line x1={cx - 32} y1={c2y} x2={cx + 32} y2={c2y} stroke="var(--diagram-ink)" strokeWidth={2.1} strokeLinecap="round" />
      <line x1={cx - 32} y1={c3y} x2={cx + 32} y2={c3y} stroke="var(--diagram-ink)" strokeWidth={2.1} strokeLinecap="round" />

      {/* Internal horizontal mirror plane for meso */}
      {showMirrorPlane && (
        <g>
          <line
            x1={cx - 62}
            y1={cy}
            x2={cx + 58}
            y2={cy}
            stroke="var(--diagram-rose)"
            strokeWidth={1.7}
            strokeDasharray="4 3"
          />
          <SvgKatex
            x={cx + 60}
            y={cy - 9}
            width={20}
            height={18}
            tex={String.raw`\sigma`}
            align="left"
            sizeClass="text-[10px] font-semibold"
            colorClass="text-rose-700 dark:text-rose-300"
          />
        </g>
      )}

      {/* Top and bottom COOH */}
      <SvgKatex x={cx - 36} y={cy - 74} width={72} height={18} tex={String.raw`\ce{COOH}`} sizeClass="text-[10.5px] font-semibold" />
      <SvgKatex x={cx - 36} y={cy + 56} width={72} height={18} tex={String.raw`\ce{COOH}`} sizeClass="text-[10.5px] font-semibold" />

      {/* C2 left & right */}
      <SvgKatex
        x={cx - 68}
        y={c2y - 9}
        width={30}
        height={18}
        tex={c2RightOH ? String.raw`\ce{H}` : String.raw`\ce{HO}`}
        align="right"
        sizeClass="text-[10.5px] font-semibold"
        colorClass={c2RightOH ? 'text-slate-500 dark:text-slate-400' : 'text-blue-700 dark:text-blue-300'}
      />
      <SvgKatex
        x={cx + 38}
        y={c2y - 9}
        width={30}
        height={18}
        tex={c2RightOH ? String.raw`\ce{OH}` : String.raw`\ce{H}`}
        align="left"
        sizeClass="text-[10.5px] font-semibold"
        colorClass={c2RightOH ? 'text-blue-700 dark:text-blue-300' : 'text-slate-500 dark:text-slate-400'}
      />

      {/* C3 left & right */}
      <SvgKatex
        x={cx - 68}
        y={c3y - 9}
        width={30}
        height={18}
        tex={c3RightOH ? String.raw`\ce{H}` : String.raw`\ce{HO}`}
        align="right"
        sizeClass="text-[10.5px] font-semibold"
        colorClass={c3RightOH ? 'text-slate-500 dark:text-slate-400' : 'text-blue-700 dark:text-blue-300'}
      />
      <SvgKatex
        x={cx + 38}
        y={c3y - 9}
        width={30}
        height={18}
        tex={c3RightOH ? String.raw`\ce{OH}` : String.raw`\ce{H}`}
        align="left"
        sizeClass="text-[10.5px] font-semibold"
        colorClass={c3RightOH ? 'text-blue-700 dark:text-blue-300' : 'text-slate-500 dark:text-slate-400'}
      />

      {/* Clean physical property line inside bottom of frame */}
      <SvgKatex
        x={cx - 82}
        y={195}
        width={164}
        height={16}
        tex={String.raw`${rotTex}\;\cdot\;${mpTex}`}
        sizeClass="text-[9px]"
        colorClass="text-slate-600 dark:text-slate-300"
      />
    </g>
  );
}

function MesoTartaricPanel({ focus, setFocus }: { focus: TartaricFocus; setFocus: (f: TartaricFocus) => void }) {
  const focusNote: Record<TartaricFocus, string> = {
    enantiomers: String.raw`**$(2R,3R)$ and $(2S,3S)$ are enantiomers:** non-superimposable mirror images with identical melting points ($170^\circ\mathrm{C}$) and equal-and-opposite optical rotations ($+12.0^\circ$ vs. $-12.0^\circ$).`,
    diastereomers: String.raw`**$(2S,3S)$ (or $(2R,3R)$) and *meso* are diastereomers:** stereoisomers that are not mirror images, giving distinct melting points ($170^\circ\mathrm{C}$ vs. $140^\circ\mathrm{C}$) and different solubilities.`,
    meso: String.raw`**$(2R,3S)$-*meso*-Tartaric acid is achiral:** an internal horizontal mirror plane $\sigma$ reflects the top $\ce{C2}$ ($R$) half directly onto the bottom $\ce{C3}$ ($S$) half, canceling optical rotation ($[\alpha]_D = 0^\circ$) and yielding $3$ total stereoisomers instead of $2^2 = 4$.`,
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-1.5 text-xs">
        {(
          [
            { key: 'enantiomers', label: 'Enantiomers (2R,3R vs. 2S,3S)' },
            { key: 'diastereomers', label: 'Diastereomers (Chiral vs. Meso)' },
            { key: 'meso', label: 'Meso Internal Mirror Plane' },
          ] as { key: TartaricFocus; label: string }[]
        ).map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => setFocus(item.key)}
            className={`cursor-pointer whitespace-nowrap rounded-lg border px-2.5 py-1.5 font-medium transition ${
              focus === item.key
                ? 'border-blue-600 bg-blue-50 text-blue-800 dark:border-blue-400 dark:bg-blue-950/60 dark:text-blue-200'
                : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <svg
        viewBox="0 0 620 246"
        className="w-full rounded-lg border border-slate-100 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-950/50"
        role="img"
        aria-label="Fischer projections of the three tartaric acid stereoisomers showing enantiomers, diastereomers, and internal meso mirror plane"
      >
        {/* Column 1: (2R,3R)-Tartaric acid (C2: OH right -> R; C3: OH left -> R) */}
        <FischerTartaric
          cx={104}
          cy={118}
          c2RightOH={true}
          c3RightOH={false}
          titleTex={String.raw`(2R,3R)\text{-Tartaric}`}
          rotTex={String.raw`[\alpha]_D = +12.0^\circ`}
          mpTex={String.raw`170^\circ\mathrm{C}`}
          active={focus === 'enantiomers'}
          accentColor="var(--diagram-blue)"
        />

        {/* Mirror divider between column 1 and 2 */}
        <line
          x1={207}
          y1={38}
          x2={207}
          y2={212}
          stroke={focus === 'enantiomers' ? 'var(--diagram-violet)' : 'var(--diagram-border)'}
          strokeWidth={focus === 'enantiomers' ? 1.8 : 1.1}
          strokeDasharray="4 4"
        />
        <SvgKatex
          x={168}
          y={222}
          width={78}
          height={16}
          tex={String.raw`\text{Mirror }\sigma`}
          sizeClass="text-[9px] font-semibold"
          colorClass={focus === 'enantiomers' ? 'text-violet-700 dark:text-violet-300' : 'text-slate-400'}
        />

        {/* Column 2: (2S,3S)-Tartaric acid (C2: OH left -> S; C3: OH right -> S) */}
        <FischerTartaric
          cx={310}
          cy={118}
          c2RightOH={false}
          c3RightOH={true}
          titleTex={String.raw`(2S,3S)\text{-Tartaric}`}
          rotTex={String.raw`[\alpha]_D = -12.0^\circ`}
          mpTex={String.raw`170^\circ\mathrm{C}`}
          active={focus === 'enantiomers' || focus === 'diastereomers'}
          accentColor={focus === 'enantiomers' ? 'var(--diagram-emerald)' : 'var(--diagram-blue)'}
        />

        {/* Diastereomer divider between column 2 and 3 */}
        <line
          x1={413}
          y1={38}
          x2={413}
          y2={212}
          stroke={focus === 'diastereomers' ? 'var(--diagram-amber)' : 'var(--diagram-border)'}
          strokeWidth={focus === 'diastereomers' ? 1.8 : 1.1}
          strokeDasharray="2 4"
        />
        <SvgKatex
          x={366}
          y={222}
          width={94}
          height={16}
          tex={String.raw`\text{Diastereomers}`}
          sizeClass="text-[9px] font-semibold"
          colorClass={focus === 'diastereomers' ? 'text-amber-700 dark:text-amber-300' : 'text-slate-400'}
        />

        {/* Column 3: Meso-(2R,3S)-Tartaric acid (both OH right -> internal horizontal sigma) */}
        <FischerTartaric
          cx={516}
          cy={118}
          c2RightOH={true}
          c3RightOH={true}
          titleTex={String.raw`\mathit{meso}\text{-}(2R,3S)`}
          rotTex={String.raw`[\alpha]_D = 0^\circ`}
          mpTex={String.raw`140^\circ\mathrm{C}`}
          active={focus === 'meso' || focus === 'diastereomers'}
          accentColor="var(--diagram-rose)"
          showMirrorPlane={true}
        />
      </svg>

      <div className="border-t border-slate-100 pt-2.5 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-300">
        <KatexProse text={focusNote[focus]} />
      </div>
    </div>
  );
}

interface EzExample {
  key: string;
  label: string;
  leftHighTex: string;
  leftLowTex: string;
  rightHighTex: string;
  rightLowTex: string;
  rankTex: string;
  noteTex: string;
}

const EZ_EXAMPLES: EzExample[] = [
  {
    key: 'haloalkene',
    label: '1-Bromo-1-chloropropene',
    leftHighTex: String.raw`\ce{Br}`,
    leftLowTex: String.raw`\ce{Cl}`,
    rightHighTex: String.raw`\ce{CH3}`,
    rightLowTex: String.raw`\ce{H}`,
    rankTex: String.raw`\text{Left }\ce{C}:\;\ce{-Br}\;(Z=35) > \ce{-Cl}\;(Z=17) \qquad \text{Right }\ce{C}:\;\ce{-CH3}\;(Z=6) > \ce{-H}\;(Z=1)`,
    noteTex: String.raw`Because one alkene carbon carries two different halogens, *cis*/*trans* is ambiguous. CIP assigns $(Z)$ when both Priority $1$ groups ($\ce{-Br}$ and $\ce{-CH3}$) sit on the **same side** of the $\ce{C=C}$ axis and $(E)$ when they sit on **opposite sides**.`,
  },
  {
    key: 'phantom',
    label: '3-Chloro-2-(hydroxymethyl)but-2-enal',
    leftHighTex: String.raw`\ce{CHO}`,
    leftLowTex: String.raw`\ce{CH2OH}`,
    rightHighTex: String.raw`\ce{Cl}`,
    rightLowTex: String.raw`\ce{CH3}`,
    rankTex: String.raw`\text{Left }\ce{C}:\;\ce{-CH=O}\;(\text{double bond to }\ce{O}) > \ce{-CH2OH}\;(\text{single bond to }\ce{O}) \qquad \text{Right }\ce{C}:\;\ce{-Cl}\;(Z=17) > \ce{-CH3}\;(Z=6)`,
    noteTex: String.raw`By the CIP multiple-bond rule, the aldehyde carbonyl $\ce{-CH=O}$ counts as bonded to two oxygens and outranks $\ce{-CH2OH}$ (bonded to one oxygen). Comparing Priority $1$ ($\ce{-CHO}$) against Priority $1$ ($\ce{-Cl}$) uniquely distinguishes $(Z)$ from $(E)$.`,
  },
];

function AlkeneSideSvg({
  cx,
  cy,
  mode,
  ex,
}: {
  cx: number;
  cy: number;
  mode: 'Z' | 'E';
  ex: EzExample;
}) {
  const isZ = mode === 'Z';
  const accent = isZ ? 'var(--diagram-blue)' : 'var(--diagram-emerald)';
  const accentText = isZ ? 'text-blue-700 dark:text-blue-300' : 'text-emerald-700 dark:text-emerald-300';

  const c1x = cx - 28;
  const c2x = cx + 28;
  const lt = { x: c1x - 32, y: cy - 42 };
  const lb = { x: c1x - 32, y: cy + 42 };
  const rt = { x: c2x + 32, y: cy - 42 };
  const rb = { x: c2x + 32, y: cy + 42 };

  const rightTopTex = isZ ? ex.rightHighTex : ex.rightLowTex;
  const rightBotTex = isZ ? ex.rightLowTex : ex.rightHighTex;

  return (
    <g>
      {/* Clean title */}
      <SvgKatex
        x={cx - 134}
        y={12}
        width={268}
        height={20}
        tex={
          isZ
            ? String.raw`(Z)\text{-Isomer (Same Side)}`
            : String.raw`(E)\text{-Isomer (Opposite Sides)}`
        }
        sizeClass="text-[11px] font-semibold"
        colorClass={accentText}
      />

      {/* Subtle shaded zone highlighting same-side vs opposite-side priority-1 regions */}
      {isZ ? (
        <rect
          x={cx - 122}
          y={46}
          width={244}
          height={64}
          rx={8}
          fill={accent}
          fillOpacity={0.055}
        />
      ) : (
        <>
          <rect x={cx - 122} y={46} width={116} height={64} rx={8} fill={accent} fillOpacity={0.055} />
          <rect x={cx + 6} y={130} width={116} height={64} rx={8} fill={accent} fillOpacity={0.055} />
        </>
      )}

      {/* Horizontal reference axis along C=C */}
      <line
        x1={cx - 124}
        y1={cy}
        x2={cx + 124}
        y2={cy}
        stroke="var(--diagram-border)"
        strokeWidth={1.2}
        strokeDasharray="4 4"
      />

      {/* Double bond C=C */}
      <line x1={c1x} y1={cy - 4.2} x2={c2x} y2={cy - 4.2} stroke="var(--diagram-ink)" strokeWidth={2.5} strokeLinecap="round" />
      <line x1={c1x} y1={cy + 4.2} x2={c2x} y2={cy + 4.2} stroke="var(--diagram-ink)" strokeWidth={2.5} strokeLinecap="round" />

      {/* Left bonds */}
      <line x1={c1x} y1={cy} x2={lt.x} y2={lt.y} stroke={accent} strokeWidth={2.5} strokeLinecap="round" />
      <line x1={c1x} y1={cy} x2={lb.x} y2={lb.y} stroke="var(--diagram-muted)" strokeWidth={1.9} strokeLinecap="round" />

      {/* Right bonds */}
      <line
        x1={c2x}
        y1={cy}
        x2={rt.x}
        y2={rt.y}
        stroke={isZ ? accent : 'var(--diagram-muted)'}
        strokeWidth={isZ ? 2.5 : 1.9}
        strokeLinecap="round"
      />
      <line
        x1={c2x}
        y1={cy}
        x2={rb.x}
        y2={rb.y}
        stroke={!isZ ? accent : 'var(--diagram-muted)'}
        strokeWidth={!isZ ? 2.5 : 1.9}
        strokeLinecap="round"
      />

      {/* Carbon atoms */}
      <circle cx={c1x} cy={cy} r={7.5} fill="var(--diagram-surface)" stroke="var(--diagram-ink)" strokeWidth={1.6} />
      <circle cx={c2x} cy={cy} r={7.5} fill="var(--diagram-surface)" stroke="var(--diagram-ink)" strokeWidth={1.6} />
      <SvgKatex x={c1x - 9} y={cy - 8} width={18} height={16} tex={String.raw`\mathrm{C}`} sizeClass="text-[9.5px] font-semibold" />
      <SvgKatex x={c2x - 9} y={cy - 8} width={18} height={16} tex={String.raw`\mathrm{C}`} sizeClass="text-[9.5px] font-semibold" />

      {/* Left top (Priority 1) */}
      <SvgKatex
        x={lt.x - 64}
        y={lt.y - 12}
        width={58}
        height={20}
        tex={ex.leftHighTex}
        align="right"
        sizeClass="text-[11px] font-semibold"
        colorClass={accentText}
      />
      <PriorityTag x={lt.x + 14} y={lt.y - 14} num="1" accent={accent} />

      {/* Left bottom (Priority 2) */}
      <SvgKatex
        x={lb.x - 64}
        y={lb.y - 8}
        width={58}
        height={20}
        tex={ex.leftLowTex}
        align="right"
        sizeClass="text-[10.5px]"
        colorClass="text-slate-600 dark:text-slate-400"
      />
      <PriorityTag x={lb.x + 14} y={lb.y + 14} num="2" muted={true} />

      {/* Right top */}
      <SvgKatex
        x={rt.x + 6}
        y={rt.y - 12}
        width={58}
        height={20}
        tex={rightTopTex}
        align="left"
        sizeClass={isZ ? 'text-[11px] font-semibold' : 'text-[10.5px]'}
        colorClass={isZ ? accentText : 'text-slate-600 dark:text-slate-400'}
      />
      <PriorityTag x={rt.x - 14} y={rt.y - 14} num={isZ ? '1' : '2'} muted={!isZ} accent={accent} />

      {/* Right bottom */}
      <SvgKatex
        x={rb.x + 6}
        y={rb.y - 8}
        width={58}
        height={20}
        tex={rightBotTex}
        align="left"
        sizeClass={!isZ ? 'text-[11px] font-semibold' : 'text-[10.5px]'}
        colorClass={!isZ ? accentText : 'text-slate-600 dark:text-slate-400'}
      />
      <PriorityTag x={rb.x - 14} y={rb.y + 14} num={!isZ ? '1' : '2'} muted={isZ} accent={accent} />
    </g>
  );
}

function EzAlkenePanel({ ezKey, setEzKey }: { ezKey: string; setEzKey: (k: string) => void }) {
  const ex = EZ_EXAMPLES.find((e) => e.key === ezKey) ?? EZ_EXAMPLES[0];

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-1.5 text-xs">
        {EZ_EXAMPLES.map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => setEzKey(item.key)}
            className={`cursor-pointer whitespace-nowrap rounded-lg border px-2.5 py-1.5 font-medium transition ${
              ezKey === item.key
                ? 'border-blue-600 bg-blue-50 text-blue-800 dark:border-blue-400 dark:bg-blue-950/60 dark:text-blue-200'
                : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <svg
        viewBox="0 0 620 218"
        className="w-full rounded-lg border border-slate-100 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-950/50"
        role="img"
        aria-label="Side-by-side comparison of Z and E alkene stereoisomers with CIP priority rankings"
      >
        <AlkeneSideSvg cx={154} cy={120} mode="Z" ex={ex} />
        <line
          x1={310}
          y1={24}
          x2={310}
          y2={198}
          stroke="var(--diagram-border)"
          strokeWidth={1.1}
          strokeDasharray="4 4"
        />
        <AlkeneSideSvg cx={466} cy={120} mode="E" ex={ex} />
      </svg>

      <div className="space-y-1.5 border-t border-slate-100 pt-2.5 text-xs dark:border-slate-800">
        <div className="text-slate-800 dark:text-slate-200">
          <KatexInline tex={ex.rankTex} />
        </div>
        <div className="text-slate-600 dark:text-slate-400">
          <KatexProse text={ex.noteTex} />
        </div>
      </div>
    </div>
  );
}

function OrganicStereochemistryVisual() {
  const [tab, setTab] = useState<StereoTab>('cip-rs');
  const [molKey, setMolKey] = useState<string>('lactic');
  const [showPriority, setShowPriority] = useState<boolean>(true);
  const [tartaricFocus, setTartaricFocus] = useState<TartaricFocus>('enantiomers');
  const [ezKey, setEzKey] = useState<string>('haloalkene');

  return (
    <div className="my-5 rounded-xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3 dark:border-slate-800">
        <div>
          <span className="text-[13.5px] font-semibold text-slate-900 dark:text-slate-100">
            Interactive Organic Stereochemistry Explorer
          </span>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            Compare tetrahedral <KatexInline tex={String.raw`(R)/(S)`} /> mirror pairs, tartaric acid <em>meso</em> symmetry, and side-by-side <KatexInline tex={String.raw`(Z)/(E)`} /> alkenes.
          </p>
        </div>

        <div className="inline-flex rounded-lg border border-slate-200 bg-slate-100/80 p-0.5 text-xs dark:border-slate-700 dark:bg-slate-800/80">
          <button
            type="button"
            onClick={() => setTab('cip-rs')}
            className={`cursor-pointer whitespace-nowrap rounded-md px-2.5 py-1 font-medium transition ${
              tab === 'cip-rs'
                ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
            }`}
          >
            CIP <KatexInline tex={String.raw`(R)/(S)`} />
          </button>
          <button
            type="button"
            onClick={() => setTab('meso')}
            className={`cursor-pointer whitespace-nowrap rounded-md px-2.5 py-1 font-medium transition ${
              tab === 'meso'
                ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
            }`}
          >
            Tartaric Meso
          </button>
          <button
            type="button"
            onClick={() => setTab('ez')}
            className={`cursor-pointer whitespace-nowrap rounded-md px-2.5 py-1 font-medium transition ${
              tab === 'ez'
                ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
            }`}
          >
            Alkene <KatexInline tex={String.raw`(E)/(Z)`} />
          </button>
        </div>
      </div>

      <div className="mt-3">
        {tab === 'cip-rs' && (
          <CipRsPanel
            molKey={molKey}
            setMolKey={setMolKey}
            showPriority={showPriority}
            setShowPriority={setShowPriority}
          />
        )}
        {tab === 'meso' && <MesoTartaricPanel focus={tartaricFocus} setFocus={setTartaricFocus} />}
        {tab === 'ez' && <EzAlkenePanel ezKey={ezKey} setEzKey={setEzKey} />}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Dispatcher                                                                 */
/* -------------------------------------------------------------------------- */

export default function Ch26Visuals({ visualId }: { visualId: ChemistryVisualId }) {
  if (visualId === 'chem-alkane-conformations') {
    return <AlkaneConformationsVisual />;
  }
  if (visualId === 'chem-organic-stereochemistry') {
    return <OrganicStereochemistryVisual />;
  }
  return null;
}
