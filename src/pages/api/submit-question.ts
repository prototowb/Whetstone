
import { DEFAULT_EXAM_ID, isExamId } from '../../lib/exams';

export async function POST({ request }: { request: Request }) {
  try {
    const body = await request.json().catch(() => ({} as any));
    const {
      examId,
      title,
      question,
      options,
      correctAnswers,
      explanation,
      categoryId,
      difficulty,
      tags,
      submitterName,
      submitterEmail,
      website
    } = body || {};

    if (website) {
      return new Response(JSON.stringify({ message: 'ok' }), { status: 200, headers: { 'Content-Type': 'application/json' } });
    }

    const errors: Record<string, string> = {};
    if (!title || typeof title !== 'string' || !title.trim()) errors.title = 'Title is required';
    if (!question || typeof question !== 'string' || !question.trim()) errors.question = 'Question is required';
    if (!Array.isArray(options) || options.length < 2 || options.length > 6) errors.options = 'Provide between 2 and 6 options';
    if (Array.isArray(options) && options.some((o: any) => typeof o !== 'string' || !o.trim())) errors.options = 'Options must be non-empty strings';
    if (!Array.isArray(correctAnswers) || correctAnswers.length < 1) errors.correctAnswers = 'At least one correct answer is required';
    if (Array.isArray(correctAnswers) && correctAnswers.some((i: any) => typeof i !== 'number' || i < 0 || i >= options.length)) errors.correctAnswers = 'Correct answer indices out of range';
    if (!categoryId || typeof categoryId !== 'string') errors.categoryId = 'Category is required';
    if (!['beginner','intermediate','advanced'].includes(difficulty)) errors.difficulty = 'Difficulty invalid';
    // An unattributed submission cannot be routed to a pool. Older clients send
    // none, so fall back rather than reject.
    const submissionExamId = isExamId(examId) ? examId : DEFAULT_EXAM_ID;
    if (examId && !isExamId(examId)) errors.examId = `Unknown exam "${examId}"`;

    if (Object.keys(errors).length) {
      return new Response(JSON.stringify({ message: 'Validation failed', errors }), { status: 400, headers: { 'Content-Type': 'application/json' } });
    }

    const normalizedCorrectAnswers = Array.from(new Set(correctAnswers as number[])).sort((a, b) => (a as number) - (b as number)) as number[];
    // Local mode: accept the submission without persistence
    const id = `local_${(globalThis as any).crypto?.randomUUID?.() || Math.random().toString(36).slice(2)}`;
    return new Response(JSON.stringify({
      id,
      examId: submissionExamId,
      status: 'accepted',
      normalizedCorrectAnswers,
      receivedAt: new Date().toISOString()
    }), { status: 201, headers: { 'Content-Type': 'application/json' } });
  } catch (err: any) {
    console.error('API submit-question error:', err?.message || err);
    const status = typeof err?.statusCode === 'number' ? err.statusCode : 500;
    const message = typeof err?.message === 'string' ? err.message : 'Internal Server Error';
    return new Response(JSON.stringify({ message }), { status, headers: { 'Content-Type': 'application/json' } });
  }
}

export async function GET() {
  return new Response(JSON.stringify({ message: 'Method Not Allowed' }), { status: 405, headers: { 'Content-Type': 'application/json' } });
}

