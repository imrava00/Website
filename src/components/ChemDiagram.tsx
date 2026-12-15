import React, { memo } from 'react';
import { Molecule } from 'openchemlib';
import { KatexInline } from './KatexInline';

const INK = 'var(--diagram-ink)';
const BLUE = 'var(--diagram-blue)';
const ROSE = 'var(--diagram-rose)';
const EMERALD = 'var(--diagram-emerald)';

interface OclLine {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  stroke: string;
  strokeWidth: number;
}

interface OclPolygon {
  points: string;
  fill: string;
  stroke: string;
  strokeWidth: number;
}

interface OclText {
  x: number;
  y: number;
  fill: string;
  fontSize: number;
  fontWeight: string;
  content: string;
}

interface ParsedOclSvg {
  viewBox: string;
  width: number;
  height: number;
  lines: OclLine[];
  polygons: OclPolygon[];
  texts: OclText[];
}

const OCL_CACHE = new Map<string, ParsedOclSvg>();

function normalizeOclColor(raw: string): string {
  const c = raw.trim();
  if (c === 'rgb(0,0,0)') return INK;
  if (c === 'rgb(255,13,13)') return ROSE;
  if (c === 'rgb(48,80,248)') return BLUE;
  if (c === 'rgb(160,0,0)') return INK;
  if (c === 'rgb(128,40,40)' || c === 'rgb(166,41,41)') return 'var(--diagram-rose)';
  if (c === 'rgb(223,186,149)') return 'var(--diagram-ink-soft)';
  if (c === 'rgb(179,182,187)') return EMERALD;
  if (c === 'rgb(31,240,31)') return 'var(--diagram-emerald)';
  return c || INK;
}

function getAttr(tag: string, attr: string): string {
  const m = tag.match(new RegExp(`${attr}="([^"]*)"`));
  return m ? m[1] : '';
}

interface AtomReplacement {
  atomicNo: number;
  label: string;
  color?: string;
  newAtomicNo?: number;
  clearMass?: boolean;
}

function buildOclSvg(
  smiles: string,
  replaceChlorineWith?: string,
  replaceColor?: string,
  atomReplacements?: AtomReplacement[],
  labelColors?: Record<string, string>,
): ParsedOclSvg {
  const repKey = atomReplacements
    ? atomReplacements.map((r) => `${r.atomicNo}:${r.label}:${r.color ?? ''}:${r.newAtomicNo ?? ''}`).join('|')
    : '';
  const lcKey = labelColors
    ? Object.entries(labelColors)
        .map(([k, v]) => `${k}=${v}`)
        .join('|')
    : '';
  const cacheKey = `${smiles}::${replaceChlorineWith ?? ''}::${replaceColor ?? ''}::${repKey}::${lcKey}`;
  const cached = OCL_CACHE.get(cacheKey);
  if (cached) return cached;

  const mol = Molecule.fromSmiles(smiles);
  const customColorMap: Record<string, string> = { ...(labelColors ?? {}) };

  if (replaceChlorineWith) {
    for (let a = 0; a < mol.getAllAtoms(); a += 1) {
      if (mol.getAtomicNo(a) === 17) {
        mol.setAtomicNo(a, 6);
        mol.setAtomCustomLabel(a, replaceChlorineWith);
      }
    }
    if (replaceColor) customColorMap[replaceChlorineWith] = replaceColor;
  }

  if (atomReplacements && atomReplacements.length > 0) {
    for (let a = 0; a < mol.getAllAtoms(); a += 1) {
      const z = mol.getAtomicNo(a);
      const rep = atomReplacements.find((r) => r.atomicNo === z);
      if (!rep) continue;
      if (rep.clearMass) mol.setAtomMass(a, 0);
      if (rep.newAtomicNo !== undefined) mol.setAtomicNo(a, rep.newAtomicNo);
      mol.setAtomCustomLabel(a, rep.label);
      if (rep.color) customColorMap[rep.label] = rep.color;
    }
  }

  const rawSvg = mol.toSVG(460, 280, 'ocl', {
    autoCrop: true,
    autoCropMargin: 12,
    suppressChiralText: true,
    suppressCIPParity: true,
    suppressESR: true,
    noStereoProblem: true,
    noColorOnESRAndCIP: true,
    noImplicitAtomLabelColors: false,
    strokeWidth: 1.55,
    fontWeight: '600',
  });

  const vbMatch = rawSvg.match(/viewBox="([^"]+)"/);
  const viewBox = vbMatch ? vbMatch[1] : '0 0 120 80';
  const vbParts = viewBox.split(/\s+/).map(Number);
  const width = vbParts[2] || 120;
  const height = vbParts[3] || 80;

  const lines: OclLine[] = [];
  for (const m of rawSvg.matchAll(/<line\b([^>]*)\/>/g)) {
    const tag = m[1];
    if (tag.includes('class="event"') || tag.includes('opacity="0"')) continue;
    lines.push({
      x1: Number(getAttr(tag, 'x1')),
      y1: Number(getAttr(tag, 'y1')),
      x2: Number(getAttr(tag, 'x2')),
      y2: Number(getAttr(tag, 'y2')),
      stroke: normalizeOclColor(getAttr(tag, 'stroke')),
      strokeWidth: Number(getAttr(tag, 'stroke-width')) || 1.55,
    });
  }

  const polygons: OclPolygon[] = [];
  for (const m of rawSvg.matchAll(/<polygon\b([^>]*)\/>/g)) {
    const tag = m[1];
    polygons.push({
      points: getAttr(tag, 'points'),
      fill: normalizeOclColor(getAttr(tag, 'fill')),
      stroke: normalizeOclColor(getAttr(tag, 'stroke')),
      strokeWidth: Number(getAttr(tag, 'stroke-width')) || 1.55,
    });
  }

  const texts: OclText[] = [];
  for (const m of rawSvg.matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
    const tag = m[1];
    const content = m[2].trim();
    if (!content) continue;
    const overrideColor = customColorMap[content];
    texts.push({
      x: Number(getAttr(tag, 'x')),
      y: Number(getAttr(tag, 'y')),
      fill: overrideColor ?? normalizeOclColor(getAttr(tag, 'fill')),
      fontSize: Number(getAttr(tag, 'font-size')) || 14,
      fontWeight: overrideColor ? '700' : getAttr(tag, 'font-weight') || '600',
      content,
    });
  }

  const parsed: ParsedOclSvg = { viewBox, width, height, lines, polygons, texts };
  OCL_CACHE.set(cacheKey, parsed);
  return parsed;
}

