import { Fragment, lazy, memo, Suspense, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import katex from 'katex';
import { ChevronDown, ChevronRight, Lightbulb, CheckCircle2 } from 'lucide-react';
import { KatexInline } from './KatexInline';
import { useLanguage } from '../utils/language';

const ChemDiagram = lazy(() =>
  import('./ChemDiagram').then((m) => ({ default: m.ChemDiagram }))
);

function enhanceLatexArrayTables(tex: string): string {
  let out = '';
  let idx = 0;

  while (idx < tex.length) {
    const start = tex.indexOf('\\begin{array}', idx);
    if (start === -1) {
      out += tex.slice(idx);
      break;
    }

    const before = tex.slice(0, start);
    const isMatrix = /\\left\s*(?:\[|\(|\||\\\{|\.)\s*$/.test(before);
    out += tex.slice(idx, start);

    let depth = 1;
    let scan = start + '\\begin{array}'.length;
    let endIdx = -1;
    while (scan < tex.length) {
      const nextBegin = tex.indexOf('\\begin{array}', scan);
      const nextEnd = tex.indexOf('\\end{array}', scan);
      if (nextEnd === -1) break;
      if (nextBegin !== -1 && nextBegin < nextEnd) {
        depth += 1;
        scan = nextBegin + '\\begin{array}'.length;
      } else {
        depth -= 1;
        if (depth === 0) {
          endIdx = nextEnd + '\\end{array}'.length;
          break;
        }
        scan = nextEnd + '\\end{array}'.length;
      }
    }

    if (endIdx === -1) {
      out += tex.slice(start);
      break;
    }

    const block = tex.slice(start, endIdx);
    if (isMatrix || before.includes('\\arraystretch')) {
      out += block;
    } else {
      let bodyStart = '\\begin{array}'.length;
      while (bodyStart < block.length && /\s/.test(block[bodyStart])) {
        bodyStart += 1;
      }
      if (block[bodyStart] === '{') {
        let specDepth = 1;
        bodyStart += 1;
        while (bodyStart < block.length && specDepth > 0) {
          if (block[bodyStart] === '\\') {
            bodyStart += 2;
            continue;
          }
          if (block[bodyStart] === '{') specDepth += 1;
          else if (block[bodyStart] === '}') specDepth -= 1;
          bodyStart += 1;
        }
      }

      const head = block.slice(0, bodyStart);
      const tail = '\\end{array}';
      const body = block.slice(bodyStart, block.length - tail.length);

      let res = '';
      let braceDepth = 0;
      let envDepth = 0;
      let i = 0;

      while (i < body.length) {
        if (body[i] === '{') {
          braceDepth += 1;
          res += body[i];
          i += 1;
          continue;
        }
        if (body[i] === '}') {
          braceDepth = Math.max(0, braceDepth - 1);
          res += body[i];
          i += 1;
          continue;
        }
        if (body.startsWith('\\begin{', i)) {
          envDepth += 1;
          res += '\\begin{';
          i += 7;
          continue;
        }
        if (body.startsWith('\\end{', i)) {
          envDepth = Math.max(0, envDepth - 1);
          res += '\\end{';
          i += 5;
          continue;
        }
        if (braceDepth === 0 && envDepth === 0 && body.startsWith('\\\\', i)) {
          res += '\\\\';
          i += 2;
          let j = i;
          while (j < body.length && (body[j] === ' ' || body[j] === '\t')) j += 1;
          if (body[j] !== '[') {
            res += '[4pt]';
          }
          continue;
        }
        if (
          braceDepth === 0 &&
          envDepth === 0 &&
          body.startsWith('\\hline', i) &&
          !/[a-zA-Z]/.test(body[i + 6] || '')
        ) {
          res += '\\hline';
          i += 6;
          const afterHline = body.slice(i).trim();
          if (
            afterHline.length > 0 &&
            !afterHline.startsWith('\\\\') &&
            !afterHline.startsWith('\\hline')
          ) {
            res += '\\\\[-1.25em]';
          }
          continue;
        }
        res += body[i];
        i += 1;
      }

      out += `{\\def\\arraystretch{1.45}${head}${res}${tail}}`;
    }

    idx = endIdx;
  }

  return out;
}

function isStandaloneLatexTable(tex: string): boolean {
  const trimmed = tex.replace(/\\label\{[^}]*\}/g, '').trim();
  if (!trimmed.startsWith('\\begin{array}') || !trimmed.endsWith('\\end{array}')) {
    return false;
  }
  let depth = 0;
  let idx = 0;
  while (idx < trimmed.length) {
    const nextBegin = trimmed.indexOf('\\begin{array}', idx);
    const nextEnd = trimmed.indexOf('\\end{array}', idx);
    if (nextEnd === -1) return false;
    if (nextBegin !== -1 && nextBegin < nextEnd) {
      depth += 1;
      idx = nextBegin + '\\begin{array}'.length;
    } else {
      depth -= 1;
      const afterEnd = nextEnd + '\\end{array}'.length;
      if (depth === 0) {
        return afterEnd === trimmed.length;
      }
      idx = afterEnd;
    }
  }
  return false;
}

function sanitizeMathTex(tex: string): string {
  const withoutLabels = tex.replace(/\\label\{[^}]*\}/g, '').trim();
  return enhanceLatexArrayTables(withoutLabels);
}

interface KatexDisplayBlockProps {
  tex: string;
  equationNumber?: number;
}

const KatexDisplayBlock = memo(function KatexDisplayBlock({
  tex,
  equationNumber,
}: KatexDisplayBlockProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const cleanTex = useMemo(() => sanitizeMathTex(tex), [tex]);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    katex.render(cleanTex, el, {
      throwOnError: false,
      displayMode: true,
      strict: false,
      trust: false,
    });

    let lastAvailWidth = -1;
    let rafId = 0;

    const fitEquation = (force = false) => {
      const katexEl = el.querySelector<HTMLElement>('.katex');
      if (!katexEl) return;
      const katexHtmlEl = katexEl.querySelector<HTMLElement>('.katex-html');

      const avail = el.clientWidth;
      if (avail <= 0) return;
      if (!force && Math.abs(avail - lastAvailWidth) < 1) return;
      lastAvailWidth = avail;

      katexEl.style.fontSize = '';
      el.style.overflowX = 'visible';
      el.style.paddingBottom = '';

      const measureNeeded = () =>
        Math.max(
          katexEl.scrollWidth,
          katexHtmlEl?.scrollWidth ?? 0,
          el.scrollWidth
        );

      const needed = measureNeeded();

      if (needed > avail + 1) {
        const basePx = parseFloat(window.getComputedStyle(katexEl).fontSize) || 17;
        const ratio = Math.max(0.28, (avail - 6) / needed);
        const scale = Math.min(1, ratio);
        katexEl.style.fontSize = `${Math.max(7.5, basePx * scale).toFixed(2)}px`;

        const afterNeeded = measureNeeded();
        if (afterNeeded > avail + 1) {
          const curPx = parseFloat(katexEl.style.fontSize) || basePx * scale;
          const refineScale = (avail - 4) / afterNeeded;
          katexEl.style.fontSize = `${Math.max(7, curPx * refineScale).toFixed(2)}px`;
        }
      }

      el.style.overflowX = 'visible';
    };

    fitEquation(true);

    let cancelled = false;
    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(() => {
        if (rafId) window.cancelAnimationFrame(rafId);
        rafId = window.requestAnimationFrame(() => {
          rafId = 0;
          if (!cancelled) fitEquation(false);
        });
      });
      ro.observe(el);
    }

    if (typeof document !== 'undefined' && document.fonts?.ready) {
      void document.fonts.ready.then(() => {
        if (!cancelled) fitEquation(true);
      });
    }

    return () => {
      cancelled = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      ro?.disconnect();
    };
  }, [cleanTex]);

  return (
    <div
      translate="no"
      className="notranslate my-4.5 flex max-w-full items-center gap-2 overflow-x-hidden rounded-lg border border-slate-200/80 bg-slate-50/90 px-3 py-4 sm:gap-3 sm:px-5 sm:py-4.5 dark:border-slate-800 dark:bg-slate-800/55"
    >
      <div ref={ref} className="min-w-0 flex-1 text-center text-slate-900 dark:text-slate-100" />
      {equationNumber !== undefined && (
        <span className="shrink-0 font-latex text-xs text-slate-500 tabular-nums dark:text-slate-400">
          ({equationNumber})
        </span>
      )}
    </div>
  );
});

