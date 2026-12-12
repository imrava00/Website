import { useMemo, useState } from 'react';
import { ArrowRightLeft } from 'lucide-react';
import {
  LEWIS_ACIDS,
  LEWIS_BASES,
  analyzeAcidBasePair,
  type HsabClass,
  type HsabSpecies,
} from '../data/hsab';
import { KatexInline } from './KatexInline';

interface HsabCompetitionPanelProps {
  activeAcid: HsabSpecies;
  activeBase: HsabSpecies;
  onSelectAcid: (id: string) => void;
  onSelectBase: (id: string) => void;
}

const CLASS_LABEL: Record<HsabClass, string> = {
  hard: 'Hard',
  borderline: 'Borderline',
  soft: 'Soft',
};

const BAR_COLOR: Record<HsabClass, string> = {
  hard: 'bg-blue-600',
  borderline: 'bg-amber-600',
  soft: 'bg-rose-600',
};

const CLASS_TEXT: Record<HsabClass, string> = {
  hard: 'text-blue-700 dark:text-blue-400',
  borderline: 'text-amber-700 dark:text-amber-400',
  soft: 'text-rose-700 dark:text-rose-400',
};

function computeComplementarity(acid: HsabSpecies, base: HsabSpecies): number {
  const raw =
    acid.electrostaticWeight * base.electrostaticWeight +
    acid.covalentWeight * base.covalentWeight;
  return Math.round(Math.min(99, Math.max(12, raw * 100)));
}

