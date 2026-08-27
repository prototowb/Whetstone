/**
 * Compatibility shim.
 *
 * This file used to BE the data layer: it imported questions.js at module scope
 * and built a single global question list, which is what made the app
 * single-exam. That now lives in ./content.ts, keyed by exam. Kept as a
 * re-export so existing `import type { Question, Category } from '../lib/sanity'`
 * in the Vue components keeps resolving.
 *
 * Prefer importing from './content' (or './exams') in new code.
 */
export type { Question, Category, Pool, QueryParams, QuestionReference } from './content';
export {
  getQuestions,
  getCategories,
  queryQuestions,
  pickRandomQuestions,
  pickWeightedQuestions,
} from './content';

/** Unused by the app today; retained because the Sanity schema still defines it. */
export interface BlogPost {
  _id: string;
  _type: 'post';
  title: string;
  slug: { current: string };
  excerpt?: string;
  content: unknown;
  publishedAt: string;
  author?: { name: string; image?: string };
}
