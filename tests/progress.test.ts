import { beforeEach, describe, expect, it } from 'vitest';
import {
  getStats,
  loadProgress,
  recordAttempts,
  resetProgress,
  type QuestionAttempt,
} from '../src/lib/progress';

const LEGACY_KEY = 'aem-ace-progress';
const AEM = 'whetstone:progress:v2:ad0-e128';
const CCA = 'whetstone:progress:v2:cca-f';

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

describe('legacy progress migration', () => {
  it('remaps positional q_N ids onto the frozen ad0-e128 ids', () => {
    // The pre-multi-exam adapter keyed progress by position in questions.js.
    // Phase 0 minted ad0-e128:NNNN in that same order, so this must be exact.
    const store = installStorage({
      [LEGACY_KEY]: JSON.stringify({
        questions: {
          q_1: { questionId: 'q_1', totalAttempts: 3, correctCount: 3, incorrectCount: 0, lastAttemptAt: 'x', lastCorrect: true, mastery: 3 },
          q_225: { questionId: 'q_225', totalAttempts: 1, correctCount: 0, incorrectCount: 1, lastAttemptAt: 'x', lastCorrect: false, mastery: 1 },
        },
        stats: { totalAttempts: 4, totalCorrect: 3, totalIncorrect: 1, streak: 0, bestStreak: 3, firstActivityAt: 'a', lastActivityAt: 'b' },
      }),
    });

    const p = loadProgress('ad0-e128');
    expect(Object.keys(p.questions).sort()).toEqual(['ad0-e128:0001', 'ad0-e128:0225']);
    expect(p.questions['ad0-e128:0001'].questionId).toBe('ad0-e128:0001');
    expect(p.questions['ad0-e128:0001'].correctCount).toBe(3);
    expect(p.questions['ad0-e128:0225'].mastery).toBe(1);
    expect(p.stats.bestStreak).toBe(3);

    // Reversible: the legacy bucket is left in place for one release.
    expect(store.get(LEGACY_KEY)).toBeTruthy();
  });

  it('does not migrate the legacy bucket into a different exam', () => {
    installStorage({
      [LEGACY_KEY]: JSON.stringify({
        questions: { q_1: { questionId: 'q_1', totalAttempts: 1, correctCount: 1, incorrectCount: 0, lastAttemptAt: 'x', lastCorrect: true, mastery: 1 } },
        stats: { totalAttempts: 1, totalCorrect: 1, totalIncorrect: 0, streak: 1, bestStreak: 1, firstActivityAt: 'a', lastActivityAt: 'b' },
      }),
    });
    expect(loadProgress('cca-f').questions).toEqual({});
    expect(loadProgress('cca-f').stats.totalAttempts).toBe(0);
  });

  it('does not clobber an already-migrated bucket', () => {
    installStorage({
      [LEGACY_KEY]: JSON.stringify({ questions: { q_1: { questionId: 'q_1', totalAttempts: 9, correctCount: 9, incorrectCount: 0, lastAttemptAt: 'x', lastCorrect: true, mastery: 3 } }, stats: getEmptyStats() }),
      [AEM]: JSON.stringify({ questions: {}, stats: { ...getEmptyStats(), totalAttempts: 1 } }),
    });
    const p = loadProgress('ad0-e128');
    expect(p.questions).toEqual({});
    expect(p.stats.totalAttempts).toBe(1);
  });

  it('survives a corrupt legacy bucket', () => {
    installStorage({ [LEGACY_KEY]: '{not json' });
    expect(() => loadProgress('ad0-e128')).not.toThrow();
    expect(loadProgress('ad0-e128').questions).toEqual({});
  });
});

describe('per-exam isolation', () => {
  beforeEach(() => installStorage());

  it('keeps one exam out of another exam bucket', () => {
    recordAttempts([attempt('cca-f:0001', true)], 'cca-f');
    expect(getStats('cca-f').totalAttempts).toBe(1);
    expect(getStats('ad0-e128').totalAttempts).toBe(0);

    recordAttempts([attempt('ad0-e128:0001', false)], 'ad0-e128');
    expect(getStats('cca-f').totalCorrect).toBe(1);
    expect(getStats('ad0-e128').totalIncorrect).toBe(1);
  });

  it('resets only the exam asked for', () => {
    recordAttempts([attempt('cca-f:0001', true)], 'cca-f');
    recordAttempts([attempt('ad0-e128:0001', true)], 'ad0-e128');
    resetProgress('cca-f');
    expect(getStats('cca-f').totalAttempts).toBe(0);
    expect(getStats('ad0-e128').totalAttempts).toBe(1);
  });

  it('writes to a namespaced key', () => {
    const store = installStorage();
    recordAttempts([attempt('cca-f:0001', true)], 'cca-f');
    expect(store.has(CCA)).toBe(true);
    expect(store.has(LEGACY_KEY)).toBe(false);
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