export function HsabCompetitionPanel({
  activeAcid,
  activeBase,
  onSelectAcid,
  onSelectBase,
}: HsabCompetitionPanelProps) {
  const [perspective, setPerspective] = useState<'bases' | 'acids'>('bases');
  const [challengerId, setChallengerId] = useState<string>('f_minus');

  const rankedEntries = useMemo(() => {
    if (perspective === 'bases') {
      const candidates = LEWIS_BASES.map((b) => ({
        species: b,
        score: computeComplementarity(activeAcid, b),
        verdict: analyzeAcidBasePair(activeAcid, b).verdict,
      })).sort((a, b) => b.score - a.score);

      // Keep top 2, middle 2, bottom 2 + always ensure activeBase is included cleanly (max 6 rows)
      const picked = new Map<string, (typeof candidates)[0]>();
      for (const item of [
        ...candidates.slice(0, 2),
        ...candidates.slice(Math.floor(candidates.length / 2) - 1, Math.floor(candidates.length / 2) + 1),
        ...candidates.slice(-2),
      ]) {
        picked.set(item.species.id, item);
      }
      const activeEntry = candidates.find((c) => c.species.id === activeBase.id);
      if (activeEntry) picked.set(activeEntry.species.id, activeEntry);

      return Array.from(picked.values())
        .sort((a, b) => b.score - a.score)
        .slice(0, 6);
    }

    const candidates = LEWIS_ACIDS.map((a) => ({
      species: a,
      score: computeComplementarity(a, activeBase),
      verdict: analyzeAcidBasePair(a, activeBase).verdict,
    })).sort((a, b) => b.score - a.score);

    const picked = new Map<string, (typeof candidates)[0]>();
    for (const item of [
      ...candidates.slice(0, 2),
      ...candidates.slice(Math.floor(candidates.length / 2) - 1, Math.floor(candidates.length / 2) + 1),
      ...candidates.slice(-2),
    ]) {
      picked.set(item.species.id, item);
    }
    const activeEntry = candidates.find((c) => c.species.id === activeAcid.id);
    if (activeEntry) picked.set(activeEntry.species.id, activeEntry);

    return Array.from(picked.values())
      .sort((a, b) => b.score - a.score)
      .slice(0, 6);
  }, [perspective, activeAcid, activeBase]);

  const currentPartner = perspective === 'bases' ? activeBase : activeAcid;
  const currentScore = computeComplementarity(activeAcid, activeBase);

  const validChallenger = useMemo(() => {
    const found = rankedEntries.find(
      (e) => e.species.id === challengerId && e.species.id !== currentPartner.id
    );
    if (found) return found;
    return rankedEntries.find((e) => e.species.id !== currentPartner.id) ?? rankedEntries[0];
  }, [rankedEntries, challengerId, currentPartner.id]);

  const diff = validChallenger.score - currentScore;
  const displacementFavored = diff > 6;
  const closelyMatched = Math.abs(diff) <= 6;

  const reactionTex =
    perspective === 'bases'
      ? `${activeAcid.formulaTex}\\!\\cdot\\!${activeBase.formulaTex} + ${validChallenger.species.formulaTex} ${
          displacementFavored ? '\\longrightarrow' : closelyMatched ? '\\rightleftharpoons' : '\\nrightarrow'
        } ${activeAcid.formulaTex}\\!\\cdot\\!${validChallenger.species.formulaTex} + ${activeBase.formulaTex}`
      : `${activeAcid.formulaTex}\\!\\cdot\\!${activeBase.formulaTex} + ${validChallenger.species.formulaTex} ${
          displacementFavored ? '\\longrightarrow' : closelyMatched ? '\\rightleftharpoons' : '\\nrightarrow'
        } ${validChallenger.species.formulaTex}\\!\\cdot\\!${activeBase.formulaTex} + ${activeAcid.formulaTex}`;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
        <div>
          <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
            Competitive Partner Ranking &amp; Displacement
          </p>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            Select a competitor row to test ligand or acceptor exchange against the active pair.
          </p>
        </div>

        <div
          role="group"
          aria-label="Competitive ranking perspective"
          className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5 dark:border-slate-800 dark:bg-slate-900"
        >
          <button
            type="button"
            onClick={() => setPerspective('bases')}
            aria-pressed={perspective === 'bases'}
            className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
              perspective === 'bases'
                ? 'bg-slate-900 text-white shadow-xs dark:bg-blue-600'
                : 'text-slate-600 hover:bg-white dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            Bases for <KatexInline tex={activeAcid.formulaTex} />
          </button>
          <button
            type="button"
            onClick={() => setPerspective('acids')}
            aria-pressed={perspective === 'acids'}
            className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
              perspective === 'acids'
                ? 'bg-slate-900 text-white shadow-xs dark:bg-blue-600'
                : 'text-slate-600 hover:bg-white dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            Acids for <KatexInline tex={activeBase.formulaTex} />
          </button>
        </div>
      </div>

      {/* Ranked Complementarity Bars */}
      <div className="space-y-2">
        {rankedEntries.map((entry) => {
          const isCurrent = entry.species.id === currentPartner.id;
          const isChallenger = entry.species.id === validChallenger.species.id;

          return (
            <div
              key={entry.species.id}
              onClick={() => {
                if (!isCurrent) setChallengerId(entry.species.id);
              }}
              className={`flex items-center gap-3 rounded-lg border px-3 py-2 text-xs transition-colors ${
                isCurrent
                  ? 'border-slate-900 bg-slate-50 dark:border-slate-500 dark:bg-slate-900'
                  : isChallenger
                    ? 'border-blue-600 bg-blue-50/50 cursor-pointer dark:border-blue-500 dark:bg-blue-950/40'
                    : 'border-slate-200 bg-white hover:border-slate-400 cursor-pointer dark:border-slate-800 dark:bg-slate-950 dark:hover:border-slate-600'
              }`}
            >
              <div className="w-20 shrink-0 font-semibold text-slate-900 dark:text-slate-100">
                <KatexInline tex={entry.species.formulaTex} />
              </div>

              <span className={`w-16 shrink-0 text-[11px] font-medium ${CLASS_TEXT[entry.species.hsabClass]}`}>
                {CLASS_LABEL[entry.species.hsabClass]}
              </span>

              <div className="min-w-0 flex-1">
                <div className="h-2 w-full overflow-hidden rounded-sm bg-slate-100 dark:bg-slate-800">
                  <div
                    className={`h-full rounded-sm transition-all duration-200 ${BAR_COLOR[entry.species.hsabClass]}`}
                    style={{ width: `${entry.score}%` }}
                  />
                </div>
              </div>

              <span className="w-24 shrink-0 text-right text-[11px] font-medium text-slate-600 dark:text-slate-400">
                {entry.verdict === 'hard-hard' || entry.verdict === 'soft-soft'
                  ? 'Strong Match'
                  : entry.verdict === 'borderline'
                    ? 'Moderate'
                    : 'Weak / Labile'}
              </span>

              <div className="w-16 shrink-0 text-right">
                {isCurrent ? (
                  <span className="text-[11px] font-semibold text-slate-900 dark:text-slate-100">Active</span>
                ) : (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (perspective === 'bases') {
                        onSelectBase(entry.species.id);
                      } else {
                        onSelectAcid(entry.species.id);
                      }
                    }}
                    className="text-[11px] font-semibold text-blue-700 hover:underline cursor-pointer dark:text-blue-400"
                  >
                    Switch
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Live Displacement Outcome Box */}
      <div className="mt-3 rounded-lg border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-2 text-[11px] font-semibold text-slate-700 dark:text-slate-300">
          <ArrowRightLeft className="h-3.5 w-3.5 text-blue-700 shrink-0 dark:text-blue-400" aria-hidden="true" />
          <span>
            {displacementFavored
              ? `Displacement Favored: ${validChallenger.species.name} displaces ${currentPartner.name}`
              : closelyMatched
                ? `Competitive Equilibrium: ${validChallenger.species.name} and ${currentPartner.name} have comparable affinity`
                : `Active Pair Retained: ${currentPartner.name} resists displacement by ${validChallenger.species.name}`}
          </span>
        </div>
        <div className="mt-2 text-xs leading-relaxed text-slate-900 sm:text-[13px] dark:text-slate-100">
          <KatexInline tex={reactionTex} />
        </div>
      </div>
    </div>
  );
}
