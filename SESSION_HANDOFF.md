# SESSION_HANDOFF — Whetstone

> **Read this before anything else.** This file captures what's true right now.
> **At session end**: replace the contents entirely — do not append.
> This is a rolling "current state" snapshot, not a log.

## What Just Shipped

Branch `feature/WHET-001-multi-exam-whetstone`, 5 commits, not pushed, not merged.

1. **proto-gear adopted** — `pg init` with the detected plan. `sources/` and
   `build/` gitignored.
2. **Rebranded AEM Ace → Whetstone** (`com.whetstone.app`, `WHET` prefix).
   localStorage keys deliberately unchanged.
3. **Multi-exam architecture** — exam registry (`src/lib/exams/`), per-exam
   dynamic imports, `/[exam]/*` routes with an exam picker at `/`, per-exam
   progress buckets, domain-weighted paper generation. AEM ids frozen as
   `ad0-e128:0001..0225`.
4. **CCA-F pool live** — 100 questions (`cca-f:0001..0100`) authored from
   `sources/claude-exam` by a 10-agent fan-out, gated by
   `scripts/authoring/merge.py`.

5. **APK verified.** `com.whetstone.app`, label Whetstone, launcher
   `com.whetstone.app.MainActivity`, zero `com/aemace` in the dex. 5.44 MB.
6. **Fixes**: cumulative-rounding apportionment (quotas summed to 51 for a
   50-question paper), optional domain weights, `functionPerRoute` dropped.
7. **45 tests** (vitest) over progress migration, apportionment, registry and
   pool integrity, plus a ratchet on the pool audit.
8. **AEM pool tagged** into 10 topical domains; **CMS exam refs** added.
9. **`docs/REVIEW_QUEUE.md`** — the CCA-F human review queue.

Verified: `tsc` clean, 45/45 tests, static build 12 pages, all routes 200 on dev,
weighted 50-question CCA-F paper draws 14/9/10/10/7, APK badging correct with
per-exam chunks separate (ad0-e128 202 KB, cca-f 169 KB).

## Pending / In Progress

- **Start at `docs/REVIEW_QUEUE.md`.** Triage flagged **52 of 100** CCA-F
  questions for a human: 5 blockers, 21 major, 26 minor. The blockers are items
  where the key itself looks wrong or indefensible — several rest on a source
  claim that a *different* source in the same corpus contradicts
  (`cca-f:0049` on `/memory`, `cca-f:0082` on the Batch API 24-hour
  "guarantee", `cca-f:0040` on project `.mcp.json` activation). Still no human
  review; WHET-001 stays IN_PROGRESS.
- **5 blocking defects in the AEM pool**, inherited from the original dumps:
  `0134`, `0135`, `0140`, `0168` have literal placeholder options
  ("another...", "One other option"); `0207` has two byte-identical options
  under a "choose two". `tests/pool-audit.test.ts` holds them as a baseline of
  5 — lower it when you fix one. Also 2 near-duplicate pairs (`0074`/`0107`
  are 100% identical) and 6 stems that ask nothing.
- **Taxonomy gap: closed, then split.** 23 questions were pulled out of
  components-templates (18) and assets-msm-i18n (5), all re-marked high
  confidence, and now sit in two domains:
  `fragments` — "Content & Experience Fragments" (15): authoring, reuse,
  variations, export selectors and Target/Campaign formats.
  `spa-headless` — "SPA Editor & Headless Delivery" (8): `MapTo`,
  `model.json`, PageModelManager, `ComponentExporter`, Sling Model Exporter.
  The two were briefly one `fragments-headless` bucket; the split is the
  useful cut because fragment authoring and SPA JSON plumbing are different
  study topics that happen to share vocabulary.
  That took components-templates from 62/225 (28%, a de facto catch-all) to 44.
  Judgment call worth knowing: 9 keyword matches were deliberately **left
  alone** because the fragment term only appears in a distractor or an aside —
  `0006` (Cypress; "headless" is a headless *browser*), `0009`, `0041`, `0064`,
  `0172` (answer is Language Copies, not CF/XF), and the archetype group
  `0038`/`0056`/`0155`/`0202`, which test build commands rather than SPA.
  AEM now declares 11 domains, all non-empty (a test enforces that — an empty
  domain is a dead filter in the UI).
- **Pushed and PR'd**: https://github.com/prototowb/Whetstone/pull/18
  (`feature/WHET-001-multi-exam-whetstone` → `main`, 17 commits — 13 from
  WHET-001 plus 4 pre-existing local-`main` commits that had never been
  pushed). The PR body carries the CCA-F quarantine decision. The repo is
  **public**, so the CCA-F pool is now public; the owner chose that
  knowingly after the 8-gram licence gate was re-verified at 0 overlaps.

## Conventions In Force

- Questions are authored to the **exam guide**, not current live API behaviour,
  with divergences noted in the explanation. Several sources disagree with each
  other; questions are written so a disputed fact never decides the answer.
- Never trust an agent's self-reported validation. `merge.py` re-runs the gates
  over the artefact — it caught two 8-gram source overlaps that all five
  verifiers reported as clean.
- `src/lib/sanity.ts` is a compat shim only. New code imports `./content`.

## Open Questions

1. CCA-F's real format — question count, duration, passing score — is not in the
   sources. The manifest mirrors the AEM convention and omits `passingScore`.
2. Domain 2's 18% weight is inferred by subtraction; confirm against the
   official guide.
3. Vercel project is still named `AEM-Ace`. Renaming it changes the default
   `*.vercel.app` URL, so it is a dashboard decision, not a code change. The
   GitHub repo (`prototowb/Whetstone`) and the working directory are renamed;
   `/Users/2049576/nc-projects/AEM-Ace` is a symlink kept only so in-flight
   tooling keeps resolving — delete it once nothing points at the old path.

---
*Agent-maintained. Replace entirely at session end.*
