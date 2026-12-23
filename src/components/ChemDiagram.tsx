import React, { memo, useEffect, useState } from 'react';
import { Maximize2, X, ZoomIn, ZoomOut } from 'lucide-react';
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

function Ps084RobinsonScheme() {
  return (
    <div className="flex flex-col gap-4 py-2">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <OclMolecule
          smiles="CC1C(=O)CCCC1=O"
          scale={0.84}
          label={String.raw`\mathbf{A}`}
          sub={String.raw`2\text{-methylcyclohexane-}1,3\text{-dione}`}
        />
        <PlusOperator />
        <OclMolecule
          smiles="CC(=O)C=C"
          scale={0.84}
          label={String.raw`\text{MVK}`}
          sub={String.raw`\text{methyl vinyl ketone}`}
        />
        <ReactionArrowBlock
          above={[String.raw`(1)\;\text{cat. base}`]}
          below={[String.raw`\text{Michael addition}`]}
          minWidthClass="min-w-[96px]"
        />
        <UnknownProduct label="B" sub={String.raw`\text{triketone}`} />
        <ReactionArrowBlock
          above={[String.raw`(2)\;\Delta,\;\text{base or acid}`]}
          below={[String.raw`\text{aldol }-\;\ce{H2O}`]}
          minWidthClass="min-w-[104px]"
        />
        <UnknownProduct label="C" sub={String.raw`\text{WMK}`} />
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2 border-t border-slate-100 dark:border-slate-800 pt-3">
        <UnknownProduct label="C" />
        <ReactionArrowBlock
          above={[String.raw`(3)\;\ce{HOCH2CH2OH}\;(1\;\text{equiv})`]}
          below={[String.raw`p\text{-TsOH},\;\text{Dean-Stark}`]}
          minWidthClass="min-w-[138px]"
        />
        <UnknownProduct label="D" sub={String.raw`\text{monoketal}`} />
        <ReactionArrowBlock
          above={[String.raw`(4)\;\ce{Li/NH3(l)},\;t\text{-BuOH}`]}
          below={[String.raw`\text{then }\ce{NH4Cl}`]}
          minWidthClass="min-w-[126px]"
        />
        <UnknownProduct label="E" sub={String.raw`\mathit{trans}\text{-decalone}`} />
      </div>
    </div>
  );
}

function Ps084RobinsonSolution() {
  return (
    <div className="grid grid-cols-1 gap-3 py-1.5 md:grid-cols-2">
      <MoleculeCard>
        <OclMolecule
          smiles="CC(=O)CCC1(C)C(=O)CCCC1=O"
          scale={0.82}
          label={String.raw`\mathbf{B}\;\;\text{Prochiral Triketone}`}
          sub={String.raw`2\text{-methyl-}2\text{-(}3\text{-oxobutyl)cyclohexane-}1,3\text{-dione}`}
        />
      </MoleculeCard>
      <MoleculeCard>
        <OclMolecule
          smiles="C[C@]12CCC(=O)C=C1CCCC2=O"
          scale={0.84}
          label={String.raw`\mathbf{C}\;\;\text{Wieland-Miescher Ketone}`}
          sub={String.raw`\text{conjugated C6 enone + saturated C1 ketone}`}
        />
      </MoleculeCard>
      <MoleculeCard>
        <OclMolecule
          smiles="C[C@]12CCC(=O)C=C1CCCC23OCCO3"
          scale={0.84}
          label={String.raw`\mathbf{D}\;\;\text{C1 Monoketal}`}
          sub={String.raw`\text{chemoselective protection of saturated C1}`}
        />
      </MoleculeCard>
      <MoleculeCard>
        <OclMolecule
          smiles="C[C@]12CCC(=O)C[C@@]([2H])1CCCC23OCCO3"
          atomReplacements={[{ atomicNo: 1, label: 'H', clearMass: true }]}
          scale={0.84}
          label={String.raw`\mathbf{E}\;\;\mathit{trans}\text{-Fused Decalone}`}
          sub={String.raw`\text{C8a-Me and C4a-H }\mathit{trans}\text{-diaxial}`}
        />
      </MoleculeCard>
    </div>
  );
}

function Ps085ElucidationSolution() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 py-2">
      <MoleculeCard>
        <OclMolecule
          smiles="CCOC(=O)c1ccc(Br)cc1"
          scale={0.86}
          label={String.raw`\mathbf{X}\;\;\text{Ethyl 4-bromobenzoate}`}
          sub={String.raw`\ce{C9H9BrO2}\;(\mathrm{IHD} = 5)`}
        />
      </MoleculeCard>
      <div className="flex flex-col gap-3 max-w-full">
        <div className="flex flex-wrap items-center justify-center gap-2">
          <ReactionArrowBlock
            above={[String.raw`(i)\;2.5\;\text{equiv }\ce{PhMgBr},\;\mathrm{THF}`]}
            below={[String.raw`\text{then }\ce{H3O+}`]}
            minWidthClass="min-w-[132px]"
          />
          <OclMolecule
            smiles="OC(c1ccccc1)(c1ccccc1)c1ccc(Br)cc1"
            scale={0.78}
            label={String.raw`\text{(4-Bromophenyl)diphenylmethanol}`}
          />
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2">
          <ReactionArrowBlock
            above={[String.raw`(ii)\;\ce{PhB(OH)2},\;\ce{Pd(PPh3)4}`]}
            below={[String.raw`\ce{K2CO3(aq)},\;\mathrm{THF},\;\Delta`]}
            minWidthClass="min-w-[132px]"
          />
          <OclMolecule
            smiles="CCOC(=O)c1ccc(-c2ccccc2)cc1"
            scale={0.82}
            label={String.raw`\text{Ethyl [1,1'-biphenyl]-4-carboxylate}`}
          />
        </div>
      </div>
    </div>
  );
}

type CubicLatticeKind = 'SC' | 'BCC' | 'FCC';

interface LatticeAtom {
  x: number;
  y: number;
  z: number;
  role: 'corner' | 'body' | 'face';
}

function CubicUnitCellPanel({
  kind,
  title,
  zTex,
  cnTex,
  edgeTex,
  etaTex,
  contactPrefix,
  contactTex,
  accentColor,
  accentTextClass,
}: {
  kind: CubicLatticeKind;
  title: string;
  zTex: string;
  cnTex: string;
  edgeTex: string;
  etaTex: string;
  contactPrefix: string;
  contactTex: string;
  accentColor: string;
  accentTextClass: string;
}) {
  const size = 104;
  const dx = 40;
  const dy = 30;
  const ox = 28;
  const oy = 154;

  const project = (x: number, y: number, z: number): [number, number] => [
    ox + size * x + dx * y,
    oy - size * z - dy * y,
  ];

  const corners: LatticeAtom[] = [];
  for (const x of [0, 1]) {
    for (const y of [0, 1]) {
      for (const z of [0, 1]) {
        corners.push({ x, y, z, role: 'corner' });
      }
    }
  }

  const atoms: LatticeAtom[] = [...corners];
  if (kind === 'BCC') {
    atoms.push({ x: 0.5, y: 0.5, z: 0.5, role: 'body' });
  } else if (kind === 'FCC') {
    atoms.push(
      { x: 0.5, y: 0, z: 0.5, role: 'face' },
      { x: 0.5, y: 1, z: 0.5, role: 'face' },
      { x: 0.5, y: 0.5, z: 0, role: 'face' },
      { x: 0.5, y: 0.5, z: 1, role: 'face' },
      { x: 0, y: 0.5, z: 0.5, role: 'face' },
      { x: 1, y: 0.5, z: 0.5, role: 'face' }
    );
  }

  // Depth sort: larger y (back) drawn first; tie-break by smaller z then x
  const sortedAtoms = [...atoms].sort((a, b) => {
    if (b.y !== a.y) return b.y - a.y;
    if (a.z !== b.z) return a.z - b.z;
    return a.x - b.x;
  });

  const backAtoms = sortedAtoms.filter((a) => a.y > 0.25);
  const frontAtoms = sortedAtoms.filter((a) => a.y <= 0.25);

  const hiddenEdges: Array<[[number, number, number], [number, number, number]]> = [
    [[0, 1, 0], [0, 0, 0]],
    [[0, 1, 0], [1, 1, 0]],
    [[0, 1, 0], [0, 1, 1]],
  ];

  const visibleEdges: Array<[[number, number, number], [number, number, number]]> = [
    // Front square
    [[0, 0, 0], [1, 0, 0]],
    [[1, 0, 0], [1, 0, 1]],
    [[1, 0, 1], [0, 0, 1]],
    [[0, 0, 1], [0, 0, 0]],
    // Back top & right
    [[0, 1, 1], [1, 1, 1]],
    [[1, 1, 1], [1, 1, 0]],
    // Depth connectors
    [[1, 0, 0], [1, 1, 0]],
    [[1, 0, 1], [1, 1, 1]],
    [[0, 0, 1], [0, 1, 1]],
  ];

  const contactSegment: [[number, number, number], [number, number, number]] =
    kind === 'SC'
      ? [[0, 0, 0], [1, 0, 0]]
      : kind === 'BCC'
        ? [[0, 0, 0], [1, 1, 1]]
        : [[0, 0, 0], [1, 0, 1]];

  const [cx1, cy1] = project(...contactSegment[0]);
  const [cx2, cy2] = project(...contactSegment[1]);

  const gradPrefix = `cubic-${kind.toLowerCase()}`;

  const renderAtom = (atom: LatticeAtom, idx: number) => {
    const [px, py] = project(atom.x, atom.y, atom.z);
    const radius = atom.role === 'corner' ? 10.5 : 12;
    const fillId =
      atom.role === 'corner'
        ? `url(#${gradPrefix}-corner)`
        : atom.role === 'body'
          ? `url(#${gradPrefix}-body)`
          : `url(#${gradPrefix}-face)`;
    const strokeCol =
      atom.role === 'corner'
        ? 'var(--diagram-blue)'
        : atom.role === 'body'
          ? 'var(--diagram-emerald)'
          : 'var(--diagram-rose)';
    const opacity = atom.y === 1 ? 0.86 : 1;

    return (
      <circle
        key={`${atom.role}-${idx}`}
        cx={px}
        cy={py}
        r={radius}
        fill={fillId}
        stroke={strokeCol}
        strokeWidth={1.25}
        opacity={opacity}
      />
    );
  };

  return (
    <div className="flex flex-col items-center rounded-md border border-slate-200/80 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/40 px-2.5 py-2.5">
      <div className="text-center text-xs font-semibold tracking-tight text-slate-800 dark:text-slate-100">
        {title}
      </div>
      <svg
        viewBox="0 0 200 172"
        className="mt-1 h-auto w-full max-w-[205px]"
        role="img"
        aria-label={`${title} unit cell diagram`}
      >
        <defs>
          <radialGradient id={`${gradPrefix}-corner`} cx="35%" cy="32%" r="68%">
            <stop offset="0%" stopColor="#dbeafe" />
            <stop offset="48%" stopColor="#60a5fa" />
            <stop offset="100%" stopColor="#1d4ed8" />
          </radialGradient>
          <radialGradient id={`${gradPrefix}-body`} cx="35%" cy="32%" r="68%">
            <stop offset="0%" stopColor="#d1fae5" />
            <stop offset="48%" stopColor="#34d399" />
            <stop offset="100%" stopColor="#047857" />
          </radialGradient>
          <radialGradient id={`${gradPrefix}-face`} cx="35%" cy="32%" r="68%">
            <stop offset="0%" stopColor="#ffe4e6" />
            <stop offset="48%" stopColor="#fb7185" />
            <stop offset="100%" stopColor="#be123c" />
          </radialGradient>
        </defs>

        {/* Subtle back face shading */}
        <polygon
          points={[
            project(0, 1, 0),
            project(1, 1, 0),
            project(1, 1, 1),
            project(0, 1, 1),
          ]
            .map((p) => p.join(','))
            .join(' ')}
          fill="var(--diagram-grid)"
          opacity={0.45}
        />

        {/* Hidden back edges */}
        {hiddenEdges.map(([p1, p2], idx) => {
          const [x1, y1] = project(...p1);
          const [x2, y2] = project(...p2);
          return (
            <line
              key={`hid-${idx}`}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="var(--diagram-faint)"
              strokeWidth={1.2}
              strokeDasharray="4 3"
            />
          );
        })}

        {/* BCC body-diagonal contact line */}
        {kind === 'BCC' && (
          <line
            x1={cx1}
            y1={cy1}
            x2={cx2}
            y2={cy2}
            stroke={accentColor}
            strokeWidth={2.2}
            strokeDasharray="5 3"
            opacity={0.9}
          />
        )}

        {/* Back & interior atoms */}
        {backAtoms.map(renderAtom)}

        {/* Visible cube edges */}
        {visibleEdges.map(([p1, p2], idx) => {
          const [x1, y1] = project(...p1);
          const [x2, y2] = project(...p2);
          return (
            <line
              key={`vis-${idx}`}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="var(--diagram-ink-soft)"
              strokeWidth={1.45}
            />
          );
        })}

        {/* Front-plane contact line for SC (edge) and FCC (face diagonal) */}
        {(kind === 'SC' || kind === 'FCC') && (
          <line
            x1={cx1}
            y1={cy1}
            x2={cx2}
            y2={cy2}
            stroke={accentColor}
            strokeWidth={2.4}
            strokeLinecap="round"
          />
        )}

        {/* Front atoms */}
        {frontAtoms.map(renderAtom)}

        {/* Edge length label a in LaTeX */}
        <foreignObject x={ox - 24} y={oy - size / 2 - 12} width={22} height={24}>
          <div className="flex h-full w-full items-center justify-center text-[11px] text-slate-500 dark:text-slate-400">
            <KatexInline tex="a" />
          </div>
        </foreignObject>
      </svg>

      <div className={`mt-0.5 text-center text-[11px] font-medium ${accentTextClass}`}>
        {contactPrefix} (<KatexInline tex={contactTex} />)
      </div>

      <div className="mt-1.5 w-full space-y-0.5 border-t border-slate-200/80 dark:border-slate-800 pt-1.5 text-center text-[11px] leading-relaxed text-slate-600 dark:text-slate-300">
        <div>
          <KatexInline tex={`${zTex},\\;\\;${cnTex}`} />
        </div>
        <div>
          <KatexInline tex={`${edgeTex},\\;\\;${etaTex}`} />
        </div>
      </div>
    </div>
  );
}

