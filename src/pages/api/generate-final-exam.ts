import type { APIRoute } from 'astro';
import { pickRandomQuestions, pickWeightedQuestions, type Question } from '../../lib/content';
import { DEFAULT_EXAM_ID, getExam, isExamId } from '../../lib/exams';

type FinalExamPaper = {
  _id: string;
  examId: string;
  title: string;
  generatedAt: string;
  criteria: {
    size: number;
    minVotes: number;
    minRatio: number;
    weighted: boolean;
    pool: 'all' | 'with-explanation' | 'without-explanation';
  };
  questions: Question[];
};

/** Frozen papers, one per exam — one exam's paper must never be served for another. */
const cachedPapers = new Map<string, FinalExamPaper>();

function resolve(value: unknown): string {
  return isExamId(typeof value === 'string' ? value : '') ? (value as string) : DEFAULT_EXAM_ID;
}

// Generate and freeze a curated exam
export const POST: APIRoute = async ({ request }) => {
  try {
    const body = await request.json().catch(() => ({} as any));
    const examId = resolve(body?.exam ?? body?.examId);
    const exam = getExam(examId);

    const size = Number(body?.size ?? exam.format.examSize);
    const minVotes = Number(body?.minVotes ?? 10);
    const minRatio = Number(body?.minRatio ?? 0.7);
    // Weighted by default when the exam publishes more than one domain.
    const weighted = Boolean(body?.weighted ?? exam.domains.length > 1);
    const title = typeof body?.title === 'string' && body.title.trim() ? String(body.title) : undefined;
    const pool =
      body?.pool === 'with-explanation' || body?.pool === 'without-explanation' ? body.pool : 'all';

    const picked = weighted
      ? await pickWeightedQuestions(examId, size, pool)
      : await pickRandomQuestions(examId, size, undefined, pool);

    if (picked.length === 0) {
      return new Response(
        JSON.stringify({ message: `No questions available for exam "${examId}"` }),
        { status: 400, headers: { 'Content-Type': 'application/json' } },
      );
    }

    const generatedAt = new Date().toISOString();
    const paper: FinalExamPaper = {
      _id: `local-paper-${examId}`,
      examId,
      title: title || `${exam.code} Final Exam ${generatedAt}`,
      generatedAt,
      criteria: { size, minVotes, minRatio, weighted, pool },
      questions: picked,
    };
    cachedPapers.set(examId, paper);

    return new Response(JSON.stringify({ id: paper._id, examId, count: picked.length }), {
      status: 201,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err: any) {
    console.error('API generate-final-exam error:', err?.message || err);
    return new Response(JSON.stringify({ message: 'Internal Server Error' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};

// Read the frozen paper for an exam
export const GET: APIRoute = async ({ url }) => {
  try {
    const examId = resolve(url.searchParams.get('exam'));
    const paper = cachedPapers.get(examId);
    if (!paper) {
      return new Response(JSON.stringify({ message: 'Not Found' }), {
        status: 404,
        headers: { 'Content-Type': 'application/json' },
      });
    }
    return new Response(JSON.stringify(paper), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (err: any) {
    console.error('API get final exam error:', err?.message || err);
    return new Response(JSON.stringify({ message: 'Internal Server Error' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
