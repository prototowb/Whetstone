import { describe, expect, it } from 'vitest';
import {
  DEFAULT_EXAM_ID,
  EXAMS,
  examPaths,
  getExam,
  isExamId,
  listExams,
  resolveExamId,
} from '../src/lib/exams';

describe('exam registry', () => {
  it('has unique exam ids and a valid default', () => {
    const ids = EXAMS.map((e) => e.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(isExamId(DEFAULT_EXAM_ID)).toBe(true);
  });

  it('declares unique domain ids within each exam', () => {
    for (const exam of EXAMS) {
      const ids = exam.domains.map((d) => d.id);
      expect(new Set(ids).size, exam.id).toBe(ids.length);
      expect(exam.domains.length).toBeGreaterThan(0);
    }
  });

  it('has weights summing to ~1 wherever weights are declared at all', () => {
    for (const exam of EXAMS) {
      const weights = exam.domains.map((d) => d.weight);
      const declared = weights.filter((w) => typeof w === 'number') as number[];
      // Either every domain publishes a weight, or none does — a partially
      // weighted exam would silently skew paper generation.
      expect([0, weights.length], exam.id).toContain(declared.length);
      if (declared.length === weights.length) {
        expect(declared.reduce((a, b) => a + b, 0), exam.id).toBeCloseTo(1, 2);
      }
    }
  });

  it('never publishes a passing score it does not know', () => {
    for (const exam of EXAMS) {
      if (exam.format.passingScore !== undefined) {
        expect(exam.format.passingScore).toBeGreaterThan(0);
      }
      expect(exam.format.examSize).toBeGreaterThan(0);
      expect(exam.format.minutesPerQuestion).toBeGreaterThan(0);
    }
  });
});

describe('resolveExamId', () => {
  it('reads the exam from the first path segment', () => {
    expect(resolveExamId('/cca-f/quiz')).toBe('cca-f');
    expect(resolveExamId('/cca-f')).toBe('cca-f');
    // Every registered exam resolves from its own segment — not just the default.
    for (const exam of EXAMS) {
      expect(resolveExamId(`/${exam.id}/catalog`)).toBe(exam.id);
    }
  });

  it('tolerates the .html suffix the mobile build produces', () => {
    // Mobile builds use build.format 'file', so routes land as /cca-f/quiz.html
    // and the exam page itself as /cca-f.html.
    expect(resolveExamId('/cca-f.html')).toBe('cca-f');
    expect(resolveExamId('/cca-f/quiz.html')).toBe('cca-f');
  });

  it('falls back to the default exam for legacy and unknown paths', () => {
    expect(resolveExamId('/quiz')).toBe(DEFAULT_EXAM_ID);
    expect(resolveExamId('/')).toBe(DEFAULT_EXAM_ID);
    expect(resolveExamId('')).toBe(DEFAULT_EXAM_ID);
    expect(resolveExamId('/not-an-exam/quiz')).toBe(DEFAULT_EXAM_ID);
    // ad0-e128 was retired; its old URLs must degrade to the default, not 404.
    expect(resolveExamId('/ad0-e128/catalog')).toBe(DEFAULT_EXAM_ID);
  });
});

describe('getExam', () => {
  it('falls back rather than throwing on an unknown id', () => {
    expect(getExam('nope').id).toBe(DEFAULT_EXAM_ID);
    expect(getExam(undefined).id).toBe(DEFAULT_EXAM_ID);
    expect(getExam('cca-f').id).toBe('cca-f');
  });
});

describe('examPaths', () => {
  it('yields one static path per registered exam', () => {
    const paths = examPaths();
    expect(paths).toHaveLength(listExams().length);
    for (const p of paths) {
      expect(isExamId(p.params.exam)).toBe(true);
      expect(p.props.examId).toBe(p.params.exam);
    }
  });
});
