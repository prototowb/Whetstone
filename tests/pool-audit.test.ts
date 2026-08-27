import { execFileSync } from 'node:child_process';
import { describe, expect, it } from 'vitest';

/**
 * Ratchet over scripts/authoring/audit-pool.py.
 *
 * The audit is the single implementation of "is this question answerable as
 * written" — this test runs it rather than duplicating the rules. It asserts the
 * count never grows, so inherited defects are recorded honestly while new ones
 * fail the build.
 *
 * The baseline is ZERO and must stay there. It was 5 while the AEM pool was in
 * tree — 4 questions with literal placeholder options and one whose duplicate
 * options made a "choose two" unanswerable. That pool has been retired, so
 * every remaining question is machine-authored under the gates in
 * scripts/authoring/merge.py, and a placeholder option or duplicated option
 * text now means the pipeline let a defect through.
 *
 * Do not raise this to accommodate a new defect — fix the defect.
 */
const BASELINE_BLOCKING = 0;

function runAudit(): string {
  try {
    return execFileSync('python3', ['scripts/authoring/audit-pool.py'], {
      encoding: 'utf8',
      cwd: process.cwd(),
    });
  } catch (err: any) {
    // Non-zero exit is expected while the baseline is above zero.
    return err.stdout ?? '';
  }
}

describe('question pool audit', () => {
  const output = runAudit();

  it('runs', () => {
    expect(output).toContain('total blocking defects:');
  });

  it('has no new unanswerable questions', () => {
    const found = Number(/total blocking defects: (\d+)/.exec(output)?.[1] ?? NaN);
    expect(found).not.toBeNaN();
    expect(
      found,
      `${found} blocking defect(s). A blocking defect means a question cannot be ` +
        `answered correctly as written — a placeholder option, or duplicate option ` +
        `text under a "choose two". Every question in the pool is machine-authored, ` +
        `so this is a bug in scripts/authoring/merge.py's gates, not inherited data. ` +
        `Fix the gate and the question; do not raise BASELINE_BLOCKING.`,
    ).toBe(BASELINE_BLOCKING);
  });

  it('reports on the CCA-F pool specifically', () => {
    // Guards against the audit silently finding no pools to audit and passing.
    const ccaSection = output.slice(output.indexOf('=== cca-f'));
    expect(ccaSection).toMatch(/BLOCKING 0/);
    expect(ccaSection).toMatch(/\d+ questions/);
  });
});
