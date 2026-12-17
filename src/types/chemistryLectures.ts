import type { PageId } from '../App';

export type ChemistryLectureStatus = 'published' | 'planned';

export type ChemistryVisualId = 'chem-stoichiometry-yield';

export interface ChemWorkedExample {
  id: string;
  number: string;
  title: string;
  promptTex: string;
  stepsNote?: string;
  solutionTex: string;
}

export interface ChemPracticeProblem {
  id: string;
  number: string;
  title: string;
  difficulty: 'Foundational' | 'Standard' | 'Derivation';
  promptTex: string;
  hintTex?: string;
  solutionTex: string;
}

export interface ChemFormulaItem {
  name: string;
  formulaTex: string;
  conditionNote: string;
}

export interface ChemLectureBlock {
  id: string;
  heading: string;
  bodyTex: string;
}

export interface ChemToolConnection {
  pageId: PageId;
  label: string;
  context: string;
}

export interface ChemMathConnection {
  sectionId: string;
  sectionCode: string;
  label: string;
  context: string;
}

export interface ChemSectionEntry {
  id: string;
  chapterNumber: number;
  sectionCode: string;
  title: string;
  status: ChemistryLectureStatus;
  estimatedMinutes: number;
  prerequisites: string[];
  toolConnections?: ChemToolConnection[];
  mathConnections?: ChemMathConnection[];
  learningObjectives: string[];
  overviewTex?: string;
  lectureBlocks?: ChemLectureBlock[];
  visualId?: ChemistryVisualId;
  workedExamples?: ChemWorkedExample[];
  practiceProblems?: ChemPracticeProblem[];
  formulaSheet?: ChemFormulaItem[];
  commonMistakes?: string[];
}

export interface ChemChapterGroup {
  number: number;
  title: string;
  subtitle: string;
  sections: ChemSectionEntry[];
}