function CubicUnitCellsDiagram() {
  return (
    <div className="w-full py-1">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <CubicUnitCellPanel
          kind="SC"
          title="Simple Cubic (SC)"
          zTex="Z = 1"
          cnTex="\mathrm{CN} = 6"
          edgeTex="a = 2r"
          etaTex="\eta = 52.36\%"
          contactPrefix="Edge contact"
          contactTex="a = 2r"
          accentColor={BLUE}
          accentTextClass="text-blue-700 dark:text-blue-400"
        />
        <CubicUnitCellPanel
          kind="BCC"
          title="Body-Centered Cubic (BCC)"
          zTex="Z = 2"
          cnTex="\mathrm{CN} = 8"
          edgeTex="a = \dfrac{4r}{\sqrt{3}}"
          etaTex="\eta = 68.02\%"
          contactPrefix="Body diagonal"
          contactTex="\sqrt{3}\,a = 4r"
          accentColor={EMERALD}
          accentTextClass="text-emerald-700 dark:text-emerald-400"
        />
        <CubicUnitCellPanel
          kind="FCC"
          title="Face-Centered Cubic (FCC)"
          zTex="Z = 4"
          cnTex="\mathrm{CN} = 12"
          edgeTex="a = 2\sqrt{2}\,r"
          etaTex="\eta = 74.05\%"
          contactPrefix="Face diagonal"
          contactTex="\sqrt{2}\,a = 4r"
          accentColor={ROSE}
          accentTextClass="text-rose-700 dark:text-rose-400"
        />
      </div>

      <div className="mt-2.5 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-[11px] text-slate-600 dark:text-slate-400">
        <span className="inline-flex items-center gap-1.5">
          <span
            className="inline-block h-2.5 w-2.5 rounded-full border border-blue-700 bg-blue-400 dark:border-blue-400"
            aria-hidden="true"
          />
          <span>
            Corner atom (<KatexInline tex="\dfrac{1}{8}" /> share)
          </span>
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span
            className="inline-block h-2.5 w-2.5 rounded-full border border-emerald-700 bg-emerald-400 dark:border-emerald-400"
            aria-hidden="true"
          />
          <span>
            Body-centered atom (<KatexInline tex="1" /> share)
          </span>
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span
            className="inline-block h-2.5 w-2.5 rounded-full border border-rose-700 bg-rose-400 dark:border-rose-400"
            aria-hidden="true"
          />
          <span>
            Face-centered atom (<KatexInline tex="\dfrac{1}{2}" /> share)
          </span>
        </span>
      </div>
    </div>
  );
}

type Vec3 = [number, number, number];

const UNIT_CUBE_EDGES: ReadonlyArray<[Vec3, Vec3]> = [
  [[0, 0, 0], [1, 0, 0]],
  [[0, 0, 0], [0, 1, 0]],
  [[0, 0, 0], [0, 0, 1]],
  [[1, 0, 0], [1, 1, 0]],
  [[1, 0, 0], [1, 0, 1]],
  [[0, 1, 0], [1, 1, 0]],
  [[0, 1, 0], [0, 1, 1]],
  [[0, 0, 1], [1, 0, 1]],
  [[0, 0, 1], [0, 1, 1]],
  [[1, 1, 0], [1, 1, 1]],
  [[1, 0, 1], [1, 1, 1]],
  [[0, 1, 1], [1, 1, 1]],
];

function clipPlaneToUnitCube(h: number, k: number, l: number, rhs: number): Vec3[] {
  const eps = 1e-6;
  const raw: Vec3[] = [];
  const evalPlane = (p: Vec3) => h * p[0] + k * p[1] + l * p[2] - rhs;

  for (const [a, b] of UNIT_CUBE_EDGES) {
    const fa = evalPlane(a);
    const fb = evalPlane(b);
    if (Math.abs(fa) <= eps) raw.push(a);
    if (Math.abs(fb) <= eps) raw.push(b);
    if ((fa < -eps && fb > eps) || (fa > eps && fb < -eps)) {
      const t = fa / (fa - fb);
      raw.push([
        a[0] + t * (b[0] - a[0]),
        a[1] + t * (b[1] - a[1]),
        a[2] + t * (b[2] - a[2]),
      ]);
    }
  }

  // Deduplicate vertices
  const pts: Vec3[] = [];
  for (const p of raw) {
    const exists = pts.some(
      (q) =>
        Math.abs(p[0] - q[0]) < 1e-4 &&
        Math.abs(p[1] - q[1]) < 1e-4 &&
        Math.abs(p[2] - q[2]) < 1e-4
    );
    if (!exists) pts.push(p);
  }
  if (pts.length < 3) return [];

  // Centroid
  const cx = pts.reduce((s, p) => s + p[0], 0) / pts.length;
  const cy = pts.reduce((s, p) => s + p[1], 0) / pts.length;
  const cz = pts.reduce((s, p) => s + p[2], 0) / pts.length;

  // Orthonormal basis (u, v) perpendicular to normal n = (h, k, l)
  const nLen = Math.hypot(h, k, l);
  if (nLen < eps) return [];
  const nx = h / nLen;
  const ny = k / nLen;
  const nz = l / nLen;

  const ref: Vec3 =
    Math.abs(nx) <= Math.abs(ny) && Math.abs(nx) <= Math.abs(nz)
      ? [1, 0, 0]
      : Math.abs(ny) <= Math.abs(nz)
      ? [0, 1, 0]
      : [0, 0, 1];

  const uxRaw = ny * ref[2] - nz * ref[1];
  const uyRaw = nz * ref[0] - nx * ref[2];
  const uzRaw = nx * ref[1] - ny * ref[0];
  const uLen = Math.hypot(uxRaw, uyRaw, uzRaw);
  const ux = uxRaw / uLen;
  const uy = uyRaw / uLen;
  const uz = uzRaw / uLen;

  const vx = ny * uz - nz * uy;
  const vy = nz * ux - nx * uz;
  const vz = nx * uy - ny * ux;

  pts.sort((p, q) => {
    const ap = Math.atan2(
      (p[0] - cx) * vx + (p[1] - cy) * vy + (p[2] - cz) * vz,
      (p[0] - cx) * ux + (p[1] - cy) * uy + (p[2] - cz) * uz
    );
    const aq = Math.atan2(
      (q[0] - cx) * vx + (q[1] - cy) * vy + (q[2] - cz) * vz,
      (q[0] - cx) * ux + (q[1] - cy) * uy + (q[2] - cz) * uz
    );
    return ap - aq;
  });

  // Ensure non-degenerate area
  let area2 = 0;
  for (let i = 1; i < pts.length - 1; i++) {
    const abx = pts[i][0] - pts[0][0];
    const aby = pts[i][1] - pts[0][1];
    const abz = pts[i][2] - pts[0][2];
    const acx = pts[i + 1][0] - pts[0][0];
    const acy = pts[i + 1][1] - pts[0][1];
    const acz = pts[i + 1][2] - pts[0][2];
    area2 += Math.hypot(
      aby * acz - abz * acy,
      abz * acx - abx * acz,
      abx * acy - aby * acx
    );
  }
  return area2 > 1e-4 ? pts : [];
}

function formatMillerDigitTex(n: number): string {
  return n < 0 ? `\\bar{${Math.abs(n)}}` : `${n}`;
}

function formatMillerTex(h: number, k: number, l: number): string {
  return `(${formatMillerDigitTex(h)}${formatMillerDigitTex(k)}${formatMillerDigitTex(l)})`;
}

function formatInterceptValueTex(n: number): string {
  if (n === 0) return '\\infty';
  if (n === 1) return '1';
  if (n === -1) return '-1';
  return n > 0 ? `\\dfrac{1}{${n}}` : `-\\dfrac{1}{${Math.abs(n)}}`;
}

function formatInterceptTupleTex(h: number, k: number, l: number): string {
  return `\\left(${formatInterceptValueTex(h)},\\, ${formatInterceptValueTex(k)},\\, ${formatInterceptValueTex(l)}\\right)`;
}

function formatCubicSpacingTex(h: number, k: number, l: number): {
  exactTex: string;
  formulaTex: string;
  sumSq: number;
} {
  const sumSq = h * h + k * k + l * l;
  const root = Math.sqrt(sumSq);
  const intRoot = Math.round(root);
  const isPerfectSquare = intRoot * intRoot === sumSq;

  let exactTex: string;
  let formulaTex: string;
  if (sumSq === 1) {
    exactTex = 'a';
    formulaTex = 'd_{hkl} = \\dfrac{a}{\\sqrt{1}} = a';
  } else if (isPerfectSquare) {
    exactTex = `\\dfrac{a}{${intRoot}}`;
    formulaTex = `d_{hkl} = \\dfrac{a}{\\sqrt{${sumSq}}} = \\dfrac{a}{${intRoot}} = ${(1 / intRoot).toFixed(3)}\\,a`;
  } else {
    exactTex = `\\dfrac{a}{\\sqrt{${sumSq}}}`;
    formulaTex = `d_{hkl} = \\dfrac{a}{\\sqrt{${sumSq}}} \\approx ${(1 / root).toFixed(3)}\\,a`;
  }

  return { exactTex, formulaTex, sumSq };
}