const OclMolecule = memo(function OclMolecule({
  smiles,
  scale = 0.84,
  replaceChlorineWith,
  replaceColor,
  atomReplacements,
  labelColors,
  label,
  sub,
}: {
  smiles: string;
  scale?: number;
  replaceChlorineWith?: string;
  replaceColor?: string;
  atomReplacements?: AtomReplacement[];
  labelColors?: Record<string, string>;
  label?: string;
  sub?: string;
}) {
  const parsed = buildOclSvg(smiles, replaceChlorineWith, replaceColor, atomReplacements, labelColors);
  const w = Math.round(parsed.width * scale);
  const h = Math.round(parsed.height * scale);

  return (
    <div className="inline-flex max-w-full flex-col items-center justify-center">
      <svg
        viewBox={parsed.viewBox}
        width={w}
        height={h}
        className="max-w-full h-auto overflow-visible select-none"
        role="img"
        aria-label={label || 'Chemical structure'}
      >
        {parsed.lines.map((l, idx) => (
          <line
            key={`l-${idx}`}
            x1={l.x1}
            y1={l.y1}
            x2={l.x2}
            y2={l.y2}
            stroke={l.stroke}
            strokeWidth={l.strokeWidth}
            strokeLinecap="round"
          />
        ))}
        {parsed.polygons.map((p, idx) => (
          <polygon
            key={`p-${idx}`}
            points={p.points}
            fill={p.fill}
            stroke={p.stroke}
            strokeWidth={p.strokeWidth}
            strokeLinejoin="round"
          />
        ))}
        {parsed.texts.map((t, idx) => (
          <text
            key={`t-${idx}`}
            x={t.x}
            y={t.y}
            fill={t.fill}
            fontSize={t.fontSize}
            fontWeight={t.fontWeight}
            fontFamily='"CMU Serif", "KaTeX_Main", Georgia, serif'
          >
            {t.content}
          </text>
        ))}
      </svg>
      {(label || sub) && (
        <div className="mt-1 text-center leading-tight">
          {label && (
            <div className="text-[11.5px] font-semibold text-slate-900 dark:text-slate-100">
              <KatexInline tex={label} />
            </div>
          )}
          {sub && (
            <div className="mt-0.5 text-[10.5px] text-slate-500 dark:text-slate-400">
              <KatexInline tex={sub} />
            </div>
          )}
        </div>
      )}
    </div>
  );
});

function UnknownProduct({
  label,
  sub,
}: {
  label: string;
  sub?: string;
}) {
  return (
    <div className="inline-flex flex-col items-center justify-center shrink-0">
      <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-dashed border-blue-400 dark:border-blue-500 bg-blue-50/50 dark:bg-blue-950/40 text-sm font-bold text-blue-700 dark:text-blue-400">
        {label}
      </div>
      {sub && (
        <span className="mt-1 text-[10.5px] text-slate-500 dark:text-slate-400">
          <KatexInline tex={sub} />
        </span>
      )}
    </div>
  );
}

function ReactionArrowBlock({
  above = [],
  below = [],
  minWidthClass = 'min-w-[68px]',
}: {
  above?: string[];
  below?: string[];
  minWidthClass?: string;
}) {
  return (
    <div className={`inline-flex max-w-full flex-col items-center justify-center px-1.5 ${minWidthClass}`}>
      {above.length > 0 && (
        <div className="mb-1 flex flex-col items-center gap-0.5 text-center text-[11px] leading-tight text-slate-700 dark:text-slate-300">
          {above.map((tex, idx) => (
            <span key={idx} className="max-w-full">
              <KatexInline tex={tex} className={tex.length > 18 ? 'katex-wrap' : ''} />
            </span>
          ))}
        </div>
      )}
      <svg
        viewBox="0 0 88 12"
        className="h-3 w-full min-w-[64px] max-w-[160px]"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <line x1="2" y1="6" x2="80" y2="6" stroke={INK} strokeWidth="1.45" />
        <polygon points="86,6 77,2.2 79,6 77,9.8" fill={INK} />
      </svg>
      {below.length > 0 && (
        <div className="mt-1 flex flex-col items-center gap-0.5 text-center text-[11px] leading-tight text-slate-600 dark:text-slate-400">
          {below.map((tex, idx) => (
            <span key={idx} className="max-w-full">
              <KatexInline tex={tex} className={tex.length > 18 ? 'katex-wrap' : ''} />
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

function PlusOperator() {
  return (
    <span className="px-1 text-base font-medium text-slate-500 dark:text-slate-400 select-none" aria-hidden="true">
      +
    </span>
  );
}

function MoleculeCard({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`flex flex-col items-center justify-center px-2 py-1.5 ${className}`}
    >
      {children}
    </div>
  );
}

// ============================================================================
// CURATED ORGANIC CHEMISTRY DIAGRAMS
// ============================================================================

function Ps007ElectrocyclicScheme() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2 py-2">
      <OclMolecule
        smiles={String.raw`C/C=C/C=C\C=C\C`}
        scale={0.88}
        label={String.raw`\text{Starting }(2\mathrm{E},4\mathrm{Z},6\mathrm{E})\text{-triene}`}
      />
      <ReactionArrowBlock
        above={[String.raw`\Delta,\;130^\circ\mathrm{C}`]}
        below={[String.raw`6\pi\text{-electrocycl.}`]}
      />
      <UnknownProduct label="A" />
      <ReactionArrowBlock
        above={[String.raw`h\nu,\;254\;\mathrm{nm}`]}
        below={[String.raw`\text{ring opening}`]}
      />
      <UnknownProduct label="B" />
      <ReactionArrowBlock
        above={[String.raw`\Delta`]}
        below={[String.raw`\text{ring closure}`]}
      />
      <UnknownProduct label="C" />
    </div>
  );
}

function Ps007ElectrocyclicSolution() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2.5 py-2">
      <MoleculeCard>
        <OclMolecule
          smiles="C[C@H]1C=CC=C[C@H]1C"
          scale={0.86}
          label={String.raw`\mathbf{A}\;\;(\mathrm{cis},\;\mathrm{meso})`}
          sub={String.raw`\text{thermal disrotatory}`}
        />
      </MoleculeCard>
      <ReactionArrowBlock
        above={[String.raw`h\nu,\;254\;\mathrm{nm}`]}
        below={[String.raw`\text{conrotatory}`]}
      />
      <MoleculeCard>
        <OclMolecule
          smiles={String.raw`C/C=C/C=C\C=C/C`}
          scale={0.86}
          label={String.raw`\mathbf{B}\;\;(2\mathrm{E},4\mathrm{Z},6\mathrm{Z})`}
        />
      </MoleculeCard>
      <ReactionArrowBlock
        above={[String.raw`\Delta`]}
        below={[String.raw`\text{disrotatory}`]}
      />
      <MoleculeCard>
        <OclMolecule
          smiles="C[C@H]1C=CC=C[C@@H]1C"
          scale={0.86}
          label={String.raw`\mathbf{C}\;\;(\mathrm{trans},\;\text{racemic})`}
          sub={String.raw`(5\mathrm{R},6\mathrm{R}) / (5\mathrm{S},6\mathrm{S})`}
        />
      </MoleculeCard>
    </div>
  );
}

function Ps007SigmatropicScheme() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 py-2">
      <OclMolecule
        smiles="ClC1C=CC=C1"
        replaceChlorineWith="D"
        scale={0.9}
        label={String.raw`\text{5-Deuteriocyclopentadiene}`}
      />
      <ReactionArrowBlock
        above={[String.raw`[1,5]\text{-D shift}`]}
        below={[String.raw`\Delta,\;\text{suprafacial}`]}
      />
      <OclMolecule
        smiles="ClC1=CC=CC1"
        replaceChlorineWith="D"
        scale={0.9}
        label={String.raw`\text{1-Deuteriocyclopentadiene}`}
      />
    </div>
  );
}

