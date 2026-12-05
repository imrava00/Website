import { ELEMENTS } from '../data/elements';

const VALID_ELEMENTS = new Set(ELEMENTS.map((e) => e.symbol));

export interface Fraction {
  num: bigint;
  den: bigint;
}

function absBigInt(a: bigint): bigint {
  return a < 0n ? -a : a;
}

export function gcdBigInt(a: bigint, b: bigint): bigint {
  let x = absBigInt(a);
  let y = absBigInt(b);
  while (y !== 0n) {
    const t = x % y;
    x = y;
    y = t;
  }
  return x === 0n ? 1n : x;
}

export function lcmBigInt(a: bigint, b: bigint): bigint {
  if (a === 0n || b === 0n) return 0n;
  return absBigInt((a / gcdBigInt(a, b)) * b);
}

export function makeFrac(num: bigint | number, den: bigint | number = 1n): Fraction {
  let n = typeof num === 'bigint' ? num : BigInt(num);
  let d = typeof den === 'bigint' ? den : BigInt(den);
  if (d === 0n) {
    throw new Error('Division by zero in rational arithmetic');
  }
  if (d < 0n) {
    n = -n;
    d = -d;
  }
  if (n === 0n) {
    return { num: 0n, den: 1n };
  }
  const g = gcdBigInt(n, d);
  return { num: n / g, den: d / g };
}

export function addFrac(a: Fraction, b: Fraction): Fraction {
  return makeFrac(a.num * b.den + b.num * a.den, a.den * b.den);
}

export function subFrac(a: Fraction, b: Fraction): Fraction {
  return makeFrac(a.num * b.den - b.num * a.den, a.den * b.den);
}

export function mulFrac(a: Fraction, b: Fraction): Fraction {
  return makeFrac(a.num * b.num, a.den * b.den);
}

export function divFrac(a: Fraction, b: Fraction): Fraction {
  return makeFrac(a.num * b.den, a.den * b.num);
}

export function negFrac(a: Fraction): Fraction {
  return { num: -a.num, den: a.den };
}

export function isZeroFrac(a: Fraction): boolean {
  return a.num === 0n;
}

export function formatFracPlain(a: Fraction): string {
  if (a.den === 1n) return a.num.toString();
  return `${a.num.toString()}/${a.den.toString()}`;
}

export function formatFracTex(a: Fraction): string {
  if (a.den === 1n) return a.num.toString();
  const sign = a.num < 0n ? '-' : '';
  return `${sign}\\dfrac{${absBigInt(a.num).toString()}}{${a.den.toString()}}`;
}

export interface ParsedSpecies {
  raw: string;
  formulaClean: string;
  phase: string | null;
  charge: number;
  atoms: Record<string, number>;
  tex: string;
}

function mergeAtoms(target: Record<string, number>, src: Record<string, number>, mult: number) {
  for (const [el, count] of Object.entries(src)) {
    target[el] = (target[el] ?? 0) + count * mult;
  }
}

