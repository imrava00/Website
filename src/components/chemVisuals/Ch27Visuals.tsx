import { useId, useState } from 'react';
import type { ChemistryVisualId } from '../../types/chemistryLectures';
import { KatexInline, KatexProse } from '../KatexInline';

/* -------------------------------------------------------------------------- */
/* Clean Textbook Mechanism SVG Primitives (MolDraw Aesthetic)                */
/* -------------------------------------------------------------------------- */

const FONT = "'Helvetica Neue', Arial, Helvetica, sans-serif";
const INK = 'var(--md-ink)';
const MUTED = 'var(--md-muted)';
const OXY = 'var(--md-oxy)';
const HAL = 'var(--md-hal)';
const IOD = 'var(--md-iod)';
const NIT = 'var(--md-nit)';
const ARROW = 'var(--md-arrow)';
const BG = 'var(--md-bg)';

const SVG_THEME_CLASSES =
  'w-full rounded-lg bg-white dark:bg-slate-950/70 ' +
  '[--md-ink:#111827] dark:[--md-ink:#f1f5f9] ' +
  '[--md-muted:#475569] dark:[--md-muted:#94a3b8] ' +
  '[--md-oxy:#7f1d3a] dark:[--md-oxy:#fda4af] ' +
  '[--md-hal:#0369a1] dark:[--md-hal:#38bdf8] ' +
  '[--md-iod:#0f766e] dark:[--md-iod:#2dd4bf] ' +
  '[--md-nit:#1d4ed8] dark:[--md-nit:#60a5fa] ' +
  '[--md-arrow:#c8232c] dark:[--md-arrow:#f87171] ' +
  '[--md-bg:#ffffff] dark:[--md-bg:#0a0f1d]';

function SvgKatex({
  x,
  y,
  width,
  height = 20,
  tex,
  align = 'center',
  colorClass = 'text-slate-600 dark:text-slate-300',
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

/**
 * Crisp single-element atom/group label supporting `_` subscripts and `^` superscripts.
 * Examples: "OH^-", "H_3C", "C_2H_5", "R_2", "Br^-", "NO_2".
 */
function MAtom({
  x,
  y,
  formula,
  color = INK,
  size = 17,
  anchor = 'middle',
  halo = true,
}: {
  x: number;
  y: number;
  formula: string;
  color?: string;
  size?: number;
  anchor?: 'start' | 'middle' | 'end';
  halo?: boolean;
}) {
  const tokens: { text: string; mode: 'norm' | 'sub' | 'sup' }[] = [];
  let i = 0;
  while (i < formula.length) {
    if (formula[i] === '_' && i + 1 < formula.length) {
      let j = i + 1;
      while (j < formula.length && /[0-9]/.test(formula[j])) j++;
      tokens.push({ text: formula.slice(i + 1, j), mode: 'sub' });
      i = j;
    } else if (formula[i] === '^' && i + 1 < formula.length) {
      let j = i + 1;
      while (j < formula.length && /[0-9+\-\u2212]/.test(formula[j])) j++;
      const raw = formula.slice(i + 1, j).replace(/-/g, '\u2212');
      tokens.push({ text: raw, mode: 'sup' });
      i = j;
    } else {
      let j = i;
      while (j < formula.length && formula[j] !== '_' && formula[j] !== '^') j++;
      tokens.push({ text: formula.slice(i, j), mode: 'norm' });
      i = j;
    }
  }

  let prevOffset = 0;
  return (
    <text
      x={x}
      y={y + size * 0.35}
      textAnchor={anchor}
      fontFamily={FONT}
      fontSize={size}
      fontWeight="500"
      fill={color}
      paintOrder={halo ? 'stroke' : undefined}
      stroke={halo ? BG : undefined}
      strokeWidth={halo ? 6.2 : undefined}
      strokeLinejoin="round"
      className="select-none"
    >
      {tokens.map((tok, idx) => {
        const targetOffset = tok.mode === 'sub' ? 3.8 : tok.mode === 'sup' ? -5.8 : 0;
        const dy = targetOffset - prevOffset;
        prevOffset = targetOffset;
        return (
          <tspan
            key={idx}
            dy={dy !== 0 ? dy.toFixed(1) : undefined}
            fontSize={tok.mode === 'norm' ? size : size * (tok.mode === 'sup' ? 0.8 : 0.72)}
            fontWeight={tok.mode === 'sup' ? '600' : '500'}
          >
            {tok.text}
          </tspan>
        );
      })}
    </text>
  );
}

/** Crisp black lone-pair dot pair (MolDraw style) */
function MLonePair({
  cx,
  cy,
  angleDeg = 0,
  sep = 5.8,
}: {
  cx: number;
  cy: number;
  angleDeg?: number;
  sep?: number;
}) {
  const rad = (angleDeg * Math.PI) / 180;
  const dx = Math.cos(rad) * (sep / 2);
  const dy = Math.sin(rad) * (sep / 2);
  return (
    <g>
      <circle cx={cx - dx} cy={cy - dy} r={1.8} fill={INK} />
      <circle cx={cx + dx} cy={cy + dy} r={1.8} fill={INK} />
    </g>
  );
}

/** Single radical dot */
function MRadical({ cx, cy, color = INK }: { cx: number; cy: number; color?: string }) {
  return <circle cx={cx} cy={cy} r={2.35} fill={color} />;
}

/** Bold crisp circled formal charge (exact MolDraw style, matching ⊕ in reference) */
function MCharge({
  x,
  y,
  sign,
  r = 6.5,
}: {
  x: number;
  y: number;
  sign: '+' | '-';
  r?: number;
}) {
  const arm = r * 0.52;
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={BG} stroke={INK} strokeWidth={1.65} />
      <line x1={x - arm} y1={y} x2={x + arm} y2={y} stroke={INK} strokeWidth={1.65} strokeLinecap="round" />
      {sign === '+' && (
        <line x1={x} y1={y - arm} x2={x} y2={y + arm} stroke={INK} strokeWidth={1.65} strokeLinecap="round" />
      )}
    </g>
  );
}

/** Bold black tapered stereochemical wedge from (x1,y1) -> (x2,y2) */
function MWedge({
  x1,
  y1,
  x2,
  y2,
  halfWidth = 4.5,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  halfWidth?: number;
}) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const nx = (-dy / len) * halfWidth;
  const ny = (dx / len) * halfWidth;
  return (
    <polygon
      points={`${x1},${y1} ${(x2 + nx).toFixed(1)},${(y2 + ny).toFixed(1)} ${(x2 - nx).toFixed(1)},${(y2 - ny).toFixed(1)}`}
      fill={INK}
    />
  );
}

/** Crisp hashed stereochemical dash bond from (x1,y1) -> (x2,y2) */
function MDash({
  x1,
  y1,
  x2,
  y2,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const fracs = [0.24, 0.42, 0.6, 0.78, 0.96];
  return (
    <g>
      {fracs.map((f, i) => {
        const mx = x1 + f * dx;
        const my = y1 + f * dy;
        const hw = 1.4 + f * 3.1;
        const nx = (-dy / len) * hw;
        const ny = (dx / len) * hw;
        return (
          <line
            key={i}
            x1={mx - nx}
            y1={my - ny}
            x2={mx + nx}
            y2={my + ny}
            stroke={INK}
            strokeWidth={1.85}
            strokeLinecap="butt"
          />
        );
      })}
    </g>
  );
}

/** Crisp black parallel double bond */
function MDouble({
  x1,
  y1,
  x2,
  y2,
  gap = 5.0,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  gap?: number;
}) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const nx = (-dy / len) * (gap / 2);
  const ny = (dx / len) * (gap / 2);
  return (
    <g>
      <line x1={x1 + nx} y1={y1 + ny} x2={x2 + nx} y2={y2 + ny} stroke={INK} strokeWidth={2.05} strokeLinecap="round" />
      <line x1={x1 - nx} y1={y1 - ny} x2={x2 - nx} y2={y2 - ny} stroke={INK} strokeWidth={2.05} strokeLinecap="round" />
    </g>
  );
}

/** Clean reaction arrow with optional KaTeX above and below */
function MRxnArrow({
  x1,
  x2,
  y,
  aboveTex,
  belowTex,
  markerId,
}: {
  x1: number;
  x2: number;
  y: number;
  aboveTex?: string;
  belowTex?: string;
  markerId: string;
}) {
  const mid = (x1 + x2) / 2;
  const w = Math.max(66, Math.abs(x2 - x1) + 24);
  return (
    <g>
      <line
        x1={x1}
        y1={y}
        x2={x2 - 2}
        y2={y}
        stroke={INK}
        strokeWidth={1.8}
        strokeLinecap="round"
        markerEnd={`url(#${markerId})`}
      />
      {aboveTex && (
        <SvgKatex
          x={mid - w / 2}
          y={y - 25}
          width={w}
          height={18}
          tex={aboveTex}
          sizeClass="text-[10.5px]"
          colorClass="text-slate-700 dark:text-slate-300"
        />
      )}
      {belowTex && (
        <SvgKatex
          x={mid - w / 2}
          y={y + 7}
          width={w}
          height={18}
          tex={belowTex}
          sizeClass="text-[10px]"
          colorClass="text-slate-500 dark:text-slate-400"
        />
      )}
    </g>
  );
}

/** Sleek swept-back crimson electron-flow arrowheads (exact MolDraw barb profile) */
function MMarkerDefs({ prefix }: { prefix: string }) {
  return (
    <defs>
      <marker
        id={`${prefix}-rxn`}
        viewBox="0 0 12 10"
        refX="10"
        refY="5"
        markerWidth="6.8"
        markerHeight="6.8"
        orient="auto-start-reverse"
      >
        <path d="M 1 1.6 L 10.6 5 L 1 8.4 L 3.4 5 Z" fill={INK} />
      </marker>
      <marker
        id={`${prefix}-e2`}
        viewBox="0 0 14 10"
        refX="11.2"
        refY="5"
        markerWidth="7.8"
        markerHeight="7.8"
        orient="auto"
      >
        <path d="M 0.6 1.2 L 12.6 5 L 0.6 8.8 L 3.8 5 Z" fill={ARROW} />
      </marker>
      <marker
        id={`${prefix}-e1`}
        viewBox="0 0 14 10"
        refX="11.2"
        refY="5"
        markerWidth="8.0"
        markerHeight="8.0"
        orient="auto"
      >
        <path d="M 0.6 1.0 L 12.6 5 L 3.6 5 Z" fill={ARROW} />
      </marker>
    </defs>
  );
}