function Ps009CascadeScheme() {
  return (
    <div className="flex flex-col gap-4 py-2">
      {/* Row 1 */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        <OclMolecule
          smiles="CCC(=O)N1[C@@H](Cc2ccccc2)COC1=O"
          scale={0.8}
          label={String.raw`\mathbf{1}`}
        />
        <PlusOperator />
        <OclMolecule
          smiles="O=C/C=C/c1ccccc1"
          scale={0.8}
          label={String.raw`\text{Aldehyde}`}
        />
        <ReactionArrowBlock
          above={[String.raw`\mathrm{Bu_2BOTf},\;\mathrm{iPr_2NEt}`, String.raw`-78^\circ\mathrm{C}`]}
          below={[String.raw`\mathrm{dr} > 98:2`]}
        />
        <UnknownProduct label="2" />
        <ReactionArrowBlock
          above={[String.raw`\ce{LiBH4}`]}
          below={[String.raw`\mathrm{THF}`]}
        />
        <UnknownProduct label="3" />
      </div>

      {/* Row 2 */}
      <div className="flex flex-wrap items-center justify-center gap-2 border-t border-slate-100 dark:border-slate-800 pt-3">
        <UnknownProduct label="3" />
        <ReactionArrowBlock
          above={[
            String.raw`1.\;\mathrm{TBSCl},\;\text{imidazole}`,
            String.raw`2.\;\mathrm{EtCOCl},\;\mathrm{Et_3N}`,
          ]}
          below={[String.raw`\text{selective protection}`]}
        />
        <UnknownProduct label="4" />
        <ReactionArrowBlock
          above={[
            String.raw`1.\;\mathrm{LDA},\;\mathrm{THF};\;\mathrm{TMSCl}`,
            String.raw`2.\;25^\circ\mathrm{C},\;\text{then }\ce{H3O^+}`,
          ]}
          below={[String.raw`\text{Ireland–Claisen }[3,3]`]}
        />
        <UnknownProduct label="5" />
      </div>
    </div>
  );
}

function Ps009CascadeSolution() {
  return (
    <div className="grid grid-cols-1 gap-3 py-1.5 md:grid-cols-2">
      <MoleculeCard>
        <OclMolecule
          smiles="C[C@@H]([C@H](O)/C=C/c1ccccc1)C(=O)N1[C@@H](Cc2ccccc2)COC1=O"
          scale={0.78}
          label={String.raw`\mathbf{2}\;\;\text{Evans syn-}(2\mathrm{S},3\mathrm{R})`}
          sub={String.raw`\text{auxiliary }(4\mathrm{S})`}
        />
      </MoleculeCard>
      <MoleculeCard>
        <OclMolecule
          smiles="C[C@H](CO)[C@H](O)/C=C/c1ccccc1"
          scale={0.82}
          label={String.raw`\mathbf{3}\;\;\text{Diol }(2\mathrm{R},3\mathrm{R})`}
        />
      </MoleculeCard>
      <MoleculeCard>
        <OclMolecule
          smiles="CCC(=O)O[C@H](/C=C/c1ccccc1)[C@H](C)CO[Si](C)(C)C(C)(C)C"
          scale={0.76}
          label={String.raw`\mathbf{4}\;\;\text{Allylic Propionate }(2\mathrm{R},3\mathrm{R})`}
        />
      </MoleculeCard>
      <MoleculeCard>
        <OclMolecule
          smiles="C[C@H](C(=O)O)[C@H](c1ccccc1)/C=C/[C@H](C)CO[Si](C)(C)C(C)(C)C"
          scale={0.76}
          label={String.raw`\mathbf{5}\;\;(4\mathrm{E})\text{-Acid syn-}(2\mathrm{S},3\mathrm{R}),\;(6\mathrm{S})`}
        />
      </MoleculeCard>
    </div>
  );
}

function Ps009LactoneDiagram() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-6 py-2">
      <MoleculeCard>
        <OclMolecule
          smiles="O=C1OCCC[C@](Cl)(/C=C/c2ccccc2)[C@@](Br)1C"
          atomReplacements={[
            { atomicNo: 17, label: 'H3', color: EMERALD, newAtomicNo: 1 },
            { atomicNo: 35, label: 'H2', color: BLUE, newAtomicNo: 1 },
          ]}
          scale={0.86}
          label={String.raw`\mathrm{syn}\text{-}(3\mathrm{S},4\mathrm{R})\text{-}\delta\text{-Lactone}`}
          sub={String.raw`\textcolor{#3b82f6}{\mathrm{H2}}\;\text{(blue)},\;\;\textcolor{#10b981}{\mathrm{H3}}\;\text{(green)}`}
        />
      </MoleculeCard>

      <div className="rounded-md border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-xs text-slate-700 dark:text-slate-300">
        <div className="font-semibold text-blue-700 dark:text-blue-400">
          <KatexInline tex={String.raw`\mathrm{syn}\;(\text{eq–ax})`} />
        </div>
        <div className="mt-1">
          <KatexInline tex={String.raw`\phi_{\mathrm{H2-H3}} \approx 58^\circ`} />
        </div>
        <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
          <KatexInline tex={String.raw`^3J_{\mathrm{calc}} = 2.83\;\mathrm{Hz}`} />
        </div>
      </div>
    </div>
  );
}