function parseFormulaSegment(segment: string): Record<string, number> {
  const stack: Array<Record<string, number>> = [{}];
  const openBrackets: string[] = [];
  let i = 0;

  while (i < segment.length) {
    const ch = segment[i];

    if (ch === '(' || ch === '[' || ch === '{') {
      stack.push({});
      openBrackets.push(ch);
      i += 1;
      continue;
    }

    if (ch === ')' || ch === ']' || ch === '}') {
      if (stack.length <= 1 || openBrackets.length === 0) {
        throw new Error(`Unmatched closing bracket "${ch}" in "${segment}"`);
      }
      const open = openBrackets.pop();
      const expected = open === '(' ? ')' : open === '[' ? ']' : '}';
      if (ch !== expected) {
        throw new Error(`Mismatched bracket "${open}...${ch}" in "${segment}"`);
      }
      i += 1;
      let numStr = '';
      while (i < segment.length && /\d/.test(segment[i])) {
        numStr += segment[i];
        i += 1;
      }
      const mult = numStr ? Number.parseInt(numStr, 10) : 1;
      if (mult <= 0) {
        throw new Error(`Invalid stoichiometric subscript "${numStr}" in "${segment}"`);
      }
      const popped = stack.pop()!;
      mergeAtoms(stack[stack.length - 1], popped, mult);
      continue;
    }

    if (/[A-Z]/.test(ch)) {
      let symbol = ch;
      i += 1;
      while (i < segment.length && /[a-z]/.test(segment[i])) {
        symbol += segment[i];
        i += 1;
      }
      if (!VALID_ELEMENTS.has(symbol)) {
        throw new Error(`Unknown chemical element symbol "${symbol}" in "${segment}"`);
      }
      let numStr = '';
      while (i < segment.length && /\d/.test(segment[i])) {
        numStr += segment[i];
        i += 1;
      }
      const count = numStr ? Number.parseInt(numStr, 10) : 1;
      if (count <= 0) {
        throw new Error(`Invalid subscript "${numStr}" for element "${symbol}"`);
      }
      const top = stack[stack.length - 1];
      top[symbol] = (top[symbol] ?? 0) + count;
      continue;
    }

    throw new Error(`Unexpected character "${ch}" in formula "${segment}"`);
  }

  if (stack.length !== 1) {
    throw new Error(`Unclosed bracket in formula "${segment}"`);
  }

  return stack[0];
}

function formulaToTex(formula: string, charge: number, phase: string | null): string {
  // Replace hydrate dots cleanly and format digits after symbols or closing brackets as subscripts
  const parts = formula.split(/[·.*]/);
  const formattedParts = parts.map((part) => {
    const leadMatch = part.match(/^(\d+)(.*)$/);
    const prefix = leadMatch ? leadMatch[1] : '';
    const body = leadMatch ? leadMatch[2] : part;
    const withSubs = body.replace(/([A-Za-z)\]}])(\d+)/g, '$1_{$2}');
    return `${prefix}\\mathrm{${withSubs}}`;
  });

  let tex = formattedParts.join(' \\cdot ');
  if (charge !== 0) {
    const absQ = Math.abs(charge);
    const sign = charge > 0 ? '+' : '-';
    const qStr = absQ === 1 ? sign : `${absQ}${sign}`;
    tex += `^{${qStr}}`;
  }
  if (phase) {
    tex += `\\mathrm{${phase}}`;
  }
  return tex;
}

