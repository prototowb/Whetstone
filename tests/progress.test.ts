import { beforeEach, describe, expect, it } from 'vitest';
import {
  getStats,
  loadProgress,
  recordAttempts,
  resetProgress,
  type QuestionAttempt,
} from '../src/lib/progress';

const CCA = 'whetstone:progress:v2:cca-f';
/**
 * A second, deliberately unregistered exam id. Only CCA-F ships today, but
 * bucket isolation is the invariant that lets a second exam be added without
 * corrupting the first, so it must keep being tested. progress.ts keys on the
 * string it is given and does not consult the registry — that is intentional,
 * and this exercises it.
 */
const OTHER = 'future-exam';
const OTHER_KEY = `whetstone:progress:v2:${OTHER}`;

/** Minimal localStorage so the module under test can run outside a browser. */
function installStorage(seed: Record<string, string> = {}) {
  const store = new Map(Object.entries(seed));
  (globalThis as any).localStorage = {
    getItem: (k: string) => (store.has(k) ? store.get(k)! : null),
    setItem: (k: string, v: string) => void store.set(k, String(v)),
    removeItem: (k: string) => void store.delete(k),
    clear: () => store.clear(),
    key: (i: number) => [...store.keys()][i] ?? null,
    get length() {
      return store.size;
    },
  };
  return store;
}

function attempt(questionId: string, correct: boolean): QuestionAttempt {
  return {
    questionId,
    selectedAnswers: [0],
    correct,
    timestamp: '2026-08-27T00:00:00.000Z',
    source: 'quiz',
  };
}

describe('per-exam isolation', () => {
  beforeEach(() => installStorage());

  it('keeps one exam out of another exam bucket', () => {
    recordAttempts([attempt('cca-f:0001', true)], 'cca-f');
    expect(getStats('cca-f').totalAttempts).toBe(1);
    expect(getStats(OTHER).totalAttempts).toBe(0);

    recordAttempts([attempt(`${OTHER}:0001`, false)], OTHER);
    expect(getStats('cca-f').totalCorrect).toBe(1);
    expect(getStats(OTHER).totalIncorrect).toBe(1);
  });

  it('resets only the exam asked for', () => {
    recordAttempts([attempt('cca-f:0001', true)], 'cca-f');
    recordAttempts([attempt(`${OTHER}:0001`, true)], OTHER);
    resetProgress('cca-f');
    expect(getStats('cca-f').totalAttempts).toBe(0);
    expect(getStats(OTHER).totalAttempts).toBe(1);
  });

  it('writes to a namespaced key', () => {
    const store = installStorage();
    recordAttempts([attempt('cca-f:0001', true)], 'cca-f');
    expect(store.has(CCA)).toBe(true);
    expect(store.has(OTHER_KEY)).toBe(false);
  });
});

describe('mastery and streaks', () => {
  beforeEach(() => installStorage());

  it('promotes to mastered only after repeated correctness', () => {
    for (let i = 0; i < 3; i++) recordAttempts([attempt('cca-f:0001', true)], 'cca-f');
    const p = loadProgress('cca-f');
    expect(p.questions['cca-f:0001'].mastery).toBe(3);
    expect(p.stats.streak).toBe(3);
    expect(p.stats.bestStreak).toBe(3);
  });

  it('breaks the streak on a wrong answer but keeps the best', () => {
    recordAttempts([attempt('cca-f:0001', true), attempt('cca-f:0002', true)], 'cca-f');
    recordAttempts([attempt('cca-f:0003', false)], 'cca-f');
    const s = getStats('cca-f');
    expect(s.streak).toBe(0);
    expect(s.bestStreak).toBe(2);
    expect(s.totalAttempts).toBe(3);
  });
});

function getEmptyStats() {
  return {
    totalAttempts: 0,
    totalCorrect: 0,
    totalIncorrect: 0,
    streak: 0,
    bestStreak: 0,
    firstActivityAt: '',
    lastActivityAt: '',
  };
}
