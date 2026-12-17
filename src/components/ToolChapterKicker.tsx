import { BookOpen, FlaskConical } from 'lucide-react';
import {
  getToolChemistryLectures,
  getToolCurriculum,
  getToolMathBackground,
  type ChemistryToolId,
} from '../data/chemistryCurriculum';
import { stripLatex } from '../utils/latexText';
import { KatexProse } from './KatexInline';

interface ToolChapterKickerProps {
  toolId: ChemistryToolId;
}

export function ToolChapterKicker({ toolId }: ToolChapterKickerProps) {
  const tool = getToolCurriculum(toolId);
  const mathLinks = getToolMathBackground(toolId);
  const chemLinks = getToolChemistryLectures(toolId);
  const accentClass =
    tool.category === 'lab'
      ? 'text-emerald-700 dark:text-emerald-400'
      : 'text-blue-700 dark:text-blue-400';

  return (
    <div className="space-y-1">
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

      {(chemLinks.length > 0 || mathLinks.length > 0) && (
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[12.5px] text-slate-600 dark:text-slate-400">
          {chemLinks.length > 0 && (
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="inline-flex items-center gap-1 font-medium text-slate-500 dark:text-slate-400">
                <FlaskConical className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                Chemistry Lecture:
              </span>
              {chemLinks.map((link, idx) => (
                <span key={link.sectionId} className="inline-flex items-center gap-2">
                  {idx > 0 && (
                    <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">
                      ·
                    </span>
                  )}
                  <a
                    href={`#chemistry-lectures?section=${link.sectionId}`}
                    title={stripLatex(`§ ${link.sectionCode}: ${link.tooltip}`)}
                    className="font-semibold text-emerald-700 hover:underline underline-offset-4 dark:text-emerald-400"
                  >
                    § {link.sectionCode} {link.label}
                  </a>
                </span>
              ))}
            </div>
          )}

          {mathLinks.length > 0 && (
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="inline-flex items-center gap-1 font-medium text-slate-500 dark:text-slate-400">
                <BookOpen className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                Math Background:
              </span>
              {mathLinks.map((link, idx) => (
                <span key={link.sectionId} className="inline-flex items-center gap-2">
                  {idx > 0 && (
                    <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">
                      ·
                    </span>
                  )}
                  <a
                    href={`#math-lectures?section=${link.sectionId}`}
                    title={stripLatex(`§ ${link.sectionCode}: ${link.tooltip}`)}
                    className="font-semibold text-blue-700 hover:underline underline-offset-4 dark:text-blue-400"
                  >
                    § {link.sectionCode} {link.label}
                  </a>
                </span>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
