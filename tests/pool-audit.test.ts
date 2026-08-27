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
 * KNOWN BLOCKING DEFECTS (5), all inherited from the original AEM question
 * dumps, all needing a human with the source material to repair:
 *   ad0-e128:0134  option is literally "another..."
 *   ad0-e128:0135  option is literally "One other option"
 *   ad0-e128:0140  option is literally "Other option"
 *   ad0-e128:0168  option is literally "another option"
 *   ad0-e128:0207  two options are byte-identical, so a "choose two" is unanswerable
 *
 * Fix one? Lower the baseline in the same commit.
 */
const BASELINE_BLOCKING = 5;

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
      `Blocking defects went from ${BASELINE_BLOCKING} to ${found}. A blocking defect ` +
        `means a question cannot be answered correctly as written. See the audit output ` +
        `above, and lower BASELINE_BLOCKING only when you have actually fixed one.`,
    ).toBeLessThanOrEqual(BASELINE_BLOCKING);
  });

  it('keeps the machine-authored CCA-F pool free of them entirely', () => {
    // The authoring pipeline gates on these, so any defect here is a pipeline bug.
    const ccaSection = output.slice(output.indexOf('=== cca-f'));
    expect(ccaSection).toMatch(/BLOCKING 0/);
  });
});