function Ps022SharplessScheme() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2.5 py-2">
      <OclMolecule smiles="OC/C=C/c1ccccc1" scale={0.85} label={String.raw`\mathbf{1}`} />
      <ReactionArrowBlock
        above={[
          String.raw`\ce{Ti(OiPr)4},\;t\text{-BuOOH}`,
          String.raw`\mathrm{L}\text{-}(+)\text{-DET},\;4\;\text{\AA MS}`,
        ]}
        below={[String.raw`\ce{CH2Cl2},\;-20^\circ\mathrm{C}\;(95\%\;\mathrm{ee})`]}
      />
      <UnknownProduct label="2" />
      <div className="flex flex-col gap-3 max-w-full">
        <div className="flex flex-wrap items-center justify-center gap-2">
          <ReactionArrowBlock
            above={[String.raw`\mathrm{Red\text{-}Al}`]}
            below={[String.raw`\mathrm{THF}`]}
          />
          <UnknownProduct label="3" sub={String.raw`\text{1,3-diol}`} />
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2">
          <ReactionArrowBlock above={[String.raw`\ce{Ti(OiPr)4},\;\mathrm{PhSH}`]} />
          <UnknownProduct label="4" sub={String.raw`\text{2,3-diol thioether}`} />
        </div>
      </div>
    </div>
  );
}

function Ps022SharplessSolution() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2.5 py-2">
      <MoleculeCard>
        <OclMolecule
          smiles="OC/C=C/c1ccccc1"
          scale={0.85}
          label={String.raw`\mathbf{1}`}
        />
      </MoleculeCard>

      <ReactionArrowBlock
        above={[
          String.raw`\ce{Ti(OiPr)4},\;t\text{-BuOOH}`,
          String.raw`\mathrm{L}\text{-}(+)\text{-DET},\;4\;\text{\AA MS}`,
        ]}
        below={[String.raw`\alpha\text{-face (back) delivery}`]}
        minWidthClass="min-w-[100px]"
      />

      <MoleculeCard>
        <OclMolecule
          smiles="OC[C@@H]1O[C@H]1c1ccccc1"
          scale={0.86}
          label={String.raw`\mathbf{2}\;\;(2\mathrm{S},3\mathrm{S})`}
        />
      </MoleculeCard>

      <ReactionArrowBlock
        above={[String.raw`\mathrm{Red\text{-}Al}`]}
        below={[String.raw`\mathrm{C2}\text{ hydride}`]}
        minWidthClass="min-w-[78px]"
      />

      <MoleculeCard>
        <OclMolecule
          smiles="OCC[C@@H](O)c1ccccc1"
          scale={0.86}
          label={String.raw`\mathbf{3}\;\;(3\mathrm{R})\text{-1,3-Diol}`}
        />
      </MoleculeCard>
    </div>
  );
}

function Ps022FelkinScheme() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 py-2">
      <OclMolecule
        smiles="C[C@@H](OCc1ccccc1)C=O"
        scale={0.86}
        label={String.raw`\mathbf{5}\;\;(2\mathrm{R})\text{-Aldehyde}`}
      />
      <div className="flex flex-col gap-3 max-w-full">
        <div className="flex flex-wrap items-center justify-center gap-2">
          <ReactionArrowBlock
            above={[String.raw`\mathrm{MeMgBr},\;\mathrm{THF}`]}
            below={[String.raw`\text{non-chelating}`]}
          />
          <UnknownProduct label="6a" sub={String.raw`\text{anti}`} />
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2">
          <ReactionArrowBlock
            above={[String.raw`\ce{Me2Zn},\;\ce{TiCl4}`]}
            below={[String.raw`\ce{CH2Cl2}\;(\text{chelating})`]}
          />
          <UnknownProduct label="6b" sub={String.raw`\text{syn}`} />
        </div>
      </div>
    </div>
  );
}

function Ps022FelkinSolution() {
  return (
    <div className="flex flex-col gap-3 py-1.5">
      {/* Row 1: Felkin-Anh pathway */}
      <div className="flex flex-wrap items-center justify-center gap-2.5 px-2 py-1.5">
        <OclMolecule
          smiles="C[C@@H](OCc1ccccc1)C=O"
          scale={0.84}
          label={String.raw`\mathbf{5}\;\;(2\mathrm{R})\text{-Aldehyde}`}
          sub={String.raw`\mathrm{OBn}\perp\ce{C=O}\;(\text{Felkin–Anh})`}
        />

        <ReactionArrowBlock
          above={[String.raw`\mathrm{MeMgBr},\;\mathrm{THF}`]}
          below={[String.raw`\text{anti attack opposite }\mathrm{OBn}`]}
          minWidthClass="min-w-[116px]"
        />

        <OclMolecule
          smiles="C[C@H](O)[C@@H](C)OCc1ccccc1"
          scale={0.84}
          label={String.raw`\mathbf{6a}\;\;\mathrm{anti}\text{-}(2\mathrm{S},3\mathrm{R})`}
        />
      </div>

      {/* Row 2: Cram-Chelate pathway */}
      <div className="flex flex-wrap items-center justify-center gap-2.5 border-t border-slate-100 dark:border-slate-800 px-2 pt-3 pb-1.5">
        <OclMolecule
          smiles="C[C@@H](OCc1ccccc1)C=O"
          scale={0.82}
          label={String.raw`\mathbf{5}\;\;(2\mathrm{R})`}
        />

        <ReactionArrowBlock
          above={[String.raw`\ce{TiCl4}`]}
          below={[String.raw`\ce{CH2Cl2}`]}
          minWidthClass="min-w-[68px]"
        />

        <OclMolecule
          smiles="C[C@H]1[O](Cc2ccccc2)[Ti](Cl)(Cl)(Cl)(Cl)O=C1"
          scale={0.84}
          label={String.raw`\text{Cram–Chelate Intermediate}`}
          sub={String.raw`\mathrm{Me}\;\text{shields top face}`}
        />

        <ReactionArrowBlock
          above={[String.raw`\ce{Me2Zn}`]}
          below={[String.raw`\text{syn attack anti to }\mathrm{Me}`]}
          minWidthClass="min-w-[106px]"
        />

        <OclMolecule
          smiles="C[C@@H](O)[C@@H](C)OCc1ccccc1"
          scale={0.84}
          label={String.raw`\mathbf{6b}\;\;\mathrm{syn}\text{-}(2\mathrm{R},3\mathrm{R})`}
        />
      </div>
    </div>
  );
}

