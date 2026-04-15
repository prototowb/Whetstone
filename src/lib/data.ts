/**
 * Data access layer that works in both web (API) and mobile (local) modes.
 *
 * In Capacitor / offline mode the data functions run entirely in the browser
 * using the bundled questions.  On the web the same functions call the server
 * API routes so that Sanity (or any future backend) can be swapped back in.
 */

import type { Question, Category } from './sanity';
import {
  queryQuestions as localQuery,
  pickRandomQuestions as localPick,
  getAllCategories as localCategories,
} from './sanity';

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
  offset?: number;
  limit?: number;
  categoryId?: string;
  search?: string;
  pool?: 'all' | 'with-explanation' | 'without-explanation';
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
    offset = 0,
    limit = 20,
    categoryId,
    search,
    pool = 'all',
  } = params;

  if (useLocal()) {
    const { items, total } = localQuery({ offset, limit, categoryId, search, pool });
    return { items, total, hasMore: offset + items.length < total };
  }

  // Web: call server API
  const qs = new URLSearchParams();
  qs.set('offset', String(offset));
  qs.set('limit', String(limit));
  if (categoryId) qs.set('categoryId', categoryId);
  if (search) qs.set('search', search);
  if (pool !== 'all') qs.set('pool', pool);

  const res = await fetch(`/api/questions?${qs.toString()}`);
  if (!res.ok) throw new Error('Failed to fetch questions');
  return res.json();
}

export async function getCategories(): Promise<Category[]> {
  // Categories are always local (static data)
  return localCategories();
}

export interface GenerateExamParams {
  size?: number;
  pool?: 'all' | 'with-explanation' | 'without-explanation';
}

export interface ExamPaper {
  _id: string;
  title: string;
  generatedAt: string;
  questions: Question[];
}

export async function generateExam(
  params: GenerateExamParams = {},
): Promise<ExamPaper> {
  const { size = 50, pool = 'all' } = params;

  if (useLocal()) {
    const picked = localPick(size, undefined, pool);
    return {
      _id: `local-${Date.now()}`,
      title: `Practice Exam`,
      generatedAt: new Date().toISOString(),
      questions: picked,
    };
  }

  // Web: call server API
  await fetch('/api/generate-final-exam', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ size, minVotes: 0, minRatio: 0, balanced: true, pool }),
  });
  const res = await fetch('/api/generate-final-exam');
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
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error((err as any).message || 'Submission failed');
  }
  return res.json();
}
