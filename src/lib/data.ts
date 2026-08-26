/**
 * Data access layer that works in both web (API) and mobile (local) modes.
 *
 * In Capacitor / offline mode the data functions run entirely in the browser
 * against the bundled questions. On the web the same functions call the server
 * API routes so Sanity (or any future backend) can be swapped back in.
 *
 * Every function is exam-scoped. Callers may pass `examId` explicitly; when
 * they don't, it is resolved from the URL (`/cca-f/quiz` -> `cca-f`), which is
 * what keeps the Vue components exam-agnostic.
 */

import type { Question, Category, Pool } from './content';
import {
  queryQuestions as localQuery,
  pickRandomQuestions as localPick,
  pickWeightedQuestions as localPickWeighted,
  getCategories as localCategories,
} from './content';
import { getExam, resolveExamId } from './exams';

/* ------------------------------------------------------------------ */
/*  Environment detection                                              */
/* ------------------------------------------------------------------ */

/** True when running inside a Capacitor native shell (no server). */
function isNative(): boolean {
  try {
    return typeof (window as any).Capacitor !== 'undefined';
  } catch {
    return false;
  }
}

/** True when running on localhost dev or when the API is unreachable. */
let forceLocal = false;
export function setForceLocal(val: boolean) {
  forceLocal = val;
}

function useLocal(): boolean {
  return forceLocal || isNative();
}

/* ------------------------------------------------------------------ */
/*  Public API — same signature regardless of environment              */
/* ------------------------------------------------------------------ */

export interface FetchQuestionsParams {
  examId?: string;
  offset?: number;
  limit?: number;
  categoryId?: string;
  search?: string;
  pool?: Pool;
}

export interface FetchQuestionsResult {
  items: Question[];
  total: number;
  hasMore: boolean;
}

export async function fetchQuestions(
  params: FetchQuestionsParams = {},
): Promise<FetchQuestionsResult> {
  const {
    examId = resolveExamId(),
    offset = 0,
    limit = 20,
    categoryId,
    search,
    pool = 'all',
  } = params;

  if (useLocal()) {
    const { items, total } = await localQuery(examId, { offset, limit, categoryId, search, pool });
    return { items, total, hasMore: offset + items.length < total };
  }

  const qs = new URLSearchParams();
  qs.set('exam', examId);
  qs.set('offset', String(offset));
  qs.set('limit', String(limit));
  if (categoryId) qs.set('categoryId', categoryId);
  if (search) qs.set('search', search);
  if (pool !== 'all') qs.set('pool', pool);

  const res = await fetch(`/api/questions?${qs.toString()}`);
  if (!res.ok) throw new Error('Failed to fetch questions');
  return res.json();
}

export async function getCategories(examId: string = resolveExamId()): Promise<Category[]> {
  // Categories come from the exam manifest — always available locally.
  return localCategories(examId);
}

export interface GenerateExamParams {
  examId?: string;
  size?: number;
  pool?: Pool;
  /** Mirror the blueprint's domain weights instead of drawing uniformly. */
  weighted?: boolean;
}

export interface ExamPaper {
  _id: string;
  title: string;
  generatedAt: string;
  questions: Question[];
}

export async function generateExam(params: GenerateExamParams = {}): Promise<ExamPaper> {
  const { examId = resolveExamId(), pool = 'all', weighted = true } = params;
  const exam = getExam(examId);
  const size = params.size ?? exam.format.examSize;

  if (useLocal()) {
    const picked = weighted
      ? await localPickWeighted(examId, size, pool)
      : await localPick(examId, size, undefined, pool);
    return {
      _id: `local-${examId}-${Date.now()}`,
      title: `${exam.code} Practice Exam`,
      generatedAt: new Date().toISOString(),
      questions: picked,
    };
  }

  await fetch('/api/generate-final-exam', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ exam: examId, size, minVotes: 0, minRatio: 0, weighted, pool }),
  });
  const res = await fetch(`/api/generate-final-exam?exam=${encodeURIComponent(examId)}`);
  if (!res.ok) throw new Error('Failed to fetch exam');
  return res.json();
}

export async function submitVote(
  questionId: string,
  value: 1 | -1 | 0,
  sessionId: string,
): Promise<{ status: string }> {
  if (useLocal()) {
    return { status: value === 0 ? 'removed' : 'accepted' };
  }

  const res = await fetch('/api/submit-vote', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ questionId, value, sessionId }),
  });
  if (!res.ok) throw new Error('Vote failed');
  return res.json();
}

export async function submitQuestion(data: Record<string, unknown>): Promise<{ id: string; status: string }> {
  if (useLocal()) {
    return { id: `local_${Date.now()}`, status: 'accepted' };
  }

  const res = await fetch('/api/submit-question', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ examId: resolveExamId(), ...data }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error((err as any).message || 'Submission failed');
  }
  return res.json();
}