/** Bold crisp regular benzene hexagon */
function MBenzene({
  cx,
  cy,
  r = 31,
  doubleEdges = [0, 2, 4],
}: {
  cx: number;
  cy: number;
  r?: number;
  doubleEdges?: number[];
}) {
  const pts = Array.from({ length: 6 }, (_, i) => {
    const ang = -Math.PI / 2 + (i * Math.PI) / 3;
    return { x: cx + r * Math.cos(ang), y: cy + r * Math.sin(ang) };
  });

  return (
    <g>
      {pts.map((p, i) => {
        const q = pts[(i + 1) % 6];
        const isDouble = doubleEdges.includes(i);
        const ix1 = p.x + 0.16 * (q.x - p.x) + 0.2 * (cx - p.x);
        const iy1 = p.y + 0.16 * (q.y - p.y) + 0.2 * (cy - p.y);
        const ix2 = q.x + 0.16 * (p.x - q.x) + 0.2 * (cx - q.x);
        const iy2 = q.y + 0.16 * (p.y - q.y) + 0.2 * (cy - q.y);
        return (
          <g key={i}>
            <line x1={p.x} y1={p.y} x2={q.x} y2={q.y} stroke={INK} strokeWidth={2.05} strokeLinecap="round" />
            {isDouble && (
              <line x1={ix1} y1={iy1} x2={ix2} y2={iy2} stroke={INK} strokeWidth={1.85} strokeLinecap="round" />
            )}
          </g>
        );
      })}
    </g>
  );
}

/** Clean square brackets for transition states and resonance hybrids */
function MBrackets({
  x1,
  x2,
  y1,
  y2,
  ddagger = false,
}: {
  x1: number;
  x2: number;
  y1: number;
  y2: number;
  ddagger?: boolean;
}) {
  return (
    <g>
      <path d={`M ${x1 + 9} ${y1} L ${x1} ${y1} L ${x1} ${y2} L ${x1 + 9} ${y2}`} fill="none" stroke={MUTED} strokeWidth={1.6} />
      <path d={`M ${x2 - 9} ${y1} L ${x2} ${y1} L ${x2} ${y2} L ${x2 - 9} ${y2}`} fill="none" stroke={MUTED} strokeWidth={1.6} />
      {ddagger && (
        <SvgKatex
          x={x2 + 2}
          y={y1 - 8}
          width={18}
          height={18}
          tex={String.raw`\ddagger`}
          sizeClass="text-[13px] font-semibold"
          colorClass="text-slate-700 dark:text-slate-300"
        />
      )}
    </g>
  );
}

