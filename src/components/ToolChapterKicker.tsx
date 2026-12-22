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

export function ToolLectureLinks({ toolId }: ToolChapterKickerProps) {
  const mathLinks = getToolMathBackground(toolId);
  const chemLinks = getToolChemistryLectures(toolId);

  if (chemLinks.length === 0 && mathLinks.length === 0) return null;

  return (
    <div className="mt-3 flex flex-col gap-1.5 text-[12.5px] text-slate-600 dark:text-slate-400">
      {chemLinks.length > 0 && (
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="inline-flex items-center gap-1.5 font-medium text-slate-500 dark:text-slate-400">
            <FlaskConical className="h-3.5 w-3.5 shrink-0 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
            Chemistry Material:
          </span>
          {chemLinks.map((link, idx) => (
            <span key={link.sectionId} className="inline-flex items-center gap-2">
              {idx > 0 && (
                <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">
                  ·
                </span>
              )}
              <a
                href={`#lectures?subject=chemistry&section=${link.sectionId}`}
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
          <span className="inline-flex items-center gap-1.5 font-medium text-slate-500 dark:text-slate-400">
            <BookOpen className="h-3.5 w-3.5 shrink-0 text-blue-600 dark:text-blue-400" aria-hidden="true" />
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
                href={`#lectures?subject=math&section=${link.sectionId}`}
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
  );
}
