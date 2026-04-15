export const prerender = false;


interface SubmitVoteBody {
  questionId: string;
  value: 1 | -1 | 0; // 0 to remove existing vote
  sessionId?: string;
}

export async function POST({ request }: { request: Request }) {
  try {
    const body = (await request.json().catch(() => ({}))) as SubmitVoteBody;
    const questionId = typeof body?.questionId === 'string' ? body.questionId : '';
    const value = body?.value as 1 | -1 | 0;
    const providedSessionId = typeof body?.sessionId === 'string' ? body.sessionId : '';

    if (!questionId) {
      return new Response(JSON.stringify({ message: 'questionId required' }), { status: 400, headers: { 'Content-Type': 'application/json' } });
    }
    if (![1, -1, 0].includes(Number(value))) {
      return new Response(JSON.stringify({ message: 'value must be 1, -1, or 0' }), { status: 400, headers: { 'Content-Type': 'application/json' } });
    }

    // Local mode: accept vote without persistence
    const sessionId = providedSessionId || `sess_${Date.now()}`;
    const status = value === 0 ? 'removed' : 'accepted';
    return new Response(JSON.stringify({ status, sessionId }), { status: 200, headers: { 'Content-Type': 'application/json' } });
  } catch (err: any) {
    console.error('API submit-vote error:', err?.message || err);
    const status = typeof err?.statusCode === 'number' ? err.statusCode : 500;
    const message = typeof err?.message === 'string' ? err.message : 'Internal Server Error';
    return new Response(JSON.stringify({ message }), { status, headers: { 'Content-Type': 'application/json' } });
  }
}

export async function GET() {
  return new Response(JSON.stringify({ message: 'Method Not Allowed' }), { status: 405, headers: { 'Content-Type': 'application/json' } });
}

