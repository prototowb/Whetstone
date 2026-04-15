export const prerender = false;

import type { APIRoute } from 'astro';
import { getAllQuestions, pickRandomQuestions } from '../../lib/sanity';

type FinalExamPaper = {
  _id: string;
  title: string;
  generatedAt: string;
  criteria: { size: number; minVotes: number; minRatio: number; balanced: boolean; pool: 'all' | 'with-explanation' | 'without-explanation' };
  questions: ReturnType<typeof getAllQuestions>;
};

let cachedPaper: FinalExamPaper | null = null;

// Generate and freeze a curated exam based on votes
export const POST: APIRoute = async ({ request }) => {
  try {
    const body = await request.json().catch(() => ({} as any));
    const size = Number(body?.size ?? 50);
    const minVotes = Number(body?.minVotes ?? 10);
    const minRatio = Number(body?.minRatio ?? 0.7);
    const balanced = Boolean(body?.balanced ?? false);
    const title = typeof body?.title === 'string' && body.title.trim() ? String(body.title) : undefined;
    const pool = body?.pool === 'with-explanation' || body?.pool === 'without-explanation' ? body.pool : 'all';

    const all = getAllQuestions();
    if (all.length === 0) {
      return new Response(JSON.stringify({ message: 'No qualified questions' }), { status: 400, headers: { 'Content-Type': 'application/json' } });
    }

    const picked = pickRandomQuestions(size, undefined, pool);
    const generatedAt = new Date().toISOString();
    cachedPaper = {
      _id: 'local-paper',
      title: title || `Local Final Exam ${generatedAt}`,
      generatedAt,
      criteria: { size, minVotes, minRatio, balanced, pool },
      questions: picked
    };

    return new Response(JSON.stringify({ id: cachedPaper._id, count: picked.length }), { status: 201, headers: { 'Content-Type': 'application/json' } });
  } catch (err: any) {
    console.error('API generate-final-exam error:', err?.message || err);
    return new Response(JSON.stringify({ message: 'Internal Server Error' }), { status: 500, headers: { 'Content-Type': 'application/json' } });
  }
};

// Read latest or specific paper
export const GET: APIRoute = async ({ url }) => {
  try {
    if (!cachedPaper) return new Response(JSON.stringify({ message: 'Not Found' }), { status: 404, headers: { 'Content-Type': 'application/json' } });
    return new Response(JSON.stringify(cachedPaper), { status: 200, headers: { 'Content-Type': 'application/json' } });
  } catch (err: any) {
    console.error('API get final exam error:', err?.message || err);
    return new Response(JSON.stringify({ message: 'Internal Server Error' }), { status: 500, headers: { 'Content-Type': 'application/json' } });
  }
};