/** Minimal, calm card wrapper for all Chapter 27 mechanisms */
function MechanismShell({
  title,
  subtitle,
  tabs,
  activeTab,
  onSelectTab,
  noteTex,
  children,
}: {
  title: string;
  subtitle: React.ReactNode;
  tabs: { key: string; label: React.ReactNode }[];
  activeTab: string;
  onSelectTab: (k: string) => void;
  noteTex: string;
  children: React.ReactNode;
}) {
  return (
    <div className="my-6 rounded-xl border border-slate-200/90 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900/90">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3.5">
        <div>
          <h4 className="text-sm font-semibold tracking-tight text-slate-900 dark:text-slate-100">{title}</h4>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{subtitle}</p>
        </div>
        {tabs.length > 1 && (
          <div className="inline-flex flex-wrap items-center gap-0.5 rounded-lg bg-slate-100 p-1 text-xs dark:bg-slate-800/90">
            {tabs.map((t) => (
              <button
                key={t.key}
                type="button"
                onClick={() => onSelectTab(t.key)}
                className={`cursor-pointer whitespace-nowrap rounded-md px-3 py-1.5 font-medium transition-colors ${
                  activeTab === t.key
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-slate-100'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="rounded-lg border border-slate-100 bg-white px-2 py-2 dark:border-slate-800/80 dark:bg-slate-950/70">
        {children}
      </div>

      <div className="mt-3.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
        <KatexProse text={noteTex} />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 27.1: SN2, SN1, and E2 Mechanisms                                          */
/* -------------------------------------------------------------------------- */

function SnEMechanismsVisual() {
  const uid = useId().replace(/:/g, '');
  const [tab, setTab] = useState<'sn2' | 'sn1' | 'e2'>('sn2');

  const notes: Record<'sn2' | 'sn1' | 'e2', string> = {
    sn2: String.raw`**$\mathrm{S_N2}$ Backside Inversion:** $\ce{OH-}$ donates its lone pair $180^\circ$ opposite the $\ce{C-I}$ bond while $\ce{I-}$ leaves simultaneously through a trigonal-bipyramidal transition state, inverting the tetrahedral stereocenter cleanly.`,
    sn1: String.raw`**$\mathrm{S_N1}$ Two-Step Carbocation Pathway:** Rate-determining heterolysis of *tert*-butyl bromide produces a planar $sp^2$ carbocation ($\oplus$), which $\ce{H2O}$ traps rapidly from either face (giving racemization at chiral centers).`,
    e2: String.raw`**$\mathrm{E2}$ Anti-Periplanar Elimination:** Three synchronized electron pushes occur in one step: $\ce{OH-}$ removes the $\beta$-$\ce{H}$ positioned $180^\circ$ anti-periplanar to $\ce{Br}$, the $\ce{C-H}$ pair forms the $\ce{C=C}$ $\pi$ bond, and $\ce{Br-}$ leaves.`,
  };

  return (
    <MechanismShell
      title="Mechanism: Nucleophilic Substitution & Elimination"
      subtitle={
        <>
          Curved red arrows trace <KatexInline tex={String.raw`2e^-`} /> electron-pair flow from lone pairs and bonds into electrophilic sites.
        </>
      }
      tabs={[
        { key: 'sn2', label: <KatexInline tex={String.raw`\mathrm{S_N2}\;\text{Inversion}`} /> },
        { key: 'sn1', label: <KatexInline tex={String.raw`\mathrm{S_N1}\;\text{Carbocation}`} /> },
        { key: 'e2', label: <KatexInline tex={String.raw`\mathrm{E2}\;\text{Anti-Periplanar}`} /> },
      ]}
      activeTab={tab}
      onSelectTab={(k) => setTab(k as 'sn2' | 'sn1' | 'e2')}
      noteTex={notes[tab]}
    >
      <svg
        viewBox="0 0 680 236"
        className={SVG_THEME_CLASSES}
        role="img"
        aria-label="Curved-arrow electron-flow mechanism for SN2, SN1, and E2 reactions"
      >
        <MMarkerDefs prefix={`m271-${uid}`} />

        {tab === 'sn2' && (
          <g>
            {/* OH- with lone pair above O */}
            <MAtom x={42} y={136} formula="OH^-" color={OXY} />
            <MLonePair cx={34} cy={118} angleDeg={0} />

            {/* Tetrahedral R(R2)(H)C-I at (146, 114) */}
            <line x1={146} y1={114} x2={129} y2={76} stroke={INK} strokeWidth={2.1} strokeLinecap="round" />
            <line x1={146} y1={114} x2={186} y2={114} stroke={INK} strokeWidth={2.1} strokeLinecap="round" />
            <MWedge x1={146} y1={114} x2={108} y2={126} halfWidth={4.4} />
            <MDash x1={146} y1={114} x2={136} y2={156} />
            <MAtom x={146} y={114} formula="C" />
            <MAtom x={122} y={64} formula="R" />
            <MAtom x={90} y={132} formula="R_2" />
            <MAtom x={132} y={170} formula="H" />
            <MAtom x={198} y={114} formula="I" color={IOD} />

            {/* Sweeping crimson arrow: OH- lone pair -> C backside */}
            <path d="M 35 107 Q 76 54 122 97" fill="none" stroke={ARROW} strokeWidth={2.05} strokeLinecap="round" markerEnd={`url(#m271-${uid}-e2)`} />
            {/* Tight crimson flip arrow: C-I bond -> I */}
            <path d="M 168 106 Q 166 80 190 92" fill="none" stroke={ARROW} strokeWidth={1.95} strokeLinecap="round" markerEnd={`url(#m271-${uid}-e2)`} />

            <SvgKatex x={56} y={204} width={154} height={18} tex={String.raw`\text{Alkyl Iodide} + \ce{OH-}`} />

            <MRxnArrow x1={220} x2={264} y={114} markerId={`m271-${uid}-rxn`} />

            {/* Transition State [HO...C...I]‡ centered at 352 */}
            <MBrackets x1={276} x2={428} y1={40} y2={186} ddagger />
            <line x1={314} y1={114} x2={342} y2={114} stroke={INK} strokeWidth={1.9} strokeDasharray="4 4" />
            <line x1={362} y1={114} x2={390} y2={114} stroke={INK} strokeWidth={1.9} strokeDasharray="4 4" />
            <line x1={352} y1={114} x2={352} y2={70} stroke={INK} strokeWidth={2.05} strokeLinecap="round" />
            <MWedge x1={352} y1={114} x2={336} y2={152} halfWidth={4.2} />
            <MDash x1={352} y1={114} x2={368} y2={152} />
            <MAtom x={352} y={114} formula="C" />
            <MAtom x={300} y={114} formula="HO" color={OXY} size={16} />
            <MAtom x={404} y={114} formula="I" color={IOD} />
            <MAtom x={352} y={56} formula="R" size={16} />
            <MAtom x={326} y={166} formula="R_2" size={16} />
            <MAtom x={376} y={166} formula="H" size={16} />
            <SvgKatex x={286} y={84} width={28} height={16} tex={String.raw`\delta^-`} sizeClass="text-[10.5px]" colorClass="text-rose-700 dark:text-rose-400" />
            <SvgKatex x={390} y={84} width={28} height={16} tex={String.raw`\delta^-`} sizeClass="text-[10.5px]" colorClass="text-rose-700 dark:text-rose-400" />

            <SvgKatex x={278} y={204} width={148} height={18} tex={String.raw`\text{Trigonal Bipyramidal TS}`} />

            <MRxnArrow x1={448} x2={490} y={114} markerId={`m271-${uid}-rxn`} />

            {/* Inverted Alcohol Product + I- */}
            <line x1={526} y1={114} x2={564} y2={114} stroke={INK} strokeWidth={2.1} strokeLinecap="round" />
            <line x1={564} y1={114} x2={580} y2={76} stroke={INK} strokeWidth={2.1} strokeLinecap="round" />
            <MWedge x1={564} y1={114} x2={602} y2={126} halfWidth={4.4} />
            <MDash x1={564} y1={114} x2={574} y2={156} />
            <MAtom x={564} y={114} formula="C" />
            <MAtom x={514} y={114} formula="HO" color={OXY} size={16} />
            <MAtom x={586} y={64} formula="R" />
            <MAtom x={618} y={132} formula="R_2" size={16} />
            <MAtom x={578} y={170} formula="H" />

            <MAtom x={642} y={114} formula="+" size={15} color={MUTED} halo={false} />
            <MAtom x={662} y={114} formula="I^-" color={IOD} />

            <SvgKatex x={498} y={204} width={166} height={18} tex={String.raw`\text{Inverted Alcohol} + \ce{I-}`} />
          </g>
        )}

        {tab === 'sn1' && (
          <g>
            {/* tert-Butyl bromide at (96, 118) */}
            <line x1={96} y1={118} x2={96} y2={74} stroke={INK} strokeWidth={2.1} strokeLinecap="round" />
            <line x1={96} y1={118} x2={138} y2={118} stroke={INK} strokeWidth={2.1} strokeLinecap="round" />
            <MWedge x1={96} y1={118} x2={68} y2={150} halfWidth={4.4} />
            <MDash x1={96} y1={118} x2={122} y2={150} />
            <MAtom x={96} y={118} formula="C" />
            <MAtom x={96} y={60} formula="CH_3" size={16} />
            <MAtom x={52} y={162} formula="H_3C" size={16} />
            <MAtom x={136} y={162} formula="CH_3" size={16} />
            <MAtom x={152} y={118} formula="Br" color={HAL} />

            {/* Heterolysis arrow */}
            <path d="M 118 110 Q 124 84 148 98" fill="none" stroke={ARROW} strokeWidth={2.0} strokeLinecap="round" markerEnd={`url(#m271-${uid}-e2)`} />

            <SvgKatex x={30} y={204} width={144} height={18} tex={String.raw`3^\circ\;\text{Alkyl Halide}`} />

            <MRxnArrow x1={178} x2={236} y={118} aboveTex={String.raw`\text{Slow (RDS)}`} belowTex={String.raw`-\ce{Br-}`} markerId={`m271-${uid}-rxn`} />

            {/* Planar Carbocation at (308, 120) */}
            <line x1={308} y1={120} x2={308} y2={76} stroke={INK} strokeWidth={2.1} strokeLinecap="round" />
            <line x1={308} y1={120} x2={272} y2={146} stroke={INK} strokeWidth={2.1} strokeLinecap="round" />
            <line x1={308} y1={120} x2={344} y2={146} stroke={INK} strokeWidth={2.1} strokeLinecap="round" />
            <MAtom x={308} y={120} formula="C" />
            <MCharge x={327} y={102} sign="+" r={6.2} />
            <MAtom x={308} y={62} formula="CH_3" size={16} />
            <MAtom x={256} y={158} formula="H_3C" size={16} />
            <MAtom x={360} y={158} formula="CH_3" size={16} />

            {/* Water nucleophile */}
            <MAtom x={392} y={72} formula="OH_2" color={OXY} size={16} />
            <MLonePair cx={380} cy={54} angleDeg={0} />
            <path d="M 374 58 Q 344 54 320 94" fill="none" stroke={ARROW} strokeWidth={2.0} strokeLinecap="round" markerEnd={`url(#m271-${uid}-e2)`} />

            <SvgKatex x={238} y={204} width={154} height={18} tex={String.raw`\text{Planar } sp^2 \text{ Carbocation}`} />

            <MRxnArrow x1={424} x2={482} y={118} aboveTex={String.raw`\text{Fast}`} belowTex={String.raw`-\ce{H+}`} markerId={`m271-${uid}-rxn`} />

            {/* tert-Butanol Product */}
            <line x1={564} y1={118} x2={564} y2={74} stroke={INK} strokeWidth={2.1} strokeLinecap="round" />
            <line x1={564} y1={118} x2={606} y2={118} stroke={INK} strokeWidth={2.1} strokeLinecap="round" />
            <MWedge x1={564} y1={118} x2={536} y2={150} halfWidth={4.4} />
            <MDash x1={564} y1={118} x2={590} y2={150} />
            <MAtom x={564} y={118} formula="C" />
            <MAtom x={564} y={60} formula="CH_3" size={16} />
            <MAtom x={520} y={162} formula="H_3C" size={16} />
            <MAtom x={604} y={162} formula="CH_3" size={16} />
            <MAtom x={624} y={118} formula="OH" color={OXY} size={16.5} />

            <SvgKatex x={494} y={204} width={172} height={18} tex={String.raw`\mathit{tert}\text{-Butanol (Racemic if Chiral)}`} />
          </g>
        )}

        {tab === 'e2' && (
          <g>
            {/* OH- base on left with lone pair above O */}
            <MAtom x={42} y={96} formula="OH^-" color={OXY} />
            <MLonePair cx={34} cy={78} angleDeg={0} />

            {/* Anti-periplanar C_beta(156,118) - C_alpha(214,118) */}
            <line x1={156} y1={118} x2={214} y2={118} stroke={INK} strokeWidth={2.15} strokeLinecap="round" />
            {/* Anti-periplanar H (up-left) and Br (down-right) => exact 180 deg */}
            <line x1={156} y1={118} x2={138} y2={76} stroke={INK} strokeWidth={2.1} strokeLinecap="round" />
            <line x1={214} y1={118} x2={232} y2={160} stroke={INK} strokeWidth={2.1} strokeLinecap="round" />
            {/* Wedges & dashes matching reference aesthetic */}
            <MDash x1={156} y1={118} x2={116} y2={126} />
            <MWedge x1={156} y1={118} x2={144} y2={158} halfWidth={4.4} />
            <MDash x1={214} y1={118} x2={254} y2={110} />
            <MWedge x1={214} y1={118} x2={226} y2={78} halfWidth={4.4} />

            <MAtom x={156} y={118} formula="C" />
            <MAtom x={214} y={118} formula="C" />
            <MAtom x={132} y={64} formula="H" />
            <MAtom x={238} y={174} formula="Br" color={HAL} />
            <MAtom x={88} y={132} formula="C_2H_5" size={16} />
            <MAtom x={136} y={174} formula="H_3C" size={16} />
            <MAtom x={278} y={108} formula="CH_3" size={16} />
            <MAtom x={232} y={64} formula="H" />

            {/* 3 crisp MolDraw curved arrows */}
            <path d="M 38 68 Q 82 26 122 58" fill="none" stroke={ARROW} strokeWidth={2.05} strokeLinecap="round" markerEnd={`url(#m271-${uid}-e2)`} />
            <path d="M 151 94 Q 174 84 185 110" fill="none" stroke={ARROW} strokeWidth={1.95} strokeLinecap="round" markerEnd={`url(#m271-${uid}-e2)`} />
            <path d="M 227 140 Q 256 142 250 162" fill="none" stroke={ARROW} strokeWidth={1.95} strokeLinecap="round" markerEnd={`url(#m271-${uid}-e2)`} />

            <SvgKatex x={78} y={206} width={186} height={18} tex={String.raw`180^\circ\;\text{Anti-Periplanar }\ce{H/Br}`} />

            <MRxnArrow x1={314} x2={372} y={118} aboveTex={String.raw`\text{Concerted }\mathrm{E2}`} belowTex={String.raw`\text{1 Step}`} markerId={`m271-${uid}-rxn`} />

            {/* trans-Alkene + H2O + Br- */}
            <MDouble x1={432} y1={118} x2={482} y2={118} />
            <line x1={432} y1={118} x2={408} y2={84} stroke={INK} strokeWidth={2.1} strokeLinecap="round" />
            <line x1={432} y1={118} x2={408} y2={152} stroke={INK} strokeWidth={2.1} strokeLinecap="round" />
            <line x1={482} y1={118} x2={506} y2={84} stroke={INK} strokeWidth={2.1} strokeLinecap="round" />
            <line x1={482} y1={118} x2={506} y2={152} stroke={INK} strokeWidth={2.1} strokeLinecap="round" />
            <MAtom x={432} y={118} formula="C" />
            <MAtom x={482} y={118} formula="C" />
            <MAtom x={392} y={74} formula="C_2H_5" size={15.5} />
            <MAtom x={396} y={162} formula="H_3C" size={15.5} />
            <MAtom x={516} y={74} formula="H" size={16} />
            <MAtom x={522} y={162} formula="CH_3" size={15.5} />

            <MAtom x={556} y={118} formula="+" size={14} color={MUTED} halo={false} />
            <MAtom x={588} y={118} formula="H_2O" color={OXY} size={15.5} />
            <MAtom x={622} y={118} formula="+" size={14} color={MUTED} halo={false} />
            <MAtom x={652} y={118} formula="Br^-" color={HAL} size={16} />

            <SvgKatex x={386} y={206} width={156} height={18} tex={String.raw`\text{Alkene (Zaitsev)}`} />
          </g>
        )}
      </svg>
    </MechanismShell>
  );
}

/* -------------------------------------------------------------------------- */
/* 27.2: Alkene Addition Mechanisms                                           */
/* -------------------------------------------------------------------------- */

function AlkeneAdditionVisual() {
  const uid = useId().replace(/:/g, '');
  const [tab, setTab] = useState<'hbr' | 'br2' | 'radical'>('hbr');

  const notes: Record<'hbr' | 'br2' | 'radical', string> = {
    hbr: String.raw`**Markovnikov $\ce{HBr}$ Addition:** The alkene $\pi$ bond protonates at the less-substituted terminal carbon so positive charge develops on the more-substituted $2^\circ$ carbon, which $\ce{Br-}$ traps to yield $2$-bromopropane.`,
    br2: String.raw`**Stereospecific *Anti*-Bromination:** The $\pi$ bond attacks $\ce{Br-Br}$ while a bromine lone pair closes simultaneously into a bridged **cyclic bromonium ion** ($\oplus$). Backside attack by $\ce{Br-}$ enforces strict *anti* addition.`,
    radical: String.raw`**Radical Anti-Markovnikov $\ce{HBr}/\ce{ROOR}$ Propagation:** Single-electron **fishhook half-arrows** ($\rightharpoondown$) show $\ce{Br\cdot}$ adding to the terminal carbon to form the more-stable $2^\circ$ radical, which abstracts $\ce{H\cdot}$ from $\ce{HBr}$ to yield $1$-bromopropane.`,
  };

  return (
    <MechanismShell
      title="Mechanism: Electrophilic & Radical Alkene Additions"
      subtitle="Compare two-electron ionic additions (full curved arrows) against one-electron radical propagation (fishhook half-arrows)."
      tabs={[
        { key: 'hbr', label: <KatexInline tex={String.raw`\text{Markovnikov }\ce{HBr}`} /> },
        { key: 'br2', label: <KatexInline tex={String.raw`\text{Bromonium }\ce{Br2}`} /> },
        { key: 'radical', label: <KatexInline tex={String.raw`\text{Radical }\ce{HBr/ROOR}`} /> },
      ]}
      activeTab={tab}
      onSelectTab={(k) => setTab(k as 'hbr' | 'br2' | 'radical')}
      noteTex={notes[tab]}
    >
      <svg
        viewBox="0 0 680 236"
        className={SVG_THEME_CLASSES}
        role="img"
        aria-label="Curved-arrow electron-flow mechanisms for alkene hydrobromination, bromonium anti-addition, and radical HBr propagation"
      >
        <MMarkerDefs prefix={`m272-${uid}`} />

        {tab === 'hbr' && (
          <g>
            {/* Propene skeletal zigzag + H-Br */}
            <line x1={52} y1={154} x2={92} y2={126} stroke={INK} strokeWidth={2.1} strokeLinecap="round" />
            <MDouble x1={92} y1={126} x2={150} y2={126} />
            <MAtom x={38} y={164} formula="H_3C" size={16} />
            <MAtom x={92} y={126} formula="CH" size={16} />
            <MAtom x={158} y={126} formula="CH_2" size={16} />

            <line x1={134} y1={58} x2={176} y2={58} stroke={INK} strokeWidth={2.1} strokeLinecap="round" />
            <MAtom x={124} y={58} formula="H" />
            <MAtom x={190} y={58} formula="Br" color={HAL} />

            {/* Curved arrows: pi -> H, H-Br -> Br */}
            <path d="M 122 117 Q 110 88 122 71" fill="none" stroke={ARROW} strokeWidth={2.0} strokeLinecap="round" markerEnd={`url(#m272-${uid}-e2)`} />
            <path d="M 156 52 Q 168 30 188 44" fill="none" stroke={ARROW} strokeWidth={2.0} strokeLinecap="round" markerEnd={`url(#m272-${uid}-e2)`} />

            <SvgKatex x={44} y={204} width={140} height={18} tex={String.raw`\text{Propene} + \ce{HBr}`} />

            <MRxnArrow x1={212} x2={264} y={118} aboveTex={String.raw`\text{Slow}`} markerId={`m272-${uid}-rxn`} />

            {/* 2° Carbocation + Br- */}
            <line x1={304} y1={154} x2={344} y2={126} stroke={INK} strokeWidth={2.1} strokeLinecap="round" />
            <line x1={344} y1={126} x2={402} y2={126} stroke={INK} strokeWidth={2.1} strokeLinecap="round" />
            <MAtom x={290} y={164} formula="H_3C" size={16} />
            <MAtom x={344} y={126} formula="CH" size={16} />
            <MCharge x={364} y={108} sign="+" r={6.2} />
            <MAtom x={414} y={126} formula="CH_3" size={16} />

            <MAtom x={358} y={54} formula="Br^-" color={HAL} />
            <MLonePair cx={344} cy={68} angleDeg={135} />
            <path d="M 336 74 Q 320 96 336 112" fill="none" stroke={ARROW} strokeWidth={2.0} strokeLinecap="round" markerEnd={`url(#m272-${uid}-e2)`} />

            <SvgKatex x={274} y={204} width={166} height={18} tex={String.raw`2^\circ\;\text{Carbocation (More Stable)}`} />

            <MRxnArrow x1={450} x2={502} y={118} aboveTex={String.raw`\text{Fast}`} markerId={`m272-${uid}-rxn`} />

            {/* Product: 2-Bromopropane */}
            <line x1={542} y1={154} x2={582} y2={126} stroke={INK} strokeWidth={2.1} strokeLinecap="round" />
            <line x1={582} y1={126} x2={622} y2={154} stroke={INK} strokeWidth={2.1} strokeLinecap="round" />
            <line x1={582} y1={126} x2={582} y2={74} stroke={INK} strokeWidth={2.1} strokeLinecap="round" />
            <MAtom x={528} y={164} formula="H_3C" size={16} />
            <MAtom x={582} y={126} formula="CH" size={16} />
            <MAtom x={638} y={164} formula="CH_3" size={16} />
            <MAtom x={582} y={58} formula="Br" color={HAL} />

            <SvgKatex x={502} y={204} width={168} height={18} tex={String.raw`2\text{-Bromopropane (Markovnikov)}`} />
          </g>
        )}

        {tab === 'br2' && (
          <g>
            {/* Alkene + vertical Br-Br */}
            <MDouble x1={74} y1={138} x2={132} y2={138} />
            <line x1={74} y1={138} x2={50} y2={164} stroke={INK} strokeWidth={2.05} strokeLinecap="round" />
            <line x1={132} y1={138} x2={156} y2={164} stroke={INK} strokeWidth={2.05} strokeLinecap="round" />
            <MAtom x={74} y={138} formula="C" size={16.5} />
            <MAtom x={132} y={138} formula="C" size={16.5} />

            <line x1={103} y1={78} x2={103} y2={34} stroke={INK} strokeWidth={2.1} strokeLinecap="round" />
            <MAtom x={103} y={80} formula="Br" color={HAL} />
            <MLonePair cx={84} cy={80} angleDeg={90} />
            <MAtom x={103} y={24} formula="Br" color={HAL} />

            {/* 3 concerted bridging arrows */}
            <path d="M 110 128 Q 130 106 116 90" fill="none" stroke={ARROW} strokeWidth={1.95} strokeLinecap="round" markerEnd={`url(#m272-${uid}-e2)`} />
            <path d="M 78 86 Q 64 104 71 124" fill="none" stroke={ARROW} strokeWidth={1.95} strokeLinecap="round" markerEnd={`url(#m272-${uid}-e2)`} />
            <path d="M 108 56 Q 128 42 117 28" fill="none" stroke={ARROW} strokeWidth={1.95} strokeLinecap="round" markerEnd={`url(#m272-${uid}-e2)`} />

            <SvgKatex x={40} y={204} width={132} height={18} tex={String.raw`\text{Alkene} + \ce{Br2}`} />

            <MRxnArrow x1={180} x2={234} y={120} belowTex={String.raw`-\ce{Br-}`} markerId={`m272-${uid}-rxn`} />

            {/* Cyclic Bromonium Ion */}
            <line x1={288} y1={128} x2={358} y2={128} stroke={INK} strokeWidth={2.1} strokeLinecap="round" />
            <line x1={288} y1={128} x2={323} y2={70} stroke={INK} strokeWidth={2.1} strokeLinecap="round" />
            <line x1={358} y1={128} x2={323} y2={70} stroke={INK} strokeWidth={2.1} strokeLinecap="round" />
            <MAtom x={288} y={128} formula="C" size={16.5} />
            <MAtom x={358} y={128} formula="C" size={16.5} />
            <MAtom x={323} y={66} formula="Br" color={HAL} />
            <MCharge x={345} y={50} sign="+" r={6.2} />

            {/* Backside Br- attack */}
            <MAtom x={398} y={176} formula="Br^-" color={HAL} />
            <MLonePair cx={378} cy={176} angleDeg={90} />
            <path d="M 372 172 Q 354 162 358 142" fill="none" stroke={ARROW} strokeWidth={2.0} strokeLinecap="round" markerEnd={`url(#m272-${uid}-e2)`} />
            <path d="M 346 98 Q 356 76 338 69" fill="none" stroke={ARROW} strokeWidth={1.95} strokeLinecap="round" markerEnd={`url(#m272-${uid}-e2)`} />

            <SvgKatex x={238} y={204} width={186} height={18} tex={String.raw`\text{Cyclic Bromonium (Backside)}`} />

            <MRxnArrow x1={434} x2={488} y={120} markerId={`m272-${uid}-rxn`} />

            {/* Anti-1,2-dibromide */}
            <line x1={536} y1={120} x2={600} y2={120} stroke={INK} strokeWidth={2.15} strokeLinecap="round" />
            <line x1={536} y1={120} x2={536} y2={68} stroke={INK} strokeWidth={2.1} strokeLinecap="round" />
            <line x1={600} y1={120} x2={600} y2={172} stroke={INK} strokeWidth={2.1} strokeLinecap="round" />
            <MAtom x={536} y={120} formula="C" size={16.5} />
            <MAtom x={600} y={120} formula="C" size={16.5} />
            <MAtom x={536} y={54} formula="Br" color={HAL} />
            <MAtom x={600} y={186} formula="Br" color={HAL} />

            <SvgKatex x={496} y={206} width={148} height={18} tex={String.raw`\mathit{anti}\text{-}1,2\text{-Dibromide}`} />
          </g>
        )}

        {tab === 'radical' && (
          <g>
            {/* Br radical + propene (fishhooks) */}
            <MAtom x={172} y={56} formula="Br" color={HAL} />
            <MRadical cx={154} cy={56} />

            <line x1={50} y1={154} x2={88} y2={128} stroke={INK} strokeWidth={2.1} strokeLinecap="round" />
            <MDouble x1={88} y1={128} x2={146} y2={128} />
            <MAtom x={36} y={164} formula="H_3C" size={16} />
            <MAtom x={88} y={128} formula="CH" size={16} />
            <MAtom x={154} y={128} formula="CH_2" size={16} />

            {/* 3 fishhook half-arrows */}
            <path d="M 152 63 Q 146 80 150 96" fill="none" stroke={ARROW} strokeWidth={1.95} strokeLinecap="round" markerEnd={`url(#m272-${uid}-e1)`} />
            <path d="M 122 119 Q 136 98 148 97" fill="none" stroke={ARROW} strokeWidth={1.95} strokeLinecap="round" markerEnd={`url(#m272-${uid}-e1)`} />
            <path d="M 110 119 Q 96 100 88 113" fill="none" stroke={ARROW} strokeWidth={1.95} strokeLinecap="round" markerEnd={`url(#m272-${uid}-e1)`} />

            <SvgKatex x={28} y={204} width={166} height={18} tex={String.raw`\text{Propagation 1 (Fishhooks } 1e^-\text{)}`} />

            <MRxnArrow x1={194} x2={242} y={120} markerId={`m272-${uid}-rxn`} />

            {/* 2° Radical + H-Br */}
            <line x1={276} y1={154} x2={314} y2={128} stroke={INK} strokeWidth={2.1} strokeLinecap="round" />
            <line x1={314} y1={128} x2={372} y2={128} stroke={INK} strokeWidth={2.1} strokeLinecap="round" />
            <line x1={372} y1={128} x2={372} y2={76} stroke={INK} strokeWidth={2.1} strokeLinecap="round" />
            <MAtom x={262} y={164} formula="H_3C" size={16} />
            <MAtom x={314} y={128} formula="CH" size={16} />
            <MRadical cx={314} cy={108} />
            <MAtom x={378} y={128} formula="CH_2" size={16} />
            <MAtom x={372} y={60} formula="Br" color={HAL} />

            <line x1={300} y1={52} x2={256} y2={52} stroke={INK} strokeWidth={2.05} strokeLinecap="round" />
            <MAtom x={312} y={52} formula="H" />
            <MAtom x={242} y={52} formula="Br" color={HAL} />

            <path d="M 314 101 Q 306 88 310 76" fill="none" stroke={ARROW} strokeWidth={1.9} strokeLinecap="round" markerEnd={`url(#m272-${uid}-e1)`} />
            <path d="M 284 57 Q 298 66 306 73" fill="none" stroke={ARROW} strokeWidth={1.9} strokeLinecap="round" markerEnd={`url(#m272-${uid}-e1)`} />
            <path d="M 274 47 Q 258 32 246 40" fill="none" stroke={ARROW} strokeWidth={1.9} strokeLinecap="round" markerEnd={`url(#m272-${uid}-e1)`} />

            <SvgKatex x={242} y={204} width={166} height={18} tex={String.raw`2^\circ\;\text{Radical Intermediate}`} />

            <MRxnArrow x1={414} x2={462} y={120} markerId={`m272-${uid}-rxn`} />

            {/* Anti-Markovnikov 1-bromopropane + Br radical */}
            <line x1={492} y1={152} x2={526} y2={126} stroke={INK} strokeWidth={2.1} strokeLinecap="round" />
            <line x1={526} y1={126} x2={576} y2={126} stroke={INK} strokeWidth={2.1} strokeLinecap="round" />
            <line x1={576} y1={126} x2={576} y2={74} stroke={INK} strokeWidth={2.1} strokeLinecap="round" />
            <MAtom x={480} y={162} formula="H_3C" size={15.5} />
            <MAtom x={526} y={126} formula="CH_2" size={15.5} />
            <MAtom x={580} y={126} formula="CH_2" size={15.5} />
            <MAtom x={576} y={58} formula="Br" color={HAL} />
            <MAtom x={622} y={126} formula="+" size={14} color={MUTED} halo={false} />
            <MAtom x={648} y={126} formula="Br" color={HAL} />
            <MRadical cx={666} cy={118} />

            <SvgKatex x={476} y={204} width={196} height={18} tex={String.raw`1\text{-Bromopropane (Anti-Markovnikov)}`} />
          </g>
        )}
      </svg>
    </MechanismShell>
  );
}

/* -------------------------------------------------------------------------- */
/* 27.3: EAS Nitration & SNAr Meisenheimer Mechanisms                         */
/* -------------------------------------------------------------------------- */

function AromaticEasVisual() {
  const uid = useId().replace(/:/g, '');
  const [tab, setTab] = useState<'eas' | 'snar'>('eas');

  const notes: Record<'eas' | 'snar', string> = {
    eas: String.raw`**$\mathrm{EAS}$ Nitration:** Benzene's $\pi$ cloud attacks $\ce{NO2+}$ (slow, temporarily disrupting aromaticity) to generate the resonance-delocalized **Wheland arenium $\sigma$-complex** ($\oplus$ shared over *ortho* and *para* carbons); fast deprotonation restores the $6\pi$ aromatic ring.`,
    snar: String.raw`**$\mathrm{S_NAr}$ Addition-Elimination:** Nucleophile $\ce{MeO-}$ attacks the *ipso* carbon directly, pushing $\pi$ density onto the *para* electron-withdrawing $\ce{-NO2}$ group (**Meisenheimer complex**); collapse of the anion expels $\ce{Cl-}$.`,
  };

  return (
    <MechanismShell
      title="Mechanism: Aromatic Substitution (EAS & SNAr)"
      subtitle="Trace cyclic pi-electron delocalization across Wheland arenium cations (EAS) and Meisenheimer anions (SNAr)."
      tabs={[
        { key: 'eas', label: <KatexInline tex={String.raw`\mathrm{EAS}\;\text{Nitration (Wheland)}`} /> },
        { key: 'snar', label: <KatexInline tex={String.raw`\mathrm{S_NAr}\;\text{Meisenheimer}`} /> },
      ]}
      activeTab={tab}
      onSelectTab={(k) => setTab(k as 'eas' | 'snar')}
      noteTex={notes[tab]}
    >
      <svg
        viewBox="0 0 680 240"
        className={SVG_THEME_CLASSES}
        role="img"
        aria-label="Curved-arrow electron-flow mechanisms for electrophilic and nucleophilic aromatic substitution"
      >
        <MMarkerDefs prefix={`m273-${uid}`} />

        {tab === 'eas' && (
          <g>
            {/* Benzene + NO2+ */}
            <MBenzene cx={68} cy={126} r={30} doubleEdges={[0, 2, 4]} />
            <MAtom x={136} y={66} formula="NO_2" color={NIT} size={16} />
            <MCharge x={162} y={50} sign="+" r={6} />

            <path d="M 92 106 Q 110 80 124 70" fill="none" stroke={ARROW} strokeWidth={2.0} strokeLinecap="round" markerEnd={`url(#m273-${uid}-e2)`} />

            <SvgKatex x={20} y={206} width={128} height={18} tex={String.raw`\text{Benzene} + \ce{NO2+}`} />

            <MRxnArrow x1={164} x2={212} y={124} aboveTex={String.raw`\text{Slow}`} markerId={`m273-${uid}-rxn`} />

            {/* Wheland Arenium Complex */}
            <MBrackets x1={226} x2={474} y1={34} y2={190} />

            {/* Contributor 1 (ortho +) */}
            <MBenzene cx={280} cy={128} r={27} doubleEdges={[2, 4]} />
            <line x1={280} y1={101} x2={264} y2={76} stroke={INK} strokeWidth={2.0} strokeLinecap="round" />
            <line x1={280} y1={101} x2={298} y2={76} stroke={INK} strokeWidth={2.0} strokeLinecap="round" />
            <MAtom x={256} y={64} formula="H" size={14.5} />
            <MAtom x={308} y={64} formula="NO_2" color={NIT} size={14} />
            <MCharge x={312} y={114} sign="+" r={5.8} />
            <path d="M 300 142 Q 314 130 307 121" fill="none" stroke={ARROW} strokeWidth={1.85} strokeLinecap="round" markerEnd={`url(#m273-${uid}-e2)`} />

            {/* Double-headed resonance arrow */}
            <line x1={336} y1={128} x2={364} y2={128} stroke={INK} strokeWidth={1.6} />
            <polyline points="342,124 335,128 342,132" fill="none" stroke={INK} strokeWidth={1.6} />
            <polyline points="358,124 365,128 358,132" fill="none" stroke={INK} strokeWidth={1.6} />

            {/* Contributor 2 (para +) + base deprotonation */}
            <MBenzene cx={418} cy={128} r={27} doubleEdges={[1, 4]} />
            <line x1={418} y1={101} x2={402} y2={76} stroke={INK} strokeWidth={2.0} strokeLinecap="round" />
            <line x1={418} y1={101} x2={436} y2={76} stroke={INK} strokeWidth={2.0} strokeLinecap="round" />
            <MAtom x={394} y={64} formula="H" size={14.5} />
            <MAtom x={446} y={64} formula="NO_2" color={NIT} size={14} />
            <MCharge x={418} y={168} sign="+" r={5.8} />

            <MAtom x={352} y={56} formula="B" color={OXY} size={15} />
            <MLonePair cx={364} cy={56} angleDeg={90} sep={5.2} />
            <path d="M 369 50 Q 379 40 388 53" fill="none" stroke={ARROW} strokeWidth={1.85} strokeLinecap="round" markerEnd={`url(#m273-${uid}-e2)`} />
            <path d="M 408 88 Q 396 104 406 114" fill="none" stroke={ARROW} strokeWidth={1.85} strokeLinecap="round" markerEnd={`url(#m273-${uid}-e2)`} />

            <SvgKatex x={250} y={206} width={206} height={18} tex={String.raw`\text{Wheland Arenium }\sigma\text{-Complex}`} />

            <MRxnArrow x1={490} x2={544} y={124} aboveTex={String.raw`\text{Fast}`} belowTex={String.raw`-\ce{BH+}`} markerId={`m273-${uid}-rxn`} />

            {/* Nitrobenzene product */}
            <MBenzene cx={610} cy={128} r={30} doubleEdges={[0, 2, 4]} />
            <line x1={610} y1={98} x2={610} y2={66} stroke={INK} strokeWidth={2.1} strokeLinecap="round" />
            <MAtom x={610} y={52} formula="NO_2" color={NIT} size={16} />

            <SvgKatex x={542} y={206} width={136} height={18} tex={String.raw`\text{Nitrobenzene (Aromatic)}`} />
          </g>
        )}

        {tab === 'snar' && (
          <g>
            {/* p-Chloronitrobenzene + MeO- */}
            <MBenzene cx={116} cy={116} r={30} doubleEdges={[0, 2, 4]} />
            <line x1={116} y1={86} x2={116} y2={56} stroke={INK} strokeWidth={2.1} strokeLinecap="round" />
            <line x1={116} y1={146} x2={116} y2={174} stroke={INK} strokeWidth={2.1} strokeLinecap="round" />
            <MAtom x={116} y={42} formula="Cl" color={HAL} />
            <MAtom x={116} y={188} formula="NO_2" color={NIT} size={15.5} />

            <MAtom x={44} y={76} formula="MeO^-" color={OXY} size={16} />
            <MLonePair cx={52} cy={58} angleDeg={0} />
            <path d="M 60 54 Q 88 48 108 78" fill="none" stroke={ARROW} strokeWidth={2.0} strokeLinecap="round" markerEnd={`url(#m273-${uid}-e2)`} />
            <path d="M 136 100 Q 152 116 140 136" fill="none" stroke={ARROW} strokeWidth={1.95} strokeLinecap="round" markerEnd={`url(#m273-${uid}-e2)`} />

            <SvgKatex x={24} y={212} width={180} height={18} tex={String.raw`p\text{-Chloronitrobenzene} + \ce{MeO-}`} />

            <MRxnArrow x1={172} x2={236} y={116} aboveTex={String.raw`\text{Slow (Add)}`} markerId={`m273-${uid}-rxn`} />

            {/* Meisenheimer Anionic Complex */}
            <MBrackets x1={264} x2={414} y1={30} y2={202} />
            <MBenzene cx={338} cy={118} r={29} doubleEdges={[1, 4]} />
            <line x1={338} y1={89} x2={316} y2={64} stroke={INK} strokeWidth={2.05} strokeLinecap="round" />
            <line x1={338} y1={89} x2={360} y2={64} stroke={INK} strokeWidth={2.05} strokeLinecap="round" />
            <MDouble x1={338} y1={147} x2={338} y2={170} />
            <MAtom x={300} y={54} formula="MeO" color={OXY} size={14.5} />
            <MAtom x={374} y={54} formula="Cl" color={HAL} size={15.5} />
            <MAtom x={338} y={186} formula="NO_2^-" color={NIT} size={15} />

            <path d="M 344 162 Q 368 154 364 134" fill="none" stroke={ARROW} strokeWidth={1.95} strokeLinecap="round" markerEnd={`url(#m273-${uid}-e2)`} />
            <path d="M 352 74 Q 372 74 374 62" fill="none" stroke={ARROW} strokeWidth={1.95} strokeLinecap="round" markerEnd={`url(#m273-${uid}-e2)`} />

            <SvgKatex x={252} y={212} width={174} height={18} tex={String.raw`\text{Meisenheimer Anion}`} />

            <MRxnArrow x1={438} x2={504} y={116} aboveTex={String.raw`\text{Fast (Elim)}`} belowTex={String.raw`-\ce{Cl-}`} markerId={`m273-${uid}-rxn`} />

            {/* Product: p-Nitroanisole */}
            <MBenzene cx={582} cy={116} r={30} doubleEdges={[0, 2, 4]} />
            <line x1={582} y1={86} x2={582} y2={56} stroke={INK} strokeWidth={2.1} strokeLinecap="round" />
            <line x1={582} y1={146} x2={582} y2={174} stroke={INK} strokeWidth={2.1} strokeLinecap="round" />
            <MAtom x={582} y={42} formula="OMe" color={OXY} size={16} />
            <MAtom x={582} y={188} formula="NO_2" color={NIT} size={15.5} />

            <SvgKatex x={516} y={212} width={132} height={18} tex={String.raw`p\text{-Nitroanisole}`} />
          </g>
        )}
      </svg>
    </MechanismShell>
  );
}

/* -------------------------------------------------------------------------- */
/* 27.4: Carbonyl Nucleophilic Addition & Acyl Substitution Mechanisms        */
/* -------------------------------------------------------------------------- */

function CarbonylMechanismsVisual() {
  const uid = useId().replace(/:/g, '');
  const [tab, setTab] = useState<'add' | 'acyl'>('add');

  const notes: Record<'add' | 'acyl', string> = {
    add: String.raw`**Acid-Catalyzed Nucleophilic Addition:** Protonation activates the carbonyl as an oxocarbenium ion ($\oplus$), allowing ethanol ($\ce{EtOH}$) to attack along the $107^\circ$ Burgi-Dunitz trajectory while the $\ce{C=O}$ $\pi$ bond shifts onto oxygen, yielding a tetrahedral hemiacetal after deprotonation.`,
    acyl: String.raw`**Nucleophilic Acyl Substitution (Addition-Elimination):** Acyl chlorides ($\ce{RCOCl}$) carry an excellent leaving group ($\ce{Cl-}$). After $\ce{MeO-}$ forms the tetrahedral intermediate, the $\ce{O-}$ lone pair collapses back to reform $\ce{C=O}$ and expels $\ce{Cl-}$.`,
  };

  return (
    <MechanismShell
      title="Mechanism: Carbonyl Addition vs. Acyl Substitution"
      subtitle="Compare tetrahedral addition to an activated ketone against tetrahedral collapse in carboxylic acid derivatives."
      tabs={[
        { key: 'add', label: 'Nucleophilic Addition' },
        { key: 'acyl', label: 'Nucleophilic Acyl Substitution' },
      ]}
      activeTab={tab}
      onSelectTab={(k) => setTab(k as 'add' | 'acyl')}
      noteTex={notes[tab]}
    >
      <svg
        viewBox="0 0 680 236"
        className={SVG_THEME_CLASSES}
        role="img"
        aria-label="Curved-arrow electron-flow mechanisms for carbonyl nucleophilic addition and nucleophilic acyl substitution"
      >
        <MMarkerDefs prefix={`m274-${uid}`} />

        {tab === 'add' && (
          <g>
            {/* Protonated acetone (matching reference top-right aesthetic!) */}
            {/* Carbon vertex at (134, 92) - clean skeletal C with no C label */}
            <line x1={96} y1={92} x2={134} y2={92} stroke={INK} strokeWidth={2.15} strokeLinecap="round" />
            <line x1={134} y1={92} x2={154} y2={124} stroke={INK} strokeWidth={2.15} strokeLinecap="round" />
            <MDouble x1={134} y1={92} x2={152} y2={62} />
            <line x1={164} y1={52} x2={186} y2={52} stroke={INK} strokeWidth={2.05} strokeLinecap="round" />
            <MAtom x={74} y={92} formula="H_3C" size={16} />
            <MAtom x={166} y={136} formula="CH_3" size={16} />
            <MAtom x={156} y={52} formula="O" color={OXY} />
            <MAtom x={198} y={52} formula="H" />
            <MLonePair cx={143} cy={36} angleDeg={-32} />
            <MCharge x={174} y={76} sign="+" r={6.4} />

            {/* Ethanol nucleophile below-left */}
            <polyline points="56,162 80,178 106,162" fill="none" stroke={INK} strokeWidth={2.15} strokeLinecap="round" strokeLinejoin="round" />
            <MAtom x={40} y={156} formula="H_3C" size={16} />
            <MAtom x={120} y={158} formula="OH" color={OXY} size={16.5} />
            <MLonePair cx={114} cy={140} angleDeg={0} />

            {/* Exact MolDraw sweeping arrows: EtOH -> C=O, and C=O pi -> O */}
            <path d="M 114 130 Q 110 108 130 98" fill="none" stroke={ARROW} strokeWidth={2.05} strokeLinecap="round" markerEnd={`url(#m274-${uid}-e2)`} />
            <path d="M 134 74 Q 108 62 128 32" fill="none" stroke={ARROW} strokeWidth={2.05} strokeLinecap="round" markerEnd={`url(#m274-${uid}-e2)`} />

            <SvgKatex x={34} y={204} width={174} height={18} tex={String.raw`107^\circ\;\text{Burgi-Dunitz Attack}`} />

            <MRxnArrow x1={216} x2={268} y={114} aboveTex={String.raw`\text{Add}`} markerId={`m274-${uid}-rxn`} />

            {/* Protonated Tetrahedral Intermediate */}
            <line x1={352} y1={116} x2={352} y2={68} stroke={INK} strokeWidth={2.1} strokeLinecap="round" />
            <line x1={352} y1={116} x2={310} y2={116} stroke={INK} strokeWidth={2.1} strokeLinecap="round" />
            <MWedge x1={352} y1={116} x2={328} y2={150} halfWidth={4.3} />
            <MDash x1={352} y1={116} x2={380} y2={150} />
            <MAtom x={352} y={116} formula="C" />
            <MAtom x={360} y={54} formula="OH" color={OXY} size={16} />
            <MAtom x={288} y={116} formula="EtOH" color={OXY} size={15} />
            <MCharge x={294} y={92} sign="+" r={6} />
            <MAtom x={314} y={164} formula="H_3C" size={15.5} />
            <MAtom x={392} y={164} formula="CH_3" size={15.5} />

            <SvgKatex x={274} y={204} width={156} height={18} tex={String.raw`\text{Tetrahedral Oxonium}`} />

            <MRxnArrow x1={426} x2={482} y={114} belowTex={String.raw`-\ce{H+}`} markerId={`m274-${uid}-rxn`} />

            {/* Hemiacetal Product */}
            <line x1={572} y1={116} x2={572} y2={68} stroke={INK} strokeWidth={2.1} strokeLinecap="round" />
            <line x1={572} y1={116} x2={530} y2={116} stroke={INK} strokeWidth={2.1} strokeLinecap="round" />
            <MWedge x1={572} y1={116} x2={548} y2={150} halfWidth={4.3} />
            <MDash x1={572} y1={116} x2={600} y2={150} />
            <MAtom x={572} y={116} formula="C" />
            <MAtom x={580} y={54} formula="OH" color={OXY} size={16} />
            <MAtom x={510} y={116} formula="EtO" color={OXY} size={15.5} />
            <MAtom x={534} y={164} formula="H_3C" size={15.5} />
            <MAtom x={614} y={164} formula="CH_3" size={15.5} />

            <SvgKatex x={500} y={204} width={148} height={18} tex={String.raw`\text{Tetrahedral Hemiacetal}`} />
          </g>
        )}

        {tab === 'acyl' && (
          <g>
            {/* Acyl chloride + MeO- */}
            <MDouble x1={122} y1={118} x2={122} y2={68} />
            <line x1={122} y1={118} x2={84} y2={146} stroke={INK} strokeWidth={2.1} strokeLinecap="round" />
            <line x1={122} y1={118} x2={160} y2={146} stroke={INK} strokeWidth={2.1} strokeLinecap="round" />
            <MAtom x={122} y={118} formula="C" />
            <MAtom x={122} y={52} formula="O" color={OXY} />
            <MAtom x={72} y={154} formula="R" />
            <MAtom x={174} y={154} formula="Cl" color={HAL} />

            <MAtom x={46} y={84} formula="MeO^-" color={OXY} size={16} />
            <MLonePair cx={58} cy={66} angleDeg={0} />
            <path d="M 64 74 Q 90 82 110 106" fill="none" stroke={ARROW} strokeWidth={2.0} strokeLinecap="round" markerEnd={`url(#m274-${uid}-e2)`} />
            <path d="M 129 90 Q 150 74 136 56" fill="none" stroke={ARROW} strokeWidth={2.0} strokeLinecap="round" markerEnd={`url(#m274-${uid}-e2)`} />

            <SvgKatex x={44} y={204} width={144} height={18} tex={String.raw`\text{Step 1: Addition}`} />

            <MRxnArrow x1={194} x2={244} y={118} markerId={`m274-${uid}-rxn`} />

            {/* Tetrahedral intermediate collapsing */}
            <line x1={336} y1={120} x2={336} y2={68} stroke={INK} strokeWidth={2.1} strokeLinecap="round" />
            <line x1={336} y1={120} x2={290} y2={120} stroke={INK} strokeWidth={2.1} strokeLinecap="round" />
            <line x1={336} y1={120} x2={310} y2={156} stroke={INK} strokeWidth={2.1} strokeLinecap="round" />
            <line x1={336} y1={120} x2={374} y2={148} stroke={INK} strokeWidth={2.1} strokeLinecap="round" />
            <MAtom x={336} y={120} formula="C" />
            <MAtom x={340} y={52} formula="O^-" color={OXY} />
            <MLonePair cx={320} cy={52} angleDeg={90} />
            <MAtom x={270} y={120} formula="MeO" color={OXY} size={15.5} />
            <MAtom x={300} y={170} formula="R" />
            <MAtom x={388} y={156} formula="Cl" color={HAL} />

            <path d="M 314 58 Q 304 86 329 94" fill="none" stroke={ARROW} strokeWidth={2.0} strokeLinecap="round" markerEnd={`url(#m274-${uid}-e2)`} />
            <path d="M 358 134 Q 382 124 390 143" fill="none" stroke={ARROW} strokeWidth={2.0} strokeLinecap="round" markerEnd={`url(#m274-${uid}-e2)`} />

            <SvgKatex x={248} y={204} width={174} height={18} tex={String.raw`\text{Step 2: Tetrahedral Collapse}`} />

            <MRxnArrow x1={414} x2={468} y={118} belowTex={String.raw`-\ce{Cl-}`} markerId={`m274-${uid}-rxn`} />

            {/* Methyl Ester + Cl- */}
            <MDouble x1={538} y1={118} x2={538} y2={68} />
            <line x1={538} y1={118} x2={502} y2={146} stroke={INK} strokeWidth={2.1} strokeLinecap="round" />
            <line x1={538} y1={118} x2={574} y2={146} stroke={INK} strokeWidth={2.1} strokeLinecap="round" />
            <MAtom x={538} y={118} formula="C" />
            <MAtom x={538} y={52} formula="O" color={OXY} />
            <MAtom x={490} y={154} formula="R" />
            <MAtom x={594} y={154} formula="OMe" color={OXY} size={15.5} />

            <MAtom x={622} y={118} formula="+" size={14} color={MUTED} halo={false} />
            <MAtom x={652} y={118} formula="Cl^-" color={HAL} size={16.5} />

            <SvgKatex x={486} y={204} width={156} height={18} tex={String.raw`\text{Methyl Ester (Net Sub.)}`} />
          </g>
        )}
      </svg>
    </MechanismShell>
  );
}

/* -------------------------------------------------------------------------- */
/* 27.5: Enolate Aldol & 1,4-Michael Conjugate Addition Mechanisms            */
/* -------------------------------------------------------------------------- */

function EnolateMechanismsVisual() {
  const uid = useId().replace(/:/g, '');
  const [tab, setTab] = useState<'aldol' | 'michael'>('aldol');

  const notes: Record<'aldol' | 'michael', string> = {
    aldol: String.raw`**Aldol $\ce{C-C}$ Bond Formation:** The enolate $\ce{O-}$ lone pair collapses to reform $\ce{C=O}$ while the nucleophilic $\alpha$-carbon attacks a second aldehyde's carbonyl carbon, forging a new $\ce{C_\alpha-C_\beta}$ bond ($\beta$-hydroxy carbonyl after protonation).`,
    michael: String.raw`**$1,4$-Michael Conjugate Addition:** Soft stabilized nucleophiles ($\ce{Nu-}$) attack the electrophilic $\beta$-carbon of an $\alpha,\beta$-unsaturated enone, relaying $\pi$ density onto the carbonyl oxygen (enolate), which protonates at $\ce{C_\alpha}$.`,
  };

  return (
    <MechanismShell
      title="Mechanism: Enolate C-C Coupling & Michael Addition"
      subtitle="Trace conjugated electron flow in nucleophilic aldol addition and 1,4-Michael conjugate addition to enones."
      tabs={[
        { key: 'aldol', label: 'Aldol C-C Coupling' },
        { key: 'michael', label: '1,4-Michael Addition' },
      ]}
      activeTab={tab}
      onSelectTab={(k) => setTab(k as 'aldol' | 'michael')}
      noteTex={notes[tab]}
    >
      <svg
        viewBox="0 0 680 236"
        className={SVG_THEME_CLASSES}
        role="img"
        aria-label="Curved-arrow electron-flow mechanisms for enolate aldol addition and 1,4-Michael conjugate addition"
      >
        <MMarkerDefs prefix={`m275-${uid}`} />

        {tab === 'aldol' && (
          <g>
            {/* Enolate ion */}
            <line x1={74} y1={126} x2={74} y2={74} stroke={INK} strokeWidth={2.1} strokeLinecap="round" />
            <line x1={74} y1={126} x2={42} y2={150} stroke={INK} strokeWidth={2.1} strokeLinecap="round" />
            <MDouble x1={74} y1={126} x2={132} y2={126} />
            <MAtom x={74} y={126} formula="C" size={16.5} />
            <MAtom x={78} y={58} formula="O^-" color={OXY} />
            <MLonePair cx={58} cy={58} angleDeg={90} />
            <MAtom x={32} y={158} formula="H" size={16} />
            <MAtom x={140} y={126} formula="CH_2" size={16} />

            {/* Aldehyde electrophile */}
            <MDouble x1={232} y1={126} x2={232} y2={74} />
            <line x1={232} y1={126} x2={266} y2={152} stroke={INK} strokeWidth={2.1} strokeLinecap="round" />
            <line x1={232} y1={126} x2={204} y2={154} stroke={INK} strokeWidth={2.1} strokeLinecap="round" />
            <MAtom x={232} y={126} formula="C" size={16.5} />
            <MAtom x={232} y={58} formula="O" color={OXY} />
            <MAtom x={282} y={160} formula="CH_3" size={16} />
            <MAtom x={196} y={164} formula="H" size={16} />

            {/* 3 MolDraw curved arrows */}
            <path d="M 52 64 Q 44 94 68 100" fill="none" stroke={ARROW} strokeWidth={2.0} strokeLinecap="round" markerEnd={`url(#m275-${uid}-e2)`} />
            <path d="M 108 117 Q 168 74 220 116" fill="none" stroke={ARROW} strokeWidth={2.05} strokeLinecap="round" markerEnd={`url(#m275-${uid}-e2)`} />
            <path d="M 239 98 Q 258 80 245 62" fill="none" stroke={ARROW} strokeWidth={2.0} strokeLinecap="round" markerEnd={`url(#m275-${uid}-e2)`} />

            <SvgKatex x={44} y={204} width={220} height={18} tex={String.raw`\text{Enolate} + \text{Aldehyde}`} />

            <MRxnArrow
              x1={308}
              x2={378}
              y={120}
              aboveTex={String.raw`1.\;\text{Aldol Add}`}
              belowTex={String.raw`2.\;\ce{H2O}`}
              markerId={`m275-${uid}-rxn`}
            />

            {/* Beta-Hydroxy Aldehyde */}
            <MDouble x1={438} y1={126} x2={438} y2={74} />
            <line x1={438} y1={126} x2={408} y2={150} stroke={INK} strokeWidth={2.1} strokeLinecap="round" />
            <line x1={438} y1={126} x2={496} y2={126} stroke={INK} strokeWidth={2.1} strokeLinecap="round" />
            <line x1={496} y1={126} x2={560} y2={126} stroke={INK} strokeWidth={2.35} strokeLinecap="round" />
            <line x1={560} y1={126} x2={560} y2={74} stroke={INK} strokeWidth={2.1} strokeLinecap="round" />
            <line x1={560} y1={126} x2={606} y2={150} stroke={INK} strokeWidth={2.1} strokeLinecap="round" />

            <MAtom x={438} y={126} formula="C" size={16.5} />
            <MAtom x={438} y={58} formula="O" color={OXY} />
            <MAtom x={398} y={158} formula="H" size={16} />
            <MAtom x={496} y={126} formula="CH_2" size={15.5} />
            <MAtom x={560} y={126} formula="CH" size={16} />
            <MAtom x={568} y={58} formula="OH" color={OXY} size={16} />
            <MAtom x={622} y={158} formula="CH_3" size={15.5} />

            <SvgKatex x={496} y={96} width={66} height={16} tex={String.raw`\text{new }\ce{C-C}`} sizeClass="text-[9.5px] font-medium" colorClass="text-rose-700 dark:text-rose-400" />
            <SvgKatex x={420} y={204} width={210} height={18} tex={String.raw`\beta\text{-Hydroxy Aldehyde (Aldol)}`} />
          </g>
        )}

        {tab === 'michael' && (
          <g>
            {/* Enone + Soft Nu- */}
            <MDouble x1={88} y1={126} x2={144} y2={126} />
            <line x1={144} y1={126} x2={192} y2={126} stroke={INK} strokeWidth={2.1} strokeLinecap="round" />
            <MDouble x1={192} y1={126} x2={192} y2={74} />
            <line x1={192} y1={126} x2={224} y2={150} stroke={INK} strokeWidth={2.1} strokeLinecap="round" />

            <MAtom x={80} y={126} formula="CH_2" size={15.5} />
            <MAtom x={144} y={126} formula="CH" size={15.5} />
            <MAtom x={192} y={126} formula="C" size={16} />
            <MAtom x={192} y={58} formula="O" color={OXY} />
            <MAtom x={236} y={158} formula="R" size={16} />

            <MAtom x={38} y={76} formula="Nu^-" color={NIT} size={16} />
            <MLonePair cx={44} cy={58} angleDeg={0} />

            {/* 3 Conjugated arrows */}
            <path d="M 52 64 Q 74 74 78 106" fill="none" stroke={ARROW} strokeWidth={2.0} strokeLinecap="round" markerEnd={`url(#m275-${uid}-e2)`} />
            <path d="M 118 117 Q 144 88 168 116" fill="none" stroke={ARROW} strokeWidth={2.0} strokeLinecap="round" markerEnd={`url(#m275-${uid}-e2)`} />
            <path d="M 199 98 Q 218 80 205 62" fill="none" stroke={ARROW} strokeWidth={2.0} strokeLinecap="round" markerEnd={`url(#m275-${uid}-e2)`} />

            <SvgKatex x={36} y={204} width={196} height={18} tex={String.raw`\text{Soft }\ce{Nu-}\text{ Attacks }\beta\text{-Carbon}`} />

            <MRxnArrow x1={254} x2={302} y={120} markerId={`m275-${uid}-rxn`} />

            {/* Conjugated Enolate */}
            <line x1={336} y1={126} x2={382} y2={126} stroke={INK} strokeWidth={2.1} strokeLinecap="round" />
            <MDouble x1={382} y1={126} x2={434} y2={126} />
            <line x1={434} y1={126} x2={434} y2={74} stroke={INK} strokeWidth={2.1} strokeLinecap="round" />
            <line x1={434} y1={126} x2={464} y2={150} stroke={INK} strokeWidth={2.1} strokeLinecap="round" />
            <MAtom x={324} y={126} formula="Nu" color={NIT} size={15.5} />
            <MAtom x={382} y={126} formula="CH" size={15.5} />
            <MAtom x={434} y={126} formula="C" size={16} />
            <MAtom x={438} y={58} formula="O^-" color={OXY} />
            <MAtom x={474} y={158} formula="R" size={16} />

            <SvgKatex x={324} y={204} width={144} height={18} tex={String.raw`\text{Conjugated Enolate}`} />

            <MRxnArrow x1={484} x2={528} y={120} aboveTex={String.raw`\ce{H+}`} markerId={`m275-${uid}-rxn`} />

            {/* Final 1,4-Adduct */}
            <line x1={558} y1={126} x2={594} y2={126} stroke={INK} strokeWidth={2.1} strokeLinecap="round" />
            <line x1={594} y1={126} x2={636} y2={126} stroke={INK} strokeWidth={2.1} strokeLinecap="round" />
            <MDouble x1={636} y1={126} x2={636} y2={74} />
            <line x1={636} y1={126} x2={662} y2={150} stroke={INK} strokeWidth={2.1} strokeLinecap="round" />
            <MAtom x={546} y={126} formula="Nu" color={NIT} size={15.5} />
            <MAtom x={594} y={126} formula="CH_2" size={15} />
            <MAtom x={636} y={126} formula="C" size={16} />
            <MAtom x={636} y={58} formula="O" color={OXY} />
            <MAtom x={668} y={158} formula="R" size={15.5} />

            <SvgKatex x={534} y={204} width={136} height={18} tex={String.raw`1,4\text{-Michael Adduct}`} />
          </g>
        )}
      </svg>
    </MechanismShell>
  );
}

/* -------------------------------------------------------------------------- */
/* 27.6: Radical Chain-Growth Polymerization Mechanism                        */
/* -------------------------------------------------------------------------- */

function PericyclicPolymerVisual() {
  const uid = useId().replace(/:/g, '');
  const note = String.raw`**Radical Chain-Growth Propagation:** Single-electron fishhook arrows ($\rightharpoondown$) add vinyl monomers head-to-tail onto the growing benzylic radical chain end, building high molar mass even at low monomer conversion.`;

  return (
    <MechanismShell
      title="Mechanism: Radical Chain-Growth Polymerization"
      subtitle="Trace one-electron fishhook propagation as vinyl monomers add head-to-tail onto the growing benzylic radical chain end."
      tabs={[]}
      activeTab=""
      onSelectTab={() => {}}
      noteTex={note}
    >
      <svg
        viewBox="0 0 680 236"
        className={SVG_THEME_CLASSES}
        role="img"
        aria-label="Curved-arrow fishhook electron-flow mechanism for radical vinyl polymerization"
      >
        <MMarkerDefs prefix={`m276-${uid}`} />

        <g>
          {/* Initiator radical R. + Styrene */}
          <MAtom x={40} y={122} formula="R" />
          <MRadical cx={56} cy={116} />

          <MDouble x1={116} y1={122} x2={176} y2={122} />
          <line x1={176} y1={122} x2={176} y2={72} stroke={INK} strokeWidth={2.1} strokeLinecap="round" />
          <MAtom x={108} y={122} formula="CH_2" size={16} />
          <MAtom x={176} y={122} formula="CH" size={16} />
          <MAtom x={176} y={56} formula="Ph" size={16} />

          {/* 3 Fishhook half-arrows */}
          <path d="M 60 110 Q 74 90 84 106" fill="none" stroke={ARROW} strokeWidth={2.0} strokeLinecap="round" markerEnd={`url(#m276-${uid}-e1)`} />
          <path d="M 138 113 Q 112 90 90 106" fill="none" stroke={ARROW} strokeWidth={2.0} strokeLinecap="round" markerEnd={`url(#m276-${uid}-e1)`} />
          <path d="M 150 113 Q 164 98 173 108" fill="none" stroke={ARROW} strokeWidth={2.0} strokeLinecap="round" markerEnd={`url(#m276-${uid}-e1)`} />

          <SvgKatex x={26} y={204} width={180} height={18} tex={String.raw`\text{Radical Attack on Styrene (} 1e^- \text{)}`} />

          <MRxnArrow x1={212} x2={264} y={122} aboveTex={String.raw`k_p`} markerId={`m276-${uid}-rxn`} />

          {/* Benzylic Radical Chain End */}
          <line x1={302} y1={122} x2={346} y2={122} stroke={INK} strokeWidth={2.1} strokeLinecap="round" />
          <line x1={346} y1={122} x2={402} y2={122} stroke={INK} strokeWidth={2.1} strokeLinecap="round" />
          <line x1={402} y1={122} x2={402} y2={72} stroke={INK} strokeWidth={2.1} strokeLinecap="round" />
          <MAtom x={290} y={122} formula="R" />
          <MAtom x={346} y={122} formula="CH_2" size={16} />
          <MAtom x={402} y={122} formula="CH" size={16} />
          <MRadical cx={422} cy={114} />
          <MAtom x={402} y={56} formula="Ph" size={16} />

          <SvgKatex x={274} y={204} width={166} height={18} tex={String.raw`\text{Stabilized Benzylic Radical}`} />

          <MRxnArrow
            x1={440}
            x2={506}
            y={122}
            aboveTex={String.raw`n\;\text{Monomers}`}
            belowTex={String.raw`\text{Fast Chain}`}
            markerId={`m276-${uid}-rxn`}
          />

          {/* Polystyrene Repeat Unit */}
          <line x1={526} y1={122} x2={562} y2={122} stroke={INK} strokeWidth={2.1} strokeLinecap="round" />
          <line x1={562} y1={122} x2={616} y2={122} stroke={INK} strokeWidth={2.1} strokeLinecap="round" />
          <line x1={616} y1={122} x2={652} y2={122} stroke={INK} strokeWidth={2.1} strokeLinecap="round" />
          <line x1={616} y1={122} x2={616} y2={72} stroke={INK} strokeWidth={2.1} strokeLinecap="round" />
          <MBrackets x1={538} x2={640} y1={84} y2={158} />
          <MAtom x={562} y={122} formula="CH_2" size={15.5} />
          <MAtom x={616} y={122} formula="CH" size={15.5} />
          <MAtom x={616} y={56} formula="Ph" size={16} />
          <SvgKatex x={642} y={146} width={20} height={18} tex={String.raw`n`} sizeClass="text-[11.5px] font-semibold" />

          <SvgKatex x={516} y={204} width={152} height={18} tex={String.raw`\text{Polystyrene (Head-to-Tail)}`} />
        </g>
      </svg>
    </MechanismShell>
  );
}

/* -------------------------------------------------------------------------- */
/* Dispatcher                                                                 */
/* -------------------------------------------------------------------------- */

export default function Ch27Visuals({ visualId }: { visualId: ChemistryVisualId }) {
  if (visualId === 'chem-sn-e-mechanisms') {
    return <SnEMechanismsVisual />;
  }
  if (visualId === 'chem-alkene-addition-mechanisms') {
    return <AlkeneAdditionVisual />;
  }
  if (visualId === 'chem-aromatic-eas-mechanisms') {
    return <AromaticEasVisual />;
  }
  if (visualId === 'chem-carbonyl-mechanisms') {
    return <CarbonylMechanismsVisual />;
  }
  if (visualId === 'chem-enolate-mechanisms') {
    return <EnolateMechanismsVisual />;
  }
  if (visualId === 'chem-pericyclic-polymer-mechanisms') {
    return <PericyclicPolymerVisual />;
  }
  return null;
}
