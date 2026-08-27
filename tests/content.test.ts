import { describe, expect, it } from 'vitest';
import {
  getCategories,
  getQuestions,
  pickRandomQuestions,
  pickWeightedQuestions,
  queryQuestions,
} from '../src/lib/content';
import { EXAMS, getExam } from '../src/lib/exams';

describe.each(EXAMS.map((e) => e.id))('pool integrity: %s', (examId) => {
  it('loads a non-empty pool', async () => {
    expect((await getQuestions(examId)).length).toBeGreaterThan(0);
  });

  it('has unique, exam-prefixed ids', async () => {
    const qs = await getQuestions(examId);
    const ids = qs.map((q) => q._id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const q of qs) {
      expect(q._id.startsWith(`${examId}:`), q._id).toBe(true);
      expect(q.examId).toBe(examId);
    }
  });

  it('has answerable questions', async () => {
    for (const q of await getQuestions(examId)) {
      expect(q.options.length, q._id).toBeGreaterThanOrEqual(2);
      expect(q.correctAnswers.length, q._id).toBeGreaterThanOrEqual(1);
      for (const i of q.correctAnswers) {
        expect(i, q._id).toBeGreaterThanOrEqual(0);
        expect(i, q._id).toBeLessThan(q.options.length);
      }
      expect(q.isMultipleChoice, q._id).toBe(q.correctAnswers.length > 1);
    }
  });

  it('files every question under a declared domain', async () => {
    const declared = new Set(getExam(examId).domains.map((d) => d.id));
    for (const q of await getQuestions(examId)) {
      expect(declared, q._id).toContain(q.category.slug.current);
    }
  });

  it('reports category counts that add up to the pool', async () => {
    const [cats, qs] = await Promise.all([getCategories(examId), getQuestions(examId)]);
    const summed = cats.reduce((a, c) => a + (c.questionCount ?? 0), 0);
    expect(summed).toBe(qs.length);
  });
});

describe('queryQuestions', () => {
  it('paginates without overlap or loss', async () => {
    const all = await getQuestions('cca-f');
    const a = await queryQuestions('cca-f', { offset: 0, limit: 40 });
    const b = await queryQuestions('cca-f', { offset: 40, limit: 40 });
    expect(a.total).toBe(all.length);
    expect(a.items).toHaveLength(40);
    const ids = new Set([...a.items, ...b.items].map((q) => q._id));
    expect(ids.size).toBe(a.items.length + b.items.length);
  });

  it('filters by pool', async () => {
    const withExp = await queryQuestions('cca-f', { offset: 0, limit: 1000, pool: 'with-explanation' });
    const without = await queryQuestions('cca-f', { offset: 0, limit: 1000, pool: 'without-explanation' });
    expect(withExp.total + without.total).toBe((await getQuestions('cca-f')).length);
    for (const q of withExp.items) expect(q.explanation).toBeTruthy();
  });

  it('never leaks another exam into the results', async () => {
    const res = await queryQuestions('cca-f', { offset: 0, limit: 1000 });
    for (const q of res.items) expect(q.examId).toBe('cca-f');
  });

  it('filters by category id', async () => {
    const cats = await getCategories('cca-f');
    const target = cats.find((c) => (c.questionCount ?? 0) > 0)!;
    const res = await queryQuestions('cca-f', { offset: 0, limit: 1000, categoryId: target._id });
    expect(res.total).toBe(target.questionCount);
    for (const q of res.items) expect(q.category._id).toBe(target._id);
  });
});

