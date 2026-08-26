/**
 * User progress persistence layer.
 *
 * Stores quiz/exam answer history in localStorage so the user can:
 *  - See overall stats (total answered, accuracy, streak)
 *  - Revisit incorrectly answered questions
 *  - Track mastery per question (spaced-repetition friendly)
 *
 * Data is keyed by question _id and accumulates over sessions, in a bucket per
 * exam — one exam's history must never be read as another's.
 */
import { DEFAULT_EXAM_ID, resolveExamId } from './exams';

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

export interface QuestionAttempt {
  /** Question _id */
  questionId: string;
  /** Indices the user selected */
  selectedAnswers: number[];
  /** Whether the attempt was fully correct */
  correct: boolean;
  /** ISO timestamp */
  timestamp: string;
  /** Source: quiz or final-exam */
  source: 'quiz' | 'final-exam';
}

export interface QuestionRecord {
  questionId: string;
  /** Total times attempted */
  totalAttempts: number;
  /** Times answered correctly */
  correctCount: number;
  /** Times answered incorrectly */
  incorrectCount: number;
  /** Last attempt timestamp (ISO) */
  lastAttemptAt: string;
  /** Last attempt was correct */
  lastCorrect: boolean;
  /** Mastery bucket: 0 = new, 1 = learning, 2 = familiar, 3 = mastered */
  mastery: 0 | 1 | 2 | 3;
}

export interface UserProgress {
  /** Map of questionId → record */
  questions: Record<string, QuestionRecord>;
  /** Running stats */
  stats: {
    totalAttempts: number;
    totalCorrect: number;
    totalIncorrect: number;
    /** Current consecutive-correct streak */
    streak: number;
    /** Best ever streak */
    bestStreak: number;
    /** ISO timestamp of first activity */
    firstActivityAt: string;
    /** ISO timestamp of last activity */
    lastActivityAt: string;
  };
}

/* ------------------------------------------------------------------ */
/*  Storage keys                                                       */
/* ------------------------------------------------------------------ */

const KEY_PREFIX = 'whetstone:progress:v2:';

/** The single global bucket used before multi-exam support. */
const LEGACY_KEY = 'aem-ace-progress';

function keyFor(examId: string): string {
  return `${KEY_PREFIX}${examId}`;
}

/**
 * One-time migration of the pre-multi-exam bucket.
 *
 * The old adapter derived ids positionally (`q_1`...`q_225`) from questions.js
 * order, and Phase 0 minted `ad0-e128:0001`...`ad0-e128:0225` in that same
 * order — so the remap is exact. The legacy key is deliberately left in place
 * for one release rather than deleted, so this stays reversible.
 */
function migrateLegacy(examId: string): void {
  if (examId !== DEFAULT_EXAM_ID) return;
  try {
    if (localStorage.getItem(keyFor(examId))) return; // already migrated
    const raw = localStorage.getItem(LEGACY_KEY);
    if (!raw) return;

    const old = JSON.parse(raw) as UserProgress;
    const questions: Record<string, QuestionRecord> = {};
    for (const [id, rec] of Object.entries(old.questions ?? {})) {
      const match = /^q_(\d+)$/.exec(id);
      const newId = match
        ? `${DEFAULT_EXAM_ID}:${match[1].padStart(4, '0')}`
        : id;
      questions[newId] = { ...rec, questionId: newId };
    }
    localStorage.setItem(
      keyFor(examId),
      JSON.stringify({ questions, stats: old.stats ?? emptyProgress().stats }),
    );
  } catch {
    // Corrupt or unavailable storage — start clean rather than throw.
  }
}

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

function now(): string {
  return new Date().toISOString();
}

function emptyProgress(): UserProgress {
  return {
    questions: {},
    stats: {
      totalAttempts: 0,
      totalCorrect: 0,
      totalIncorrect: 0,
      streak: 0,
      bestStreak: 0,
      firstActivityAt: '',
      lastActivityAt: '',
    },
  };
}

function computeMastery(rec: QuestionRecord): 0 | 1 | 2 | 3 {
  if (rec.totalAttempts === 0) return 0;
  const ratio = rec.correctCount / rec.totalAttempts;
  if (rec.totalAttempts >= 3 && ratio >= 0.9) return 3; // mastered
  if (rec.totalAttempts >= 2 && ratio >= 0.6) return 2; // familiar
  if (rec.totalAttempts >= 1) return 1;                  // learning
  return 0;
}