export function parseSpecies(rawInput: string): ParsedSpecies {
  let token = rawInput.trim();
  if (!token) {
    throw new Error('Empty species found near a "+" or reaction arrow.');
  }

  // Strip optional leading integer stoichiometric coefficient if user pasted an existing one
  token = token.replace(/^\d+\s+/, '');

  // Check optional state/phase suffix (s), (l), (g), (aq)
  let phase: string | null = null;
  const phaseMatch = token.match(/(\((?:s|l|g|aq)\))$/i);
  if (phaseMatch) {
    phase = phaseMatch[1].toLowerCase();
    token = token.slice(0, -phaseMatch[1].length).trim();
  }

  // Parse trailing ionic charge
  let charge = 0;
  // Special case: free electron e- or e^-
  if (/^e\^?-$/i.test(token)) {
    return {
      raw: rawInput.trim(),
      formulaClean: 'e',
      phase,
      charge: -1,
      atoms: {},
      tex: phase ? `\\mathrm{e}^{-}\\mathrm{${phase}}` : `\\mathrm{e}^{-}`,
    };
  }

  // Pattern 1: explicit caret charge like ^2-, ^-, ^3+, ^+, ^{2-}, ^{+3}
  const caretMatch = token.match(/\^\{?(\d*[+-]|[+-]\d*)\}?$/);
  if (caretMatch) {
    const qBody = caretMatch[1];
    const sign = qBody.includes('-') ? -1 : 1;
    const numDigits = qBody.replace(/[+-]/g, '');
    const mag = numDigits ? Number.parseInt(numDigits, 10) : 1;
    charge = sign * mag;
    token = token.slice(0, -caretMatch[0].length);
  } else {
    // Pattern 2: parenthesized trailing charge like (2-), (3+), (+), (-)
    const parenChargeMatch = token.match(/\((\d*[+-])\)$/);
    if (parenChargeMatch) {
      const qBody = parenChargeMatch[1];
      const sign = qBody.includes('-') ? -1 : 1;
      const numDigits = qBody.replace(/[+-]/g, '');
      const mag = numDigits ? Number.parseInt(numDigits, 10) : 1;
      charge = sign * mag;
      token = token.slice(0, -parenChargeMatch[0].length);
    } else {
      // Pattern 3: bare trailing + or - (e.g. H+, OH-, NH4+, MnO4-)
      const bareSignMatch = token.match(/([+-])$/);
      if (bareSignMatch) {
        charge = bareSignMatch[1] === '-' ? -1 : 1;
        token = token.slice(0, -1);
      }
    }
  }

  const formulaClean = token.trim();
  if (!formulaClean) {
    throw new Error(`Missing chemical formula in "${rawInput}"`);
  }

  // Support hydrate dot notation (e.g. CuSO4·5H2O, CuSO4.5H2O, or CuSO4*5H2O)
  const segments = formulaClean.split(/[·.*]/);
  const totalAtoms: Record<string, number> = {};
  for (const seg of segments) {
    if (!seg) {
      throw new Error(`Invalid dot notation in "${rawInput}"`);
    }
    const leadMatch = seg.match(/^(\d+)(.+)$/);
    const segMult = leadMatch ? Number.parseInt(leadMatch[1], 10) : 1;
    const segFormula = leadMatch ? leadMatch[2] : seg;
    const segAtoms = parseFormulaSegment(segFormula);
    mergeAtoms(totalAtoms, segAtoms, segMult);
  }

  return {
    raw: rawInput.trim(),
    formulaClean,
    phase,
    charge,
    atoms: totalAtoms,
    tex: formulaToTex(formulaClean, charge, phase),
  };
}