function DelocalizedAromaticRing({
  sides,
  charge,
  label,
  scale = 0.88,
}: {
  sides: number;
  charge: string;
  label: string;
  scale?: number;
}) {
  const bondLen = 24;
  const radius = bondLen / (2 * Math.sin(Math.PI / sides));
  const innerRadius = radius * Math.cos(Math.PI / sides) * 0.67;
  const pad = 12;
  const boxSize = Math.ceil((radius + pad) * 2);
  const cx = boxSize / 2;
  const cy = boxSize / 2;
  const points = Array.from({ length: sides }, (_, i) => {
    const angle = -Math.PI / 2 + (2 * Math.PI * i) / sides;
    const x = (cx + radius * Math.cos(angle)).toFixed(2);
    const y = (cy + radius * Math.sin(angle)).toFixed(2);
    return `${x},${y}`;
  }).join(' ');

  return (
    <div className="inline-flex max-w-full flex-col items-center justify-center">
      <svg
        viewBox={`0 0 ${boxSize} ${boxSize}`}
        width={Math.round(boxSize * scale)}
        height={Math.round(boxSize * scale)}
        className="max-w-full h-auto select-none"
        role="img"
        aria-label={label}
      >
        <polygon
          points={points}
          fill="none"
          stroke={INK}
          strokeWidth={1.55}
          strokeLinejoin="round"
        />
        <circle
          cx={cx}
          cy={cy}
          r={innerRadius}
          fill="none"
          stroke={INK}
          strokeWidth={1.25}
          strokeDasharray="3.2 2.4"
        />
        <text
          x={cx}
          y={cy + 4}
          textAnchor="middle"
          fontSize="12"
          fontWeight="700"
          fill={BLUE}
          fontFamily='"CMU Serif", "KaTeX_Main", Georgia, serif'
        >
          {charge}
        </text>
      </svg>
      <div className="mt-1 text-center leading-tight">
        <div className="text-[11.5px] font-semibold text-slate-900 dark:text-slate-100">
          <KatexInline tex={label} />
        </div>
      </div>
    </div>
  );
}

function Ps023PolyenesDiagram() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 py-1.5">
      <MoleculeCard>
        <OclMolecule smiles="C1=CC=C1" scale={0.92} label={String.raw`\ce{C4H4}\;(4\pi)`} />
      </MoleculeCard>
      <MoleculeCard>
        <DelocalizedAromaticRing sides={7} charge="+" label={String.raw`\ce{C7H7^+}\;(6\pi)`} />
      </MoleculeCard>
      <MoleculeCard>
        <DelocalizedAromaticRing sides={8} charge="2−" label={String.raw`\ce{C8H8^{2-}}\;(10\pi)`} />
      </MoleculeCard>
      <MoleculeCard>
        <OclMolecule smiles="C=CC=C" scale={0.92} label={String.raw`1,3\text{-Butadiene}`} />
      </MoleculeCard>
    </div>
  );
}

function Ps026AcroleinDiagram() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 py-2">
      <OclMolecule
        smiles="C=CC=O"
        scale={0.92}
        label={String.raw`\text{Acrolein}`}
        sub={String.raw`q_{\mathrm{C1}}=+0.26,\;\;f_{\mathrm{C\beta}}^+=0.28`}
      />
      <div className="flex flex-col gap-3 max-w-full">
        <div className="flex flex-wrap items-center justify-center gap-2">
          <ReactionArrowBlock
            above={[String.raw`\mathrm{MeLi}\;(\text{hard})`]}
            below={[String.raw`1,2\text{-addition}`]}
          />
          <OclMolecule smiles="C=CC(C)O" scale={0.85} />
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2">
          <ReactionArrowBlock
            above={[String.raw`\mathrm{Me_2CuLi},\;\ce{H3O^+}`]}
            below={[String.raw`1,4\text{-conjugate}`]}
          />
          <OclMolecule smiles="CCCC=O" scale={0.85} />
        </div>
      </div>
    </div>
  );
}

function Ps027EsterCleavageScheme() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 py-2">
      <OclMolecule
        smiles="CC(C)(C)C(=O)Oc1ccccc1"
        scale={0.86}
        label={String.raw`\text{Aryl Pivalate}`}
      />
      <div className="flex flex-col gap-3 max-w-full">
        <div className="flex flex-wrap items-center justify-center gap-2">
          <ReactionArrowBlock
            above={[String.raw`\ce{Ni(0)(dcype)}`]}
            below={[String.raw`\eta^2\text{-arene pathway}`]}
          />
          <div className="rounded-md border border-blue-200 dark:border-blue-800 bg-blue-50/50 dark:bg-blue-950/40 px-2.5 py-1.5 text-xs font-medium text-blue-800 dark:text-blue-300">
            <KatexInline tex={String.raw`\ce{C_{aryl}-O}\;\text{cleavage}\;(61.9 : 1)`} />
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2">
          <ReactionArrowBlock
            above={[String.raw`\ce{Ni(0)(SIPr)}`]}
            below={[String.raw`\text{acyl attack}`]}
          />
          <div className="rounded-md border border-rose-200 dark:border-rose-800 bg-rose-50/50 dark:bg-rose-950/40 px-2.5 py-1.5 text-xs font-medium text-rose-800 dark:text-rose-300">
            <KatexInline tex={String.raw`\ce{C_{acyl}-O}\;\text{cleavage}\;(25{,}700 : 1)`} />
          </div>
        </div>
      </div>
    </div>
  );
}

function Ps027NaphthylEta2Diagram() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4 py-2">
      <MoleculeCard>
        <OclMolecule
          smiles="CC(C)(C)C(=O)Oc1ccc2ccccc2c1"
          scale={0.82}
          label={String.raw`\text{Naphthyl Pivalate}`}
          sub={String.raw`\eta^2\text{-}\ce{Ni(dcype)}\;\text{retains Clar sextet}`}
        />
      </MoleculeCard>
      <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">vs.</span>
      <MoleculeCard>
        <OclMolecule
          smiles="CC(C)(C)C(=O)Oc1ccccc1"
          scale={0.82}
          label={String.raw`\text{Phenyl Pivalate}`}
          sub={String.raw`10^3\times\;\text{slower (full sextet loss)}`}
        />
      </MoleculeCard>
    </div>
  );
}