/* ------------------------------------------------------------------ */
/*  Core API                                                           */
/* ------------------------------------------------------------------ */

/** Load saved progress for one exam, migrating the legacy bucket if needed. */
export function loadProgress(examId: string = resolveExamId()): UserProgress {
  try {
    migrateLegacy(examId);
    const raw = localStorage.getItem(keyFor(examId));
    if (!raw) return emptyProgress();
    return JSON.parse(raw) as UserProgress;
  } catch {
    return emptyProgress();
  }
}

/** Persist progress to localStorage. */
function saveProgress(p: UserProgress, examId: string): void {
  try {
    localStorage.setItem(keyFor(examId), JSON.stringify(p));
  } catch {
    // Storage full or unavailable — silently degrade
  }
}

/**
 * Record one or more attempts from a completed quiz/exam.
 * Call this once at the end of a quiz with all the attempts.
 */
export function recordAttempts(
  attempts: QuestionAttempt[],
  examId: string = resolveExamId(),
): UserProgress {
  const p = loadProgress(examId);
  const ts = now();

  for (const a of attempts) {
    // Per-question record
    let rec = p.questions[a.questionId];
    if (!rec) {
      rec = {
        questionId: a.questionId,
        totalAttempts: 0,
        correctCount: 0,
        incorrectCount: 0,
        lastAttemptAt: '',
        lastCorrect: false,
        mastery: 0,
      };
      p.questions[a.questionId] = rec;
    }

    rec.totalAttempts++;
    if (a.correct) {
      rec.correctCount++;
    } else {
      rec.incorrectCount++;
    }
    rec.lastAttemptAt = a.timestamp || ts;
    rec.lastCorrect = a.correct;
    rec.mastery = computeMastery(rec);

    // Global stats
    p.stats.totalAttempts++;
    if (a.correct) {
      p.stats.totalCorrect++;
      p.stats.streak++;
      if (p.stats.streak > p.stats.bestStreak) {
        p.stats.bestStreak = p.stats.streak;
      }
    } else {
      p.stats.totalIncorrect++;
      p.stats.streak = 0;
    }
  }

  if (!p.stats.firstActivityAt) {
    p.stats.firstActivityAt = ts;
  }
  p.stats.lastActivityAt = ts;

  saveProgress(p, examId);
  return p;
}

/* ------------------------------------------------------------------ */
/*  Query helpers                                                      */
/* ------------------------------------------------------------------ */

/** Get IDs of questions the user got wrong on their last attempt. */
export function getLastIncorrectIds(examId?: string): string[] {
  const p = loadProgress(examId);
  return Object.values(p.questions)
    .filter((r) => !r.lastCorrect)
    .map((r) => r.questionId);
}

/** Get IDs of all questions the user has never seen. */
export function getUnseenIds(allIds: string[], examId?: string): string[] {
  const p = loadProgress(examId);
  return allIds.filter((id) => !p.questions[id]);
}

/** Get IDs of questions below a given mastery level. */
export function getIdsByMaxMastery(maxMastery: 0 | 1 | 2 | 3, examId?: string): string[] {
  const p = loadProgress(examId);
  return Object.values(p.questions)
    .filter((r) => r.mastery <= maxMastery)
    .map((r) => r.questionId);
}

/** Get questions sorted by weakness (lowest accuracy first). */
export function getWeakestIds(limit = 20, examId?: string): string[] {
  const p = loadProgress(examId);
  return Object.values(p.questions)
    .filter((r) => r.totalAttempts > 0)
    .sort((a, b) => {
      const ratioA = a.correctCount / a.totalAttempts;
      const ratioB = b.correctCount / b.totalAttempts;
      return ratioA - ratioB;
    })
    .slice(0, limit)
    .map((r) => r.questionId);
}

/** Get overall stats snapshot. */
export function getStats(examId?: string) {
  return loadProgress(examId).stats;
}

/** Get the full question record for a specific question. */
export function getQuestionRecord(questionId: string, examId?: string): QuestionRecord | null {
  return loadProgress(examId).questions[questionId] ?? null;
}

/** Reset progress for one exam. Other exams' buckets are untouched. */
export function resetProgress(examId: string = resolveExamId()): void {
  try {
    localStorage.removeItem(keyFor(examId));
  } catch {
    // ignore
  }
}