const MATH_ENV_WRAPPERS: Record<string, { inner?: string; numbered: boolean }> = {
  equation: { numbered: true },
  'equation*': { numbered: false },
  align: { inner: 'aligned', numbered: true },
  'align*': { inner: 'aligned', numbered: false },
  gather: { inner: 'gathered', numbered: true },
  'gather*': { inner: 'gathered', numbered: false },
  multline: { inner: 'gathered', numbered: true },
  'multline*': { inner: 'gathered', numbered: false },
  eqnarray: { inner: 'aligned', numbered: true },
  'eqnarray*': { inner: 'aligned', numbered: false },
};

const DIRECT_KATEX_ENVS = new Set([
  'aligned',
  'gathered',
  'split',
  'cases',
  'dcases',
  'rcases',
  'pmatrix',
  'bmatrix',
  'Bmatrix',
  'vmatrix',
  'Vmatrix',
  'matrix',
  'smallmatrix',
  'array',
  'CD',
]);

type EnvKind =
  | 'problem'
  | 'solution'
  | 'hint'
  | 'theorem'
  | 'lemma'
  | 'proposition'
  | 'corollary'
  | 'definition'
  | 'proof'
  | 'remark'
  | 'note'
  | 'example';

interface ListItemNode {
  label?: string;
  blocks: BlockNode[];
}

type TableAlign = 'left' | 'center' | 'right';

type BlockNode =
  | { type: 'heading'; level: 1 | 2 | 3; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'hr' }
  | { type: 'math'; tex: string; numbered: boolean; eqNumber?: number }
  | { type: 'chemdiagram'; diagramId: string; caption?: string }
  | { type: 'list'; ordered: boolean; start?: number; items: ListItemNode[] }
  | {
      type: 'table';
      headers: string[];
      alignments: TableAlign[];
      rows: string[][];
    }
  | {
      type: 'env';
      kind: EnvKind;
      title?: string;
      number?: number;
      children: BlockNode[];
    };

const DOC_ENVS = new Set<string>([
  'problem',
  'solution',
  'hint',
  'theorem',
  'lemma',
  'proposition',
  'corollary',
  'definition',
  'proof',
  'remark',
  'note',
  'example',
]);

interface ParseState {
  eqCounter: number;
  problemCounter: number;
  theoremCounter: number;
  enumerateAllEquations: boolean;
}

function assignMathEquationNumber(
  tex: string,
  inherentlyNumbered: boolean,
  state: ParseState
): { numbered: boolean; eqNumber?: number } {
  const shouldNumber =
    inherentlyNumbered || (state.enumerateAllEquations && !isStandaloneLatexTable(tex));
  if (!shouldNumber) {
    return { numbered: false };
  }
  state.eqCounter += 1;
  return { numbered: true, eqNumber: state.eqCounter };
}

function findClosingBrace(str: string, openBraceIdx: number): number {
  let depth = 1;
  for (let i = openBraceIdx + 1; i < str.length; i += 1) {
    if (str[i] === '\\') {
      i += 1;
      continue;
    }
    if (str[i] === '{') depth += 1;
    else if (str[i] === '}') {
      depth -= 1;
      if (depth === 0) return i;
    }
  }
  return -1;
}

function extractOptionalBracketArg(
  source: string,
  startIdx: number
): { value: string; nextIdx: number } | null {
  let pos = startIdx;
  while (pos < source.length && (source[pos] === ' ' || source[pos] === '\t')) {
    pos += 1;
  }
  if (source[pos] !== '[') return null;

  let braceDepth = 0;
  let bracketDepth = 0;
  let inDollar = false;

  for (let i = pos + 1; i < source.length; i += 1) {
    const ch = source[i];
    if (ch === '\\') {
      i += 1;
      continue;
    }
    if (ch === '$') {
      inDollar = !inDollar;
      continue;
    }
    if (ch === '{') {
      braceDepth += 1;
      continue;
    }
    if (ch === '}' && braceDepth > 0) {
      braceDepth -= 1;
      continue;
    }
    if (!inDollar && braceDepth === 0) {
      if (ch === '[') {
        bracketDepth += 1;
      } else if (ch === ']') {
        if (bracketDepth === 0) {
          return {
            value: source.slice(pos + 1, i),
            nextIdx: i + 1,
          };
        }
        bracketDepth -= 1;
      }
    }
  }

  return null;
}

function findMatchingEnvEnd(source: string, envName: string, searchFrom: number): number {
  const beginToken = `\\begin{${envName}}`;
  const endToken = `\\end{${envName}}`;
  let depth = 1;
  let pos = searchFrom;

  while (pos < source.length) {
    const nextBegin = source.indexOf(beginToken, pos);
    const nextEnd = source.indexOf(endToken, pos);
    if (nextEnd === -1) return -1;
    if (nextBegin !== -1 && nextBegin < nextEnd) {
      depth += 1;
      pos = nextBegin + beginToken.length;
    } else {
      depth -= 1;
      if (depth === 0) return nextEnd;
      pos = nextEnd + endToken.length;
    }
  }
  return -1;
}

