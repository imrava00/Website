const SUPER_TO_ASCII: Record<string, string> = {
  '⁰': '0',
  '¹': '1',
  '²': '2',
  '³': '3',
  '⁴': '4',
  '⁵': '5',
  '⁶': '6',
  '⁷': '7',
  '⁸': '8',
  '⁹': '9',
};

function decodeSuperscripts(raw: string): string {
  return raw.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, (ch) => SUPER_TO_ASCII[ch] ?? ch);
}

interface ElectronConfigLatexProps {
  config: string;
  className?: string;
}

export function ElectronConfigLatex({ config, className = '' }: ElectronConfigLatexProps) {
  const tokens = config.trim().split(/\s+/);

  return (
    <span className={`font-latex inline-flex flex-wrap items-baseline gap-x-1.5 ${className}`}>
      {tokens.map((token, idx) => {
        // Core noble gas bracket like [Ar], [Xe]
        if (token.startsWith('[') && token.endsWith(']')) {
          return (
            <span key={idx} className="tracking-tight">
              {token}
            </span>
          );
        }

        // Subshell orbital like 3d¹⁰, 4s¹, 1s²
        const match = token.match(/^(\d+)([spdfg])([⁰¹²³⁴⁵⁶⁷⁸⁹]+)$/);
        if (match) {
          const [, shell, orbital, supRaw] = match;
          const occupancy = decodeSuperscripts(supRaw);
          return (
            <span key={idx} className="inline-flex items-baseline">
              <span>{shell}</span>
              <span className="font-latex-math pr-[0.5px]">{orbital}</span>
              <sup className="font-latex text-[0.72em] leading-none -top-[0.42em] relative">
                {occupancy}
              </sup>
            </span>
          );
        }

        return <span key={idx}>{token}</span>;
      })}
    </span>
  );
}