function getCubicSelectionRules(h: number, k: number, l: number): {
  bccAllowed: boolean;
  fccAllowed: boolean;
} {
  const bccAllowed = Math.abs(h + k + l) % 2 === 0;
  const pH = Math.abs(h) % 2;
  const pK = Math.abs(k) % 2;
  const pL = Math.abs(l) % 2;
  const fccAllowed = pH === pK && pK === pL;
  return { bccAllowed, fccAllowed };
}

function MillerUnitCellSvg({
  h,
  k,
  l,
  showParallel = true,
  showNormal = true,
  compact = false,
}: {
  h: number;
  k: number;
  l: number;
  showParallel?: boolean;
  showNormal?: boolean;
  compact?: boolean;
}) {
  // Right-handed crystallographic projection:
  // Origin O = (0,0,0) at back-bottom-left; +a forward-left, +b right, +c straight up.
  const ox = 56;
  const oy = 130;
  const ax = -36;
  const ay = 26;
  const bx = 94;
  const by = 0;
  const cx = 0;
  const cy = -94;

  const proj = (x: number, y: number, z: number): [number, number] => [
    ox + x * ax + y * bx + z * cx,
    oy + x * ay + y * by + z * cy,
  ];

  // Shifted origin when any index is negative
  const x0 = h < 0 ? 1 : 0;
  const y0 = k < 0 ? 1 : 0;
  const z0 = l < 0 ? 1 : 0;
  const hasNegative = x0 === 1 || y0 === 1 || z0 === 1;
  const originDot = proj(x0, y0, z0);

  // Collect primary (m = 1) and parallel (m >= 2) planes inside [0, 1]^3
  const maxM = Math.abs(h) + Math.abs(k) + Math.abs(l);
  const offset = h * x0 + k * y0 + l * z0;

  interface PlanePoly {
    m: number;
    pts: Vec3[];
    pointsStr: string;
    depth: number;
  }

  const planes: PlanePoly[] = [];
  for (let m = 1; m <= maxM; m++) {
    if (!showParallel && m > 1) continue;
    const pts = clipPlaneToUnitCube(h, k, l, m + offset);
    if (pts.length >= 3) {
      const pointsStr = pts
        .map(([px, py, pz]) => {
          const [sx, sy] = proj(px, py, pz);
          return `${sx.toFixed(1)},${sy.toFixed(1)}`;
        })
        .join(' ');
      const avgX = pts.reduce((s, p) => s + p[0], 0) / pts.length;
      const avgY = pts.reduce((s, p) => s + p[1], 0) / pts.length;
      const avgZ = pts.reduce((s, p) => s + p[2], 0) / pts.length;
      // Back-to-front painter's depth order
      const depth = avgX - 0.12 * avgY - 0.12 * avgZ;
      planes.push({ m, pts, pointsStr, depth });
    }
  }

  const secondaryPlanes = planes
    .filter((p) => p.m > 1)
    .sort((a, b) => a.depth - b.depth);
  const primaryPlane = planes.find((p) => p.m === 1);

  // Exact intercept points of the primary plane on the shifted axes from O'
  const intercepts: Array<{ pos: [number, number]; tex: string }> = [];
  if (h !== 0) {
    intercepts.push({
      pos: proj(x0 + 1 / h, y0, z0),
      tex: formatInterceptValueTex(h),
    });
  }
  if (k !== 0) {
    intercepts.push({
      pos: proj(x0, y0 + 1 / k, z0),
      tex: formatInterceptValueTex(k),
    });
  }
  if (l !== 0) {
    intercepts.push({
      pos: proj(x0, y0, z0 + 1 / l),
      tex: formatInterceptValueTex(l),
    });
  }

  // Exact perpendicular foot from O' to primary plane: length = d_hkl / a
  const sumSq = h * h + k * k + l * l;
  const foot3D: Vec3 = [x0 + h / sumSq, y0 + k / sumSq, z0 + l / sumSq];
  const foot2D = proj(foot3D[0], foot3D[1], foot3D[2]);

  // Axis tips extending beyond unit cell from (0,0,0)
  const oPt = proj(0, 0, 0);
  const aTip = proj(1.25, 0, 0);
  const bTip = proj(0, 1.24, 0);
  const cTip = proj(0, 0, 1.24);

  // Unit cube edges split into back (touching origin (0,0,0)) and front
  const backEdges = UNIT_CUBE_EDGES.slice(0, 3);
  const frontEdges = UNIT_CUBE_EDGES.slice(3);

  const markerId = `miller-arrow-${h}-${k}-${l}-${compact ? 'c' : 'f'}`;
  const normalMarkerId = `miller-norm-${h}-${k}-${l}-${compact ? 'c' : 'f'}`;

  return (
    <svg
      viewBox="0 0 198 186"
      className="mx-auto block w-full h-auto"
      role="img"
      aria-label={`Miller plane (${h} ${k} ${l}) inside a cubic unit cell`}
    >
      <defs>
        <marker
          id={markerId}
          viewBox="0 0 8 8"
          refX="6"
          refY="4"
          markerWidth="5.5"
          markerHeight="5.5"
          orient="auto-start-reverse"
        >
          <path d="M0.8,1.2 L6.8,4 L0.8,6.8 Z" fill="var(--diagram-ink-soft)" />
        </marker>
        <marker
          id={normalMarkerId}
          viewBox="0 0 8 8"
          refX="6"
          refY="4"
          markerWidth="5.5"
          markerHeight="5.5"
          orient="auto-start-reverse"
        >
          <path d="M0.8,1.2 L6.8,4 L0.8,6.8 Z" fill={EMERALD} />
        </marker>
      </defs>

      {/* Back unit-cell edges along crystallographic axes from (0,0,0) */}
      {backEdges.map(([p, q], idx) => {
        const [x1, y1] = proj(p[0], p[1], p[2]);
        const [x2, y2] = proj(q[0], q[1], q[2]);
        return (
          <line
            key={`b-${idx}`}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="var(--diagram-muted)"
            strokeWidth={1.1}
            strokeDasharray="3 2.5"
          />
        );
      })}

      {/* Crystallographic axis extensions (+a, +b, +c) */}
      <line
        x1={proj(1, 0, 0)[0]}
        y1={proj(1, 0, 0)[1]}
        x2={aTip[0]}
        y2={aTip[1]}
        stroke="var(--diagram-ink-soft)"
        strokeWidth={1.15}
        markerEnd={`url(#${markerId})`}
      />
      <line
        x1={proj(0, 1, 0)[0]}
        y1={proj(0, 1, 0)[1]}
        x2={bTip[0]}
        y2={bTip[1]}
        stroke="var(--diagram-ink-soft)"
        strokeWidth={1.15}
        markerEnd={`url(#${markerId})`}
      />
      <line
        x1={proj(0, 0, 1)[0]}
        y1={proj(0, 0, 1)[1]}
        x2={cTip[0]}
        y2={cTip[1]}
        stroke="var(--diagram-ink-soft)"
        strokeWidth={1.15}
        markerEnd={`url(#${markerId})`}
      />

      {/* Parallel family planes (m >= 2) */}
      {secondaryPlanes.map((plane) => (
        <polygon
          key={`sec-${plane.m}`}
          points={plane.pointsStr}
          fill="var(--diagram-violet)"
          fillOpacity={0.16}
          stroke="var(--diagram-violet)"
          strokeWidth={1.25}
          strokeDasharray="3.5 2.5"
          strokeLinejoin="round"
        />
      ))}

      {/* Primary Miller plane (m = 1) */}
      {primaryPlane && (
        <polygon
          points={primaryPlane.pointsStr}
          fill={BLUE}
          fillOpacity={0.3}
          stroke={BLUE}
          strokeWidth={1.9}
          strokeLinejoin="round"
        />
      )}

      {/* Visible front/outer unit-cell edges */}
      {frontEdges.map(([p, q], idx) => {
        const [x1, y1] = proj(p[0], p[1], p[2]);
        const [x2, y2] = proj(q[0], q[1], q[2]);
        return (
          <line
            key={`f-${idx}`}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="var(--diagram-ink-soft)"
            strokeWidth={1.2}
          />
        );
      })}

      {/* Interplanar spacing normal vector d_hkl from O (or O') to primary plane */}
      {showNormal && (
        <g>
          <line
            x1={originDot[0]}
            y1={originDot[1]}
            x2={foot2D[0]}
            y2={foot2D[1]}
            stroke={EMERALD}
            strokeWidth={1.9}
            markerEnd={`url(#${normalMarkerId})`}
          />
          <circle
            cx={foot2D[0]}
            cy={foot2D[1]}
            r={2.5}
            fill={EMERALD}
          />
        </g>
      )}

      {/* Origin marker O (or shifted origin O' for negative indices) */}
      <circle
        cx={oPt[0]}
        cy={oPt[1]}
        r={2.4}
        fill="var(--diagram-ink-soft)"
      />
      {hasNegative && (
        <circle
          cx={originDot[0]}
          cy={originDot[1]}
          r={4}
          fill="var(--diagram-amber)"
          stroke="#ffffff"
          strokeWidth={1.2}
        />
      )}

      {/* Axis intercept points on shifted axes */}
      {intercepts.map((pt, idx) => (
        <circle
          key={`int-${idx}`}
          cx={pt.pos[0]}
          cy={pt.pos[1]}
          r={compact ? 3.4 : 4}
          fill={ROSE}
          stroke="#ffffff"
          strokeWidth={1.2}
        />
      ))}

      {/* KaTeX axis labels a, b, c and origin O / O' */}
      <foreignObject x={0} y={160} width={22} height={22} className="overflow-visible">
        <div className="flex items-center justify-center text-[11px] font-medium text-slate-700 dark:text-slate-200 leading-none">
          <KatexInline tex="a" />
        </div>
      </foreignObject>
      <foreignObject x={174} y={118} width={22} height={22} className="overflow-visible">
        <div className="flex items-center justify-center text-[11px] font-medium text-slate-700 dark:text-slate-200 leading-none">
          <KatexInline tex="b" />
        </div>
      </foreignObject>
      <foreignObject x={60} y={1} width={22} height={22} className="overflow-visible">
        <div className="flex items-center justify-center text-[11px] font-medium text-slate-700 dark:text-slate-200 leading-none">
          <KatexInline tex="c" />
        </div>
      </foreignObject>
      <foreignObject x={oPt[0] - 18} y={oPt[1] - 14} width={18} height={18} className="overflow-visible">
        <div className="flex items-center justify-center text-[10px] text-slate-500 dark:text-slate-400 leading-none">
          <KatexInline tex="O" />
        </div>
      </foreignObject>
      {hasNegative && (
        <foreignObject
          x={originDot[0] + 5}
          y={originDot[1] - 16}
          width={22}
          height={20}
          className="overflow-visible"
        >
          <div className="flex items-center justify-center text-[10px] font-semibold text-amber-700 dark:text-amber-400 leading-none">
            <KatexInline tex="O'" />
          </div>
        </foreignObject>
      )}
    </svg>
  );
}

const MILLER_REFERENCE_PLANES: ReadonlyArray<{
  h: number;
  k: number;
  l: number;
  note: string;
}> = [
  { h: 1, k: 0, l: 0, note: 'Cube face' },
  { h: 1, k: 1, l: 0, note: 'Face diagonal' },
  { h: 1, k: 1, l: 1, note: 'Close-packed' },
  { h: 2, k: 1, l: 0, note: 'Parallel family' },
];

