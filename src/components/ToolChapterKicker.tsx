import { getToolCurriculum, type ChemistryToolId } from '../data/chemistryCurriculum';
import { KatexProse } from './KatexInline';

interface ToolChapterKickerProps {
  toolId: ChemistryToolId;
}

export function ToolChapterKicker({ toolId }: ToolChapterKickerProps) {
  const tool = getToolCurriculum(toolId);
  const accentClass = tool.category === 'lab' ? 'text-emerald-700' : 'text-blue-700';

  return (
    <p className={`text-xs font-medium ${accentClass}`}>
      <span>{tool.moduleCode}</span>
      <span aria-hidden="true" className="mx-1.5 text-slate-400">
        ·
      </span>
      <span>
        Chapter {tool.chapterNumber}: {tool.chapterTitle}
      </span>
      <span aria-hidden="true" className="mx-1.5 text-slate-400">
        ·
      </span>
      <KatexProse text={tool.sublabel} className="text-slate-600" />
    </p>
  );
}
