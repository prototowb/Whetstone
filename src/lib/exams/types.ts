/** Shared exam-registry types. One manifest per exam; see ./index.ts. */

/** A domain within an exam. `weight` drives domain-weighted exam generation. */
export interface ExamDomain {
  id: string;
  name: string;
  /**
   * Published share of the exam, 0..1, summing to ~1 across the exam.
   *
   * Optional on purpose: only exams with a published blueprint have real
   * weights. An exam whose domains are a topical taxonomy leaves this unset
   * rather than inventing numbers, and papers for it are drawn uniformly.
   */
  weight?: number;
  color?: string;
}

export interface ExamFormat {
  /** Default question count for a generated paper. */
  examSize: number;
  /** Time budget per question, in minutes. */
  minutesPerQuestion: number;
  /** Omitted when not published — never guess a passing score. */
  passingScore?: number;
}

/** The on-disk question shape under src/content/questions/. */
export interface RawExamQuestion {
  id: string;
  legacyId?: string;
  examId: string;
  domain: string;
  question: string;
  options: string[];
  correctAnswers: number[];
  isMultipleChoice?: boolean;
  difficulty?: 'beginner' | 'intermediate' | 'advanced';
  explanation?: string;
  tags?: string[];
  taskStatement?: string;
  sources?: Array<{ set: string; page?: number }>;
}

export interface ExamManifest {
  /** Namespace for question ids, progress keys and the URL segment. */
  id: string;
  code: string;
  vendor: string;
  name: string;
  shortName: string;
  blurb: string;
  domains: ExamDomain[];
  format: ExamFormat;
  /**
   * Dynamic import, deliberately. A static import would pull every exam's
   * corpus into every bundle — the mobile build must ship only what it needs.
   */
  loadQuestions: () => Promise<RawExamQuestion[]>;
}
