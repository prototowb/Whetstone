import { describe, expect, it } from 'vitest';
import { apportion } from '../src/lib/content';

describe('apportion (cumulative rounding)', () => {
  it('always sums to exactly size — the bug this replaced did not', () => {
    // CCA-F: 27/18/20/20/15. Rounding each quota independently gives
    // 14+9+10+10+8 = 51 for a 50-question paper, and the old code silently
    // dropped whichever question landed last.
    const weights = [0.27, 0.18, 0.2, 0.2, 0.15];
    for (const size of [10, 20, 33, 50, 51, 75, 100]) {
      const quotas = apportion(weights, size);
      expect(quotas.reduce((a, b) => a + b, 0), `size ${size}`).toBe(size);
    }
  });

  it('matches the blueprint as closely as whole questions allow', () => {
    // cumulative 27/45/65/85/100% of 50 -> 14/23/33/43/50 -> diffs below.
    expect(apportion([0.27, 0.18, 0.2, 0.2, 0.15], 50)).toEqual([14, 9, 10, 10, 7]);
  });

  it('is deterministic for identical input', () => {
    const w = [0.27, 0.18, 0.2, 0.2, 0.15];
    expect(apportion(w, 37)).toEqual(apportion(w, 37));
  });

  it('normalises weights that do not sum to 1', () => {
    // A manifest summing to 1.5 still yields exactly `size` questions.
    expect(apportion([0.5, 0.5, 0.5], 10)).toEqual([3, 4, 3]);
    expect(apportion([2, 1, 1], 40)).toEqual([20, 10, 10]);
  });

  it('stays proportional at scale', () => {
    const quotas = apportion([0.27, 0.18, 0.2, 0.2, 0.15], 1000);
    expect(quotas).toEqual([270, 180, 200, 200, 150]);
  });

  it('handles degenerate input without throwing', () => {
    expect(apportion([1], 7)).toEqual([7]);
    expect(apportion([0.27, 0.18, 0.2, 0.2, 0.15], 0)).toEqual([0, 0, 0, 0, 0]);
    expect(apportion([], 5)).toEqual([]);
    expect(apportion([0, 0], 10)).toEqual([0, 0]);
    expect(apportion([0.27, 0.18, 0.2, 0.2, 0.15], -5)).toEqual([0, 0, 0, 0, 0]);
  });
});
