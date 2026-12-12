import type { HsabSpecies, PairAnalysis } from '../data/hsab';
import { KatexInline } from './KatexInline';

interface HsabInteractionDiagramProps {
  acid: HsabSpecies;
  base: HsabSpecies;
  analysis: PairAnalysis;
}

function classColor(hsabClass: HsabSpecies['hsabClass']): {
  stroke: string;
  text: string;
  label: string;
} {
  if (hsabClass === 'hard') {
    return { stroke: 'var(--diagram-blue)', text: 'var(--diagram-blue)', label: 'Hard' };
  }
  if (hsabClass === 'soft') {
    return { stroke: 'var(--diagram-rose)', text: 'var(--diagram-rose)', label: 'Soft' };
  }
  return { stroke: 'var(--diagram-amber)', text: 'var(--diagram-amber)', label: 'Borderline' };
}

export function HsabInteractionDiagram({
  acid,
  base,
  analysis,
}: HsabInteractionDiagramProps) {
  const width = 560;
  const height = 285;

  // Anchor Base HOMO cleanly in the lower half and scale Acid LUMO height by ΔE_FMO
  const baseClamped = Math.max(-14, Math.min(-4, base.frontierOrbitalEv));
  const baseNorm = (baseClamped - -14) / (-4 - -14); // 0..1
  const baseY = 188 - baseNorm * 22; // 166..188

  const gapPx = Math.max(44, Math.min(96, 28 + analysis.fmoGapEv * 8.5));
  const acidY = Math.max(66, baseY - gapPx);
  const midY = (baseY + acidY) / 2;

  // Covalent orbital splitting scales with covalentScore (soft-soft has strongest mixing)
  const mixingShift = 10 + (analysis.covalentScore / 100) * 26;
  const bondingY = Math.min(226, baseY + mixingShift * 0.72);
  const antibondingY = Math.max(44, acidY - mixingShift * 0.72);

  const baseStyle = classColor(base.hsabClass);
  const acidStyle = classColor(acid.hsabClass);

  const gaugeX = 186;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2">
        <p className="text-xs font-semibold text-slate-800 dark:text-slate-100">
          Frontier Orbital &amp; Perturbation Schematic
        </p>
        <p className="text-[11px] font-medium text-slate-500 tabular-nums dark:text-slate-400">
          <KatexInline
            tex={`\\Delta E_{\\mathrm{FMO}} \\approx ${analysis.fmoGapEv.toFixed(1)}\\;\\mathrm{eV} \\cdot \\Delta N = ${analysis.deltaN >= 0 ? '+' : ''}${analysis.deltaN.toFixed(2)}\\;e^-`}
          />
        </p>
      </div>

      {/* Column Headers */}
      <div className="mb-1 grid grid-cols-3 pl-6 text-center text-xs font-semibold text-slate-700 dark:text-slate-300">
        <div>
          Base Donor (<KatexInline tex={base.formulaTex} />)
        </div>
        <div className="text-slate-900 dark:text-slate-100">Adduct Mixing</div>
        <div>
          Acid Acceptor (<KatexInline tex={acid.formulaTex} />)
        </div>
      </div>

      <div className="relative pl-6">
        <span className="pointer-events-none absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2 -rotate-90 text-[11px] font-medium text-slate-500 whitespace-nowrap ml-2.5 dark:text-slate-400">
          Orbital Energy (<KatexInline tex="E" />)
        </span>
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full overflow-visible"
          role="img"
          aria-label={`Klopman-Salem frontier orbital interaction diagram for ${acid.name} and ${base.name}`}
        >
          {/* Energy axis */}
          <line x1="20" y1="250" x2="20" y2="18" stroke="var(--diagram-border)" strokeWidth="1.5" />
          <polygon points="20,12 16,20 24,20" fill="var(--diagram-faint)" />

        {/* Correlation dashed lines */}
        <line
          x1="150"
          y1={baseY}
          x2="252"
          y2={bondingY}
          stroke="var(--diagram-faint)"
          strokeWidth="1.25"
          strokeDasharray="4 4"
        />
        <line
          x1="150"
          y1={baseY}
          x2="252"
          y2={antibondingY}
          stroke="var(--diagram-border)"
          strokeWidth="1.1"
          strokeDasharray="3 4"
        />
        <line
          x1="414"
          y1={acidY}
          x2="332"
          y2={bondingY}
          stroke="var(--diagram-faint)"
          strokeWidth="1.25"
          strokeDasharray="4 4"
        />
        <line
          x1="414"
          y1={acidY}
          x2="332"
          y2={antibondingY}
          stroke="var(--diagram-border)"
          strokeWidth="1.1"
          strokeDasharray="3 4"
        />

        {/* Horizontal dashed reference lines connecting Base HOMO and Acid LUMO to ΔE_FMO gauge */}
        <line
          x1="150"
          y1={baseY}
          x2={gaugeX + 8}
          y2={baseY}
          stroke="var(--diagram-ink-soft)"
          strokeWidth="1.25"
          strokeDasharray="3 3"
        />
        <line
          x1="414"
          y1={acidY}
          x2={gaugeX - 8}
          y2={acidY}
          stroke="var(--diagram-ink-soft)"
          strokeWidth="1.25"
          strokeDasharray="3 3"
        />

        {/* Base HOMO level */}
        <line
          x1="82"
          y1={baseY}
          x2="150"
          y2={baseY}
          stroke={baseStyle.stroke}
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        {/* Electron pair on Base HOMO */}
        <line x1="110" y1={baseY + 8} x2="110" y2={baseY - 9} stroke="var(--diagram-ink)" strokeWidth="1.6" />
        <polyline
          points="107,-4 110,-9 113,-4"
          transform={`translate(0 ${baseY})`}
          fill="none"
          stroke="var(--diagram-ink)"
          strokeWidth="1.4"
        />
        <line x1="122" y1={baseY - 8} x2="122" y2={baseY + 9} stroke="var(--diagram-ink)" strokeWidth="1.6" />
        <polyline
          points="119,4 122,9 125,4"
          transform={`translate(0 ${baseY})`}
          fill="none"
          stroke="var(--diagram-ink)"
          strokeWidth="1.4"
        />

        <text
          x="116"
          y={baseY + 23}
          textAnchor="middle"
          fill={baseStyle.text}
          className="text-[11.5px] font-semibold"
        >
          HOMO ({baseStyle.label})
        </text>

        {/* Acid LUMO level */}
        <line
          x1="414"
          y1={acidY}
          x2="482"
          y2={acidY}
          stroke={acidStyle.stroke}
          strokeWidth="2.8"
          strokeDasharray="7 4"
          strokeLinecap="round"
        />
        <text
          x="448"
          y={acidY - 11}
          textAnchor="middle"
          fill={acidStyle.text}
          className="text-[11.5px] font-semibold"
        >
          LUMO ({acidStyle.label})
        </text>

        {/* Adduct Antibonding */}
        <line
          x1="252"
          y1={antibondingY}
          x2="332"
          y2={antibondingY}
          stroke="var(--diagram-faint)"
          strokeWidth="2.2"
          strokeDasharray="6 4"
        />

        {/* Adduct Bonding σ */}
        <line
          x1="252"
          y1={bondingY}
          x2="332"
          y2={bondingY}
          stroke="var(--diagram-ink)"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <line x1="286" y1={bondingY + 8} x2="286" y2={bondingY - 9} stroke="var(--diagram-blue)" strokeWidth="1.7" />
        <polyline
          points="283,-4 286,-9 289,-4"
          transform={`translate(0 ${bondingY})`}
          fill="none"
          stroke="var(--diagram-blue)"
          strokeWidth="1.5"
        />
        <line x1="298" y1={bondingY - 8} x2="298" y2={bondingY + 9} stroke="var(--diagram-blue)" strokeWidth="1.7" />
        <polyline
          points="295,4 298,9 301,4"
          transform={`translate(0 ${bondingY})`}
          fill="none"
          stroke="var(--diagram-blue)"
          strokeWidth="1.5"
        />

        <text
          x="292"
          y={bondingY + 23}
          textAnchor="middle"
          className="fill-slate-900 text-[11.5px] font-semibold dark:fill-slate-100"
        >
          Adduct Bonding MO
        </text>

        {/* Clear ΔE_FMO double-headed vertical arrow between Acid LUMO and Base HOMO reference lines */}
        <line
          x1={gaugeX}
          y1={acidY + 1.5}
          x2={gaugeX}
          y2={baseY - 1.5}
          stroke="var(--diagram-ink)"
          strokeWidth="1.5"
        />
        <polyline
          points={`${gaugeX - 3.5},${acidY + 6.5} ${gaugeX},${acidY + 1.5} ${gaugeX + 3.5},${acidY + 6.5}`}
          fill="none"
          stroke="var(--diagram-ink)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
          <polyline
            points={`${gaugeX - 3.5},${baseY - 6.5} ${gaugeX},${baseY - 1.5} ${gaugeX + 3.5},${baseY - 6.5}`}
            fill="none"
            stroke="var(--diagram-ink)"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        {/* KaTeX overlays inside schematic */}
        <div
          className="pointer-events-none absolute -translate-x-1/2 -translate-y-full text-[11px] font-medium text-slate-600 whitespace-nowrap dark:text-slate-400"
          style={{ left: `${(292 / width) * 100}%`, top: `${((antibondingY - 4) / height) * 100}%` }}
        >
          <KatexInline tex="\sigma^* / \pi^*" /> (vacant)
        </div>
        <div
          className="pointer-events-none absolute -translate-x-1/2 text-[11px] font-medium text-slate-600 whitespace-nowrap dark:text-slate-400"
          style={{ left: `${(116 / width) * 100}%`, top: `${((baseY + 28) / height) * 100}%` }}
        >
          <KatexInline tex={`\\eta = ${base.etaEv.toFixed(1)}\\;\\mathrm{eV}`} />
        </div>
        <div
          className="pointer-events-none absolute -translate-x-1/2 text-[11px] font-medium text-slate-600 whitespace-nowrap dark:text-slate-400"
          style={{ left: `${(448 / width) * 100}%`, top: `${((acidY + 8) / height) * 100}%` }}
        >
          <KatexInline tex={`\\eta = ${acid.etaEv.toFixed(1)}\\;\\mathrm{eV}`} />
        </div>
        <div
          className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded border border-slate-300 bg-white px-1.5 py-0.5 text-[11px] font-semibold text-slate-900 whitespace-nowrap dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          style={{ left: `${(gaugeX / width) * 100}%`, top: `${(midY / height) * 100}%` }}
        >
          <KatexInline tex="\Delta E_{\mathrm{FMO}}" />
        </div>
      </div>

      {/* Bottom legend note */}
      <p className="mt-1 text-center text-[11px] text-slate-600 dark:text-slate-400">
        {analysis.verdict === 'soft-soft'
          ? 'Strong covalent FMO mixing lowers adduct bonding energy (Term 2 dominant)'
          : analysis.verdict === 'hard-hard'
            ? 'Wide FMO gap: stability arises from Coulombic attraction rather than orbital mixing (Term 1 dominant)'
            : analysis.verdict === 'mismatch'
              ? 'Poor electrostatic + orbital complementarity yields weak stabilization'
              : 'Intermediate covalent mixing modulated by ligand field and solvent'}
      </p>

      {/* Klopman-Salem Term 1 vs Term 2 Balance Bars */}
      <div className="mt-3 grid grid-cols-1 gap-3 border-t border-slate-100 pt-3 dark:border-slate-800 sm:grid-cols-2">
        <div>
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-medium text-slate-700 dark:text-slate-300">Term 1 · Electrostatic (Charge)</span>
            <span className="font-semibold text-blue-700 tabular-nums dark:text-blue-400">
              {analysis.electrostaticScore}%
            </span>
          </div>
          <div className="mt-1.5 h-2 w-full overflow-hidden rounded-sm bg-slate-100 dark:bg-slate-800">
            <div
              className="h-full rounded-sm bg-blue-600 dark:bg-blue-500 transition-all duration-200"
              style={{ width: `${analysis.electrostaticScore}%` }}
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-medium text-slate-700 dark:text-slate-300">Term 2 · Covalent (Orbital)</span>
            <span className="font-semibold text-rose-700 tabular-nums dark:text-rose-400">
              {analysis.covalentScore}%
            </span>
          </div>
          <div className="mt-1.5 h-2 w-full overflow-hidden rounded-sm bg-slate-100 dark:bg-slate-800">
            <div
              className="h-full rounded-sm bg-rose-600 dark:bg-rose-500 transition-all duration-200"
              style={{ width: `${analysis.covalentScore}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
