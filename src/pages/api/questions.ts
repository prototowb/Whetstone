export const prerender = false;

import type { APIRoute } from 'astro';
import { queryQuestions } from '../../lib/sanity';

export const GET: APIRoute = async ({ url }) => {
  try {
    const offsetParam = Number(url.searchParams.get('offset') || '0');
    const limitParam = Number(url.searchParams.get('limit') || '20');
    const categoryId = url.searchParams.get('categoryId') || '';
    const searchRaw = url.searchParams.get('search') || '';
    const poolParam = url.searchParams.get('pool') || '';

    const offset = Number.isFinite(offsetParam) && offsetParam >= 0 ? offsetParam : 0;
    const limit = Number.isFinite(limitParam) ? Math.min(Math.max(limitParam, 1), 50) : 20;
    const end = offset + limit;

    const hasCategory = Boolean(categoryId && categoryId.trim());
    const hasSearch = Boolean(searchRaw && searchRaw.trim());
    const pool = poolParam === 'with-explanation' || poolParam === 'without-explanation' ? poolParam : 'all';

    const { items, total } = queryQuestions({
      offset,
      limit,
      categoryId: hasCategory ? categoryId : undefined,
      search: hasSearch ? searchRaw : undefined,
      pool
    });

    const hasMore = offset + items.length < total;
    return new Response(JSON.stringify({ items, total, offset, limit, hasMore }), { status: 200, headers: { 'Content-Type': 'application/json' } });
  } catch (err: any) {
    console.error('API questions error:', err?.message || err);
    return new Response(JSON.stringify({ message: 'Internal Server Error' }), { status: 500, headers: { 'Content-Type': 'application/json' } });
  }
};