function isAsciiLetter(ch: string | undefined): boolean {
  return !!ch && ((ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z'));
}

function splitLatexItems(content: string): Array<{ label?: string; body: string }> {
  const rawItems: Array<{ label?: string; body: string }> = [];
  let envDepth = 0;
  let currentLabel: string | undefined;
  let itemStart = -1;
  let i = 0;

  while (i < content.length) {
    if (content[i] === '\\') {
      if (content.startsWith('\\begin{', i)) {
        const close = content.indexOf('}', i + 7);
        if (close !== -1) {
          envDepth += 1;
          i = close + 1;
          continue;
        }
      }
      if (content.startsWith('\\end{', i)) {
        const close = content.indexOf('}', i + 5);
        if (close !== -1) {
          envDepth = Math.max(0, envDepth - 1);
          i = close + 1;
          continue;
        }
      }
      if (
        envDepth === 0 &&
        content.startsWith('\\item', i) &&
        !isAsciiLetter(content[i + 5])
      ) {
        if (itemStart !== -1) {
          const body = content.slice(itemStart, i).trim();
          if (body || currentLabel) {
            rawItems.push({ label: currentLabel, body });
          }
        }
        const opt = extractOptionalBracketArg(content, i + 5);
        if (opt) {
          currentLabel = opt.value.trim() || undefined;
          itemStart = opt.nextIdx;
          i = opt.nextIdx;
        } else {
          currentLabel = undefined;
          itemStart = i + 5;
          i += 5;
        }
        continue;
      }
      i += 2;
      continue;
    }
    i += 1;
  }

  if (itemStart !== -1) {
    const body = content.slice(itemStart).trim();
    if (body || currentLabel) {
      rawItems.push({ label: currentLabel, body });
    }
  } else {
    const fallback = content.trim();
    if (fallback) {
      rawItems.push({ body: fallback });
    }
  }

  return rawItems;
}

function splitParagraphWithDisplayMath(rawParagraph: string, state: ParseState): BlockNode[] {
  const out: BlockNode[] = [];
  let textStart = 0;
  let i = 0;
  let inInlineDollar = false;
  let inInlineParen = false;

  const pushPara = (slice: string) => {
    const cleaned = slice.replace(/\\label\{[^}]*\}/g, '').trim();
    if (cleaned) {
      out.push({ type: 'paragraph', text: cleaned });
    }
  };

  while (i < rawParagraph.length) {
    if (rawParagraph[i] === '\\') {
      if (!inInlineDollar && !inInlineParen && rawParagraph.startsWith('\\[', i)) {
        const closeIdx = rawParagraph.indexOf('\\]', i + 2);
        if (closeIdx !== -1) {
          pushPara(rawParagraph.slice(textStart, i));
          const mathTex = rawParagraph.slice(i + 2, closeIdx).trim();
          if (mathTex) {
            const { numbered, eqNumber } = assignMathEquationNumber(mathTex, false, state);
            out.push({ type: 'math', tex: mathTex, numbered, eqNumber });
          }
          i = closeIdx + 2;
          textStart = i;
          continue;
        }
      }
      if (!inInlineDollar && rawParagraph.startsWith('\\(', i)) {
        inInlineParen = true;
        i += 2;
        continue;
      }
      if (inInlineParen && rawParagraph.startsWith('\\)', i)) {
        inInlineParen = false;
        i += 2;
        continue;
      }
      i += 2;
      continue;
    }

    if (!inInlineParen && rawParagraph.startsWith('$$', i)) {
      if (!inInlineDollar) {
        const closeIdx = rawParagraph.indexOf('$$', i + 2);
        if (closeIdx !== -1) {
          pushPara(rawParagraph.slice(textStart, i));
          const mathTex = rawParagraph.slice(i + 2, closeIdx).trim();
          if (mathTex) {
            const { numbered, eqNumber } = assignMathEquationNumber(mathTex, false, state);
            out.push({ type: 'math', tex: mathTex, numbered, eqNumber });
          }
          i = closeIdx + 2;
          textStart = i;
          continue;
        }
      }
    }

    if (!inInlineParen && rawParagraph[i] === '$') {
      inInlineDollar = !inInlineDollar;
      i += 1;
      continue;
    }

    i += 1;
  }

  pushPara(rawParagraph.slice(textStart));
  return out;
}

function parseBlocks(source: string, state: ParseState): BlockNode[] {
  const nodes: BlockNode[] = [];
  const text = source.replace(/\r\n/g, '\n');
  let cursor = 0;

  const flushParagraphBuffer = (buf: string[]) => {
    const joined = buf.join('\n').trim();
    if (!joined) return;
    nodes.push(...splitParagraphWithDisplayMath(joined, state));
  };

  let paraBuf: string[] = [];

  while (cursor < text.length) {
    const lineEnd = text.indexOf('\n', cursor);
    const rawLine = lineEnd === -1 ? text.slice(cursor) : text.slice(cursor, lineEnd);
    const trimmed = rawLine.trim();

    if (trimmed.startsWith('%')) {
      cursor = lineEnd === -1 ? text.length : lineEnd + 1;
      continue;
    }

    const envBeginMatch = trimmed.match(/^\\begin\{([a-zA-Z*]+)\}/);
    if (envBeginMatch) {
      const envName = envBeginMatch[1];
      const beginTag = `\\begin{${envName}}`;
      const beginTagIdx = text.indexOf(beginTag, cursor);
      const afterBeginBrace = beginTagIdx + beginTag.length;

      const optArg = extractOptionalBracketArg(text, afterBeginBrace);
      const optTitle = optArg ? optArg.value.trim() : undefined;
      const afterBeginTag = optArg ? optArg.nextIdx : afterBeginBrace;

      const endIdx = findMatchingEnvEnd(text, envName, afterBeginTag);
      if (endIdx !== -1) {
        flushParagraphBuffer(paraBuf);
        paraBuf = [];

        const innerRaw = text.slice(afterBeginTag, endIdx).trim();
        const endTokenLen = `\\end{${envName}}`.length;
        const afterEnd = endIdx + endTokenLen;
        const nextLineBreak = text.indexOf('\n', afterEnd);
        const trailingOnLine =
          nextLineBreak === -1 ? text.slice(afterEnd) : text.slice(afterEnd, nextLineBreak);
        cursor =
          trailingOnLine.trim().length === 0
            ? nextLineBreak === -1
              ? text.length
              : nextLineBreak + 1
            : afterEnd;

        if (envName in MATH_ENV_WRAPPERS) {
          const spec = MATH_ENV_WRAPPERS[envName];
          const tex = spec.inner
            ? `\\begin{${spec.inner}}\n${innerRaw}\n\\end{${spec.inner}}`
            : innerRaw;
          const { numbered, eqNumber } = assignMathEquationNumber(tex, spec.numbered, state);
          nodes.push({ type: 'math', tex, numbered, eqNumber });
          continue;
        }

        if (DIRECT_KATEX_ENVS.has(envName)) {
          const tex = `\\begin{${envName}}\n${innerRaw}\n\\end{${envName}}`;
          const { numbered, eqNumber } = assignMathEquationNumber(tex, false, state);
          nodes.push({
            type: 'math',
            tex,
            numbered,
            eqNumber,
          });
          continue;
        }

        if (envName === 'itemize' || envName === 'enumerate') {
          const rawItems = splitLatexItems(innerRaw);
          const parsedItems: ListItemNode[] = rawItems.map((item) => ({
            label: item.label,
            blocks: parseBlocks(item.body, state),
          }));
          nodes.push({
            type: 'list',
            ordered: envName === 'enumerate',
            items: parsedItems,
          });
          continue;
        }

        if (DOC_ENVS.has(envName)) {
          const kind = envName as EnvKind;
          let number: number | undefined;
          if (kind === 'problem') {
            state.problemCounter += 1;
            number = state.problemCounter;
          } else if (
            kind === 'theorem' ||
            kind === 'lemma' ||
            kind === 'proposition' ||
            kind === 'corollary' ||
            kind === 'definition'
          ) {
            state.theoremCounter += 1;
            number = state.theoremCounter;
          }
          nodes.push({
            type: 'env',
            kind,
            title: optTitle || undefined,
            number,
            children: parseBlocks(innerRaw, state),
          });
          continue;
        }

        nodes.push(...parseBlocks(innerRaw, state));
        continue;
      }
    }

    if (trimmed.startsWith('$$') || trimmed.startsWith('\\[')) {
      const isBracket = trimmed.startsWith('\\[');
      const openTok = isBracket ? '\\[' : '$$';
      const closeTok = isBracket ? '\\]' : '$$';
      const openIdx = text.indexOf(openTok, cursor);
      const closeIdx = text.indexOf(closeTok, openIdx + openTok.length);
      if (closeIdx !== -1) {
        flushParagraphBuffer(paraBuf);
        paraBuf = [];
        const mathContent = text.slice(openIdx + openTok.length, closeIdx).trim();
        if (mathContent) {
          const { numbered, eqNumber } = assignMathEquationNumber(mathContent, false, state);
          nodes.push({ type: 'math', tex: mathContent, numbered, eqNumber });
        }
        const afterClose = closeIdx + closeTok.length;
        const nextNl = text.indexOf('\n', afterClose);
        const trailingOnLine =
          nextNl === -1 ? text.slice(afterClose) : text.slice(afterClose, nextNl);
        cursor =
          trailingOnLine.trim().length === 0
            ? nextNl === -1
              ? text.length
              : nextNl + 1
            : afterClose;
        continue;
      }
    }

    if (!trimmed) {
      flushParagraphBuffer(paraBuf);
      paraBuf = [];
      cursor = lineEnd === -1 ? text.length : lineEnd + 1;
      continue;
    }

    if (trimmed === '---' || trimmed === '\\hrule') {
      flushParagraphBuffer(paraBuf);
      paraBuf = [];
      nodes.push({ type: 'hr' });
      cursor = lineEnd === -1 ? text.length : lineEnd + 1;
      continue;
    }

    if (trimmed.includes('|') && lineEnd !== -1) {
      const splitTableCells = (line: string): string[] => {
        let s = line.trim();
        if (s.startsWith('|')) s = s.slice(1);
        if (s.endsWith('|') && !s.endsWith('\\|')) s = s.slice(0, -1);
        const cells: string[] = [];
        let cur = '';
        let inMath = false;
        for (let i = 0; i < s.length; i += 1) {
          const ch = s[i];
          if (ch === '\\' && i + 1 < s.length) {
            if (!inMath && s[i + 1] === '|') {
              cur += '|';
            } else {
              cur += ch + s[i + 1];
            }
            i += 1;
            continue;
          }
          if (ch === '$' && s[i + 1] !== '$') {
            inMath = !inMath;
            cur += ch;
            continue;
          }
          if (ch === '|' && !inMath) {
            cells.push(cur.trim());
            cur = '';
            continue;
          }
          cur += ch;
        }
        cells.push(cur.trim());
        return cells;
      };

      const parseSeparatorRow = (line: string): TableAlign[] | null => {
        const s = line.trim();
        if (!s.includes('|')) return null;
        const rawCells = splitTableCells(s);
        if (rawCells.length === 0) return null;
        const aligns: TableAlign[] = [];
        for (const cell of rawCells) {
          if (!/^:?-{1,}:?$/.test(cell)) return null;
          const startsColon = cell.startsWith(':');
          const endsColon = cell.endsWith(':');
          if (startsColon && endsColon) aligns.push('center');
          else if (endsColon) aligns.push('right');
          else aligns.push('left');
        }
        return aligns;
      };

      const nextLineStart = lineEnd + 1;
      const nextLineEnd = text.indexOf('\n', nextLineStart);
      const nextLineRaw =
        nextLineEnd === -1 ? text.slice(nextLineStart) : text.slice(nextLineStart, nextLineEnd);
      const alignments = parseSeparatorRow(nextLineRaw);
      const headers = alignments ? splitTableCells(trimmed) : [];
      if (
        alignments &&
        headers.length === alignments.length &&
        (headers.length >= 2 || (trimmed.startsWith('|') && trimmed.endsWith('|')))
      ) {
        flushParagraphBuffer(paraBuf);
        paraBuf = [];
        const rows: string[][] = [];
        let tblCursor = nextLineEnd === -1 ? text.length : nextLineEnd + 1;
        while (tblCursor < text.length) {
          const rEnd = text.indexOf('\n', tblCursor);
          const rRaw = rEnd === -1 ? text.slice(tblCursor) : text.slice(tblCursor, rEnd);
          const rTrim = rRaw.trim();
          if (!rTrim || !rTrim.includes('|')) break;
          if (
            rTrim.startsWith('$$') ||
            rTrim.startsWith('\\begin{') ||
            rTrim.startsWith('\\chemdiagram') ||
            /^#{1,3}\s+/.test(rTrim)
          ) {
            break;
          }
          const cells = splitTableCells(rTrim);
          while (cells.length < headers.length) cells.push('');
          rows.push(cells.slice(0, headers.length));
          tblCursor = rEnd === -1 ? text.length : rEnd + 1;
        }
        nodes.push({ type: 'table', headers, alignments, rows });
        cursor = tblCursor;
        continue;
      }
    }

    if (trimmed.startsWith('\\chemdiagram')) {
      const cmdLen = '\\chemdiagram'.length;
      const optCaption = extractOptionalBracketArg(trimmed, cmdLen);
      let afterOpt = optCaption ? optCaption.nextIdx : cmdLen;
      while (afterOpt < trimmed.length && (trimmed[afterOpt] === ' ' || trimmed[afterOpt] === '\t')) {
        afterOpt += 1;
      }
      if (trimmed[afterOpt] === '{') {
        const closeIdx = findClosingBrace(trimmed, afterOpt);
        if (closeIdx !== -1 && trimmed.slice(closeIdx + 1).trim() === '') {
          const diagramId = trimmed.slice(afterOpt + 1, closeIdx).trim();
          if (diagramId) {
            flushParagraphBuffer(paraBuf);
            paraBuf = [];
            nodes.push({
              type: 'chemdiagram',
              diagramId,
              caption: optCaption?.value.trim() || undefined,
            });
            cursor = lineEnd === -1 ? text.length : lineEnd + 1;
            continue;
          }
        }
      }
    }

    const latexSecPrefix = trimmed.match(/^\\(section|subsection|subsubsection|paragraph)\*?\{/);
    if (latexSecPrefix) {
      const openBraceIdx = latexSecPrefix[0].length - 1;
      const closeBraceIdx = findClosingBrace(trimmed, openBraceIdx);
      if (closeBraceIdx !== -1) {
        const trailing = trimmed.slice(closeBraceIdx + 1).replace(/\\label\{[^}]*\}/g, '').trim();
        if (trailing === '') {
          flushParagraphBuffer(paraBuf);
          paraBuf = [];
          const level =
            latexSecPrefix[1] === 'section'
              ? 1
              : latexSecPrefix[1] === 'subsection'
              ? 2
              : 3;
          nodes.push({
            type: 'heading',
            level,
            text: trimmed.slice(openBraceIdx + 1, closeBraceIdx).trim(),
          });
          cursor = lineEnd === -1 ? text.length : lineEnd + 1;
          continue;
        }
      }
    }

    const mdHeadMatch = trimmed.match(/^(#{1,3})\s+(.+)$/);
    if (mdHeadMatch) {
      flushParagraphBuffer(paraBuf);
      paraBuf = [];
      const level = Math.min(3, mdHeadMatch[1].length) as 1 | 2 | 3;
      nodes.push({ type: 'heading', level, text: mdHeadMatch[2].trim() });
      cursor = lineEnd === -1 ? text.length : lineEnd + 1;
      continue;
    }

    if (/^[-*]\s+/.test(trimmed) || /^\d+\.\s+/.test(trimmed)) {
      flushParagraphBuffer(paraBuf);
      paraBuf = [];
      const parseMdList = (
        startPos: number,
        baseIndent: number
      ): { node: Extract<BlockNode, { type: 'list' }>; nextPos: number } => {
        const firstNl = text.indexOf('\n', startPos);
        const firstRaw = firstNl === -1 ? text.slice(startPos) : text.slice(startPos, firstNl);
        const firstMatch = firstRaw.match(/^(\s*)(?:([-*])|(\d+)\.)\s+(.+)$/);
        const ordered = Boolean(firstMatch && firstMatch[3] !== undefined);
        const start =
          ordered && firstMatch?.[3] ? Number.parseInt(firstMatch[3], 10) : undefined;
        const items: ListItemNode[] = [];
        let listCursor = startPos;

        while (listCursor < text.length) {
          const nl = text.indexOf('\n', listCursor);
          const rawLn = nl === -1 ? text.slice(listCursor) : text.slice(listCursor, nl);
          const m = rawLn.match(/^(\s*)(?:([-*])|(\d+)\.)\s+(.+)$/);
          if (!m) break;
          const indent = m[1].length;
          const lineOrdered = m[3] !== undefined;

          if (indent < baseIndent) break;
          if (indent > baseIndent) {
            if (items.length === 0) break;
            const child = parseMdList(listCursor, indent);
            items[items.length - 1].blocks.push(child.node);
            listCursor = child.nextPos;
            continue;
          }
          if (lineOrdered !== ordered) break;

          items.push({ blocks: [{ type: 'paragraph', text: m[4].trim() }] });
          listCursor = nl === -1 ? text.length : nl + 1;
        }
        return { node: { type: 'list', ordered, start, items }, nextPos: listCursor };
      };

      const initialIndent = rawLine.match(/^(\s*)/)?.[1].length ?? 0;
      const parsed = parseMdList(cursor, initialIndent);
      nodes.push(parsed.node);
      cursor = parsed.nextPos;
      continue;
    }

    paraBuf.push(rawLine);
    cursor = lineEnd === -1 ? text.length : lineEnd + 1;
  }

  flushParagraphBuffer(paraBuf);
  return nodes;
}

function renderInlineRichText(text: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  let i = 0;
  let buf = '';
  let keyIdx = 0;

  const flushText = () => {
    if (buf.length > 0) {
      nodes.push(<Fragment key={`t-${keyIdx++}`}>{buf}</Fragment>);
      buf = '';
    }
  };

  while (i < text.length) {
    if (text[i] === '$' && text[i + 1] !== '$') {
      let end = i + 1;
      while (end < text.length) {
        if (text[end] === '\\') {
          end += 2;
          continue;
        }
        if (text[end] === '$') break;
        end += 1;
      }
      if (end < text.length && text[end] === '$' && end > i + 1) {
        flushText();
        const inlineTex = sanitizeMathTex(text.slice(i + 1, end));
        nodes.push(
          <KatexInline
            key={`m-${keyIdx++}`}
            tex={inlineTex}
            className={inlineTex.length > 18 ? 'katex-wrap' : ''}
          />
        );
        i = end + 1;
        continue;
      }
    }

    if (text.startsWith('\\(', i)) {
      const end = text.indexOf('\\)', i + 2);
      if (end !== -1) {
        flushText();
        const inlineTex = sanitizeMathTex(text.slice(i + 2, end));
        nodes.push(
          <KatexInline
            key={`m-${keyIdx++}`}
            tex={inlineTex}
            className={inlineTex.length > 18 ? 'katex-wrap' : ''}
          />
        );
        i = end + 2;
        continue;
      }
    }

    if (text.startsWith('\\ce{', i) || text.startsWith('\\pu{', i)) {
      const close = findClosingBrace(text, i + 3);
      if (close !== -1) {
        flushText();
        const inlineTex = text.slice(i, close + 1);
        nodes.push(
          <KatexInline
            key={`ce-${keyIdx++}`}
            tex={inlineTex}
            className={inlineTex.length > 18 ? 'katex-wrap' : ''}
          />
        );
        i = close + 1;
        continue;
      }
    }

    const cmdMatch = text.slice(i).match(/^\\(textbf|textit|emph|texttt|underline)\{/);
    if (cmdMatch) {
      const cmd = cmdMatch[1];
      const braceStart = i + cmdMatch[0].length - 1;
      const braceEnd = findClosingBrace(text, braceStart);
      if (braceEnd !== -1) {
        flushText();
        const inner = text.slice(braceStart + 1, braceEnd);
        const rendered = renderInlineRichText(inner);
        if (cmd === 'textbf') {
          nodes.push(
            <strong key={`b-${keyIdx++}`} className="font-semibold text-slate-900 dark:text-slate-100">
              {rendered}
            </strong>
          );
        } else if (cmd === 'texttt') {
          nodes.push(
            <code
              key={`c-${keyIdx++}`}
              className="rounded bg-slate-100 px-1.5 py-0.5 font-latex-tt text-[0.9em] text-slate-800 dark:bg-slate-800 dark:text-slate-200"
            >
              {inner}
            </code>
          );
        } else if (cmd === 'underline') {
          nodes.push(
            <span key={`u-${keyIdx++}`} className="underline underline-offset-4">
              {rendered}
            </span>
          );
        } else {
          nodes.push(
            <em key={`e-${keyIdx++}`} className="italic">
              {rendered}
            </em>
          );
        }
        i = braceEnd + 1;
        continue;
      }
    }

    if (text.startsWith('**', i)) {
      const end = text.indexOf('**', i + 2);
      if (end !== -1 && end > i + 2) {
        flushText();
        nodes.push(
          <strong key={`mb-${keyIdx++}`} className="font-semibold text-slate-900 dark:text-slate-100">
            {renderInlineRichText(text.slice(i + 2, end))}
          </strong>
        );
        i = end + 2;
        continue;
      }
    }

    if (
      text[i] === '*' &&
      text[i + 1] !== '*' &&
      text[i + 1] !== undefined &&
      !/\s/.test(text[i + 1])
    ) {
      let end = i + 1;
      let inInlineMath = false;
      while (end < text.length) {
        if (text[end] === '\\') {
          end += 2;
          continue;
        }
        if (text[end] === '$' && text[end + 1] !== '$') {
          inInlineMath = !inInlineMath;
          end += 1;
          continue;
        }
        if (
          !inInlineMath &&
          text[end] === '*' &&
          text[end + 1] !== '*' &&
          text[end - 1] !== '*'
        ) {
          break;
        }
        end += 1;
      }
      if (end < text.length && text[end] === '*' && end > i + 1 && !/\s/.test(text[end - 1])) {
        flushText();
        nodes.push(
          <em key={`mi-${keyIdx++}`} className="italic">
            {renderInlineRichText(text.slice(i + 1, end))}
          </em>
        );
        i = end + 1;
        continue;
      }
    }

    if (text[i] === '`') {
      const end = text.indexOf('`', i + 1);
      if (end !== -1 && end > i + 1) {
        flushText();
        nodes.push(
          <code
            key={`mc-${keyIdx++}`}
            className="rounded bg-slate-100 px-1.5 py-0.5 font-latex-tt text-[0.9em] text-slate-800 dark:bg-slate-800 dark:text-slate-200"
          >
            {text.slice(i + 1, end)}
          </code>
        );
        i = end + 1;
        continue;
      }
    }

    if (text.startsWith('\\\\', i)) {
      flushText();
      nodes.push(<br key={`br-${keyIdx++}`} />);
      i += 2;
      continue;
    }
    if (
      text[i] === '\\' &&
      i + 1 < text.length &&
      ['%', '&', '$', '#', '_', '{', '}'].includes(text[i + 1])
    ) {
      buf += text[i + 1];
      i += 2;
      continue;
    }

    if (text.startsWith('---', i)) {
      buf += '—';
      i += 3;
      continue;
    }
    if (text.startsWith('--', i)) {
      buf += '–';
      i += 2;
      continue;
    }
    if (text.startsWith('``', i)) {
      buf += '“';
      i += 2;
      continue;
    }
    if (text.startsWith("''", i)) {
      buf += '”';
      i += 2;
      continue;
    }

    buf += text[i];
    i += 1;
  }

  flushText();
  return nodes;
}

export const LatexInlineText = memo(function LatexInlineText({ text }: { text: string }) {
  return <>{renderInlineRichText(text)}</>;
});

interface EnvBlockViewProps {
  node: Extract<BlockNode, { type: 'env' }>;
  defaultRevealSolutions: boolean;
}

function ProblemClusterView({
  problem,
  attachments,
  defaultRevealSolutions,
}: {
  problem: Extract<BlockNode, { type: 'env' }>;
  attachments: Array<Extract<BlockNode, { type: 'env' }>>;
  defaultRevealSolutions: boolean;
}) {
  const { t } = useLanguage();
  const [openIndices, setOpenIndices] = useState<Record<number, boolean>>(() => {
    const init: Record<number, boolean> = {};
    attachments.forEach((att, idx) => {
      if (att.kind === 'solution' && defaultRevealSolutions) {
        init[idx] = true;
      }
    });
    return init;
  });

  useEffect(() => {
    setOpenIndices((prev) => {
      const next = { ...prev };
      attachments.forEach((att, idx) => {
        if (att.kind === 'solution') {
          next[idx] = defaultRevealSolutions;
        }
      });
      return next;
    });
  }, [defaultRevealSolutions, attachments]);

  const toggleIndex = (idx: number) => {
    setOpenIndices((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <div className="my-5 rounded-lg border border-slate-200 bg-paper first:mt-0 dark:border-slate-800 dark:bg-slate-900/80">
      <div className="flex flex-wrap items-baseline gap-2 rounded-t-lg border-b border-slate-100 bg-slate-50/70 px-4 py-3 sm:px-6 dark:border-slate-800 dark:bg-slate-900">
        <span className="text-[13.5px] font-bold text-blue-700 dark:text-blue-400">
          {t('Problem', 'Soal')} {problem.number ?? ''}
        </span>
        {problem.title && (
          <span className="font-latex text-base font-bold text-slate-900 dark:text-slate-100">
            {renderInlineRichText(problem.title)}
          </span>
        )}
      </div>

      <div className="px-4 py-4 text-[16.5px] leading-[1.82] text-slate-700 sm:px-6 sm:py-5 sm:text-[17px] dark:text-slate-300">
        <BlockList nodes={problem.children} defaultRevealSolutions={defaultRevealSolutions} />
      </div>

      {attachments.length > 0 && (
        <div className="rounded-b-lg border-t border-slate-100 bg-slate-50/40 dark:border-slate-800 dark:bg-slate-950/50">
          <div className="flex flex-wrap items-center gap-2 px-4 py-2.5 sm:px-6">
            {attachments.map((att, idx) => {
              const isHint = att.kind === 'hint';
              const isOpen = !!openIndices[idx];
              const label = isHint ? t('Hint', 'Petunjuk') : t('Solution', 'Solusi');
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => toggleIndex(idx)}
                  aria-expanded={isOpen}
                  className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                    isOpen
                      ? isHint
                        ? 'border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-700/70 dark:bg-amber-950/60 dark:text-amber-200'
                        : 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-700/70 dark:bg-emerald-950/60 dark:text-emerald-200'
                      : 'border-slate-200 bg-paper text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
                  }`}
                >
                  {isHint ? (
                    <Lightbulb className="h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                  ) : (
                    <CheckCircle2
                      className="h-3.5 w-3.5 shrink-0 text-emerald-700 dark:text-emerald-400"
                      aria-hidden="true"
                    />
                  )}
                  <span>
                    {isOpen ? t(`Hide ${label}`, `Sembunyikan ${label}`) : t(`Show ${label}`, `Tampilkan ${label}`)}
                    {att.title ? ` · ${att.title}` : ''}
                  </span>
                  {isOpen ? (
                    <ChevronDown className="h-3.5 w-3.5 shrink-0 opacity-70" aria-hidden="true" />
                  ) : (
                    <ChevronRight className="h-3.5 w-3.5 shrink-0 opacity-70" aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </div>

          {attachments.map((att, idx) => {
            if (!openIndices[idx]) return null;
            const isHint = att.kind === 'hint';
            return (
              <div
                key={`body-${idx}`}
                className={`border-t px-4 py-4 text-[16.5px] leading-[1.82] text-slate-700 last:rounded-b-lg sm:px-6 sm:py-5 sm:text-[17px] dark:text-slate-300 ${
                  isHint
                    ? 'border-amber-200/70 bg-amber-50/30 dark:border-amber-800/60 dark:bg-amber-950/30'
                    : 'border-emerald-200/70 bg-emerald-50/25 dark:border-emerald-800/60 dark:bg-emerald-950/30'
                }`}
              >
                <p
                  className={`mb-2 text-[13px] font-bold ${
                    isHint ? 'text-amber-700 dark:text-amber-400' : 'text-emerald-700 dark:text-emerald-400'
                  }`}
                >
                  {isHint ? t('Hint', 'Petunjuk') : t('Solution', 'Solusi')}
                </p>
                <BlockList nodes={att.children} defaultRevealSolutions={defaultRevealSolutions} />
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function EnvBlockView({ node, defaultRevealSolutions }: EnvBlockViewProps) {
  const { t } = useLanguage();
  const isCollapsible = node.kind === 'solution' || node.kind === 'hint';
  const [open, setOpen] = useState(
    node.kind === 'solution' ? defaultRevealSolutions : false
  );

  useEffect(() => {
    if (node.kind === 'solution') {
      setOpen(defaultRevealSolutions);
    }
  }, [defaultRevealSolutions, node.kind]);

  const labelMap: Record<EnvKind, string> = {
    problem: `${t('Problem', 'Soal')} ${node.number ?? ''}`.trim(),
    solution: t('Solution', 'Solusi'),
    hint: t('Hint', 'Petunjuk'),
    theorem: `${t('Theorem', 'Teorema')} ${node.number ?? ''}`.trim(),
    lemma: `${t('Lemma', 'Lema')} ${node.number ?? ''}`.trim(),
    proposition: `${t('Proposition', 'Proposisi')} ${node.number ?? ''}`.trim(),
    corollary: `${t('Corollary', 'Akibat')} ${node.number ?? ''}`.trim(),
    definition: `${t('Definition', 'Definisi')} ${node.number ?? ''}`.trim(),
    proof: t('Proof', 'Bukti'),
    remark: t('Remark', 'Catatan'),
    note: t('Note', 'Catatan'),
    example: t('Example', 'Contoh'),
  };

  const baseLabel = labelMap[node.kind];

  if (isCollapsible) {
    const isHint = node.kind === 'hint';
    return (
      <div
        className={`my-3 rounded-lg border ${
          isHint
            ? 'border-amber-200 bg-amber-50/40 dark:border-amber-800/60 dark:bg-amber-950/30'
            : 'border-emerald-200 bg-emerald-50/30 dark:border-emerald-800/60 dark:bg-emerald-950/30'
        }`}
      >
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="flex w-full items-center justify-between px-3.5 py-2.5 text-left text-xs font-semibold text-slate-900 cursor-pointer dark:text-slate-100"
        >
          <span className="inline-flex flex-wrap items-center gap-2">
            {isHint ? (
              <Lightbulb className="h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden="true" />
            ) : (
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
            )}
            <span>
              {open ? t(`Hide ${baseLabel}`, `Sembunyikan ${baseLabel}`) : t(`Show ${baseLabel}`, `Tampilkan ${baseLabel}`)}
              {node.title && (
                <>
                  {' · '}
                  {renderInlineRichText(node.title)}
                </>
              )}
            </span>
          </span>
          {open ? (
            <ChevronDown className="h-3.5 w-3.5 shrink-0 text-slate-500 dark:text-slate-400" aria-hidden="true" />
          ) : (
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-500 dark:text-slate-400" aria-hidden="true" />
          )}
        </button>

        {open && (
          <div className="border-t border-slate-200/70 px-4 py-4 text-[16.5px] leading-[1.82] text-slate-700 sm:px-6 sm:py-5 sm:text-[17px] dark:border-slate-800 dark:text-slate-300">
            <BlockList nodes={node.children} defaultRevealSolutions={defaultRevealSolutions} />
          </div>
        )}
      </div>
    );
  }

  const isProof = node.kind === 'proof';

  return (
    <div
      className={`my-5 rounded-lg border px-4 py-4 sm:px-6 sm:py-5 ${
        isProof
          ? 'border-slate-200/80 bg-slate-50/50 dark:border-slate-800 dark:bg-slate-900/70'
          : 'border-blue-200/80 bg-blue-50/25 dark:border-blue-800/60 dark:bg-blue-950/30'
      }`}
    >
      <div className="flex flex-wrap items-baseline gap-2 border-b border-slate-100 pb-2 dark:border-slate-800">
        <span className="text-[13.5px] font-bold text-slate-900 dark:text-slate-100">{baseLabel}</span>
        {node.title && (
          <span className="font-latex text-base font-bold text-slate-900 dark:text-slate-100">
            {renderInlineRichText(node.title)}
          </span>
        )}
      </div>
      <div className="mt-2.5 text-base leading-[1.75] text-slate-700 sm:text-[16.5px] dark:text-slate-300">
        <BlockList nodes={node.children} defaultRevealSolutions={defaultRevealSolutions} />
        {isProof && (
          <div className="mt-2 flex justify-end text-slate-500 dark:text-slate-400">
            <KatexInline tex="\square" />
          </div>
        )}
      </div>
    </div>
  );
}

type RenderEntry =
  | { kind: 'block'; node: BlockNode }
  | {
      kind: 'cluster';
      problem: Extract<BlockNode, { type: 'env' }>;
      attachments: Array<Extract<BlockNode, { type: 'env' }>>;
    };

function groupRenderEntries(nodes: BlockNode[]): RenderEntry[] {
  const entries: RenderEntry[] = [];
  for (let i = 0; i < nodes.length; i += 1) {
    const cur = nodes[i];
    if (cur.type === 'env' && cur.kind === 'problem') {
      const attachments: Array<Extract<BlockNode, { type: 'env' }>> = [];
      while (i + 1 < nodes.length) {
        const next = nodes[i + 1];
        if (next.type === 'env' && (next.kind === 'hint' || next.kind === 'solution')) {
          attachments.push(next);
          i += 1;
        } else {
          break;
        }
      }
      entries.push({ kind: 'cluster', problem: cur, attachments });
    } else {
      entries.push({ kind: 'block', node: cur });
    }
  }
  return entries;
}

function BlockList({
  nodes,
  defaultRevealSolutions,
  activeProblemNumber = null,
  nested = false,
}: {
  nodes: BlockNode[];
  defaultRevealSolutions: boolean;
  activeProblemNumber?: number | null;
  nested?: boolean;
}) {
  const entries = useMemo(() => {
    const grouped = groupRenderEntries(nodes);
    if (activeProblemNumber == null) return grouped;
    return grouped.filter(
      (entry) => entry.kind === 'cluster' && entry.problem.number === activeProblemNumber
    );
  }, [nodes, activeProblemNumber]);

  return (
    <>
      {entries.map((entry, idx) => {
        if (entry.kind === 'cluster') {
          return (
            <ProblemClusterView
              key={`cluster-${entry.problem.number ?? idx}`}
              problem={entry.problem}
              attachments={entry.attachments}
              defaultRevealSolutions={defaultRevealSolutions}
            />
          );
        }
        const node = entry.node;
        if (node.type === 'hr') {
          return <hr key={idx} className="my-4 border-slate-200 dark:border-slate-800" />;
        }
        if (node.type === 'heading') {
          if (node.level === 1) {
            return (
              <h2
                key={idx}
                className="mt-5 mb-2.5 font-latex text-lg font-bold tracking-tight text-slate-900 first:mt-0 dark:text-slate-100"
              >
                {renderInlineRichText(node.text)}
              </h2>
            );
          }
          if (node.level === 2) {
            return (
              <h3
                key={idx}
                className="mt-4 mb-2 font-latex text-base font-bold text-slate-900 first:mt-0 dark:text-slate-100"
              >
                {renderInlineRichText(node.text)}
              </h3>
            );
          }
          return (
            <h4 key={idx} className="mt-3 mb-1.5 text-sm font-bold text-slate-900 first:mt-0 dark:text-slate-100">
              {renderInlineRichText(node.text)}
            </h4>
          );
        }
        if (node.type === 'math') {
          return (
            <KatexDisplayBlock
              key={idx}
              tex={node.tex}
              equationNumber={node.eqNumber}
            />
          );
        }
        if (node.type === 'chemdiagram') {
          return (
            <Suspense
              key={idx}
              fallback={
                <div className="my-3 h-36 animate-pulse rounded-lg border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900" />
              }
            >
              <ChemDiagram
                diagramId={node.diagramId}
                caption={node.caption}
              />
            </Suspense>
          );
        }
        if (node.type === 'list') {
          const listClass = `${nested ? 'my-1.5 space-y-1.5' : 'my-3.5 space-y-2.5'} pl-6 text-[16.5px] leading-[1.82] text-slate-700 sm:text-[17px] dark:text-slate-300 ${
            node.ordered ? 'list-decimal' : nested ? 'list-[circle]' : 'list-disc'
          }`;
          const listChildren = node.items.map((item, itemIdx) => {
            if (item.blocks.length === 1 && item.blocks[0].type === 'paragraph') {
              return (
                <li key={itemIdx}>
                  {item.label && (
                    <strong className="mr-1.5 font-semibold text-slate-900 dark:text-slate-100">
                      {renderInlineRichText(item.label)}
                    </strong>
                  )}
                  {renderInlineRichText(item.blocks[0].text)}
                </li>
              );
            }
            return (
              <li key={itemIdx}>
                {item.label && (
                  <div className="mb-1 font-semibold text-slate-900 dark:text-slate-100">
                    {renderInlineRichText(item.label)}
                  </div>
                )}
                <BlockList
                  nodes={item.blocks}
                  defaultRevealSolutions={defaultRevealSolutions}
                  nested
                />
              </li>
            );
          });
          if (node.ordered) {
            return (
              <ol
                key={idx}
                start={node.start && node.start !== 1 ? node.start : undefined}
                className={listClass}
              >
                {listChildren}
              </ol>
            );
          }
          return (
            <ul key={idx} className={listClass}>
              {listChildren}
            </ul>
          );
        }
        if (node.type === 'table') {
          const alignClass = (align: TableAlign | undefined) =>
            align === 'center'
              ? 'text-center'
              : align === 'right'
              ? 'text-right'
              : 'text-left';
          return (
            <div
              key={idx}
              className="my-4 overflow-x-auto rounded-lg border border-slate-200 bg-paper dark:border-slate-800 dark:bg-slate-900/40"
            >
              <table className="w-full min-w-[520px] border-collapse text-left text-[14px] leading-[1.6] sm:text-[14.5px]">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50/95 text-[13px] font-semibold text-slate-800 dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-100">
                    {node.headers.map((header, hIdx) => (
                      <th
                        key={hIdx}
                        className={`px-3.5 py-3 align-bottom ${alignClass(node.alignments[hIdx])}`}
                      >
                        {renderInlineRichText(header)}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/90 dark:divide-slate-800">
                  {node.rows.map((row, rIdx) => (
                    <tr
                      key={rIdx}
                      className="transition-colors hover:bg-slate-50/60 dark:hover:bg-slate-800/40"
                    >
                      {node.headers.map((_, cIdx) => (
                        <td
                          key={cIdx}
                          className={`px-3.5 py-3 align-top text-slate-700 dark:text-slate-300 ${
                            cIdx === 0 ? 'font-medium text-slate-900 dark:text-slate-100' : ''
                          } ${alignClass(node.alignments[cIdx])}`}
                        >
                          {renderInlineRichText(row[cIdx] ?? '')}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }
        if (node.type === 'env') {
          return (
            <EnvBlockView
              key={idx}
              node={node}
              defaultRevealSolutions={defaultRevealSolutions}
            />
          );
        }
        return (
          <p key={idx} className="my-3.5 text-[16.5px] leading-[1.82] text-slate-700 first:mt-0 last:mb-0 sm:text-[17px] dark:text-slate-300">
            {renderInlineRichText(node.text)}
          </p>
        );
      })}
    </>
  );
}

export function countDisplayEquations(
  source: string,
  enumerateAllEquations = true
): number {
  if (!source) return 0;
  const state: ParseState = {
    eqCounter: 0,
    problemCounter: 0,
    theoremCounter: 0,
    enumerateAllEquations,
  };
  parseBlocks(source, state);
  return state.eqCounter;
}

interface LatexDocumentProps {
  source: string;
  defaultRevealSolutions?: boolean;
  activeProblemNumber?: number | null;
  onProblemCountChange?: (count: number) => void;
  enumerateAllEquations?: boolean;
  equationStartNumber?: number;
}

export const LatexDocument = memo(function LatexDocument({
  source,
  defaultRevealSolutions = false,
  activeProblemNumber = null,
  onProblemCountChange,
  enumerateAllEquations = false,
  equationStartNumber = 1,
}: LatexDocumentProps) {
  const { blocks, problemCount } = useMemo(() => {
    const state: ParseState = {
      eqCounter: Math.max(0, equationStartNumber - 1),
      problemCounter: 0,
      theoremCounter: 0,
      enumerateAllEquations,
    };
    const parsed = parseBlocks(source, state);
    return { blocks: parsed, problemCount: state.problemCounter };
  }, [source, enumerateAllEquations, equationStartNumber]);

  useEffect(() => {
    onProblemCountChange?.(problemCount);
  }, [problemCount, onProblemCountChange]);

  return (
    <div className="academic-prose max-w-none min-w-0">
      <BlockList
        nodes={blocks}
        defaultRevealSolutions={defaultRevealSolutions}
        activeProblemNumber={activeProblemNumber}
      />
    </div>
  );
});
