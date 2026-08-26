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

Verified: static build 12 pages, `tsc` clean (one pre-existing `functionPerRoute`
error in astro.config), all routes 200 on dev, weighted 50-question CCA-F paper
draws 14/9/10/9/8 across domains, AEM API still returns 225.

## Pending / In Progress

- **WHET-001 is IN_PROGRESS, not done: the 100 CCA-F questions have had no human
  review.** The pipeline's own plan requires it. 0 rejections across 100
  machine-authored questions is a number to distrust — start here.
- Nothing is pushed. The branch has not been PR'd.
- `android/` was patched in place for the new appId; `android/build/` still holds
  stale `com.aemace.app` intermediates, cleared by the next gradle build.
- Phase 2 (tag the 225 AEM questions by real domain — they are all `general`)
  and phase 7 (Sanity `exam` refs, APK size check) are untouched.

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
3. Repo/Vercel/directory still named AEM-Ace, so the generated agent context
   reads "AEM-Ace". Renaming is owner-only.
4. Should the 225 AEM questions be domain-tagged, or stay single-category while
   only CCA-F is weighted?

---
*Agent-maintained. Replace entirely at session end.*
