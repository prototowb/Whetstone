/**
 * Phase 0 of the multi-exam migration: mint stable IDs for the AEM pool.
 *
 * The old adapter derived `_id: q_${idx + 1}` from position in questions.js, so
 * user progress in localStorage is keyed positionally. This mints
 * `ad0-e128:NNNN` in the SAME order, which makes the mapping q_N -> ad0-e128:N
 * exact. It must run before any dedup, reorder or re-ingestion of that file.
 *
 * Usage: node scripts/authoring/freeze-aem-ids.mjs
 */
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const raw = (await import(path.join(root, 'questions.js'))).default;

if (!Array.isArray(raw) || raw.length === 0) {
  console.error('questions.js did not yield a non-empty array');
  process.exit(1);
}

const pad = (n) => String(n).padStart(4, '0');

const questions = raw.map((q, i) => {
  const answers = Array.isArray(q.answers) ? q.answers : [];
  const options = answers.map((a) => String(a?.text ?? '').trim());
  const correctAnswers = answers.reduce((acc, a, idx) => (a?.response ? [...acc, idx] : acc), []);
  const title = String(q?.title ?? '').trim() || `Question ${i + 1}`;
  return {
    id: `ad0-e128:${pad(i + 1)}`,
    legacyId: `q_${i + 1}`, // the positional id this replaces — keeps the migration auditable
    examId: 'ad0-e128',
    domain: 'general',
    question: title,
    options,
    correctAnswers,
    isMultipleChoice: correctAnswers.length > 1,
    difficulty: 'beginner',
    explanation: q?.explanation ? String(q.explanation).trim() : undefined,
    tags: Array.isArray(q?.resources) ? q.resources.filter(Boolean).slice(0, 10) : [],
  };
});

const bad = questions.filter((q) => q.options.length < 2 || q.correctAnswers.length < 1);
if (bad.length) {
  console.warn(`warn: ${bad.length} question(s) have <2 options or no correct answer (kept as-is)`);
}

const dest = path.join(root, 'src/content/questions/ad0-e128.json');
writeFileSync(dest, JSON.stringify(questions, null, 2) + '\n', 'utf8');
console.log(`froze ${questions.length} questions -> ${path.relative(root, dest)}`);
console.log(`  first ${questions[0].id} <- ${questions[0].legacyId}`);
console.log(`  last  ${questions.at(-1).id} <- ${questions.at(-1).legacyId}`);
console.log(`  with explanation: ${questions.filter((q) => q.explanation).length}`);