describe('paper generation', () => {
  it('draws a weighted CCA-F paper matching the blueprint quotas', async () => {
    const paper = await pickWeightedQuestions('cca-f', 50);
    expect(paper).toHaveLength(50);
    const mix = new Map<string, number>();
    for (const q of paper) {
      mix.set(q.category.slug.current, (mix.get(q.category.slug.current) ?? 0) + 1);
    }
    // largest-remainder quotas for 27/18/20/20/15 at size 50
    expect(mix.get('agentic-architecture')).toBe(14);
    expect(mix.get('tool-design-mcp')).toBe(9);
    expect(mix.get('claude-code-config')).toBe(10);
    expect(mix.get('prompt-engineering')).toBe(10);
    expect(mix.get('context-management')).toBe(7);
  });

  it('never repeats a question inside one paper', async () => {
    for (const examId of EXAMS.map((e) => e.id)) {
      const paper = await pickWeightedQuestions(examId, 40);
      expect(new Set(paper.map((q) => q._id)).size, examId).toBe(paper.length);
    }
  });

  it('caps at the pool size instead of padding', async () => {
    const pool = await getQuestions('cca-f');
    const paper = await pickWeightedQuestions('cca-f', pool.length + 500);
    expect(paper).toHaveLength(pool.length);
  });

  it('returns nothing for size 0', async () => {
    expect(await pickWeightedQuestions('cca-f', 0)).toHaveLength(0);
    expect(await pickRandomQuestions('cca-f', 0)).toHaveLength(0);
  });
});

describe('tag / reference splitting', () => {
  it('never leaks a non-string into tags', async () => {
    // The AEM pool overloaded `tags` with `{ text, url }` citation objects.
    // Rendering those straight through printed "[object Object]" in the
    // catalog, so normalize() must partition them out.
    for (const examId of ['ad0-e128', 'cca-f']) {
      const qs = await getQuestions(examId);
      for (const q of qs) {
        for (const tag of q.tags ?? []) {
          expect(typeof tag).toBe('string');
        }
      }
    }
  });

  it('recovers the citation urls instead of discarding them', async () => {
    const qs = await getQuestions('ad0-e128');
    const withRefs = qs.filter((q) => (q.references?.length ?? 0) > 0);
    // Regression floor: the pool ships 69 citations across 49 questions. If a
    // future re-ingest drops them, this fails rather than silently losing the
    // only provenance the pool has.
    expect(withRefs.length).toBeGreaterThanOrEqual(49);
    expect(withRefs.flatMap((q) => q.references!).length).toBeGreaterThanOrEqual(69);
    for (const q of withRefs) {
      for (const ref of q.references!) {
        expect(ref.text).toBeTruthy();
        expect(typeof ref.text).toBe('string');
      }
    }
  });
});

describe('fragments & headless domains', () => {
  it('separates fragment authoring from SPA/headless delivery', async () => {
    const qs = await getQuestions('ad0-e128');
    const by = (slug: string) => qs.filter((q) => q.category.slug.current === slug);
    // Split out of the interim `fragments-headless` bucket: Content/Experience
    // Fragment authoring and reuse is a different study topic from the SPA
    // Editor's JSON-model plumbing (MapTo, model.json, ComponentExporter).
    expect(by('fragments').length).toBe(15);
    expect(by('spa-headless').length).toBe(8);
    expect(by('fragments-headless').length).toBe(0);
  });

  it('keeps every declared AEM domain non-empty', async () => {
    // An empty domain is a dead filter in the UI — it offers the user a
    // category that can never return a question.
    const qs = await getQuestions('ad0-e128');
    const used = new Set(qs.map((q) => q.category.slug.current));
    for (const d of getExam('ad0-e128').domains) {
      expect(used, `domain "${d.id}" has no questions`).toContain(d.id);
    }
  });

  it('no longer leaves components-templates as an oversized catch-all', async () => {
    const qs = await getQuestions('ad0-e128');
    const counts = new Map<string, number>();
    for (const q of qs) {
      const slug = q.category.slug.current;
      counts.set(slug, (counts.get(slug) ?? 0) + 1);
    }
    // Before the re-tag, components-templates held 62 of 225 (28%).
    expect(counts.get('components-templates')).toBeLessThan(50);
  });
});
