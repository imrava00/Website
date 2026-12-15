const DOLLAR_SENTINEL = '\u0000DOLLAR\u0000';

const LATEX_SYMBOLS: Array<[RegExp, string]> = [
  [/\\alpha\b/g, 'α'],
  [/\\beta\b/g, 'β'],
  [/\\gamma\b/g, 'γ'],
  [/\\delta\b/g, 'δ'],
  [/\\varepsilon\b/g, 'ε'],
  [/\\epsilon\b/g, 'ε'],
  [/\\zeta\b/g, 'ζ'],
  [/\\eta\b/g, 'η'],
  [/\\theta\b/g, 'θ'],
  [/\\vartheta\b/g, 'θ'],
  [/\\iota\b/g, 'ι'],
  [/\\kappa\b/g, 'κ'],
  [/\\lambda\b/g, 'λ'],
  [/\\mu\b/g, 'μ'],
  [/\\nu\b/g, 'ν'],
  [/\\xi\b/g, 'ξ'],
  [/\\pi\b/g, 'π'],
  [/\\rho\b/g, 'ρ'],
  [/\\sigma\b/g, 'σ'],
  [/\\tau\b/g, 'τ'],
  [/\\upsilon\b/g, 'υ'],
  [/\\phi\b/g, 'φ'],
  [/\\varphi\b/g, 'φ'],
  [/\\chi\b/g, 'χ'],
  [/\\psi\b/g, 'ψ'],
  [/\\omega\b/g, 'ω'],
  [/\\Gamma\b/g, 'Γ'],
  [/\\Delta\b/g, 'Δ'],
  [/\\Theta\b/g, 'Θ'],
  [/\\Lambda\b/g, 'Λ'],
  [/\\Xi\b/g, 'Ξ'],
  [/\\Pi\b/g, 'Π'],
  [/\\Sigma\b/g, 'Σ'],
  [/\\Phi\b/g, 'Φ'],
  [/\\Psi\b/g, 'Ψ'],
  [/\\Omega\b/g, 'Ω'],
  [/\\ell\b/g, 'l'],
  [/\\hbar\b/g, 'ħ'],
  [/\\infty\b/g, '∞'],
  [/\\partial\b/g, '∂'],
  [/\\nabla\b/g, '∇'],
  [/\\times\b/g, '×'],
  [/\\cdot\b/g, '·'],
  [/\\pm\b/g, '±'],
  [/\\mp\b/g, '∓'],
  [/\\leq?\b/g, '≤'],
  [/\\geq?\b/g, '≥'],
  [/\\neq?\b/g, '≠'],
  [/\\approx\b/g, '≈'],
  [/\\equiv\b/g, '≡'],
  [/\\propto\b/g, '∝'],
  [/\\(?:to|rightarrow)\b/g, '→'],
  [/\\leftarrow\b/g, '←'],
  [/\\leftrightarrow\b/g, '↔'],
  [/\\langle\b/g, '⟨'],
  [/\\rangle\b/g, '⟩'],
  [/\\(?:degree|circ)\b/g, '°'],
];

/**
 * Converts inline TeX/LaTeX strings into clean plain text suitable for
 * native HTML attributes (`title`, `aria-label`, `<option>`) where KaTeX
 * cannot render.
 */
export function stripLatex(input: string): string {
  if (!input) return '';

  let text = input
    .replace(/\\\$/g, DOLLAR_SENTINEL)
    .replace(/\\%/g, '%')
    .replace(/\\&/g, '&')
    .replace(/\\_/g, '_')
    .replace(/\\#/g, '#');

  // Unwrap \dfrac{a}{b} and \frac{a}{b}
  for (let i = 0; i < 3; i += 1) {
    text = text.replace(/\\d?frac\{([^{}]*)\}\{([^{}]*)\}/g, '$1/$2');
  }

  // Unwrap common formatting/text wrappers
  for (let i = 0; i < 4; i += 1) {
    text = text
      .replace(/\\sqrt\{([^{}]*)\}/g, '√($1)')
      .replace(
        /\\(?:mathrm|textrm|text|textit|textbf|operatorname|mathbf|mathit|mathsf|mathcal|boldsymbol|vec|hat|bar|tilde|dot|ddot|ce)\{([^{}]*)\}/g,
        '$1'
      );
  }

  text = text
    .replace(/\\(?:left|right)\b/g, '')
    .replace(/\\(?:,|;|:|!|quad|qquad)\b/g, ' ');

  for (const [pattern, symbol] of LATEX_SYMBOLS) {
    text = text.replace(pattern, symbol);
  }

  // Remove math delimiters and any remaining command prefixes like \sin -> sin
  text = text
    .replace(/\$\$?/g, '')
    .replace(/\\(?:\(|\)|\[|\])/g, '')
    .replace(/\\([a-zA-Z]+)/g, '$1')
    .replace(/[{}]/g, '')
    .replace(/\^\{?2\}?(?![0-9a-zA-Z])/g, '²')
    .replace(/\^\{?3\}?(?![0-9a-zA-Z])/g, '³')
    .replace(new RegExp(DOLLAR_SENTINEL, 'g'), '$')
    .replace(/\s+/g, ' ')
    .trim();

  return text;
}