function Ps028HammettScheme() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 py-2">
      <OclMolecule
        smiles="BrCc1ccc(Cl)cc1"
        replaceChlorineWith="X"
        replaceColor={BLUE}
        scale={0.86}
        label={String.raw`\text{Substituted Benzyl Bromide}`}
      />
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <ReactionArrowBlock
            above={[String.raw`\mathrm{S_N1}\;(k_1)`]}
            below={[String.raw`\rho_1^+ = -4.20`]}
          />
          <OclMolecule
            smiles="[2H][C+]([2H])c1ccc(Cl)cc1"
            atomReplacements={[
              { atomicNo: 17, label: 'X', color: BLUE, newAtomicNo: 6 },
              { atomicNo: 1, label: 'H', clearMass: true },
            ]}
            labelColors={{ '+': ROSE }}
            scale={0.84}
          />
          <ReactionArrowBlock
            above={[String.raw`\ce{EtOH/H2O}`]}
            below={[String.raw`\text{fast trapping}`]}
            minWidthClass="min-w-[78px]"
          />
          <span className="rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-2.5 py-1 text-xs text-slate-700 dark:text-slate-300">
            <KatexInline tex={String.raw`\text{ether / alcohol}`} />
          </span>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2">
          <ReactionArrowBlock
            above={[String.raw`\mathrm{S_N2}\;(k_2),\;\mathrm{EtOH}`]}
            below={[String.raw`\rho_2 = +0.65`]}
          />
          <span className="rounded-md border border-emerald-200 dark:border-emerald-800 bg-emerald-50/50 dark:bg-emerald-950/40 px-2.5 py-1 text-xs text-emerald-800 dark:text-emerald-300">
            <KatexInline tex={String.raw`\text{Concerted }\mathrm{S_N2}\;\text{displacement}`} />
          </span>
        </div>
      </div>
    </div>
  );
}

function Ps031MobiusTopologyDiagram() {
  const ringNodes = (n: number, cx: number, cy: number, r: number, mobius: boolean) =>
    Array.from({ length: n }, (_, k) => {
      const ang = -Math.PI / 2 + (2 * Math.PI * k) / n;
      const x = cx + r * Math.cos(ang);
      const y = cy + r * Math.sin(ang);
      const twist = mobius ? (Math.PI * k) / n : 0;
      const dx = Math.cos(ang) * 9;
      const dy = Math.sin(ang) * 9;
      const topColor = twist > Math.PI / 2 ? ROSE : BLUE;
      const botColor = twist > Math.PI / 2 ? BLUE : ROSE;
      return { k, x, y, dx, dy, topColor, botColor };
    });

  const huckelNodes = ringNodes(6, 72, 62, 34, false);
  const mobiusNodes = ringNodes(8, 72, 62, 36, true);

  return (
    <div className="grid grid-cols-1 gap-3 py-1.5 sm:grid-cols-2">
      {/* Hückel Cylinder */}
      <div className="flex flex-col items-center rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-3 py-2.5">
        <span className="text-[11px] font-semibold text-slate-900 dark:text-slate-100">
          <KatexInline tex={String.raw`\text{Hückel Ring }(0\text{ half-twists, }4n+2)`} />
        </span>
        <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
          <svg
            viewBox="0 0 144 124"
            width="132"
            height="114"
            className="max-w-full h-auto select-none"
            role="img"
            aria-label="Hückel ring in-phase p-orbital topology"
          >
            <circle cx="72" cy="62" r="34" fill="none" stroke="var(--diagram-muted)" strokeWidth="1.4" />
            {huckelNodes.map((n) => (
              <g key={n.k}>
                <circle
                  cx={n.x + n.dx}
                  cy={n.y + n.dy}
                  r="5.5"
                  fill={BLUE}
                  fillOpacity="0.18"
                  stroke={BLUE}
                  strokeWidth="1.2"
                />
                <circle
                  cx={n.x - n.dx}
                  cy={n.y - n.dy}
                  r="5.5"
                  fill={ROSE}
                  fillOpacity="0.18"
                  stroke={ROSE}
                  strokeWidth="1.2"
                />
                <circle cx={n.x} cy={n.y} r="2.2" fill={INK} />
              </g>
            ))}
          </svg>
          <div className="flex flex-col items-center">
            <svg
              viewBox="0 0 88 92"
              width="84"
              height="88"
              className="max-w-full h-auto select-none"
              role="img"
              aria-label="Hückel Frost circle vertex-down"
            >
              <circle
                cx="44"
                cy="48"
                r="32"
                fill="none"
                stroke="var(--diagram-border)"
                strokeWidth="1.2"
                strokeDasharray="3 2.5"
              />
              <line
                x1="8"
                y1="48"
                x2="80"
                y2="48"
                stroke="var(--diagram-muted)"
                strokeWidth="1"
                strokeDasharray="2.5 2.5"
              />
              <polygon
                points="44,80 72,64 72,32 44,16 16,32 16,64"
                fill="none"
                stroke={BLUE}
                strokeWidth="1.4"
              />
              <circle cx="44" cy="80" r="3" fill={BLUE} />
              <circle cx="72" cy="64" r="2.6" fill={BLUE} />
              <circle cx="16" cy="64" r="2.6" fill={BLUE} />
            </svg>
            <span className="-mt-0.5 text-[10px] text-slate-600 dark:text-slate-400">
              <KatexInline tex={String.raw`4n + 2\;e^-\;\text{closed shell}`} />
            </span>
          </div>
        </div>
        <span className="mt-1.5 text-[10.5px] text-center text-slate-600 dark:text-slate-400">
          <KatexInline tex={String.raw`E_j = \alpha + 2\beta\cos\!\left(\dfrac{2\pi j}{N}\right)\;\;(\text{vertex down})`} className="katex-wrap" />
        </span>
      </div>

      {/* Möbius Strip */}
      <div className="flex flex-col items-center rounded-lg border border-emerald-200 dark:border-emerald-800 bg-emerald-50/25 dark:bg-emerald-950/25 px-3 py-2.5">
        <span className="text-[11px] font-semibold text-emerald-950 dark:text-emerald-200">
          <KatexInline tex={String.raw`\text{Möbius Ring }(1\text{ half-twist, }4n)`} />
        </span>
        <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
          <svg
            viewBox="0 0 144 124"
            width="132"
            height="114"
            className="max-w-full h-auto select-none"
            role="img"
            aria-label="Möbius ring antiperiodic p-orbital phase inversion"
          >
            <circle cx="72" cy="62" r="36" fill="none" stroke="var(--diagram-muted)" strokeWidth="1.4" />
            <line
              x1="72"
              y1="18"
              x2="72"
              y2="37"
              stroke={EMERALD}
              strokeWidth="1.6"
              strokeDasharray="2.5 2"
            />
            {mobiusNodes.map((n) => (
              <g key={n.k}>
                <circle
                  cx={n.x + n.dx}
                  cy={n.y + n.dy}
                  r="4.8"
                  fill={n.topColor}
                  fillOpacity="0.18"
                  stroke={n.topColor}
                  strokeWidth="1.15"
                />
                <circle
                  cx={n.x - n.dx}
                  cy={n.y - n.dy}
                  r="4.8"
                  fill={n.botColor}
                  fillOpacity="0.18"
                  stroke={n.botColor}
                  strokeWidth="1.15"
                />
                <circle cx={n.x} cy={n.y} r="2" fill={INK} />
              </g>
            ))}
          </svg>
          <div className="flex flex-col items-center">
            <svg
              viewBox="0 0 88 92"
              width="84"
              height="88"
              className="max-w-full h-auto select-none"
              role="img"
              aria-label="Möbius Frost circle edge-down"
            >
              <circle
                cx="44"
                cy="48"
                r="32"
                fill="none"
                stroke="var(--diagram-border)"
                strokeWidth="1.2"
                strokeDasharray="3 2.5"
              />
              <line
                x1="8"
                y1="48"
                x2="80"
                y2="48"
                stroke="var(--diagram-muted)"
                strokeWidth="1"
                strokeDasharray="2.5 2.5"
              />
              <polygon
                points="32,77.5 56,77.5 73.5,60 73.5,36 56,18.5 32,18.5 14.5,36 14.5,60"
                fill="none"
                stroke={EMERALD}
                strokeWidth="1.4"
              />
              <circle cx="32" cy="77.5" r="2.8" fill={EMERALD} />
              <circle cx="56" cy="77.5" r="2.8" fill={EMERALD} />
              <circle cx="14.5" cy="60" r="2.6" fill={EMERALD} />
              <circle cx="73.5" cy="60" r="2.6" fill={EMERALD} />
            </svg>
            <span className="-mt-0.5 text-[10px] text-emerald-700 dark:text-emerald-400">
              <KatexInline tex={String.raw`4n\;e^-\;\text{closed shell}`} />
            </span>
          </div>
        </div>
        <span className="mt-1.5 text-[10.5px] text-center text-slate-600 dark:text-slate-400">
          <KatexInline tex={String.raw`E_j = \alpha + 2\beta\cos\!\left(\dfrac{(2j+1)\pi}{N}\right)\;\;(\text{edge down})`} className="katex-wrap" />
        </span>
      </div>
    </div>
  );
}

