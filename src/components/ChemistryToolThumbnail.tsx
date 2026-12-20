import { memo } from 'react';
import type { ChemistryToolId } from '../data/chemistryCurriculum';

interface ChemistryToolThumbnailProps {
  toolId: ChemistryToolId;
  className?: string;
}

const INK = 'var(--diagram-ink)';
const SOFT = 'var(--diagram-ink-soft)';
const MUTED = 'var(--diagram-muted)';
const FAINT = 'var(--diagram-faint)';
const GRID = 'var(--diagram-grid)';
const BLUE = 'var(--diagram-blue)';
const ROSE = 'var(--diagram-rose)';
const EMERALD = 'var(--diagram-emerald)';
const AMBER = 'var(--diagram-amber)';
const VIOLET = 'var(--diagram-violet)';

function renderSvgBody(toolId: ChemistryToolId) {
  switch (toolId) {
    case 'cathode-ray':
      return (
        <>
          <rect x="26" y="42" width="168" height="36" rx="18" fill="none" stroke={MUTED} strokeWidth="1.4" />
          <line x1="78" y1="49" x2="128" y2="49" stroke={ROSE} strokeWidth="2.2" strokeLinecap="round" />
          <line x1="78" y1="71" x2="128" y2="71" stroke={BLUE} strokeWidth="2.2" strokeLinecap="round" />
          <text x="103" y="45" textAnchor="middle" fontSize="9" fill={ROSE} fontWeight="600">+</text>
          <text x="103" y="81" textAnchor="middle" fontSize="9" fill={BLUE} fontWeight="600">-</text>
          <line x1="36" y1="60" x2="184" y2="60" stroke={FAINT} strokeWidth="1" strokeDasharray="3 3" />
          <path d="M 36 60 L 76 60 Q 126 60 182 47" fill="none" stroke={EMERALD} strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="182" cy="47" r="3.2" fill={EMERALD} />
          <circle cx="38" cy="60" r="2.5" fill={INK} />
        </>
      );

    case 'gold-foil':
      return (
        <>
          <line x1="126" y1="18" x2="126" y2="102" stroke={AMBER} strokeWidth="3.2" strokeOpacity="0.45" />
          <circle cx="126" cy="40" r="3" fill={AMBER} />
          <circle cx="126" cy="60" r="4.5" fill={AMBER} />
          <circle cx="126" cy="80" r="3" fill={AMBER} />
          <path d="M 28 32 L 194 32" fill="none" stroke={EMERALD} strokeWidth="1.5" strokeOpacity="0.7" />
          <path d="M 28 48 L 116 48 Q 130 48 188 26" fill="none" stroke={BLUE} strokeWidth="1.7" />
          <path d="M 28 60 L 112 60 Q 120 60 112 52 L 56 26" fill="none" stroke={ROSE} strokeWidth="2" />
          <path d="M 28 72 L 116 72 Q 130 72 188 94" fill="none" stroke={BLUE} strokeWidth="1.7" />
          <path d="M 28 88 L 194 88" fill="none" stroke={EMERALD} strokeWidth="1.5" strokeOpacity="0.7" />
          <circle cx="56" cy="26" r="2.6" fill={ROSE} />
        </>
      );

    case 'oil-drop':
      return (
        <>
          <line x1="52" y1="26" x2="168" y2="26" stroke={ROSE} strokeWidth="2.6" strokeLinecap="round" />
          <line x1="52" y1="94" x2="168" y2="94" stroke={BLUE} strokeWidth="2.6" strokeLinecap="round" />
          <text x="175" y="29" fontSize="10" fill={ROSE} fontWeight="600">+V</text>
          <text x="175" y="97" fontSize="10" fill={BLUE} fontWeight="600">0</text>
          <line x1="110" y1="53" x2="110" y2="33" stroke={EMERALD} strokeWidth="2" />
          <polygon points="110,30 106.5,36 113.5,36" fill={EMERALD} />
          <line x1="110" y1="67" x2="110" y2="87" stroke={ROSE} strokeWidth="2" />
          <polygon points="110,90 106.5,84 113.5,84" fill={ROSE} />
          <circle cx="110" cy="60" r="8.5" fill={AMBER} fillOpacity="0.24" stroke={AMBER} strokeWidth="2" />
          <text x="125" y="42" fontSize="9.5" fill={EMERALD} fontWeight="600">qE</text>
          <text x="125" y="83" fontSize="9.5" fill={ROSE} fontWeight="600">mg</text>
        </>
      );

    case 'flame-test':
      return (
        <>
          <path
            d="M 70 96 C 48 86 48 56 70 24 C 92 56 92 86 70 96 Z"
            fill={AMBER}
            fillOpacity="0.22"
            stroke={AMBER}
            strokeWidth="1.8"
          />
          <path
            d="M 70 94 C 59 86 60 66 70 46 C 80 66 81 86 70 94 Z"
            fill={BLUE}
            fillOpacity="0.32"
            stroke={BLUE}
            strokeWidth="1.4"
          />
          <rect x="61" y="96" width="18" height="9" rx="1.5" fill={MUTED} />
          <rect x="108" y="34" width="84" height="52" rx="5" fill={INK} fillOpacity="0.08" stroke={GRID} strokeWidth="1" />
          <line x1="120" y1="38" x2="120" y2="82" stroke={VIOLET} strokeWidth="2" />
          <line x1="134" y1="38" x2="134" y2="82" stroke={BLUE} strokeWidth="2.2" />
          <line x1="154" y1="38" x2="154" y2="82" stroke={EMERALD} strokeWidth="2" />
          <line x1="168" y1="38" x2="168" y2="82" stroke={AMBER} strokeWidth="2.8" />
          <line x1="181" y1="38" x2="181" y2="82" stroke={ROSE} strokeWidth="2.2" />
        </>
      );

    case 'spectrophotometry':
      return (
        <>
          <line x1="34" y1="92" x2="192" y2="92" stroke={MUTED} strokeWidth="1.2" />
          <line x1="34" y1="22" x2="34" y2="92" stroke={MUTED} strokeWidth="1.2" />
          <path
            d="M 36 89 C 56 89 68 85 82 54 C 92 31 102 26 112 52 C 122 76 134 58 144 63 C 156 69 168 88 190 89"
            fill={BLUE}
            fillOpacity="0.14"
            stroke={BLUE}
            strokeWidth="2.1"
          />
          <line x1="97" y1="26" x2="97" y2="92" stroke={ROSE} strokeWidth="1.2" strokeDasharray="3 3" />
          <circle cx="97" cy="34" r="3" fill={ROSE} />
          <text x="103" y="32" fontSize="9" fill={ROSE} fontWeight="600">λ max</text>
        </>
      );

    case 'rydberg-spectroscopy':
      return (
        <>
          <line x1="22" y1="64" x2="86" y2="54" stroke={INK} strokeWidth="2" />
          <polygon points="104,24 72,88 136,88" fill={BLUE} fillOpacity="0.1" stroke={SOFT} strokeWidth="1.8" strokeLinejoin="round" />
          <line x1="86" y1="54" x2="122" y2="56" stroke={MUTED} strokeWidth="1.5" strokeOpacity="0.6" />
          <line x1="122" y1="56" x2="194" y2="42" stroke={ROSE} strokeWidth="2" />
          <line x1="122" y1="57" x2="194" y2="55" stroke={EMERALD} strokeWidth="2" />
          <line x1="121" y1="59" x2="194" y2="69" stroke={BLUE} strokeWidth="2" />
          <line x1="120" y1="61" x2="194" y2="83" stroke={VIOLET} strokeWidth="2" />
        </>
      );

    case 'titration':
      return (
        <>
          <line x1="34" y1="94" x2="190" y2="94" stroke={MUTED} strokeWidth="1.2" />
          <line x1="34" y1="20" x2="34" y2="94" stroke={MUTED} strokeWidth="1.2" />
          <line x1="114" y1="22" x2="114" y2="94" stroke={EMERALD} strokeWidth="1.2" strokeDasharray="3 3" />
          <path
            d="M 38 84 C 66 82 96 79 107 72 C 113 68 114 48 120 36 C 127 28 156 26 186 25"
            fill="none"
            stroke={BLUE}
            strokeWidth="2.3"
            strokeLinecap="round"
          />
          <circle cx="114" cy="54" r="3.6" fill={ROSE} />
          <circle cx="74" cy="80" r="2.6" fill={EMERALD} />
          <text x="122" y="57" fontSize="9" fill={ROSE} fontWeight="600">V eq</text>
        </>
      );

    case 'distillation-lab':
      return (
        <>
          <line x1="36" y1="94" x2="188" y2="94" stroke={MUTED} strokeWidth="1.2" />
          <line x1="36" y1="20" x2="36" y2="94" stroke={MUTED} strokeWidth="1.2" />
          <path d="M 38 28 Q 112 36 184 86" fill="none" stroke={ROSE} strokeWidth="2" />
          <path d="M 38 28 Q 92 72 184 86" fill="none" stroke={BLUE} strokeWidth="2" />
          <polyline
            points="154,82 154,68 118,68 118,52 84,52 84,38 62,38"
            fill="none"
            stroke={EMERALD}
            strokeWidth="1.6"
          />
          <circle cx="154" cy="82" r="2.5" fill={EMERALD} />
          <circle cx="62" cy="38" r="2.5" fill={EMERALD} />
        </>
      );

    case 'chromatography-lab':
      return (
        <>
          <rect x="34" y="22" width="38" height="72" rx="3" fill="none" stroke={SOFT} strokeWidth="1.5" />
          <line x1="37" y1="84" x2="69" y2="84" stroke={MUTED} strokeWidth="1" strokeDasharray="2 2" />
          <line x1="37" y1="30" x2="69" y2="30" stroke={BLUE} strokeWidth="1" strokeDasharray="2 2" />
          <circle cx="53" cy="70" r="3.5" fill={ROSE} />
          <circle cx="53" cy="54" r="3.5" fill={EMERALD} />
          <circle cx="53" cy="39" r="3.5" fill={BLUE} />
          <line x1="88" y1="90" x2="192" y2="90" stroke={MUTED} strokeWidth="1.2" />
          <path d="M 92 89 C 102 89 106 36 112 36 C 118 36 122 89 132 89" fill={BLUE} fillOpacity="0.18" stroke={BLUE} strokeWidth="1.8" />
          <path d="M 122 89 C 134 89 139 46 146 46 C 153 46 158 89 168 89" fill={EMERALD} fillOpacity="0.18" stroke={EMERALD} strokeWidth="1.8" />
          <path d="M 156 89 C 166 89 171 58 178 58 C 185 58 188 89 192 89" fill={ROSE} fillOpacity="0.18" stroke={ROSE} strokeWidth="1.8" />
        </>
      );

    case 'gas-laws':
      return (
        <>
          <line x1="36" y1="94" x2="188" y2="94" stroke={MUTED} strokeWidth="1.2" />
          <line x1="36" y1="20" x2="36" y2="94" stroke={MUTED} strokeWidth="1.2" />
          <path d="M 48 24 Q 78 64 182 80" fill="none" stroke={ROSE} strokeWidth="1.8" />
          <path d="M 44 36 Q 74 74 182 86" fill="none" stroke={AMBER} strokeWidth="1.8" />
          <path d="M 42 50 Q 72 82 182 90" fill="none" stroke={BLUE} strokeWidth="1.8" />
          <path
            d="M 76 54 Q 108 72 146 79 L 146 94 L 76 94 Z"
            fill={BLUE}
            fillOpacity="0.14"
          />
          <circle cx="76" cy="54" r="2.8" fill={ROSE} />
          <circle cx="146" cy="79" r="2.8" fill={ROSE} />
        </>
      );

    case 'calorimetry':
      return (
        <>
          <line x1="34" y1="94" x2="190" y2="94" stroke={MUTED} strokeWidth="1.2" />
          <line x1="34" y1="20" x2="34" y2="94" stroke={MUTED} strokeWidth="1.2" />
          <path d="M 38 78 L 82 78 C 90 78 94 34 108 32 L 184 44" fill="none" stroke={ROSE} strokeWidth="2.2" strokeLinecap="round" />
          <line x1="82" y1="28" x2="108" y2="32" stroke={ROSE} strokeWidth="1.2" strokeDasharray="3 3" />
          <line x1="82" y1="30" x2="82" y2="78" stroke={EMERALD} strokeWidth="1.6" />
          <circle cx="82" cy="78" r="2.6" fill={EMERALD} />
          <circle cx="82" cy="29" r="2.6" fill={EMERALD} />
          <text x="61" y="57" fontSize="9.5" fill={EMERALD} fontWeight="600">ΔT</text>
        </>
      );

    case 'kinetics-lab':
      return (
        <>
          <line x1="34" y1="94" x2="190" y2="94" stroke={MUTED} strokeWidth="1.2" />
          <line x1="34" y1="20" x2="34" y2="94" stroke={MUTED} strokeWidth="1.2" />
          <path d="M 38 26 C 68 28 96 76 184 88" fill="none" stroke={ROSE} strokeWidth="2.1" />
          <path d="M 38 90 C 68 88 96 40 184 28" fill="none" stroke={EMERALD} strokeWidth="2.1" />
          <line x1="86" y1="58" x2="86" y2="94" stroke={MUTED} strokeWidth="1.1" strokeDasharray="3 3" />
          <circle cx="86" cy="58" r="3.2" fill={BLUE} />
          <text x="92" y="61" fontSize="9" fill={BLUE} fontWeight="600">t ½</text>
        </>
      );

    case 'galvanic-cell':
      return (
        <>
          <rect x="34" y="50" width="54" height="44" rx="4" fill={BLUE} fillOpacity="0.12" stroke={SOFT} strokeWidth="1.5" />
          <rect x="132" y="50" width="54" height="44" rx="4" fill={EMERALD} fillOpacity="0.12" stroke={SOFT} strokeWidth="1.5" />
          <rect x="46" y="42" width="10" height="40" rx="1.5" fill={BLUE} fillOpacity="0.7" />
          <rect x="164" y="42" width="10" height="40" rx="1.5" fill={AMBER} fillOpacity="0.75" />
          <path d="M 74 68 L 74 40 Q 74 32 82 32 L 138 32 Q 146 32 146 40 L 146 68" fill="none" stroke={MUTED} strokeWidth="4.5" strokeLinecap="round" strokeOpacity="0.45" />
          <path d="M 51 42 L 51 20 L 169 20 L 169 42" fill="none" stroke={INK} strokeWidth="1.5" />
          <circle cx="110" cy="20" r="8.5" fill="var(--diagram-surface)" stroke={EMERALD} strokeWidth="1.6" />
          <text x="110" y="23.5" textAnchor="middle" fontSize="9.5" fill={EMERALD} fontWeight="700">V</text>
        </>
      );

    case 'electrolysis-lab':
      return (
        <>
          <rect x="64" y="24" width="22" height="68" rx="4" fill="none" stroke={SOFT} strokeWidth="1.5" />
          <rect x="134" y="24" width="22" height="68" rx="4" fill="none" stroke={SOFT} strokeWidth="1.5" />
          <line x1="86" y1="68" x2="134" y2="68" stroke={SOFT} strokeWidth="1.5" />
          <rect x="66" y="58" width="18" height="32" rx="2" fill={BLUE} fillOpacity="0.2" />
          <rect x="136" y="42" width="18" height="48" rx="2" fill={BLUE} fillOpacity="0.2" />
          <circle cx="75" cy="70" r="2.2" fill={EMERALD} />
          <circle cx="72" cy="79" r="1.8" fill={EMERALD} />
          <circle cx="145" cy="60" r="2.2" fill={ROSE} />
          <text x="75" y="44" textAnchor="middle" fontSize="9" fill={EMERALD} fontWeight="600">2V</text>
          <text x="145" y="36" textAnchor="middle" fontSize="9" fill={ROSE} fontWeight="600">1V</text>
        </>
      );

    case 'cyclic-voltammetry':
      return (
        <>
          <line x1="30" y1="60" x2="192" y2="60" stroke={GRID} strokeWidth="1.2" />
          <line x1="112" y1="18" x2="112" y2="100" stroke={GRID} strokeWidth="1.2" strokeDasharray="3 3" />
          <path
            d="M 38 61 C 64 60 80 57 92 26 C 100 10 112 36 146 43 C 166 47 178 49 184 52 C 160 56 142 63 130 92 C 122 108 106 82 76 74 C 58 69 46 66 38 61"
            fill={EMERALD}
            fillOpacity="0.1"
            stroke={EMERALD}
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <circle cx="96" cy="24" r="3" fill={BLUE} />
          <circle cx="127" cy="94" r="3" fill={ROSE} />
        </>
      );

    case 'periodic-table': {
      const cells: Array<[number, number, string]> = [];
      for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 10; c++) {
          if (r === 0 && c > 0 && c < 9) continue;
          if (r === 1 && c > 1 && c < 6) continue;
          const color = c < 2 ? BLUE : c < 6 ? AMBER : EMERALD;
          cells.push([c, r, color]);
        }
      }
      return (
        <>
          {cells.map(([c, r, color], idx) => (
            <rect
              key={idx}
              x={36 + c * 15}
              y={24 + r * 15}
              width="12.5"
              height="12.5"
              rx="2"
              fill={color}
              fillOpacity="0.22"
              stroke={color}
              strokeWidth="1"
            />
          ))}
          {[0, 1, 2, 3, 4, 5].map((c) => (
            <rect
              key={`f-${c}`}
              x={66 + c * 15}
              y={88}
              width="12.5"
              height="9"
              rx="1.8"
              fill={VIOLET}
              fillOpacity="0.22"
              stroke={VIOLET}
              strokeWidth="1"
            />
          ))}
        </>
      );
    }

    case 'equation-balancer':
      return (
        <>
          <path d="M 52 24 L 44 24 L 44 94 L 52 94" fill="none" stroke={INK} strokeWidth="1.8" />
          <path d="M 168 24 L 176 24 L 176 94 L 168 94" fill="none" stroke={INK} strokeWidth="1.8" />
          <line x1="138" y1="26" x2="138" y2="92" stroke={MUTED} strokeWidth="1.2" strokeDasharray="3 3" />
          {[0, 1, 2].map((i) => (
            <rect
              key={i}
              x={56 + i * 26}
              y={32 + i * 20}
              width="18"
              height="14"
              rx="3"
              fill={BLUE}
              fillOpacity="0.2"
              stroke={BLUE}
              strokeWidth="1.2"
            />
          ))}
          {[0, 1, 2].map((i) => (
            <rect
              key={`k-${i}`}
              x={146}
              y={32 + i * 20}
              width="18"
              height="14"
              rx="3"
              fill={EMERALD}
              fillOpacity="0.2"
              stroke={EMERALD}
              strokeWidth="1.2"
            />
          ))}
          <text x="65" y="42" textAnchor="middle" fontSize="9.5" fill={BLUE} fontWeight="700">1</text>
          <text x="91" y="62" textAnchor="middle" fontSize="9.5" fill={BLUE} fontWeight="700">1</text>
          <text x="117" y="82" textAnchor="middle" fontSize="9.5" fill={BLUE} fontWeight="700">1</text>
          <text x="155" y="42" textAnchor="middle" fontSize="9.5" fill={EMERALD} fontWeight="700">a</text>
          <text x="155" y="62" textAnchor="middle" fontSize="9.5" fill={EMERALD} fontWeight="700">b</text>
          <text x="155" y="82" textAnchor="middle" fontSize="9.5" fill={EMERALD} fontWeight="700">c</text>
        </>
      );

    case 'slater-shielding':
      return (
        <>
          <line x1="34" y1="94" x2="190" y2="94" stroke={MUTED} strokeWidth="1.2" />
          <line x1="34" y1="20" x2="34" y2="94" stroke={MUTED} strokeWidth="1.2" />
          <polyline
            points="40,76 58,64 62,82 108,34 112,74 178,24"
            fill="none"
            stroke={BLUE}
            strokeWidth="2.2"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          <circle cx="58" cy="64" r="2.8" fill={AMBER} />
          <circle cx="108" cy="34" r="2.8" fill={AMBER} />
          <circle cx="178" cy="24" r="2.8" fill={AMBER} />
          <text x="148" y="84" fontSize="9.5" fill={BLUE} fontWeight="600">Z eff</text>
        </>
      );

    case 'particle-box':
      return (
        <>
          <line x1="48" y1="18" x2="48" y2="96" stroke={INK} strokeWidth="2.2" />
          <line x1="172" y1="18" x2="172" y2="96" stroke={INK} strokeWidth="2.2" />
          <line x1="48" y1="96" x2="172" y2="96" stroke={INK} strokeWidth="2.2" />
          <line x1="48" y1="82" x2="172" y2="82" stroke={GRID} strokeWidth="1" />
          <line x1="48" y1="58" x2="172" y2="58" stroke={GRID} strokeWidth="1" />
          <line x1="48" y1="30" x2="172" y2="30" stroke={GRID} strokeWidth="1" />
          <path d="M 48 82 Q 110 66 172 82" fill="none" stroke={BLUE} strokeWidth="2" />
          <path d="M 48 58 Q 79 42 110 58 Q 141 74 172 58" fill="none" stroke={EMERALD} strokeWidth="2" />
          <path d="M 48 30 Q 68.6 15 89.3 30 Q 110 45 130.6 30 Q 151.3 15 172 30" fill="none" stroke={ROSE} strokeWidth="2" />
        </>
      );

    case 'atomic-orbitals':
      return (
        <>
          <line x1="110" y1="16" x2="110" y2="104" stroke={GRID} strokeWidth="1" strokeDasharray="3 3" />
          <line x1="44" y1="60" x2="176" y2="60" stroke={GRID} strokeWidth="1" strokeDasharray="3 3" />
          <path d="M 110 58 C 92 44 90 18 110 18 C 130 18 128 44 110 58 Z" fill={BLUE} fillOpacity="0.28" stroke={BLUE} strokeWidth="1.8" />
          <path d="M 110 62 C 92 76 90 102 110 102 C 130 102 128 76 110 62 Z" fill={BLUE} fillOpacity="0.28" stroke={BLUE} strokeWidth="1.8" />
          <ellipse cx="110" cy="60" rx="34" ry="11" fill={ROSE} fillOpacity="0.22" stroke={ROSE} strokeWidth="1.8" />
          <circle cx="110" cy="60" r="3" fill={INK} />
        </>
      );

    case 'morse-oscillator':
      return (
        <>
          <line x1="34" y1="94" x2="190" y2="94" stroke={MUTED} strokeWidth="1.2" />
          <line x1="34" y1="30" x2="190" y2="30" stroke={MUTED} strokeWidth="1" strokeDasharray="3 3" />
          <path d="M 52 20 C 58 76 70 90 88 90 C 106 90 116 70 124 22" fill="none" stroke={FAINT} strokeWidth="1.3" strokeDasharray="3 3" />
          <path d="M 54 20 C 60 76 70 90 86 90 C 110 90 132 36 186 31" fill="none" stroke={BLUE} strokeWidth="2.2" />
          <line x1="72" y1="80" x2="102" y2="80" stroke={EMERALD} strokeWidth="1.8" />
          <line x1="66" y1="66" x2="116" y2="66" stroke={EMERALD} strokeWidth="1.8" />
          <line x1="61" y1="53" x2="132" y2="53" stroke={EMERALD} strokeWidth="1.8" />
          <line x1="58" y1="42" x2="150" y2="42" stroke={ROSE} strokeWidth="1.8" />
        </>
      );

    case 'molecular-geometry':
      return (
        <>
          <line x1="110" y1="58" x2="110" y2="24" stroke={INK} strokeWidth="2.2" />
          <polygon points="110,58 76,82 70,74" fill={INK} />
          <line x1="110" y1="58" x2="152" y2="76" stroke={INK} strokeWidth="1.8" strokeDasharray="3 2.5" />
          <line x1="110" y1="58" x2="148" y2="42" stroke={INK} strokeWidth="2" />
          <circle cx="110" cy="58" r="10" fill={BLUE} fillOpacity="0.25" stroke={BLUE} strokeWidth="2" />
          <circle cx="110" cy="24" r="6" fill={EMERALD} fillOpacity="0.3" stroke={EMERALD} strokeWidth="1.6" />
          <circle cx="72" cy="78" r="6" fill={ROSE} fillOpacity="0.3" stroke={ROSE} strokeWidth="1.6" />
          <circle cx="152" cy="76" r="5.5" fill={ROSE} fillOpacity="0.24" stroke={ROSE} strokeWidth="1.5" />
          <circle cx="148" cy="42" r="5.5" fill={ROSE} fillOpacity="0.24" stroke={ROSE} strokeWidth="1.5" />
          <line x1="48" y1="44" x2="48" y2="22" stroke={AMBER} strokeWidth="2" />
          <polygon points="48,18 44.5,24 51.5,24" fill={AMBER} />
        </>
      );

    case 'molecular-orbitals':
      return (
        <>
          <line x1="36" y1="60" x2="62" y2="60" stroke={SOFT} strokeWidth="2.2" />
          <line x1="158" y1="60" x2="184" y2="60" stroke={SOFT} strokeWidth="2.2" />
          <line x1="94" y1="28" x2="126" y2="28" stroke={ROSE} strokeWidth="2.4" />
          <line x1="94" y1="90" x2="126" y2="90" stroke={BLUE} strokeWidth="2.4" />
          <line x1="80" y1="48" x2="104" y2="48" stroke={ROSE} strokeWidth="2" />
          <line x1="116" y1="48" x2="140" y2="48" stroke={ROSE} strokeWidth="2" />
          <line x1="80" y1="72" x2="104" y2="72" stroke={EMERALD} strokeWidth="2" />
          <line x1="116" y1="72" x2="140" y2="72" stroke={EMERALD} strokeWidth="2" />
          <line x1="62" y1="60" x2="94" y2="28" stroke={GRID} strokeWidth="1.1" strokeDasharray="3 2" />
          <line x1="158" y1="60" x2="126" y2="28" stroke={GRID} strokeWidth="1.1" strokeDasharray="3 2" />
          <line x1="62" y1="60" x2="94" y2="90" stroke={GRID} strokeWidth="1.1" strokeDasharray="3 2" />
          <line x1="158" y1="60" x2="126" y2="90" stroke={GRID} strokeWidth="1.1" strokeDasharray="3 2" />
        </>
      );

    case 'huckel-mo':
      return (
        <>
          <circle cx="88" cy="60" r="34" fill="none" stroke={GRID} strokeWidth="1.4" />
          <line x1="42" y1="60" x2="184" y2="60" stroke={MUTED} strokeWidth="1.1" strokeDasharray="3 3" />
          <polygon
            points="88,26 117.4,43 117.4,77 88,94 58.6,77 58.6,43"
            fill={BLUE}
            fillOpacity="0.1"
            stroke={BLUE}
            strokeWidth="1.9"
          />
          <line x1="146" y1="26" x2="174" y2="26" stroke={ROSE} strokeWidth="2" />
          <line x1="140" y1="43" x2="158" y2="43" stroke={ROSE} strokeWidth="2" />
          <line x1="164" y1="43" x2="182" y2="43" stroke={ROSE} strokeWidth="2" />
          <line x1="140" y1="77" x2="158" y2="77" stroke={EMERALD} strokeWidth="2.2" />
          <line x1="164" y1="77" x2="182" y2="77" stroke={EMERALD} strokeWidth="2.2" />
          <line x1="146" y1="94" x2="174" y2="94" stroke={BLUE} strokeWidth="2.2" />
        </>
      );

    case 'crystal-field':
      return (
        <>
          <line x1="34" y1="60" x2="80" y2="60" stroke={MUTED} strokeWidth="1.8" strokeDasharray="3 3" />
          <line x1="80" y1="60" x2="120" y2="34" stroke={GRID} strokeWidth="1.1" strokeDasharray="3 2" />
          <line x1="80" y1="60" x2="108" y2="82" stroke={GRID} strokeWidth="1.1" strokeDasharray="3 2" />
          <line x1="120" y1="34" x2="144" y2="34" stroke={ROSE} strokeWidth="2.4" />
          <line x1="154" y1="34" x2="178" y2="34" stroke={ROSE} strokeWidth="2.4" />
          <line x1="108" y1="82" x2="128" y2="82" stroke={BLUE} strokeWidth="2.4" />
          <line x1="138" y1="82" x2="158" y2="82" stroke={BLUE} strokeWidth="2.4" />
          <line x1="168" y1="82" x2="188" y2="82" stroke={BLUE} strokeWidth="2.4" />
          <line x1="94" y1="36" x2="94" y2="80" stroke={VIOLET} strokeWidth="1.6" />
          <text x="80" y="62" fontSize="9.5" fill={VIOLET} fontWeight="700">Δ o</text>
        </>
      );

    case 'hsab':
      return (
        <>
          <rect x="44" y="24" width="60" height="70" rx="6" fill={BLUE} fillOpacity="0.08" stroke={BLUE} strokeWidth="1.4" />
          <rect x="116" y="24" width="60" height="70" rx="6" fill={AMBER} fillOpacity="0.1" stroke={AMBER} strokeWidth="1.4" />
          <line x1="56" y1="38" x2="92" y2="38" stroke={BLUE} strokeWidth="2.2" />
          <line x1="56" y1="80" x2="92" y2="80" stroke={BLUE} strokeWidth="2.2" />
          <line x1="74" y1="42" x2="74" y2="76" stroke={BLUE} strokeWidth="1.3" strokeDasharray="2 2" />
          <line x1="128" y1="50" x2="164" y2="50" stroke={AMBER} strokeWidth="2.2" />
          <line x1="128" y1="68" x2="164" y2="68" stroke={AMBER} strokeWidth="2.2" />
          <line x1="146" y1="52" x2="146" y2="66" stroke={AMBER} strokeWidth="1.4" />
          <text x="74" y="106" textAnchor="middle" fontSize="8.5" fill={BLUE} fontWeight="600">Hard (η↑)</text>
          <text x="146" y="106" textAnchor="middle" fontSize="8.5" fill={AMBER} fontWeight="600">Soft (S↑)</text>
        </>
      );

    case 'dewar-chatt-duncanson':
      return (
        <>
          <circle cx="62" cy="60" r="11" fill={VIOLET} fillOpacity="0.22" stroke={VIOLET} strokeWidth="2" />
          <text x="62" y="63.5" textAnchor="middle" fontSize="10" fill={VIOLET} fontWeight="700">M</text>
          <line x1="146" y1="34" x2="146" y2="86" stroke={INK} strokeWidth="2.2" />
          <line x1="152" y1="36" x2="152" y2="84" stroke={INK} strokeWidth="1.8" />
          <ellipse cx="136" cy="40" rx="14" ry="8" fill={BLUE} fillOpacity="0.24" stroke={BLUE} strokeWidth="1.5" />
          <ellipse cx="136" cy="80" rx="14" ry="8" fill={ROSE} fillOpacity="0.24" stroke={ROSE} strokeWidth="1.5" />
          <path d="M 122 54 Q 100 44 77 54" fill="none" stroke={EMERALD} strokeWidth="1.9" />
          <polygon points="75,55 81,50 82,56" fill={EMERALD} />
          <path d="M 77 67 Q 100 78 122 67" fill="none" stroke={ROSE} strokeWidth="1.9" />
          <polygon points="124,66 118,64 119,70" fill={ROSE} />
        </>
      );

    case 'thermodynamics-phase':
      return (
        <>
          <line x1="34" y1="94" x2="190" y2="94" stroke={MUTED} strokeWidth="1.2" />
          <line x1="34" y1="20" x2="34" y2="94" stroke={MUTED} strokeWidth="1.2" />
          <path d="M 42 28 C 72 80 112 90 132 82 C 152 74 170 54 184 36" fill="none" stroke={BLUE} strokeWidth="2.3" strokeLinecap="round" />
          <line x1="116" y1="84" x2="116" y2="94" stroke={EMERALD} strokeWidth="1.4" strokeDasharray="2 2" />
          <circle cx="116" cy="84" r="3.8" fill={EMERALD} />
          <text x="116" y="74" textAnchor="middle" fontSize="9" fill={EMERALD} fontWeight="600">ΔG = 0</text>
        </>
      );

    case 'speciation-equilibria':
      return (
        <>
          <line x1="32" y1="92" x2="190" y2="92" stroke={MUTED} strokeWidth="1.2" />
          <line x1="32" y1="22" x2="32" y2="92" stroke={MUTED} strokeWidth="1.2" />
          <path d="M 36 28 C 60 28 72 34 86 60 C 98 84 114 90 186 90" fill="none" stroke={ROSE} strokeWidth="2" />
          <path d="M 36 90 C 64 90 76 76 88 54 C 102 28 118 28 132 54 C 144 76 158 90 186 90" fill="none" stroke={EMERALD} strokeWidth="2" />
          <path d="M 36 90 C 108 90 124 84 136 60 C 150 34 162 28 186 28" fill="none" stroke={BLUE} strokeWidth="2" />
          <circle cx="86" cy="60" r="2.8" fill={INK} />
          <circle cx="136" cy="60" r="2.8" fill={INK} />
        </>
      );

    case 'pourbaix-diagram':
      return (
        <>
          <rect x="36" y="22" width="150" height="72" fill="none" stroke={MUTED} strokeWidth="1.2" />
          <polygon points="36,72 186,72 186,94 36,94" fill={EMERALD} fillOpacity="0.14" />
          <polygon points="36,22 104,22 104,72 36,72" fill={ROSE} fillOpacity="0.14" />
          <polygon points="104,22 186,22 186,72 104,72" fill={BLUE} fillOpacity="0.14" />
          <line x1="36" y1="72" x2="186" y2="72" stroke={INK} strokeWidth="1.8" />
          <line x1="104" y1="22" x2="104" y2="72" stroke={INK} strokeWidth="1.8" />
          <line x1="104" y1="42" x2="186" y2="68" stroke={INK} strokeWidth="1.8" />
          <line x1="36" y1="34" x2="186" y2="62" stroke={BLUE} strokeWidth="1.1" strokeDasharray="3 3" />
          <line x1="36" y1="62" x2="186" y2="90" stroke={BLUE} strokeWidth="1.1" strokeDasharray="3 3" />
        </>
      );
  }
}

export const ChemistryToolThumbnail = memo(function ChemistryToolThumbnail({
  toolId,
  className = '',
}: ChemistryToolThumbnailProps) {
  return (
    <svg
      viewBox="0 0 220 116"
      role="img"
      aria-hidden="true"
      className={`h-full w-full select-none ${className}`}
    >
      <defs>
        <pattern
          id={`grid-${toolId}`}
          width="22"
          height="22"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 22 0 L 0 0 0 22"
            fill="none"
            stroke={GRID}
            strokeWidth="0.6"
          />
        </pattern>
      </defs>
      <rect width="220" height="116" fill={`url(#grid-${toolId})`} opacity="0.55" />
      {renderSvgBody(toolId)}
    </svg>
  );
});