function splitReactionSide(sideText: string): string[] {
  const trimmed = sideText.trim();
  if (!trimmed) return [];

  // Split on "+" that separates distinct chemical species (never splitting inside ^2+ or {...} or (...+))
  const tokens: string[] = [];
  let current = '';
  let depth = 0;

  for (let i = 0; i < trimmed.length; i += 1) {
    const ch = trimmed[i];
    if (ch === '(' || ch === '[' || ch === '{') {
      depth += 1;
      current += ch;
      continue;
    }
    if (ch === ')' || ch === ']' || ch === '}') {
      depth = Math.max(0, depth - 1);
      current += ch;
      continue;
    }

    if (ch === '+' && depth === 0) {
      const prevChar = i > 0 ? trimmed[i - 1] : '';
      const rest = trimmed.slice(i + 1);
      // Treat "+" as an ionic charge (not a species separator) when:
      // 1. Immediately preceded by "^" (e.g. Fe^+2)
      // 2. Trailing at the end of the reaction side (e.g. H+)
      // 3. Followed (after optional whitespace) by another "+" (e.g. Fe^2+ + H+ or H++OH-)
      // 4. Immediately followed by a phase state like (aq), (s), (l), (g)
      const isTrailingCharge =
        prevChar === '^' ||
        /^\s*$/.test(rest) ||
        /^\s*\+/.test(rest) ||
        /^\((?:s|l|g|aq)\)(?:\s|$|\+)/i.test(rest);

      const isSeparator =
        !isTrailingCharge &&
        current.trim().length > 0 &&
        (/\s/.test(prevChar) ||
          /^\s/.test(rest) ||
          /^(?:\d*[A-Z[{]|e\^?-)/.test(rest) ||
          /^\(/.test(rest));

      if (isSeparator) {
        tokens.push(current.trim());
        current = '';
        continue;
      }
    }
    current += ch;
  }

  if (current.trim()) {
    tokens.push(current.trim());
  }
  return tokens;
}

export interface RrefStep {
  stepNumber: number;
  kind: 'swap' | 'scale' | 'eliminate';
  operationTex: string;
  pivotRow: number;
  pivotCol: number;
  targetRow: number;
  swapRow?: number;
  matrix: Fraction[][];
}

export interface BalancedEquationResult {
  reactants: ParsedSpecies[];
  products: ParsedSpecies[];
  rowLabels: string[]; // element symbols (+ optional 'Charge (q)')
  matrix: Fraction[][]; // m rows x n cols (reactants +, products -)
  rrefMatrix: Fraction[][];
  rrefSteps: RrefStep[];
  pivotCols: number[];
  freeCols: number[];
  rank: number;
  nullity: number;
  basisVectors: Fraction[][]; // exact rational basis vectors of ker(A)
  basisIntegerVectors: bigint[][]; // normalized integer form of each basis vector
  coefficients: bigint[] | null; // minimal positive integer solution if unique/found
  linearEquationsTex: string[];
  balancedEquationTex: string | null;
  balancedEquationPlain: string | null;
  status: 'unique' | 'infinite' | 'trivial-only' | 'invalid-signs';
  statusMessage: string;
}

function cloneFracMatrix(mat: Fraction[][]): Fraction[][] {
  return mat.map((row) => row.map((cell) => ({ ...cell })));
}

function isOneFrac(a: Fraction): boolean {
  return a.num === 1n && a.den === 1n;
}

function isNegOneFrac(a: Fraction): boolean {
  return a.num === -1n && a.den === 1n;
}

function vectorToMinPositiveIntegers(vec: Fraction[]): bigint[] | null {
  if (vec.every(isZeroFrac)) return null;

  // Check if all non-zero entries share the same sign, and none are zero
  const hasZero = vec.some(isZeroFrac);
  const nonZeroSigns = new Set(vec.filter((v) => !isZeroFrac(v)).map((v) => (v.num > 0n ? 1 : -1)));
  if (nonZeroSigns.size !== 1) return null;

  const signMult = nonZeroSigns.has(-1) ? -1n : 1n;
  let commonDen = 1n;
  for (const v of vec) {
    commonDen = lcmBigInt(commonDen, v.den);
  }

  const scaled = vec.map((v) => signMult * v.num * (commonDen / v.den));
  let commonGcd = 0n;
  for (const x of scaled) {
    if (x !== 0n) {
      commonGcd = commonGcd === 0n ? absBigInt(x) : gcdBigInt(commonGcd, x);
    }
  }
  if (commonGcd === 0n) return null;
  const reduced = scaled.map((x) => x / commonGcd);
  if (hasZero) return null;
  return reduced;
}

function vectorToMinIntegers(vec: Fraction[]): bigint[] {
  let commonDen = 1n;
  for (const v of vec) {
    commonDen = lcmBigInt(commonDen, v.den);
  }
  const scaled = vec.map((v) => v.num * (commonDen / v.den));
  let commonGcd = 0n;
  for (const x of scaled) {
    if (x !== 0n) {
      commonGcd = commonGcd === 0n ? absBigInt(x) : gcdBigInt(commonGcd, x);
    }
  }
  const div = commonGcd === 0n ? 1n : commonGcd;
  return scaled.map((x) => x / div);
}

export function balanceEquationLinearAlgebra(
  equationInput: string,
  freeWeights?: number[]
): BalancedEquationResult {
  const arrowMatch = equationInput.match(/<->|<=>|-->|->|=>|⇌|→|=/);
  if (!arrowMatch || arrowMatch.index === undefined) {
    throw new Error('Include a reaction arrow such as "->", "=>", or "=" between reactants and products.');
  }

  const lhsText = equationInput.slice(0, arrowMatch.index);
  const rhsText = equationInput.slice(arrowMatch.index + arrowMatch[0].length);

  const lhsTokens = splitReactionSide(lhsText);
  const rhsTokens = splitReactionSide(rhsText);

  if (lhsTokens.length === 0 || rhsTokens.length === 0) {
    throw new Error('Both reactant and product sides must contain at least one chemical species.');
  }

  const reactants = lhsTokens.map(parseSpecies);
  const products = rhsTokens.map(parseSpecies);
  const allSpecies = [...reactants, ...products];
  const nCols = allSpecies.length;

  // Collect ordered unique element symbols
  const elementSet = new Set<string>();
  let hasCharge = false;
  for (const sp of allSpecies) {
    for (const el of Object.keys(sp.atoms)) {
      elementSet.add(el);
    }
    if (sp.charge !== 0) hasCharge = true;
  }

  const lhsElements = new Set<string>();
  const rhsElements = new Set<string>();
  for (const r of reactants) Object.keys(r.atoms).forEach((e) => lhsElements.add(e));
  for (const p of products) Object.keys(p.atoms).forEach((e) => rhsElements.add(e));

  for (const e of lhsElements) {
    if (!rhsElements.has(e)) {
      throw new Error(`Element "${e}" appears in reactants but is missing from products.`);
    }
  }
  for (const e of rhsElements) {
    if (!lhsElements.has(e)) {
      throw new Error(`Element "${e}" appears in products but is missing from reactants.`);
    }
  }

  const rowLabels = Array.from(elementSet);
  if (hasCharge) {
    rowLabels.push('Charge (q)');
  }

  if (rowLabels.length === 0) {
    throw new Error('No conservable elements or charges detected.');
  }

  // Construct exact conservation matrix A (reactants +, products -)
  const matrix: Fraction[][] = rowLabels.map((label) => {
    return allSpecies.map((sp, colIdx) => {
      const sideSign = colIdx < reactants.length ? 1 : -1;
      const val = label === 'Charge (q)' ? sp.charge : (sp.atoms[label] ?? 0);
      return makeFrac(val * sideSign);
    });
  });

  // Format conservation equations in LaTeX
  const linearEquationsTex = rowLabels.map((label, rIdx) => {
    const lhsTerms: string[] = [];
    const rhsTerms: string[] = [];
    for (let c = 0; c < nCols; c += 1) {
      const entry = matrix[rIdx][c];
      if (isZeroFrac(entry)) continue;
      const absVal = absBigInt(entry.num);
      const coefStr = absVal === 1n ? '' : absVal.toString();
      const term = `${coefStr}x_{${c + 1}}`;
      if (c < reactants.length) {
        if (entry.num > 0n) lhsTerms.push(term);
        else rhsTerms.push(term);
      } else {
        // matrix entry is -count for products
        if (entry.num < 0n) rhsTerms.push(term);
        else lhsTerms.push(term);
      }
    }
    const lhsStr = lhsTerms.length > 0 ? lhsTerms.join(' + ') : '0';
    const rhsStr = rhsTerms.length > 0 ? rhsTerms.join(' + ') : '0';
    const rowName = label === 'Charge (q)' ? 'q' : `\\text{${label}}`;
    return `${rowName}:\\; ${lhsStr} = ${rhsStr}`;
  });

  // Gauss-Jordan Elimination to Reduced Row Echelon Form (RREF)
  const rrefMatrix: Fraction[][] = cloneFracMatrix(matrix);
  const rrefSteps: RrefStep[] = [];
  const nRows = rrefMatrix.length;
  const pivotCols: number[] = [];
  let pivotRow = 0;

  for (let col = 0; col < nCols && pivotRow < nRows; col += 1) {
    let bestRow = -1;
    for (let r = pivotRow; r < nRows; r += 1) {
      if (!isZeroFrac(rrefMatrix[r][col])) {
        bestRow = r;
        break;
      }
    }
    if (bestRow === -1) continue;

    // Swap rows
    if (bestRow !== pivotRow) {
      const tmp = rrefMatrix[pivotRow];
      rrefMatrix[pivotRow] = rrefMatrix[bestRow];
      rrefMatrix[bestRow] = tmp;
      rrefSteps.push({
        stepNumber: rrefSteps.length + 1,
        kind: 'swap',
        operationTex: `R_{${pivotRow + 1}} \\leftrightarrow R_{${bestRow + 1}}`,
        pivotRow,
        pivotCol: col,
        targetRow: pivotRow,
        swapRow: bestRow,
        matrix: cloneFracMatrix(rrefMatrix),
      });
    }

    // Scale pivot row to 1
    const pivotVal = rrefMatrix[pivotRow][col];
    if (!isOneFrac(pivotVal)) {
      const invPivot = divFrac(makeFrac(1), pivotVal);
      for (let c = col; c < nCols; c += 1) {
        rrefMatrix[pivotRow][c] = divFrac(rrefMatrix[pivotRow][c], pivotVal);
      }
      const coefTex = isNegOneFrac(invPivot)
        ? '-'
        : `${formatFracTex(invPivot)}\\,`;
      rrefSteps.push({
        stepNumber: rrefSteps.length + 1,
        kind: 'scale',
        operationTex: `R_{${pivotRow + 1}} \\leftarrow ${coefTex}R_{${pivotRow + 1}}`,
        pivotRow,
        pivotCol: col,
        targetRow: pivotRow,
        matrix: cloneFracMatrix(rrefMatrix),
      });
    }

    // Eliminate column in all other rows
    for (let r = 0; r < nRows; r += 1) {
      if (r === pivotRow || isZeroFrac(rrefMatrix[r][col])) continue;
      const factor = rrefMatrix[r][col];
      for (let c = col; c < nCols; c += 1) {
        rrefMatrix[r][c] = subFrac(rrefMatrix[r][c], mulFrac(factor, rrefMatrix[pivotRow][c]));
      }
      const isNegativeFactor = factor.num < 0n;
      const absFactor = isNegativeFactor ? negFrac(factor) : factor;
      const signStr = isNegativeFactor ? '+' : '-';
      const magTex = isOneFrac(absFactor) ? '' : `${formatFracTex(absFactor)}\\,`;
      rrefSteps.push({
        stepNumber: rrefSteps.length + 1,
        kind: 'eliminate',
        operationTex: `R_{${r + 1}} \\leftarrow R_{${r + 1}} ${signStr} ${magTex}R_{${pivotRow + 1}}`,
        pivotRow,
        pivotCol: col,
        targetRow: r,
        matrix: cloneFracMatrix(rrefMatrix),
      });
    }

    pivotCols.push(col);
    pivotRow += 1;
  }

  const pivotSet = new Set(pivotCols);
  const freeCols: number[] = [];
  for (let c = 0; c < nCols; c += 1) {
    if (!pivotSet.has(c)) freeCols.push(c);
  }

  const rank = pivotCols.length;
  const nullity = freeCols.length;

  // Compute null space basis vectors (one per free variable)
  const basisVectors: Fraction[][] = freeCols.map((freeCol) => {
    const vec: Fraction[] = Array.from({ length: nCols }, () => makeFrac(0));
    vec[freeCol] = makeFrac(1);
    for (let r = 0; r < pivotCols.length; r += 1) {
      const pCol = pivotCols[r];
      vec[pCol] = negFrac(rrefMatrix[r][freeCol]);
    }
    return vec;
  });

  const basisIntegerVectors = basisVectors.map(vectorToMinIntegers);

  const buildOutputStrings = (coefs: bigint[]) => {
    const formatSideTex = (list: ParsedSpecies[], offset: number) =>
      list
        .map((sp, idx) => {
          const c = coefs[offset + idx];
          return c === 1n ? sp.tex : `${c.toString()}\\,${sp.tex}`;
        })
        .join(' + ');

    const formatSidePlain = (list: ParsedSpecies[], offset: number) =>
      list
        .map((sp, idx) => {
          const c = coefs[offset + idx];
          return c === 1n ? sp.raw : `${c.toString()} ${sp.raw}`;
        })
        .join(' + ');

    return {
      tex: `${formatSideTex(reactants, 0)} \\;\\longrightarrow\\; ${formatSideTex(products, reactants.length)}`,
      plain: `${formatSidePlain(reactants, 0)} -> ${formatSidePlain(products, reactants.length)}`,
    };
  };

  if (nullity === 0) {
    return {
      reactants,
      products,
      rowLabels,
      matrix,
      rrefMatrix,
      rrefSteps,
      pivotCols,
      freeCols,
      rank,
      nullity,
      basisVectors,
      basisIntegerVectors,
      coefficients: null,
      linearEquationsTex,
      balancedEquationTex: null,
      balancedEquationPlain: null,
      status: 'trivial-only',
      statusMessage:
        'Full column rank (nullity = 0): only the trivial zero vector x = 0 satisfies conservation. Check your chemical formulas.',
    };
  }

  if (nullity === 1) {
    const coeffs = vectorToMinPositiveIntegers(basisVectors[0]);
    if (!coeffs) {
      return {
        reactants,
        products,
        rowLabels,
        matrix,
        rrefMatrix,
        rrefSteps,
        pivotCols,
        freeCols,
        rank,
        nullity,
        basisVectors,
        basisIntegerVectors,
        coefficients: null,
        linearEquationsTex,
        balancedEquationTex: null,
        balancedEquationPlain: null,
        status: 'invalid-signs',
        statusMessage:
          'Null space is 1-dimensional, but no strictly positive solution exists (one or more species have zero or opposite-sign coefficients).',
      };
    }

    const formatted = buildOutputStrings(coeffs);
    return {
      reactants,
      products,
      rowLabels,
      matrix,
      rrefMatrix,
      rrefSteps,
      pivotCols,
      freeCols,
      rank,
      nullity,
      basisVectors,
      basisIntegerVectors,
      coefficients: coeffs,
      linearEquationsTex,
      balancedEquationTex: formatted.tex,
      balancedEquationPlain: formatted.plain,
      status: 'unique',
      statusMessage: 'Unique minimal positive integer basis found in ker(A).',
    };
  }

  // Multi-dimensional null space (nullity >= 2): combine basis vectors using provided positive integer weights or [1, 1, ...]
  const combined: Fraction[] = Array.from({ length: nCols }, () => makeFrac(0));
  for (let bIdx = 0; bIdx < basisVectors.length; bIdx += 1) {
    const w = freeWeights && freeWeights[bIdx] !== undefined ? freeWeights[bIdx] : 1;
    const wFrac = makeFrac(Math.round(w));
    for (let c = 0; c < nCols; c += 1) {
      combined[c] = addFrac(combined[c], mulFrac(basisVectors[bIdx][c], wFrac));
    }
  }

  const coeffs = vectorToMinPositiveIntegers(combined);
  if (!coeffs) {
    return {
      reactants,
      products,
      rowLabels,
      matrix,
      rrefMatrix,
      rrefSteps,
      pivotCols,
      freeCols,
      rank,
      nullity,
      basisVectors,
      basisIntegerVectors,
      coefficients: null,
      linearEquationsTex,
      balancedEquationTex: null,
      balancedEquationPlain: null,
      status: 'infinite',
      statusMessage: `Nullity is ${nullity} (infinitely many linearly independent balances). Adjust free-parameter weights so all species coefficients remain positive.`,
    };
  }

  const formatted = buildOutputStrings(coeffs);
  return {
    reactants,
    products,
    rowLabels,
    matrix,
    rrefMatrix,
    rrefSteps,
    pivotCols,
    freeCols,
    rank,
    nullity,
    basisVectors,
    basisIntegerVectors,
    coefficients: coeffs,
    linearEquationsTex,
    balancedEquationTex: formatted.tex,
    balancedEquationPlain: formatted.plain,
    status: 'infinite',
    statusMessage: `Nullity is ${nullity}: this system spans a ${nullity}-dimensional subspace of balanced reactions. Adjust the free-parameter weights to explore independent stoichiometries.`,
  };
}