function Ps054FavorskiiScheme() {
  return (
    <div className="flex flex-col gap-3 py-1.5">
      <div className="flex flex-wrap items-center justify-center gap-2.5 px-2 py-1">
        <OclMolecule
          smiles="O=C1C(Cl)CCCC1"
          scale={0.86}
          label={String.raw`\mathbf{1}\;\;(\ce{^{14}C}\text{-labeled at }\mathrm{C2\text{-}Cl})`}
        />
        <ReactionArrowBlock
          above={[String.raw`\ce{NaOMe}`]}
          below={[String.raw`\ce{MeOH},\;\Delta`]}
          minWidthClass="min-w-[84px]"
        />
        <OclMolecule
          smiles="COC(=O)C1CCCC1"
          scale={0.86}
          label={String.raw`\mathbf{A}\;\;(\text{locate }\ce{^{14}C}\text{ distribution})`}
        />
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2.5 border-t border-slate-100 dark:border-slate-800 px-2 pt-3 pb-1">
        <OclMolecule
          smiles="O=C1CCC2CCCCC2=C1"
          scale={0.84}
          label={String.raw`\mathbf{2}\;\;(\Delta^{1,9}\text{-2-octalone})`}
        />
        <ReactionArrowBlock
          above={[String.raw`\ce{NaBH4},\;\ce{CeCl3\cdot 7H2O}`]}
          below={[String.raw`\ce{MeOH},\;0^\circ\mathrm{C}`]}
          minWidthClass="min-w-[116px]"
        />
        <UnknownProduct label="B" sub={String.raw`\text{major product}`} />
      </div>
    </div>
  );
}

function Ps054BvBeckmannScheme() {
  return (
    <div className="flex flex-col gap-3 py-1.5">
      <div className="flex flex-wrap items-center justify-center gap-2.5 px-2 py-1">
        <OclMolecule
          smiles="CC(C)[C@@H]1CC[C@@H](C)CC1=O"
          scale={0.85}
          label={String.raw`(-)\text{-Menthone }\;(2S,5R)`}
        />
        <ReactionArrowBlock
          above={[String.raw`m\text{-CPBA}\;({}^{18}\mathrm{O}\text{-acyl})`]}
          below={[String.raw`\ce{NaHCO3},\;\ce{CH2Cl2}`]}
          minWidthClass="min-w-[110px]"
        />
        <OclMolecule
          smiles="CC(C)[C@@H]1CC[C@@H](C)CC(=O)O1"
          scale={0.85}
          label={String.raw`\mathbf{C}\;\;(4R,7S)\text{-Lactone}`}
        />
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2.5 border-t border-slate-100 dark:border-slate-800 px-2 pt-3 pb-1">
        <OclMolecule
          smiles="C/C(=N/O)c1ccccc1"
          scale={0.86}
          label={String.raw`(E)\text{-Acetophenone oxime}`}
        />
        <ReactionArrowBlock
          above={[String.raw`\ce{TsCl},\;\mathrm{Py}`]}
          below={[String.raw`\text{or }\ce{H2SO4}`]}
          minWidthClass="min-w-[88px]"
        />
        <OclMolecule
          smiles="CC(=O)Nc1ccccc1"
          scale={0.86}
          label={String.raw`\mathbf{D}\;\;(\text{Acetanilide})`}
        />
      </div>
    </div>
  );
}

function Ps055AnomericScheme() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 py-2">
      <OclMolecule
        smiles="OC[C@H]1O[C@H](OC)[C@H](O)[C@@H](O)[C@@H]1O"
        scale={0.84}
        label={String.raw`\text{Methyl }\alpha\text{-D-glucopyranoside}`}
        sub={String.raw`\text{axial }\ce{OCH3}\;(\text{anomeric } n_{\mathrm{O5}}\to\sigma^*_{\mathrm{C1\text{-}O}})`}
      />
      <ReactionArrowBlock
        above={[String.raw`\ce{HCl}/\ce{MeOH}`]}
        below={[String.raw`\Delta G^\circ_{\beta\to\alpha} = -1.80\;\mathrm{kJ\,mol^{-1}}`]}
        minWidthClass="min-w-[126px]"
      />
      <OclMolecule
        smiles="OC[C@H]1O[C@@H](OC)[C@H](O)[C@@H](O)[C@@H]1O"
        scale={0.84}
        label={String.raw`\text{Methyl }\beta\text{-D-glucopyranoside}`}
        sub={String.raw`\text{equatorial }\ce{OCH3}`}
      />
    </div>
  );
}

