// Local questions adapter (Sanity-free for local development)
// @ts-expect-error - questions.js is a plain JS module
import questionsRaw from '../../questions.js';

// Define types for our data structures
export interface Question {
  _id: string;
  _type: 'question';
  title: string;
  question: string;
  options: string[];
  correctAnswers: number[];
  isMultipleChoice?: boolean;
  explanation?: string;
  category: {
    _id: string;
    _type: 'category';
    name: string;
    slug: {
      current: string;
    };
    color?: string;
  };
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  tags?: string[];
  voteScore?: number;
  upvotes?: number;
  downvotes?: number;
}

export interface Category {
  _id: string;
  _type: 'category';
  name: string;
  slug: {
    current: string;
  };
  description?: string;
  icon?: string;
  color?: string;
  questionCount?: number;
}

export interface BlogPost {
  _id: string;
  _type: 'post';
  title: string;
  slug: {
    current: string;
  };
  excerpt?: string;
  content: any; // Rich text content
  publishedAt: string;
  author?: {
    name: string;
    image?: string;
  };
}
type RawQuestion = {
  title?: string;
  answers?: Array<{ text?: string; response?: boolean }>;
  explanation?: string;
  resources?: string[];
};

const DEFAULT_CATEGORY: Category = {
  _id: 'cat-general',
  _type: 'category',
  name: 'General',
  slug: { current: 'general' },
  description: 'Local questions',
  icon: 'book',
  color: '#3b82f6'
};

const rawQuestions = (Array.isArray(questionsRaw) ? questionsRaw : []) as RawQuestion[];

export const localQuestions: Question[] = rawQuestions.map((q, idx) => {
  const options = Array.isArray(q.answers) ? q.answers.map((a) => String(a?.text ?? '').trim()) : [];
  const correctAnswers = Array.isArray(q.answers)
    ? q.answers.reduce((acc: number[], a, i) => {
        if (a?.response) acc.push(i);
        return acc;
      }, [])
    : [];
  const title = String(q?.title ?? '').trim() || `Question ${idx + 1}`;
  return {
    _id: `q_${idx + 1}`,
    _type: 'question',
    title,
    question: title,
    options,
    correctAnswers,
    isMultipleChoice: correctAnswers.length > 1,
    explanation: q?.explanation ? String(q.explanation).trim() : undefined,
    category: { ...DEFAULT_CATEGORY },
    difficulty: 'beginner',
    tags: Array.isArray(q?.resources) ? q.resources.filter(Boolean).slice(0, 10) : [],
    upvotes: 0,
    downvotes: 0,
    voteScore: 0
  };
});

export const localCategories: Category[] = [
  {
    ...DEFAULT_CATEGORY,
    questionCount: localQuestions.length
  }
];

export function getAllQuestions(): Question[] {
  return localQuestions;
}

export function getAllCategories(): Category[] {
  return localCategories;
}

export function queryQuestions(params: {
  offset: number;
  limit: number;
  categoryId?: string;
  search?: string;
  pool?: 'all' | 'with-explanation' | 'without-explanation';
}): { items: Question[]; total: number } {
  const { offset, limit, categoryId, search, pool } = params;
  let filtered = localQuestions;
  if (categoryId) filtered = filtered.filter((q) => q.category?._id === categoryId);
  if (pool === 'with-explanation') filtered = filtered.filter((q) => Boolean(q.explanation && q.explanation.trim()));
  if (pool === 'without-explanation') filtered = filtered.filter((q) => !q.explanation || !q.explanation.trim());
  if (search && search.trim()) {
    const term = search.toLowerCase();
    filtered = filtered.filter((q) =>
      q.title.toLowerCase().includes(term)
      || q.question.toLowerCase().includes(term)
      || q.options.some((opt) => opt.toLowerCase().includes(term))
    );
  }
  const total = filtered.length;
  const items = filtered.slice(offset, offset + limit);
  return { items, total };
}

export function pickRandomQuestions(size: number, categoryId?: string, pool?: 'all' | 'with-explanation' | 'without-explanation'): Question[] {
  let candidates = categoryId ? localQuestions.filter((q) => q.category?._id === categoryId) : [...localQuestions];
  if (pool === 'with-explanation') candidates = candidates.filter((q) => Boolean(q.explanation && q.explanation.trim()));
  if (pool === 'without-explanation') candidates = candidates.filter((q) => !q.explanation || !q.explanation.trim());
  const poolList = candidates;
  for (let i = poolList.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = poolList[i];
    poolList[i] = poolList[j];
    poolList[j] = tmp;
  }
  return poolList.slice(0, Math.max(0, size));
}

