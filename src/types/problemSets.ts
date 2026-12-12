export type ProblemSetDiscipline =
  | 'Chemistry Olympiad'
  | 'Mathematics Olympiad'
  | 'Physical & Quantum'
  | 'Organic & Inorganic'
  | 'Theoretical Physics';

export type ProblemSetDifficulty = 'Introductory' | 'Intermediate' | 'Olympiad' | 'Research';

export type ProblemSetStatus = 'draft' | 'published';

export interface ProblemSetEntry {
  id: string;
  setCode: string;
  title: string;
  date: string; // YYYY-MM-DD
  discipline: ProblemSetDiscipline;
  difficulty: ProblemSetDifficulty;
  sourceNote: string;
  summary: string;
  bodyTex: string;
  tags: string[];
  status: ProblemSetStatus;
  createdAt: string;
  updatedAt: string;
}

export interface ProblemSetPayload {
  setCode: string;
  title: string;
  date: string;
  discipline: ProblemSetDiscipline;
  difficulty: ProblemSetDifficulty;
  sourceNote: string;
  summary: string;
  bodyTex: string;
  tags: string[];
  status: ProblemSetStatus;
}

export interface AdminStatusResponse {
  configured: boolean;
  authenticated: boolean;
  persistentStorage?: boolean;
  storageMode?: 'postgres' | 'local-file' | 'ephemeral-tmp';
}