function Ps055CellobioseDiagram() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 py-2">
      <OclMolecule
        smiles="OC[C@H]1O[C@@H](O[C@H]2[C@H](O)[C@@H](O)[C@H](O)O[C@@H]2CO)[C@H](O)[C@@H](O)[C@@H]1O"
        scale={0.82}
        label={String.raw`\beta\text{-D-Cellobiose}\;\;[\beta\text{-D-Glc}p\text{-(}1\to 4\text{)-}\beta\text{-D-Glc}p]`}
      />
    </div>
  );
}

const DIAGRAM_REGISTRY: Record<
  string,
  { render: () => React.ReactNode; defaultCaption: string }
> = {
  'ps007-electrocyclic-scheme': {
    render: () => <Ps007ElectrocyclicScheme />,
    defaultCaption: 'Thermal and photochemical 6π-electrocyclic cascade.',
  },
  'ps007-electrocyclic-solution': {
    render: () => <Ps007ElectrocyclicSolution />,
    defaultCaption: 'Solved stereoisomers A, B, and C from Woodward–Hoffmann orbital-symmetry rules.',
  },
  'ps007-sigmatropic-scheme': {
    render: () => <Ps007SigmatropicScheme />,
    defaultCaption: 'Suprafacial [1,5]-sigmatropic hydrogen/deuterium shift in cyclopentadiene.',
  },
  'ps009-cascade-scheme': {
    render: () => <Ps009CascadeScheme />,
    defaultCaption: 'Asymmetric Evans aldol and Ireland–Claisen [3,3]-sigmatropic synthesis sequence.',
  },
  'ps009-cascade-solution': {
    render: () => <Ps009CascadeSolution />,
    defaultCaption: 'Solved structures and absolute (R)/(S) and (E)/(Z) configurations of intermediates 2–4 and acid 5.',
  },
  'ps009-lactone-diagram': {
    render: () => <Ps009LactoneDiagram />,
    defaultCaption: 'Structure of the syn-(3S,4R)-δ-lactone derivative with highlighted vicinal H2 (blue) and H3 (green) protons.',
  },
  'ps022-sharpless-scheme': {
    render: () => <Ps022SharplessScheme />,
    defaultCaption: 'Sharpless asymmetric epoxidation of 1 and divergent regioselective ring openings.',
  },
  'ps022-sharpless-solution': {
    render: () => <Ps022SharplessSolution />,
    defaultCaption: 'Sharpless mnemonic face selectivity, (2S,3S)-epoxide 2, and Red-Al opening to (3R)-diol 3.',
  },
  'ps022-felkin-scheme': {
    render: () => <Ps022FelkinScheme />,
    defaultCaption: 'Divergent nucleophilic methyl addition to chiral aldehyde 5 under non-chelating vs. chelating conditions.',
  },
  'ps022-felkin-solution': {
    render: () => <Ps022FelkinSolution />,
    defaultCaption: 'Felkin–Anh transition state yielding anti-(2S,3R)-6a vs. TiCl4 Cram-chelate yielding syn-(2R,3R)-6b.',
  },
  'ps023-polyenes-diagram': {
    render: () => <Ps023PolyenesDiagram />,
    defaultCaption: 'Conjugated cyclic polyenes and 1,3-butadiene analyzed by Hückel MO theory.',
  },
  'ps026-acrolein-diagram': {
    render: () => <Ps026AcroleinDiagram />,
    defaultCaption: 'Charge-controlled 1,2-addition vs. orbital-controlled 1,4-conjugate addition.',
  },
  'ps027-ester-cleavage-scheme': {
    render: () => <Ps027EsterCleavageScheme />,
    defaultCaption: 'Ligand-controlled C(aryl)–O vs. C(acyl)–O cleavage selectivity.',
  },
  'ps027-naphthyl-eta2-diagram': {
    render: () => <Ps027NaphthylEta2Diagram />,
    defaultCaption: 'Comparison of extended bicyclic vs. monocyclic aryl pivalate substrates.',
  },
  'ps028-hammett-scheme': {
    render: () => <Ps028HammettScheme />,
    defaultCaption: 'Parallel SN1 and SN2 solvolysis pathways in substituted benzyl bromides.',
  },
  'ps031-mobius-topology-diagram': {
    render: () => <Ps031MobiusTopologyDiagram />,
    defaultCaption:
      'Comparison of Hückel ($0$ half-twists, vertex-down Frost polygon) and Heilbronner Möbius ($1$ half-twist, edge-down Frost polygon) $\\pi$-systems.',
  },
  'ps054-favorskii-scheme': {
    render: () => <Ps054FavorskiiScheme />,
    defaultCaption:
      'Favorskii ring contraction of $2$-chlorocyclohexanone and Luche $1,2$-reduction of an $\\alpha,\\beta$-unsaturated ketone.',
  },
  'ps054-bv-beckmann-scheme': {
    render: () => <Ps054BvBeckmannScheme />,
    defaultCaption:
      'Retentive Baeyer–Villiger oxidation of $(-)$-menthone and antiperiplanar Beckmann rearrangement of $(E)$-acetophenone oxime.',
  },
  'ps055-anomeric-scheme': {
    render: () => <Ps055AnomericScheme />,
    defaultCaption:
      'Equilibrium between axial methyl $\\alpha$-D-glucopyranoside and equatorial methyl $\\beta$-D-glucopyranoside.',
  },
  'ps055-cellobiose-diagram': {
    render: () => <Ps055CellobioseDiagram />,
    defaultCaption:
      'Structure of reducing disaccharide $\\beta$-D-cellobiose confirmed by permethylation and periodate stoichiometry.',
  },
};

function renderCaptionWithLatex(text: string): React.ReactNode {
  const parts = text.split(/(\$[^$]+\$)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('$') && part.endsWith('$') && part.length > 2) {
      return <KatexInline key={idx} tex={part.slice(1, -1)} />;
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export const ChemDiagram = memo(function ChemDiagram({
  diagramId,
  caption,
}: {
  diagramId: string;
  caption?: string;
}) {
  const entry = DIAGRAM_REGISTRY[diagramId];
  if (!entry) {
    return (
      <div className="my-3 rounded-lg border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-xs text-slate-500 dark:text-slate-400">
        Chemical diagram <code className="font-mono">{diagramId}</code> not found.
      </div>
    );
  }

  const displayCaption = caption ?? entry.defaultCaption;

  return (
    <figure className="my-3 overflow-hidden rounded-lg border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 px-3.5 py-2.5 print:break-inside-avoid">
      <div className="w-full min-w-0">{entry.render()}</div>
      {displayCaption && (
        <figcaption className="mt-2 border-t border-slate-100 dark:border-slate-800 pt-1.5 text-center text-[11px] leading-snug text-slate-500 dark:text-slate-400">
          {renderCaptionWithLatex(displayCaption)}
        </figcaption>
      )}
    </figure>
  );
});