const MILLER_PRESETS: ReadonlyArray<[number, number, number]> = [
  [1, 0, 0],
  [1, 1, 0],
  [1, 1, 1],
  [2, 0, 0],
  [2, 1, 0],
  [2, 1, 1],
  [1, -1, 0],
  [1, -2, 3],
];

function MillerPlanesDiagram() {
  const [indices, setIndices] = useState<[number, number, number]>([1, 1, 1]);
  const [showParallel, setShowParallel] = useState(true);
  const [showNormal, setShowNormal] = useState(true);

  const [h, k, l] = indices;
  const x0 = h < 0 ? 1 : 0;
  const y0 = k < 0 ? 1 : 0;
  const z0 = l < 0 ? 1 : 0;
  const hasNegative = x0 === 1 || y0 === 1 || z0 === 1;

  const spacing = formatCubicSpacingTex(h, k, l);
  const rules = getCubicSelectionRules(h, k, l);

  const stepIndex = (pos: 0 | 1 | 2, delta: number) => {
    setIndices((prev) => {
      const next: [number, number, number] = [...prev] as [number, number, number];
      let candidate = prev[pos] + delta;
      if (candidate < -2 || candidate > 3) return prev;
      next[pos] = candidate;
      // Avoid degenerate (0,0,0) by stepping past 0
      if (next[0] === 0 && next[1] === 0 && next[2] === 0) {
        candidate += delta;
        if (candidate < -2 || candidate > 3) return prev;
        next[pos] = candidate;
      }
      return next;
    });
  };

  return (
    <div className="space-y-3 py-1">
      {/* 4-Panel Static Textbook Reference Grid */}
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        {MILLER_REFERENCE_PLANES.map((item) => {
          const sp = formatCubicSpacingTex(item.h, item.k, item.l);
          const isSelected = h === item.h && k === item.k && l === item.l;
          return (
            <button
              key={`${item.h}-${item.k}-${item.l}`}
              type="button"
              onClick={() => setIndices([item.h, item.k, item.l])}
              className={`rounded-md border p-2.5 text-left transition-colors ${
                isSelected
                  ? 'border-blue-500/80 bg-blue-50/50 dark:border-blue-400/70 dark:bg-blue-950/25'
                  : 'border-slate-200/80 bg-slate-50/40 hover:border-slate-300 dark:border-slate-700/80 dark:bg-slate-800/30 dark:hover:border-slate-600'
              }`}
            >
              <div className="mb-1 flex items-baseline justify-between gap-1">
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-100">
                  <KatexInline tex={formatMillerTex(item.h, item.k, item.l)} />
                </span>
                <span className="text-[10px] text-slate-500 dark:text-slate-400">
                  {item.note}
                </span>
              </div>
              <div className="mx-auto max-w-[175px]">
                <MillerUnitCellSvg
                  h={item.h}
                  k={item.k}
                  l={item.l}
                  showParallel
                  showNormal
                  compact
                />
              </div>
              <div className="mt-1.5 space-y-0.5 border-t border-slate-200/70 dark:border-slate-700/70 pt-1.5 text-center text-[10.5px] text-slate-600 dark:text-slate-300">
                <div>
                  <span className="text-slate-500 dark:text-slate-400">Intercepts: </span>
                  <KatexInline tex={formatInterceptTupleTex(item.h, item.k, item.l)} />
                </div>
                <div>
                  <KatexInline
                    tex={`d_{${item.h}${item.k}${item.l}} = ${sp.exactTex}`}
                  />
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Interactive (hkl) Plane Explorer */}
      <div className="rounded-md border border-slate-200/90 dark:border-slate-700/80 bg-slate-50/60 dark:bg-slate-800/35 p-3 print:hidden">
        <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
          <div className="text-xs font-semibold text-slate-800 dark:text-slate-100">
            Interactive <KatexInline tex="(hkl)" /> Plane Explorer
          </div>
          <div className="flex flex-wrap items-center gap-1">
            {MILLER_PRESETS.map(([ph, pk, pl]) => {
              const active = h === ph && k === pk && l === pl;
              return (
                <button
                  key={`preset-${ph}-${pk}-${pl}`}
                  type="button"
                  onClick={() => setIndices([ph, pk, pl])}
                  className={`rounded border px-2 py-0.5 text-[11px] transition-colors ${
                    active
                      ? 'border-blue-600 bg-blue-600 text-white dark:border-blue-500 dark:bg-blue-500'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-600'
                  }`}
                >
                  <KatexInline tex={formatMillerTex(ph, pk, pl)} />
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 items-center gap-3 md:grid-cols-12">
          {/* Interactive 3D Unit Cell Projection */}
          <div className="md:col-span-5 flex flex-col items-center">
            <div className="w-full max-w-[235px]">
              <MillerUnitCellSvg
                h={h}
                k={k}
                l={l}
                showParallel={showParallel}
                showNormal={showNormal}
              />
            </div>
            <div className="mt-1 flex flex-wrap items-center justify-center gap-3 text-[11px] text-slate-600 dark:text-slate-300">
              <label className="inline-flex cursor-pointer items-center gap-1.5">
                <input
                  type="checkbox"
                  checked={showParallel}
                  onChange={(e) => setShowParallel(e.target.checked)}
                  className="h-3.5 w-3.5 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                />
                <span>Parallel family</span>
              </label>
              <label className="inline-flex cursor-pointer items-center gap-1.5">
                <input
                  type="checkbox"
                  checked={showNormal}
                  onChange={(e) => setShowNormal(e.target.checked)}
                  className="h-3.5 w-3.5 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                />
                <span>
                  Normal <KatexInline tex="d_{hkl}" />
                </span>
              </label>
            </div>
          </div>

          {/* Controls & Live LaTeX Readout */}
          <div className="md:col-span-7 space-y-2.5">
            {/* Integer Steppers for h, k, l */}
            <div className="grid grid-cols-3 gap-2">
              {([
                { label: 'h', val: h, pos: 0 as const },
                { label: 'k', val: k, pos: 1 as const },
                { label: 'l', val: l, pos: 2 as const },
              ]).map((ctrl) => (
                <div
                  key={ctrl.label}
                  className="flex items-center justify-between rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-2 py-1"
                >
                  <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                    <KatexInline tex={`${ctrl.label} = ${ctrl.val}`} />
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => stepIndex(ctrl.pos, -1)}
                      disabled={ctrl.val <= -2}
                      aria-label={`Decrease ${ctrl.label}`}
                      className="flex h-5 w-5 items-center justify-center rounded border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-35"
                    >
                      <KatexInline tex="-" />
                    </button>
                    <button
                      type="button"
                      onClick={() => stepIndex(ctrl.pos, 1)}
                      disabled={ctrl.val >= 3}
                      aria-label={`Increase ${ctrl.label}`}
                      className="flex h-5 w-5 items-center justify-center rounded border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-35"
                    >
                      <KatexInline tex="+" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Live Mathematical Properties */}
            <div className="space-y-1.5 rounded border border-slate-200/80 dark:border-slate-700/80 bg-white/90 dark:bg-slate-900/80 px-3 py-2 text-[11.5px] text-slate-700 dark:text-slate-200">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-slate-500 dark:text-slate-400">Miller plane:</span>
                <span className="font-semibold text-blue-700 dark:text-blue-400">
                  <KatexInline tex={formatMillerTex(h, k, l)} />
                  {hasNegative && (
                    <span className="ml-2 text-[10.5px] font-normal text-amber-700 dark:text-amber-400">
                      (shifted origin <KatexInline tex={`O' = (${x0}, ${y0}, ${z0})`} />)
                    </span>
                  )}
                </span>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-slate-500 dark:text-slate-400">
                  Fractional intercepts <KatexInline tex="(u, v, w)" />:
                </span>
                <span>
                  <KatexInline tex={formatInterceptTupleTex(h, k, l)} />
                </span>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-slate-500 dark:text-slate-400">
                  Cubic spacing <KatexInline tex="d_{hkl}" />:
                </span>
                <span>
                  <KatexInline tex={spacing.formulaTex} />
                </span>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 dark:border-slate-800 pt-1.5 text-[10.5px]">
                <span className="text-slate-500 dark:text-slate-400">
                  Cubic PXRD (<KatexInline tex={`N = ${spacing.sumSq}`} />):
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-emerald-700 dark:text-emerald-400">
                    SC: Allowed
                  </span>
                  <span
                    className={
                      rules.bccAllowed
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : 'text-rose-700 dark:text-rose-400'
                    }
                  >
                    BCC: {rules.bccAllowed ? 'Allowed' : 'Absent'}
                  </span>
                  <span
                    className={
                      rules.fccAllowed
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : 'text-rose-700 dark:text-rose-400'
                    }
                  >
                    FCC: {rules.fccAllowed ? 'Allowed' : 'Absent'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[10.5px] text-slate-600 dark:text-slate-300">
        <span className="inline-flex items-center gap-1.5">
          <span
            className="inline-block h-2.5 w-3.5 rounded-[2px] border border-blue-600 bg-blue-500/30 dark:border-blue-400"
            aria-hidden="true"
          />
          <span>
            Primary <KatexInline tex="(hkl)" /> plane
          </span>
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span
            className="inline-block h-2.5 w-3.5 rounded-[2px] border border-dashed border-violet-600 bg-violet-500/20 dark:border-violet-400"
            aria-hidden="true"
          />
          <span>Parallel family planes</span>
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span
            className="inline-block h-2.5 w-2.5 rounded-full border border-white bg-rose-600 dark:bg-rose-400"
            aria-hidden="true"
          />
          <span>
            Axis intercepts <KatexInline tex="(u, v, w)" />
          </span>
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span
            className="inline-block h-0.5 w-3.5 bg-emerald-600 dark:bg-emerald-400"
            aria-hidden="true"
          />
          <span>
            Normal spacing <KatexInline tex="d_{hkl}" />
          </span>
        </span>
      </div>
    </div>
  );
}

const FACT8: ReadonlyArray<number> = [1, 1, 2, 6, 24, 120, 720, 5040, 40320];

function binomial8(k: number): number {
  return FACT8[8] / (FACT8[k] * FACT8[8 - k]);
}

const ENTROPY_LEFT_SLOTS: ReadonlyArray<[number, number]> = [
  [30, 26],
  [62, 24],
  [92, 30],
  [26, 54],
  [58, 52],
  [90, 58],
  [38, 80],
  [78, 82],
];

const ENTROPY_RIGHT_SLOTS: ReadonlyArray<[number, number]> = [
  [136, 26],
  [168, 24],
  [198, 30],
  [132, 54],
  [164, 52],
  [196, 58],
  [144, 80],
  [184, 82],
];

function EntropyPanelSvg({
  mode,
}: {
  mode: 'low' | 'mid' | 'high';
}) {
  const arrowId = `ent-arr-${mode}`;

  // Energy ladder y-coordinates for n = 0, 1, 2, 3, 4 (bottom to top)
  const levelYs = [120, 96, 72, 48, 24];
  const levelCounts =
    mode === 'low'
      ? [6, 0, 0, 0, 0]
      : mode === 'mid'
      ? [3, 2, 1, 0, 0]
      : [2, 1, 1, 1, 1];

  // Low entropy: 4x4 ordered crystal grid
  const crystalPts: Array<[number, number]> = [];
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 4; col++) {
      crystalPts.push([31 + col * 26, 32 + row * 26]);
    }
  }

  // Intermediate entropy: dense disordered liquid particles with short velocity vectors
  const liquidPts: Array<{ x: number; y: number; dx: number; dy: number }> = [
    { x: 24, y: 120, dx: 7, dy: -4 },
    { x: 46, y: 118, dx: -5, dy: -6 },
    { x: 70, y: 122, dx: 6, dy: -5 },
    { x: 94, y: 117, dx: -6, dy: 4 },
    { x: 116, y: 121, dx: -7, dy: -4 },
    { x: 32, y: 97, dx: 8, dy: 3 },
    { x: 56, y: 100, dx: 4, dy: -8 },
    { x: 82, y: 96, dx: -7, dy: -5 },
    { x: 106, y: 99, dx: 6, dy: -6 },
    { x: 23, y: 76, dx: 7, dy: 5 },
    { x: 47, y: 74, dx: -6, dy: -5 },
    { x: 71, y: 78, dx: 8, dy: -3 },
    { x: 95, y: 72, dx: -5, dy: 7 },
    { x: 117, y: 78, dx: -8, dy: -3 },
    { x: 38, y: 55, dx: 6, dy: -6 },
    { x: 86, y: 54, dx: -7, dy: -4 },
  ];

  // High entropy: dispersed two-species gas mixture with varied high-speed vectors
  const gasPts: Array<{ x: number; y: number; dx: number; dy: number; species: 0 | 1 }> = [
    { x: 22, y: 24, dx: 14, dy: 8, species: 0 },
    { x: 64, y: 20, dx: -11, dy: 12, species: 1 },
    { x: 110, y: 26, dx: -15, dy: 6, species: 0 },
    { x: 34, y: 52, dx: 13, dy: -10, species: 1 },
    { x: 84, y: 46, dx: 11, dy: 11, species: 0 },
    { x: 118, y: 56, dx: -12, dy: -11, species: 1 },
    { x: 20, y: 82, dx: 15, dy: -7, species: 0 },
    { x: 58, y: 76, dx: -10, dy: -13, species: 1 },
    { x: 96, y: 82, dx: 12, dy: -10, species: 0 },
    { x: 32, y: 116, dx: 10, dy: -14, species: 1 },
    { x: 72, y: 108, dx: -14, dy: 8, species: 0 },
    { x: 112, y: 118, dx: -12, dy: -11, species: 1 },
    { x: 48, y: 36, dx: 12, dy: 10, species: 0 },
    { x: 100, y: 102, dx: 10, dy: 12, species: 1 },
    { x: 24, y: 100, dx: 13, dy: 9, species: 0 },
    { x: 78, y: 124, dx: 13, dy: -8, species: 1 },
  ];

  return (
    <svg
      viewBox="0 0 218 144"
      className="mx-auto block w-full h-auto"
      role="img"
      aria-label={`${mode} entropy molecular arrangement and quantum energy-level population`}
    >
      <defs>
        <marker
          id={arrowId}
          viewBox="0 0 8 8"
          refX="6"
          refY="4"
          markerWidth="4.5"
          markerHeight="4.5"
          orient="auto"
        >
          <path d="M1,1.3 L6.8,4 L1,6.7 Z" fill={EMERALD} />
        </marker>
      </defs>

      {/* Spatial container */}
      <rect
        x={8}
        y={10}
        width={124}
        height={124}
        rx={6}
        fill="none"
        stroke="var(--diagram-border)"
        strokeWidth={1.35}
      />

      {mode === 'low' && (
        <g>
          {/* Subtle crystal lattice grid */}
          {[0, 1, 2, 3].map((i) => (
            <React.Fragment key={`grid-${i}`}>
              <line
                x1={31}
                y1={32 + i * 26}
                x2={109}
                y2={32 + i * 26}
                stroke="var(--diagram-grid)"
                strokeWidth={1}
              />
              <line
                x1={31 + i * 26}
                y1={32}
                x2={31 + i * 26}
                y2={110}
                stroke="var(--diagram-grid)"
                strokeWidth={1}
              />
            </React.Fragment>
          ))}
          {crystalPts.map(([cx, cy], idx) => (
            <circle
              key={`c-${idx}`}
              cx={cx}
              cy={cy}
              r={6.2}
              fill={BLUE}
              fillOpacity={0.82}
              stroke="#ffffff"
              strokeWidth={1}
            />
          ))}
        </g>
      )}

      {mode === 'mid' && (
        <g>
          {/* Subtle liquid meniscus */}
          <path
            d="M9,48 Q70,43 131,48"
            fill="none"
            stroke="var(--diagram-blue)"
            strokeOpacity={0.35}
            strokeWidth={1.1}
            strokeDasharray="3 2.5"
          />
          {liquidPts.map((pt, idx) => (
            <g key={`l-${idx}`}>
              <line
                x1={pt.x}
                y1={pt.y}
                x2={pt.x + pt.dx}
                y2={pt.y + pt.dy}
                stroke={EMERALD}
                strokeWidth={1.15}
                markerEnd={`url(#${arrowId})`}
              />
              <circle
                cx={pt.x}
                cy={pt.y}
                r={5.5}
                fill={BLUE}
                fillOpacity={0.78}
                stroke="#ffffff"
                strokeWidth={1}
              />
            </g>
          ))}
        </g>
      )}

      {mode === 'high' && (
        <g>
          {gasPts.map((pt, idx) => (
            <g key={`g-${idx}`}>
              <line
                x1={pt.x}
                y1={pt.y}
                x2={pt.x + pt.dx}
                y2={pt.y + pt.dy}
                stroke={EMERALD}
                strokeWidth={1.2}
                markerEnd={`url(#${arrowId})`}
              />
              <circle
                cx={pt.x}
                cy={pt.y}
                r={5}
                fill={pt.species === 0 ? BLUE : ROSE}
                fillOpacity={0.85}
                stroke="#ffffff"
                strokeWidth={1}
              />
            </g>
          ))}
        </g>
      )}

      {/* Quantum energy ladder panel */}
      <line
        x1={146}
        y1={126}
        x2={146}
        y2={18}
        stroke="var(--diagram-ink-soft)"
        strokeWidth={1.1}
      />
      <path d="M143.5,22 L146,15 L148.5,22" fill="none" stroke="var(--diagram-ink-soft)" strokeWidth={1.1} />
      <foreignObject x={138} y={0} width={18} height={16} className="overflow-visible">
        <div className="flex items-center justify-center text-[10px] font-medium text-slate-600 dark:text-slate-300 leading-none">
          <KatexInline tex="E" />
        </div>
      </foreignObject>

      {levelYs.map((ly, lvlIdx) => {
        const count = levelCounts[lvlIdx];
        return (
          <g key={`lvl-${lvlIdx}`}>
            <line
              x1={152}
              y1={ly}
              x2={212}
              y2={ly}
              stroke="var(--diagram-muted)"
              strokeWidth={1.15}
            />
            {Array.from({ length: count }).map((_, dotIdx) => (
              <circle
                key={`dot-${lvlIdx}-${dotIdx}`}
                cx={158 + dotIdx * 9.5}
                cy={ly - 4.5}
                r={3.2}
                fill={mode === 'high' && dotIdx % 2 === 1 ? ROSE : BLUE}
              />
            ))}
          </g>
        );
      })}
    </svg>
  );
}

function EntropyStatesDiagram() {
  const [nLeft, setNLeft] = useState<number>(4);
  const nRight = 8 - nLeft;
  const multiplicity = binomial8(nLeft);
  const totalMicrostates = 256;
  const probPct = ((multiplicity / totalMicrostates) * 100).toFixed(2);
  const lnW = Math.log(multiplicity).toFixed(3);

  const regimeLabel =
    nLeft === 0 || nLeft === 8
      ? 'Lowest entropy (confined)'
      : nLeft === 4
      ? 'Maximum entropy (equilibrium)'
      : 'Intermediate entropy';

  return (
    <div className="space-y-3 py-1">
      {/* 3-Panel Low -> Intermediate -> High Entropy Visual Comparison */}
      <div className="grid grid-cols-1 gap-2.5 md:grid-cols-3">
        <div className="rounded-md border border-slate-200/80 dark:border-slate-700/80 bg-slate-50/40 dark:bg-slate-800/30 p-2.5">
          <div className="mb-1 flex items-baseline justify-between gap-1">
            <span className="text-xs font-semibold text-blue-700 dark:text-blue-400">
              Low Entropy
            </span>
            <span className="text-[10.5px] text-slate-500 dark:text-slate-400">
              <KatexInline tex="S \approx 0" />
            </span>
          </div>
          <EntropyPanelSvg mode="low" />
          <div className="mt-1.5 space-y-0.5 border-t border-slate-200/70 dark:border-slate-700/70 pt-1.5 text-center text-[10.5px] text-slate-600 dark:text-slate-300">
            <div>
              Ordered crystal (<KatexInline tex="T \to 0\;\mathrm{K}" />)
            </div>
            <div>
              <KatexInline tex="W = 1 \implies S = k_B \ln 1 = 0" />
            </div>
          </div>
        </div>

        <div className="rounded-md border border-slate-200/80 dark:border-slate-700/80 bg-slate-50/40 dark:bg-slate-800/30 p-2.5">
          <div className="mb-1 flex items-baseline justify-between gap-1">
            <span className="text-xs font-semibold text-amber-700 dark:text-amber-400">
              Intermediate Entropy
            </span>
            <span className="text-[10.5px] text-slate-500 dark:text-slate-400">
              <KatexInline tex="S(\mathrm{l}) > S(\mathrm{s})" />
            </span>
          </div>
          <EntropyPanelSvg mode="mid" />
          <div className="mt-1.5 space-y-0.5 border-t border-slate-200/70 dark:border-slate-700/70 pt-1.5 text-center text-[10.5px] text-slate-600 dark:text-slate-300">
            <div>Mobile liquid (moderate <KatexInline tex="T" />)</div>
            <div>
              Moderate <KatexInline tex="W_{\mathrm{pos}} W_{\mathrm{therm}}" />
            </div>
          </div>
        </div>

        <div className="rounded-md border border-slate-200/80 dark:border-slate-700/80 bg-slate-50/40 dark:bg-slate-800/30 p-2.5">
          <div className="mb-1 flex items-baseline justify-between gap-1">
            <span className="text-xs font-semibold text-rose-700 dark:text-rose-400">
              High Entropy
            </span>
            <span className="text-[10.5px] text-slate-500 dark:text-slate-400">
              <KatexInline tex="S(\mathrm{g, mix}) \gg S(\mathrm{l})" />
            </span>
          </div>
          <EntropyPanelSvg mode="high" />
          <div className="mt-1.5 space-y-0.5 border-t border-slate-200/70 dark:border-slate-700/70 pt-1.5 text-center text-[10.5px] text-slate-600 dark:text-slate-300">
            <div>Dispersed gas mixture (high <KatexInline tex="T" />)</div>
            <div>
              Vast <KatexInline tex="W_{\mathrm{pos}} W_{\mathrm{therm}} \gg 1" />
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Boltzmann Microstate Explorer (N = 8 particles in two chambers) */}
      <div className="rounded-md border border-slate-200/90 dark:border-slate-700/80 bg-slate-50/60 dark:bg-slate-800/35 p-3 print:hidden">
        <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
          <div className="text-xs font-semibold text-slate-800 dark:text-slate-100">
            Interactive Boltzmann Microstate Distribution (<KatexInline tex="N = 8" /> Particles)
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setNLeft(8)}
              className={`rounded border px-2 py-0.5 text-[11px] transition-colors ${
                nLeft === 8
                  ? 'border-blue-600 bg-blue-600 text-white dark:border-blue-500 dark:bg-blue-500'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              Low <KatexInline tex="S" />: <KatexInline tex="(8, 0)" />
            </button>
            <button
              type="button"
              onClick={() => setNLeft(6)}
              className={`rounded border px-2 py-0.5 text-[11px] transition-colors ${
                nLeft === 6
                  ? 'border-amber-600 bg-amber-600 text-white dark:border-amber-500 dark:bg-amber-500'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              Intermediate: <KatexInline tex="(6, 2)" />
            </button>
            <button
              type="button"
              onClick={() => setNLeft(4)}
              className={`rounded border px-2 py-0.5 text-[11px] transition-colors ${
                nLeft === 4
                  ? 'border-rose-600 bg-rose-600 text-white dark:border-rose-500 dark:bg-rose-500'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              High <KatexInline tex="S" />: <KatexInline tex="(4, 4)" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 items-center gap-3 lg:grid-cols-12">
          {/* Two-Chamber Spatial Box */}
          <div className="lg:col-span-4">
            <svg
              viewBox="0 0 226 116"
              className="mx-auto block w-full max-w-[235px] h-auto"
              role="img"
              aria-label={`Two-chamber container with ${nLeft} particles on the left and ${nRight} on the right`}
            >
              <rect
                x={10}
                y={10}
                width={206}
                height={84}
                rx={6}
                fill="none"
                stroke="var(--diagram-ink-soft)"
                strokeWidth={1.4}
              />
              <line
                x1={113}
                y1={10}
                x2={113}
                y2={94}
                stroke="var(--diagram-muted)"
                strokeWidth={1.3}
                strokeDasharray="4 3"
              />
              {ENTROPY_LEFT_SLOTS.slice(0, nLeft).map(([x, y], idx) => (
                <circle
                  key={`pl-${idx}`}
                  cx={x}
                  cy={y}
                  r={6.2}
                  fill={BLUE}
                  fillOpacity={0.86}
                  stroke="#ffffff"
                  strokeWidth={1.1}
                />
              ))}
              {ENTROPY_RIGHT_SLOTS.slice(0, nRight).map(([x, y], idx) => (
                <circle
                  key={`pr-${idx}`}
                  cx={x}
                  cy={y}
                  r={6.2}
                  fill={ROSE}
                  fillOpacity={0.86}
                  stroke="#ffffff"
                  strokeWidth={1.1}
                />
              ))}
              <foreignObject x={14} y={96} width={96} height={18} className="overflow-visible">
                <div className="flex items-center justify-center text-[10.5px] text-slate-600 dark:text-slate-300 leading-none">
                  <KatexInline tex={`n_L = ${nLeft}`} />
                </div>
              </foreignObject>
              <foreignObject x={116} y={96} width={96} height={18} className="overflow-visible">
                <div className="flex items-center justify-center text-[10.5px] text-slate-600 dark:text-slate-300 leading-none">
                  <KatexInline tex={`n_R = ${nRight}`} />
                </div>
              </foreignObject>
            </svg>
          </div>

          {/* Clickable Multiplicity W(n_L) Bar Chart */}
          <div className="lg:col-span-4">
            <svg
              viewBox="0 0 206 118"
              className="mx-auto block w-full max-w-[220px] h-auto"
              role="img"
              aria-label="Multiplicity W as a function of particles in the left chamber"
            >
              <line x1={24} y1={92} x2={198} y2={92} stroke="var(--diagram-ink-soft)" strokeWidth={1.1} />
              <line x1={24} y1={92} x2={24} y2={14} stroke="var(--diagram-ink-soft)" strokeWidth={1.1} />
              <foreignObject x={4} y={8} width={18} height={18} className="overflow-visible">
                <div className="flex items-center justify-center text-[10px] font-medium text-slate-600 dark:text-slate-300 leading-none">
                  <KatexInline tex="W" />
                </div>
              </foreignObject>
              {[8, 7, 6, 5, 4, 3, 2, 1, 0].map((val, idx) => {
                const wVal = binomial8(val);
                const barH = Math.max(3, (wVal / 70) * 70);
                const bx = 30 + idx * 18.2;
                const active = val === nLeft;
                const fill = active
                  ? val === 4
                    ? ROSE
                    : val === 0 || val === 8
                    ? BLUE
                    : 'var(--diagram-amber)'
                  : 'var(--diagram-muted)';
                return (
                  <g
                    key={`bar-${val}`}
                    onClick={() => setNLeft(val)}
                    className="cursor-pointer"
                  >
                    <rect
                      x={bx}
                      y={92 - barH}
                      width={13}
                      height={barH}
                      rx={2}
                      fill={fill}
                      fillOpacity={active ? 0.92 : 0.45}
                    />
                    <foreignObject x={bx - 2} y={95} width={17} height={16} className="overflow-visible">
                      <div
                        className={`flex items-center justify-center text-[9.5px] leading-none ${
                          active
                            ? 'font-semibold text-slate-900 dark:text-white'
                            : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        <KatexInline tex={`${val}`} />
                      </div>
                    </foreignObject>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Live KaTeX Readout & Slider */}
          <div className="lg:col-span-4 space-y-2">
            <div className="flex items-center gap-2 text-[11px] text-slate-600 dark:text-slate-300">
              <span>
                <KatexInline tex="n_L" />:
              </span>
              <input
                type="range"
                min={0}
                max={8}
                step={1}
                value={nLeft}
                onChange={(e) => setNLeft(Number(e.target.value))}
                aria-label="Number of particles in left chamber"
                className="w-full accent-blue-600"
              />
              <span className="w-5 text-right font-medium">
                <KatexInline tex={`${nLeft}`} />
              </span>
            </div>

            <div className="space-y-1 rounded border border-slate-200/80 dark:border-slate-700/80 bg-white/90 dark:bg-slate-900/80 px-2.5 py-2 text-[11px] text-slate-700 dark:text-slate-200">
              <div className="flex items-center justify-between gap-2">
                <span className="text-slate-500 dark:text-slate-400">State:</span>
                <span className="font-medium">{regimeLabel}</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-slate-500 dark:text-slate-400">Multiplicity:</span>
                <KatexInline
                  tex={`W = \\dfrac{8!}{${nLeft}!\\,${nRight}!} = ${multiplicity}`}
                />
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-slate-500 dark:text-slate-400">Probability:</span>
                <KatexInline
                  tex={`P = \\dfrac{${multiplicity}}{256} = ${probPct}\\%`}
                />
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-slate-500 dark:text-slate-400">Boltzmann entropy:</span>
                <KatexInline tex={`\\dfrac{S}{k_B} = \\ln ${multiplicity} = ${lnW}`} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[10.5px] text-slate-600 dark:text-slate-300">
        <span className="inline-flex items-center gap-1.5">
          <span
            className="inline-block h-2.5 w-2.5 rounded-full bg-blue-500"
            aria-hidden="true"
          />
          <span>Species A / left chamber</span>
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span
            className="inline-block h-2.5 w-2.5 rounded-full bg-rose-500"
            aria-hidden="true"
          />
          <span>Species B / right chamber</span>
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span
            className="inline-block h-0.5 w-3.5 bg-emerald-600 dark:bg-emerald-400"
            aria-hidden="true"
          />
          <span>Molecular velocity vector</span>
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span
            className="inline-block h-0.5 w-3.5 bg-slate-400"
            aria-hidden="true"
          />
          <span>Quantized energy levels (<KatexInline tex="E" />)</span>
        </span>
      </div>
    </div>
  );
}

type DeviationRegime = 'positive' | 'negative' | 'ideal';

const HENRY_RAOULT_REGIMES: Record<
  DeviationRegime,
  {
    label: string;
    chi: number;
    exampleTex: string;
    forceNoteTex: string;
    relationTex: string;
  }
> = {
  positive: {
    label: 'Positive Deviation',
    chi: 0.75,
    exampleTex: '\\text{Acetone} + \\ce{CS2}\\text{ or Ethanol} + \\text{Hexane}',
    forceNoteTex: '\\text{Weaker } A\\text{-}B \\text{ than } B\\text{-}B \\text{ forces; solute escapes more readily}',
    relationTex: 'K_{H,B} > P_B^\\circ \\;\\;(\\gamma_B^\\infty = 2.12)',
  },
  negative: {
    label: 'Negative Deviation',
    chi: -0.8,
    exampleTex: '\\text{Chloroform} + \\text{Acetone}',
    forceNoteTex: '\\text{Stronger } A\\text{-}B \\text{ forces (H-bonding); solvent retains solute}',
    relationTex: 'K_{H,B} < P_B^\\circ \\;\\;(\\gamma_B^\\infty = 0.45)',
  },
  ideal: {
    label: 'Ideal Solution',
    chi: 0,
    exampleTex: '\\text{Benzene} + \\text{Toluene}',
    forceNoteTex: 'A\\text{-}B \\approx A\\text{-}A, B\\text{-}B \\text{ forces; both laws coincide everywhere}',
    relationTex: 'K_{H,B} = P_B^\\circ \\;\\;(\\gamma_B^\\infty = 1.00)',
  },
};

const HENRY_RAOULT_REGIME_KEYS: readonly DeviationRegime[] = ['positive', 'negative', 'ideal'];

const HENRY_RAOULT_YTICKS = [0, 50, 100, 150, 200] as const;
const HENRY_RAOULT_XTICKS = [0, 0.2, 0.4, 0.6, 0.8, 1.0] as const;
const HENRY_RAOULT_PRESETS = [
  { label: 'Dilute', val: 0.08 },
  { label: 'Mid', val: 0.5 },
  { label: 'Rich', val: 0.92 },
] as const;

const ENV_NEIGHBOR_SLOTS: ReadonlyArray<readonly [number, number]> = [
  [30, 20],
  [74, 16],
  [118, 18],
  [154, 24],
  [24, 52],
  [58, 48],
  [124, 48],
  [156, 56],
  [36, 78],
  [90, 78],
  [142, 78],
];

const ENV_BOND_TARGETS: ReadonlyArray<readonly [number, number]> = [
  [74, 16],
  [118, 18],
  [58, 48],
  [124, 48],
  [90, 78],
];

function MolecularEnvCard({ mode }: { mode: 'henry' | 'raoult' }) {
  const isHenry = mode === 'henry';
  const accent = isHenry ? EMERALD : BLUE;

  return (
    <div
      className={`rounded-md border p-2 ${
        isHenry
          ? 'border-emerald-200/80 dark:border-emerald-900/60 bg-emerald-50/40 dark:bg-emerald-950/20'
          : 'border-blue-200/80 dark:border-blue-900/60 bg-blue-50/40 dark:bg-blue-950/20'
      }`}
    >
      <div
        className={`text-center text-[10.5px] font-semibold ${
          isHenry ? 'text-emerald-800 dark:text-emerald-300' : 'text-blue-800 dark:text-blue-300'
        }`}
      >
        {isHenry ? 'Henry' : 'Raoult'} Limit (<KatexInline tex={isHenry ? 'x_B \\to 0' : 'x_B \\to 1'} />)
      </div>
      <svg
        viewBox="0 0 180 94"
        className="mx-auto mt-1 block w-full max-w-[175px] h-auto"
        role="img"
        aria-label={
          isHenry
            ? "Single B solute surrounded by A solvent molecules illustrating A-B interactions in Henry's law"
            : "B molecule surrounded almost exclusively by other B molecules illustrating B-B interactions in Raoult's law"
        }
      >
        <rect
          x={4}
          y={4}
          width={172}
          height={86}
          rx={6}
          fill="none"
          stroke="var(--diagram-faint)"
          strokeWidth={1}
        />
        {ENV_BOND_TARGETS.map(([nx, ny], idx) => (
          <line
            key={`${mode}-bond-${idx}`}
            x1={90}
            y1={48}
            x2={nx}
            y2={ny}
            stroke={accent}
            strokeWidth={1.3}
            strokeDasharray="3 2"
            opacity={0.85}
          />
        ))}
        {ENV_NEIGHBOR_SLOTS.map(([cx, cy], idx) => {
          const isA = isHenry || idx === 3;
          return (
            <g key={`${mode}-nb-${idx}`}>
              <circle
                cx={cx}
                cy={cy}
                r={8.5}
                fill={isA ? '#94a3b8' : BLUE}
                fillOpacity={isA ? 0.58 : 0.35}
                stroke={isA ? '#64748b' : BLUE}
                strokeWidth={1}
              />
              <text
                x={cx}
                y={cy + 3.2}
                textAnchor="middle"
                fontSize={8.5}
                fontWeight={600}
                fill="var(--diagram-ink)"
              >
                {isA ? 'A' : 'B'}
              </text>
            </g>
          );
        })}
        <circle cx={90} cy={48} r={10.5} fill={accent} stroke="#ffffff" strokeWidth={1.4} />
        <text x={90} y={51.5} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#ffffff">
          B
        </text>
      </svg>
      <div className="mt-1 text-center text-[10px] leading-snug text-slate-600 dark:text-slate-300">
        {isHenry ? (
          <>
            <KatexInline tex="B" /> sees only <KatexInline tex="A" /> (<KatexInline tex="A\text{-}B" /> forces)
            <br />
            Slope: <KatexInline tex="K_{H,B}" /> (depends on <KatexInline tex="A, B" />)
          </>
        ) : (
          <>
            <KatexInline tex="B" /> sees other <KatexInline tex="B" /> (<KatexInline tex="B\text{-}B" /> forces)
            <br />
            Slope: <KatexInline tex="P_B^\circ" /> (pure <KatexInline tex="B" /> only)
          </>
        )}
      </div>
    </div>
  );
}

function HenryVsRaoultDiagram() {
  const [regime, setRegime] = useState<DeviationRegime>('positive');
  const [probeX, setProbeX] = useState<number>(0.12);

  const cfg = HENRY_RAOULT_REGIMES[regime];
  const pStar = 100; // Pure component B vapor pressure in kPa
  const pMax = 240; // Vertical axis ceiling in kPa
  const kH = pStar * Math.exp(cfg.chi);
  const realP = (x: number) => x * Math.exp(cfg.chi * (1 - x) * (1 - x)) * pStar;

  // Plot geometry inside viewBox 0 0 436 276
  const left = 54;
  const right = 368;
  const top = 30;
  const bottom = 232;
  const plotW = right - left;
  const plotH = bottom - top;

  const toX = (x: number) => left + x * plotW;
  const toY = (p: number) => bottom - (p / pMax) * plotH;

  let realPointsStr = '';
  if (regime !== 'ideal') {
    const pts: string[] = [];
    const steps = 60;
    for (let i = 0; i <= steps; i++) {
      const x = i / steps;
      pts.push(`${toX(x).toFixed(1)},${toY(realP(x)).toFixed(1)}`);
    }
    realPointsStr = pts.join(' ');
  }

  const pRealVal = realP(probeX);
  const pRaoultVal = probeX * pStar;
  const pHenryVal = probeX * kH;
  const henryErrPct = pRealVal > 0 ? Math.abs((pHenryVal - pRealVal) / pRealVal) * 100 : 0;
  const raoultErrPct = pRealVal > 0 ? Math.abs((pRaoultVal - pRealVal) / pRealVal) * 100 : 0;

  const probePxX = toX(probeX);
  const probePxYReal = toY(pRealVal);
  const probePxYRaoult = toY(pRaoultVal);
  const probePxYHenry = toY(Math.min(pHenryVal, pMax));
  const yPStar = toY(pStar);
  const yKH = toY(kH);

  const activeZoneLabel =
    regime === 'ideal'
      ? 'Exact match (both laws)'
      : probeX <= 0.16
        ? "Dilute solute (Henry's law accurate)"
        : probeX >= 0.84
          ? "Solvent-rich (Raoult's law accurate)"
          : 'Intermediate (real curve deviates from both)';

  return (
    <div className="w-full space-y-3 py-1">
      {/* Regime selector bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 px-3 py-2">
        <div>
          <div className="text-xs font-semibold text-slate-800 dark:text-slate-100">
            Vapor Pressure of Component <KatexInline tex="B" /> Across Composition (<KatexInline tex="P_B^\circ = 100\;\mathrm{kPa}" />)
          </div>
          <div className="text-[10.5px] text-slate-500 dark:text-slate-400">
            <KatexInline tex={cfg.exampleTex} />: <KatexInline tex={cfg.forceNoteTex} />
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {HENRY_RAOULT_REGIME_KEYS.map((key) => {
            const active = regime === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setRegime(key)}
                className={`rounded border px-2 py-1 text-[10.5px] font-medium transition-colors cursor-pointer ${
                  active
                    ? 'border-blue-500 bg-blue-600 text-white'
                    : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {HENRY_RAOULT_REGIMES[key].label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main layout: Quantitative P_B vs x_B plot + interactive probe readout */}
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-12 items-start">
        {/* Quantitative SVG Plot */}
        <div className="lg:col-span-7 rounded-md border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-950/40 px-2 pt-2 pb-1.5">
          <svg
            viewBox="0 0 436 276"
            className="mx-auto block w-full max-w-[460px] h-auto"
            role="img"
            aria-label={`Partial vapor pressure of component B versus mole fraction showing Henry's law tangent at x_B = 0 and Raoult's law tangent at x_B = 1 for ${cfg.label}`}
          >
            {/* Shaded Henry (dilute) and Raoult (rich) validity bands */}
            <rect x={left} y={top} width={0.16 * plotW} height={plotH} fill={EMERALD} fillOpacity={0.09} />
            <rect x={toX(0.84)} y={top} width={0.16 * plotW} height={plotH} fill={BLUE} fillOpacity={0.09} />

            {/* Regime band labels */}
            <foreignObject x={left + 5} y={top + 4} width={116} height={20} className="overflow-visible">
              <div className="flex items-center text-[9.5px] font-medium text-emerald-700 dark:text-emerald-400 leading-none">
                Henry (<KatexInline tex="x_B \to 0" />)
              </div>
            </foreignObject>
            <foreignObject x={right - 108} y={7} width={112} height={20} className="overflow-visible">
              <div className="flex items-center justify-end text-[9.5px] font-medium text-blue-700 dark:text-blue-400 leading-none">
                Raoult (<KatexInline tex="x_B \to 1" />)
              </div>
            </foreignObject>

            {/* Horizontal grid lines */}
            {HENRY_RAOULT_YTICKS.map((val) => {
              const y = toY(val);
              return (
                <g key={`yt-${val}`}>
                  <line
                    x1={left}
                    y1={y}
                    x2={right}
                    y2={y}
                    stroke="var(--diagram-grid)"
                    strokeWidth={val === 0 ? 1.2 : 0.85}
                  />
                  <foreignObject x={8} y={y - 8} width={40} height={16} className="overflow-visible">
                    <div className="flex items-center justify-end pr-1 text-[9.5px] text-slate-500 dark:text-slate-400 leading-none">
                      <KatexInline tex={`${val}`} />
                    </div>
                  </foreignObject>
                </g>
              );
            })}

            {/* Axes */}
            <line x1={left} y1={top} x2={left} y2={bottom} stroke="var(--diagram-ink-soft)" strokeWidth={1.3} />
            <line x1={right} y1={top} x2={right} y2={bottom} stroke="var(--diagram-muted)" strokeWidth={1.1} strokeDasharray="3 3" />
            <line x1={left} y1={bottom} x2={right} y2={bottom} stroke="var(--diagram-ink-soft)" strokeWidth={1.3} />

            {/* X-axis ticks */}
            {HENRY_RAOULT_XTICKS.map((val) => {
              const x = toX(val);
              return (
                <g key={`xt-${val}`}>
                  <line x1={x} y1={bottom} x2={x} y2={bottom + 4} stroke="var(--diagram-ink-soft)" strokeWidth={1.1} />
                  <foreignObject x={x - 16} y={bottom + 6} width={32} height={16} className="overflow-visible">
                    <div className="flex items-center justify-center text-[9.5px] text-slate-600 dark:text-slate-300 leading-none">
                      <KatexInline tex={val.toFixed(1)} />
                    </div>
                  </foreignObject>
                </g>
              );
            })}

            {/* Axis titles */}
            <foreignObject x={4} y={6} width={56} height={18} className="overflow-visible">
              <div className="flex items-center text-[10px] font-medium text-slate-700 dark:text-slate-200 leading-none">
                <KatexInline tex="P_B\;(\mathrm{kPa})" />
              </div>
            </foreignObject>
            <foreignObject x={left + plotW / 2 - 78} y={bottom + 24} width={156} height={18} className="overflow-visible">
              <div className="flex items-center justify-center text-[10.5px] font-medium text-slate-700 dark:text-slate-200 leading-none">
                Mole fraction of <KatexInline tex="B" /> (<KatexInline tex="x_B" />)
              </div>
            </foreignObject>

            {/* Raoult's Law line: (0,0) -> (1, P_B^0) */}
            <line
              x1={left}
              y1={bottom}
              x2={right}
              y2={yPStar}
              stroke={BLUE}
              strokeWidth={2}
              strokeDasharray={regime === 'ideal' ? undefined : '6 4'}
            />

            {/* Henry's Law tangent at x_B = 0: (0,0) -> (1, K_{H,B}) */}
            <line
              x1={left}
              y1={bottom}
              x2={right}
              y2={yKH}
              stroke={EMERALD}
              strokeWidth={2}
              strokeDasharray="5 4"
            />

            {/* Real solution vapor pressure curve */}
            {regime !== 'ideal' && (
              <polyline
                points={realPointsStr}
                fill="none"
                stroke={ROSE}
                strokeWidth={2.5}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}

            {/* Vertical probe line and comparison dots */}
            <line
              x1={probePxX}
              y1={top}
              x2={probePxX}
              y2={bottom}
              stroke="var(--diagram-muted)"
              strokeWidth={1}
              strokeDasharray="2 2"
            />
            {regime !== 'ideal' && (
              <>
                <circle cx={probePxX} cy={probePxYHenry} r={3.6} fill={EMERALD} stroke="#ffffff" strokeWidth={1} />
                <circle cx={probePxX} cy={probePxYRaoult} r={3.6} fill={BLUE} stroke="#ffffff" strokeWidth={1} />
              </>
            )}
            <circle
              cx={probePxX}
              cy={probePxYReal}
              r={4.5}
              fill={regime === 'ideal' ? BLUE : ROSE}
              stroke="#ffffff"
              strokeWidth={1.3}
            />

            {/* Right-axis endpoint markers and labels */}
            <circle cx={right} cy={yPStar} r={4} fill={BLUE} />
            {regime === 'ideal' ? (
              <foreignObject x={right + 5} y={yPStar - 10} width={62} height={22} className="overflow-visible">
                <div className="flex items-center text-[10px] font-semibold text-blue-700 dark:text-blue-300 leading-none">
                  <KatexInline tex="K_{H,B} = P_B^\circ" />
                </div>
              </foreignObject>
            ) : (
              <>
                <circle cx={right} cy={yKH} r={4} fill="#ffffff" stroke={EMERALD} strokeWidth={2} />
                <foreignObject x={right + 6} y={yPStar - 10} width={58} height={20} className="overflow-visible">
                  <div className="flex items-center text-[10.5px] font-semibold text-blue-700 dark:text-blue-400 leading-none">
                    <KatexInline tex="P_B^\circ" />
                  </div>
                </foreignObject>
                <foreignObject x={right + 6} y={yKH - 10} width={58} height={20} className="overflow-visible">
                  <div className="flex items-center text-[10.5px] font-semibold text-emerald-700 dark:text-emerald-400 leading-none">
                    <KatexInline tex="K_{H,B}" />
                  </div>
                </foreignObject>
              </>
            )}
          </svg>

          {/* Plot Legend */}
          <div className="mt-1 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 border-t border-slate-100 dark:border-slate-800 pt-1.5 text-[10.5px] text-slate-600 dark:text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-0.5 w-4 bg-rose-600 dark:bg-rose-400" aria-hidden="true" />
              <span>
                Real <KatexInline tex="P_B = \gamma_B x_B P_B^\circ" />
              </span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span
                className="inline-block h-0.5 w-4 border-t-2 border-dashed border-emerald-600 dark:border-emerald-400"
                aria-hidden="true"
              />
              <span>
                Henry <KatexInline tex="P_B = K_{H,B} x_B" />
              </span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span
                className="inline-block h-0.5 w-4 border-t-2 border-dashed border-blue-600 dark:border-blue-400"
                aria-hidden="true"
              />
              <span>
                Raoult <KatexInline tex="P_B = x_B P_B^\circ" />
              </span>
            </span>
          </div>
        </div>

        {/* Right column: Interactive composition probe + microscopic environments */}
        <div className="lg:col-span-5 space-y-2.5">
          {/* Interactive Composition Probe */}
          <div className="rounded-md border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 p-2.5 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-1.5">
              <span className="text-[11px] font-semibold text-slate-800 dark:text-slate-100">
                Inspect Composition (<KatexInline tex={`x_B = ${probeX.toFixed(2)}`} />)
              </span>
              <div className="flex items-center gap-1">
                {HENRY_RAOULT_PRESETS.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => setProbeX(preset.val)}
                    className={`rounded border px-1.5 py-0.5 text-[10px] font-medium transition-colors cursor-pointer ${
                      Math.abs(probeX - preset.val) < 0.015
                        ? 'border-slate-800 bg-slate-800 text-white dark:border-slate-200 dark:bg-slate-200 dark:text-slate-900'
                        : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            <input
              type="range"
              min={0.02}
              max={0.98}
              step={0.02}
              value={probeX}
              onChange={(e) => setProbeX(Number(e.target.value))}
              aria-label="Solute mole fraction x_B"
              className="w-full accent-blue-600"
            />

            <div className="space-y-1 rounded border border-slate-200/80 dark:border-slate-700/80 bg-white/95 dark:bg-slate-900/80 px-2.5 py-1.5 text-[11px] text-slate-700 dark:text-slate-200">
              <div className="flex items-center justify-between gap-2">
                <span className="text-slate-500 dark:text-slate-400">Regime:</span>
                <span className="font-medium text-right">{activeZoneLabel}</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-slate-500 dark:text-slate-400">Limiting ratio:</span>
                <KatexInline tex={cfg.relationTex} />
              </div>
              <div className="flex items-center justify-between gap-2 border-t border-slate-100 dark:border-slate-800 pt-1">
                <span className="font-medium text-rose-700 dark:text-rose-400">Real vapor pressure:</span>
                <KatexInline tex={`P_B = ${pRealVal.toFixed(1)}\\;\\mathrm{kPa}`} />
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-emerald-700 dark:text-emerald-400">Henry prediction:</span>
                <span>
                  <KatexInline tex={`${pHenryVal.toFixed(1)}\\;\\mathrm{kPa}`} />{' '}
                  <span className="text-[10px] text-slate-500 dark:text-slate-400">
                    ({henryErrPct.toFixed(1)}% err)
                  </span>
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-blue-700 dark:text-blue-400">Raoult prediction:</span>
                <span>
                  <KatexInline tex={`${pRaoultVal.toFixed(1)}\\;\\mathrm{kPa}`} />{' '}
                  <span className="text-[10px] text-slate-500 dark:text-slate-400">
                    ({raoultErrPct.toFixed(1)}% err)
                  </span>
                </span>
              </div>
            </div>
          </div>

          {/* Side-by-side Molecular Environment Comparison */}
          <div className="grid grid-cols-2 gap-2">
            <MolecularEnvCard mode="henry" />
            <MolecularEnvCard mode="raoult" />
          </div>
        </div>
      </div>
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
  'ps084-robinson-scheme': {
    render: () => <Ps084RobinsonScheme />,
    defaultCaption:
      'Four-step Robinson annulation, chemoselective C1 ketalization, and dissolving-metal reduction sequence from $2$-methylcyclohexane-$1,3$-dione ($\\mathbf{A}$) and methyl vinyl ketone (MVK).',
  },
  'ps084-robinson-solution': {
    render: () => <Ps084RobinsonSolution />,
    defaultCaption:
      'Structures of triketone $\\mathbf{B}$, the Wieland-Miescher ketone ($\\mathbf{C}$), C1 monoketal $\\mathbf{D}$, and the $\\mathit{trans}$-fused decalone $\\mathbf{E}$ obtained after stereoelectronically controlled axial protonation.',
  },
  'ps085-elucidation-solution': {
    render: () => <Ps085ElucidationSolution />,
    defaultCaption:
      'Deduced structure of ethyl $4$-bromobenzoate ($\\mathbf{X}$) and its chemoselective Grignard acyl addition and Suzuki-Miyaura cross-coupling products.',
  },
  'cubic-unit-cells-diagram': {
    render: () => <CubicUnitCellsDiagram />,
    defaultCaption:
      'The three cubic Bravais unit cells: Simple Cubic ($Z = 1$, edge contact $a = 2r$), Body-Centered Cubic ($Z = 2$, body-diagonal contact $\\sqrt{3}\\,a = 4r$), and Face-Centered Cubic ($Z = 4$, face-diagonal contact $\\sqrt{2}\\,a = 4r$). Colored axes mark nearest-neighbor hard-sphere contact lines.',
  },
  'miller-planes-diagram': {
    render: () => <MillerPlanesDiagram />,
    defaultCaption:
      'Crystallographic Miller planes $(hkl)$ inside a cubic unit cell: $(100)$, $(110)$, $(111)$, and $(210)$ reference planes plus an interactive $(hkl)$ explorer. Rose dots mark fractional intercepts $(u, v, w) = \\left(\\dfrac{1}{h}, \\dfrac{1}{k}, \\dfrac{1}{l}\\right)$, dashed violet polygons show additional parallel planes in the same family, and the emerald normal vector from $O$ (or shifted origin $O\'$ for negative indices) has exact length $d_{hkl} = \\dfrac{a}{\\sqrt{h^2 + k^2 + l^2}}$.',
  },
  'entropy-low-high-diagram': {
    render: () => <EntropyStatesDiagram />,
    defaultCaption:
      'Comparison of low, intermediate, and high entropy across spatial dispersal and quantized thermal energy-level populations ($E$), together with an interactive $N = 8$ two-chamber Boltzmann microstate counter illustrating how multiplicity $W = \\dfrac{N!}{n_L!\\,n_R!}$ peaks sharply at uniform dispersal ($n_L = n_R = 4$, $S = k_B \\ln W$).',
  },
  'henry-vs-raoult-diagram': {
    render: () => <HenryVsRaoultDiagram />,
    defaultCaption:
      "Comparison of Henry's law ($P_B = K_{H,B} x_B$, tangent to the real vapor-pressure curve at $x_B \\to 0$ where dilute $B$ experiences $A\\text{-}B$ solvation) and Raoult's law ($P_B = x_B P_B^\\circ$, tangent at $x_B \\to 1$ where concentrated $B$ experiences $B\\text{-}B$ cohesion). Switch between positive deviation ($K_{H,B} > P_B^\\circ$), negative deviation ($K_{H,B} < P_B^\\circ$), and an ideal solution ($K_{H,B} = P_B^\\circ$).",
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
  const [expanded, setExpanded] = useState(false);
  const [zoomLevel, setZoomLevel] = useState<number>(1);

  useEffect(() => {
    if (!expanded) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setExpanded(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [expanded]);

  const entry = DIAGRAM_REGISTRY[diagramId];
  if (!entry) {
    return (
      <div className="my-3 rounded-lg border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2 font-sans text-xs text-slate-500 dark:text-slate-400">
        Chemical diagram <code className="font-mono">{diagramId}</code> not found.
      </div>
    );
  }

  const displayCaption = caption ?? entry.defaultCaption;

  return (
    <>
      <figure className="group relative my-4 overflow-hidden rounded-xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 px-3.5 py-3 print:break-inside-avoid">
        <div className="mb-1.5 flex items-center justify-end print:hidden">
          <button
            type="button"
            onClick={() => {
              setZoomLevel(1);
              setExpanded(true);
            }}
            aria-label="Expand chemical diagram"
            className="inline-flex h-7 items-center gap-1 rounded-md border border-slate-200 bg-slate-50/90 px-2 font-sans text-[11px] font-medium text-slate-600 opacity-85 transition-all hover:border-slate-300 hover:bg-slate-100 hover:text-slate-900 hover:opacity-100 cursor-pointer dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300 dark:hover:border-slate-600 dark:hover:bg-slate-700 dark:hover:text-white"
          >
            <Maximize2 className="h-3 w-3" aria-hidden="true" />
            Expand
          </button>
        </div>

        <div className="w-full min-w-0">{entry.render()}</div>

        {displayCaption && (
          <figcaption className="mt-2.5 border-t border-slate-100 dark:border-slate-800 pt-2 text-center font-sans text-xs leading-relaxed text-slate-500 dark:text-slate-400">
            <span className="font-semibold text-slate-700 dark:text-slate-300">Figure. </span>
            {renderCaptionWithLatex(displayCaption)}
          </figcaption>
        )}
      </figure>

      {expanded && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Expanded chemical diagram"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-3 backdrop-blur-xs sm:p-6 print:hidden"
          onClick={(e) => {
            if (e.target === e.currentTarget) setExpanded(false);
          }}
        >
          <div className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-900">
            <div className="flex shrink-0 items-center justify-between gap-3 border-b border-slate-200 px-4 py-3 dark:border-slate-800">
              <span className="font-sans text-xs font-semibold text-slate-700 dark:text-slate-200">
                Diagram Inspection View
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setZoomLevel((z) => Math.max(1, Number((z - 0.25).toFixed(2))))}
                  disabled={zoomLevel <= 1}
                  aria-label="Zoom out"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 disabled:opacity-40 cursor-pointer dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                >
                  <ZoomOut className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <span className="min-w-[46px] text-center font-mono text-xs text-slate-600 tabular-nums dark:text-slate-300">
                  {Math.round(zoomLevel * 100)}%
                </span>
                <button
                  type="button"
                  onClick={() => setZoomLevel((z) => Math.min(1.75, Number((z + 0.25).toFixed(2))))}
                  disabled={zoomLevel >= 1.75}
                  aria-label="Zoom in"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 disabled:opacity-40 cursor-pointer dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                >
                  <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setExpanded(false)}
                  aria-label="Close diagram view"
                  className="ml-1 inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-auto bg-white p-5 sm:p-8 dark:bg-slate-900">
              <div
                className="mx-auto origin-top transition-transform duration-150"
                style={{ width: `${Math.round(zoomLevel * 100)}%`, maxWidth: zoomLevel === 1 ? '100%' : 'none' }}
              >
                {entry.render()}
              </div>
            </div>

            {displayCaption && (
              <div className="shrink-0 border-t border-slate-200 bg-slate-50 px-5 py-3 text-center font-sans text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
                <span className="font-semibold text-slate-800 dark:text-slate-100">Figure. </span>
                {renderCaptionWithLatex(displayCaption)}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
});
