/**
 * The exam registry — the single source of truth for which exams exist.
 *
 * Adding an exam means adding a manifest here plus a question file under
 * src/content/questions/. No component or route should need to change.
 */
import type { ExamManifest } from './types';
import { ad0e128 } from './ad0-e128';
import { ccaF } from './cca-f';

export type {
  ExamManifest,
  ExamDomain,
  ExamFormat,
  RawExamQuestion,
  QuestionReference,
} from './types';

/** Registration order is display order. */
export const EXAMS: ExamManifest[] = [ad0e128, ccaF];

/** The exam legacy (un-prefixed) routes and un-scoped API calls fall back to. */
export const DEFAULT_EXAM_ID = ad0e128.id;

const BY_ID = new Map(EXAMS.map((e) => [e.id, e]));

export function isExamId(value: string | undefined | null): boolean {
  return Boolean(value && BY_ID.has(value));
}

export function getExam(examId: string | undefined | null): ExamManifest {
  return BY_ID.get(examId ?? '') ?? BY_ID.get(DEFAULT_EXAM_ID)!;
}

export function listExams(): ExamManifest[] {
  return EXAMS;
}

/** Astro `getStaticPaths` helper — one route per registered exam. */
export function examPaths() {
  return EXAMS.map((exam) => ({ params: { exam: exam.id }, props: { examId: exam.id } }));
}

/**
 * The exam a client-side component is operating on, read from the first path
 * segment (`/cca-f/quiz`). Components stay exam-agnostic this way: no prop
 * threading, and legacy flat routes still resolve to the default exam.
 */
export function resolveExamId(pathname?: string): string {
  const path =
    pathname ?? (typeof window !== 'undefined' ? window.location.pathname : '');
  const first = path.split('/').filter(Boolean)[0]?.replace(/\.html$/, '');
  return isExamId(first) ? (first as string) : DEFAULT_EXAM_ID;
}
