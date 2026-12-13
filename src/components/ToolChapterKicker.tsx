import { getToolCurriculum, type ChemistryToolId } from '../data/chemistryCurriculum';
import { KatexProse } from './KatexInline';

interface ToolChapterKickerProps {
  toolId: ChemistryToolId;
}

export function ToolChapterKicker({ toolId }: ToolChapterKickerProps) {
  const tool = getToolCurriculum(toolId);
  const accentClass =
    tool.category === 'lab'
      ? 'text-emerald-700 dark:text-emerald-400'
      : 'text-blue-700 dark:text-blue-400';

  return (
    <p className={`text-[13px] font-semibold ${accentClass}`}>
      <span>{tool.moduleCode}</span>
      <span aria-hidden="true" className="mx-1.5 text-slate-400 dark:text-slate-600">
        ·
      </span>
      <span>
        Chapter {tool.chapterNumber}: {tool.chapterTitle}
      </span>
      <span aria-hidden="true" className="mx-1.5 text-slate-400 dark:text-slate-600">
        ·
      </span>
      <KatexProse text={tool.sublabel} className="text-slate-600 dark:text-slate-400" />
    </p>
  );
}
