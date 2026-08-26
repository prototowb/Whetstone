/**
 * Exam-scoped question access.
 *
 * Replaces the old module-global in lib/sanity.ts, which imported questions.js
 * at the top level and so could only ever serve one exam. Questions are loaded
 * per exam through the registry's dynamic import and cached per exam id.
 */
import { getExam, type ExamManifest, type RawExamQuestion } from './exams';

export type Pool = 'all' | 'with-explanation' | 'without-explanation';

export interface Question {
  _id: string;
  _type: 'question';
  examId: string;
  title: string;
  question: string;
  options: string[];
  correctAnswers: number[];
  isMultipleChoice?: boolean;
  explanation?: string;
  category: Category;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  tags?: string[];
  taskStatement?: string;
  voteScore?: number;
  upvotes?: number;
  downvotes?: number;
}

export interface Category {
  _id: string;
  _type: 'category';
  name: string;
  slug: { current: string };
  description?: string;
  icon?: string;
  color?: string;
  /** Blueprint weight, when the exam publishes one. */
  weight?: number;
  questionCount?: number;
}

/** Category id is exam-scoped so two exams can share a domain name safely. */
function categoryId(examId: string, domainId: string): string {
  return `${examId}:${domainId}`;
}

function categoriesFor(exam: ExamManifest): Category[] {
  return exam.domains.map((d) => ({
    _id: categoryId(exam.id, d.id),
    _type: 'category' as const,
    name: d.name,
    slug: { current: d.id },
    color: d.color,
    weight: d.weight,
  }));
}

function normalize(raw: RawExamQuestion, exam: ExamManifest, cats: Category[]): Question {
  const fallback = cats[0];
  const category = cats.find((c) => c.slug.current === raw.domain) ?? fallback;
  const text = String(raw.question ?? '').trim();
  return {
    _id: raw.id,
    _type: 'question',
    examId: exam.id,
    title: text,
    question: text,
    options: Array.isArray(raw.options) ? raw.options.map((o) => String(o ?? '').trim()) : [],
    correctAnswers: Array.isArray(raw.correctAnswers) ? raw.correctAnswers : [],
    isMultipleChoice: raw.isMultipleChoice ?? (raw.correctAnswers?.length ?? 0) > 1,
    explanation: raw.explanation?.trim() || undefined,
    category,
    difficulty: raw.difficulty ?? 'beginner',
    tags: raw.tags ?? [],
    taskStatement: raw.taskStatement,
    upvotes: 0,
    downvotes: 0,
    voteScore: 0,
  };
}

const cache = new Map<string, { questions: Question[]; categories: Category[] }>();

async function load(examId: string) {
  const exam = getExam(examId);
  const hit = cache.get(exam.id);
  if (hit) return hit;

  let raw: RawExamQuestion[] = [];
  try {
    raw = (await exam.loadQuestions()) ?? [];
  } catch (error) {
    console.error(`Failed to load questions for exam "${exam.id}":`, error);
  }

  const cats = categoriesFor(exam);
  const questions = (Array.isArray(raw) ? raw : []).map((q) => normalize(q, exam, cats));
  const counted = cats.map((c) => ({
    ...c,
    questionCount: questions.filter((q) => q.category._id === c._id).length,
  }));

  const entry = { questions, categories: counted };
  cache.set(exam.id, entry);
  return entry;
}

export async function getQuestions(examId: string): Promise<Question[]> {
  return (await load(examId)).questions;
}

export async function getCategories(examId: string): Promise<Category[]> {
  return (await load(examId)).categories;
}

function byPool(list: Question[], pool: Pool | undefined): Question[] {
  if (pool === 'with-explanation') return list.filter((q) => Boolean(q.explanation));
  if (pool === 'without-explanation') return list.filter((q) => !q.explanation);
  return list;
}

export interface QueryParams {
  offset: number;
  limit: number;
  categoryId?: string;
  search?: string;
  pool?: Pool;
}

export async function queryQuestions(
  examId: string,
  { offset, limit, categoryId: cat, search, pool }: QueryParams,
): Promise<{ items: Question[]; total: number }> {
  let filtered = await getQuestions(examId);
  if (cat) filtered = filtered.filter((q) => q.category._id === cat);
  filtered = byPool(filtered, pool);
  if (search?.trim()) {
    const term = search.toLowerCase();
    filtered = filtered.filter(
      (q) =>
        q.question.toLowerCase().includes(term) ||
        q.options.some((o) => o.toLowerCase().includes(term)),
    );
  }
  return { items: filtered.slice(offset, offset + limit), total: filtered.length };
}

/** Fisher-Yates on a copy. */
function shuffled<T>(list: T[]): T[] {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export async function pickRandomQuestions(
  examId: string,
  size: number,
  categoryId?: string,
  pool?: Pool,
): Promise<Question[]> {
  let candidates = await getQuestions(examId);
  if (categoryId) candidates = candidates.filter((q) => q.category._id === categoryId);
  return shuffled(byPool(candidates, pool)).slice(0, Math.max(0, size));
}

/**
 * Draw a paper that mirrors the exam blueprint: round(weight x size) per domain.
 *
 * The old `balanced` flag split evenly across categories, which was meaningless
 * while every question sat in one fake category. Domains short of their quota
 * give their remainder back to a global top-up so the paper still reaches
 * `size` whenever the pool is large enough.
 */
export async function pickWeightedQuestions(
  examId: string,
  size: number,
  pool?: Pool,
): Promise<Question[]> {
  const exam = getExam(examId);
  const all = byPool(await getQuestions(examId), pool);
  if (exam.domains.length <= 1) return shuffled(all).slice(0, Math.max(0, size));

  const picked: Question[] = [];
  const taken = new Set<string>();

  for (const domain of exam.domains) {
    const quota = Math.round(domain.weight * size);
    const cat = categoryId(exam.id, domain.id);
    for (const q of shuffled(all.filter((x) => x.category._id === cat)).slice(0, quota)) {
      picked.push(q);
      taken.add(q._id);
    }
  }

  // Top up from anywhere if some domain was short (or rounding lost one).
  if (picked.length < size) {
    for (const q of shuffled(all.filter((x) => !taken.has(x._id)))) {
      if (picked.length >= size) break;
      picked.push(q);
      taken.add(q._id);
    }
  }

  return shuffled(picked).slice(0, Math.max(0, size));
}
