import type { PageId } from '../App';

export type ChemistryLectureStatus = 'published' | 'planned';

export type ChemistryVisualId =
  | 'chem-density-sigfigs'
  | 'chem-atomic-mass-isotopes'
  | 'chem-stoichiometry-yield'
  | 'chem-ideal-real-gas'
  | 'chem-clausius-phase'
  | 'chem-colligative-props'
  | 'chem-nuclear-decay'
  | 'chem-bohr-rydberg'
  | 'chem-particle-box'
  | 'chem-radial-nodes'
  | 'chem-slater-zeff'
  | 'chem-vsepr-dipoles'
  | 'chem-lcao-mo'
  | 'chem-morse-anharmonic'
  | 'chem-huckel-frost'
  | 'chem-calorimetry-cpcv'
  | 'chem-boltzmann-entropy'
  | 'chem-vant-hoff'
  | 'chem-vle-raoult'
  | 'chem-gibbs-extent'
  | 'chem-titration-curve'
  | 'chem-polyprotic-alpha'
  | 'chem-ksp-solubility'
  | 'chem-rate-orders'
  | 'chem-consecutive-kinetics'
  | 'chem-michaelis-menten'
  | 'chem-eyring-arrhenius'
  | 'chem-nernst-cell'
  | 'chem-faraday-electrolysis'
  | 'chem-pourbaix-map'
  | 'chem-cv-randles'
  | 'chem-cft-splitting'
  | 'chem-hsab-frontier'
  | 'chem-dcd-backbonding'
  | 'chem-organometallic-cycle'
  | 'chem-chair-conformers'
  | 'chem-sn1-sn2-profile'
  | 'chem-felkin-anh'
  | 'chem-hammett-lfer';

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
