# PROJECT_SPECIFICATIONS.md

## Project Overview

**Whetstone** — a community-curated exam-prep platform for professional
certification exams. *Sharpen your edge before the exam.* It ships
three study modes — an interactive quiz with filters, a browsable Q&A catalog, and a
time-boxed final exam generated from the curated pool — plus anonymous vote-based
question curation and local progress tracking. It runs as an Astro SSR web app on
Vercel and as an offline-capable Capacitor Android app from the same codebase.

> **Status note (2026-08-27, later the same day):** the AEM exam has since been
> **retired at the owner's request** — `ad0-e128` is gone from the registry, along
> with `questions.js`, `data123.js`, `data128.js`,
> `src/content/questions/ad0-e128.json` and the AEM-only authoring scripts. CCA-F
> is now the only registered exam and the default. Everything below describing
> AEM as live is **historical**: it records why the multi-exam architecture was
> built and what it had to unpick, which is still the rationale for the current
> shape. The architecture itself is unchanged and still multi-exam — one
> registered exam is a special case, not a regression to the old coupling.

The platform began as a single-exam app for the Adobe AEM Sites Developer exam
(AD0-E128) and is now becoming **multi-exam**. The first additional exam is the
**Claude Certified Architect — Foundations (CCA-F)** exam, whose study material lives
in `sources/claude-exam/`.

## Boundaries & Invariants

- Never commit `sources/` — licensed third-party exam material, local only
- Question `_id`s are stable and exam-scoped — never index-derived; user progress keys on them
- Never mix exams in one quiz, exam paper, or progress bucket
- Each exam's questions load as their own lazy chunk — never a static import

<!-- Bullets above are mirrored into the Critical Rules of the generated agent
     context on every `pg sync-context`. Keep them short and absolute. -->

## House Conventions

- No exam content at module scope. `src/lib/sanity.ts` currently `import`s
  `questions.js` at the top level and builds a module-global `localQuestions`; new
  code loads an exam through the registry instead. This global is the single-exam
  chokepoint being retired.
- `src/lib/sanity.ts` is a misnomer — it is the *local* questions adapter and talks to
  no Sanity API. `src/lib/data.ts` is the real seam (web API vs. native local). Add
  exam awareness at these two files, not in components.
- Vue 3 SFCs with `<script setup lang="ts">`; Tailwind utilities over custom CSS.
- Content is data, not code: a new exam should require a manifest plus a question
  file, with no component changes.
- Every generated or LLM-authored question is human-reviewed before it enters a pool.

## Goals

1. **Multi-exam capability** — serve N exams from one codebase, one deploy, one APK,
   with no cross-exam leakage of questions, papers, or progress.
2. **Add CCA-F as the second exam**, domain-weighted to the real blueprint.
3. **Preserve existing users' AEM progress** across the migration (see Migration).
4. **Keep a new exam cheap to add** — manifest + questions, no code changes.
5. Keep the offline Android build viable as the question corpus grows.

## Architecture

### Current state (single-exam, as built)

```
questions.js (5272 lines, AEM only)
   └── src/lib/sanity.ts        module-global localQuestions; one fake "General" category
          ├── src/lib/data.ts   env switch: native/local vs. web API
          │      └── components QuizApp / QACatalog / FinalExam / ProgressDashboard
          └── src/pages/api/*   questions, generate-final-exam, submit-question, submit-vote
```

Single-exam couplings that must be broken:

| Coupling | Location | Why it blocks multi-exam |
|---|---|---|
| Top-level `import questionsRaw from '../../questions.js'` | `src/lib/sanity.ts:3` | One hardcoded corpus, loaded always |
| `_id: q_${idx + 1}` | `src/lib/sanity.ts` | Positional IDs — reordering or appending silently remaps progress |
| `DEFAULT_CATEGORY` = one "General" category | `src/lib/sanity.ts` | No real domains; category filters and "balanced" generation are cosmetic |
| `difficulty: 'beginner'` for every question | `src/lib/sanity.ts` | Difficulty is unusable as a filter |
| `STORAGE_KEY = 'aem-ace-progress'` | `src/lib/progress.ts` | One global progress bucket for all exams |
| No `exam` param | `src/pages/api/*.ts`, `src/lib/data.ts` | API cannot scope a request to an exam |
| Flat routes `/quiz`, `/catalog`, `/final-exam` | `src/pages/` | No room to express which exam |
| No `exam` field | `sanity-schema.js` | CMS questions/papers cannot be attributed to an exam |
| Hardcoded "AEM" strings | 9 files under `src/` | Branding assumes one exam |

### Target state (multi-exam)

An **exam registry** becomes the single source of truth. Each exam is a manifest plus
a question file; everything downstream is parameterised by `examId`.

```
src/lib/exams/
  index.ts              registry: id → manifest, listExams(), getExam(id)
  ad0-e128.ts           Adobe AEM Sites Developer manifest
  cca-f.ts              Claude Certified Architect — Foundations manifest
src/content/questions/
  ad0-e128.json         migrated from questions.js, stable IDs
  cca-f.json            authored from sources/claude-exam
```

Proposed manifest shape:

```ts
export interface ExamDomain {
  id: string;           // 'agentic-architecture'
  name: string;         // 'Agentic Architecture & Orchestration'
  weight: number;       // 0.27 — drives weighted exam generation
  color?: string;
}

export interface ExamManifest {
  id: string;                    // 'cca-f' — namespace for IDs, storage, routes
  code: string;                  // 'CCA-F'
  vendor: string;                // 'Anthropic'
  name: string;                  // 'Claude Certified Architect — Foundations'
  slug: string;                  // URL segment
  domains: ExamDomain[];         // weights must sum to 1
  format: {
    examSize: number;            // questions in a generated paper
    minutesPerQuestion: number;  // AEM: 2
    passingScore?: number;       // omit until known — never invent
  };
  loadQuestions: () => Promise<RawQuestion[]>;  // dynamic import — per-exam chunk
}
```

Key design decisions:

- **`loadQuestions` is a dynamic `import()`**, not a static one, so each exam's
  corpus is its own chunk (verified in the APK: `ad0-e128` 202 KB and `cca-f`
  169 KB as separate files). Note the guarantee this does and does not give: an
  offline APK necessarily *contains* every exam it offers, so the invariant is
  that no exam's corpus is fetched or parsed until that exam is opened — not
  that it is absent from the package.
- **IDs are `${examId}:${seq}`** (e.g. `ad0-e128:0001`, `cca-f:0042`), minted once and
  then frozen. Progress, votes, and papers all reference these.
- **Routes gain an exam segment**: `/[exam]/quiz`, `/[exam]/catalog`,
  `/[exam]/final-exam`, with `/` becoming an exam picker. Existing flat AEM routes
  redirect to `/ad0-e128/*` so shared links and the installed PWA keep working.
- **API routes take `?exam=<id>`**, defaulting to `ad0-e128` for backward compatibility.
- **Progress is namespaced per exam**: `whetstone:progress:v2:<examId>`.
- **Exam generation becomes domain-weighted.** Today `balanced` splits evenly across a
  single fake category. CCA-F needs a paper that mirrors the blueprint weights, so the
  generator draws `round(weight × examSize)` questions per domain.

### Exam 2 — Claude Certified Architect — Foundations (CCA-F)

Domains and weights, taken from the PDFs in `sources/claude-exam/`:

| # | Domain | Weight | Domain id |
|---|---|---|---|
| 1 | Agentic Architecture & Orchestration | 27% | `agentic-architecture` |
| 2 | Tool Design & MCP Integration | 18% * | `tool-design-mcp` |
| 3 | Claude Code Configuration & Workflows | 20% | `claude-code-config` |
| 4 | Prompt Engineering & Structured Output | 20% | `prompt-engineering` |
| 5 | Context Management & Reliability | 15% | `context-management` |

\* Domains 1, 3, 4 and 5 are stated verbatim in the sources. Domain 2 is **inferred by
subtraction** (100% − 82%) — no source states it. Verify against the official Anthropic
exam guide before shipping.

Source material available per domain (four independent sets, all study material):

- `Cognizant Theory/Domain_N.pdf` — lab exercises + knowledge nuggets, PowerShell-first
- `Domain Nuggets from Cognizant/Domain_N_Theory_Nuggets.pdf` — seven nuggets per domain
- `Claudecertificationguide.com/domain-N-*.pdf` — task-statement prose, exam distractor notes
- `claudecertificationguide.com workbooks/domain-N-*-workbook.pdf` — premium workbooks

### Question authoring pipeline (new — no shortcut exists)

> Full plan: [`docs/QUESTION_AUTHORING.md`](docs/QUESTION_AUTHORING.md) — corpus
> inventory, 30 task statements, per-domain targets, validation gates.

This is a distinct workstream, not part of the refactor. **CCA-F has zero questions
today.** The AEM pool arrived as ready-made Q&A dumps (`data123.js`, `data128.js`
merged into `questions.js`); the CCA-F sources are *theory and workbooks* containing no
question bank. Questions must therefore be authored:

1. **Extract** per-domain text from the PDFs (`pdftotext`) into reviewable markdown.
2. **Generate** candidate questions per task statement, LLM-assisted, tagged with the
   domain id and difficulty at authoring time. The `Claudecertificationguide.com` PDFs
   are especially useful here — they call out common exam distractors explicitly, which
   makes for high-quality wrong answers.
3. **Human review** every candidate for correctness and licence-safety: questions must
   be original, never lifted verbatim from the copyrighted source material.
4. **Emit** `src/content/questions/cca-f.json` with frozen `cca-f:NNNN` IDs, an
   explanation, and a source reference per question.
5. Let the existing community vote/submission loop take over from there.

The pipeline is offline tooling (a script under `scripts/`, run by hand). It never runs
at build time and the PDFs never enter the bundle or the repo.

### Migration plan

> **Status (2026-08-27):** phases 0, 1, 3, 4, 5 and 6 have shipped. Phase 2 (AEM
> domain tagging) and phase 7 (CMS `exam` refs + APK size check) are open. The
> CCA-F pool is live with 100 questions; human review of them is still pending.

Ordered so that no step depends on a later one, and no step loses user data:

- **Phase 0 — Freeze AEM IDs.** Mint `ad0-e128:0001…NNNN` in the *current*
  `questions.js` order, so today's positional `q_1…q_N` map 1:1 onto them. Do this
  before any re-ingestion, dedup or reordering, or existing users' history silently
  re-points to different questions.
- **Phase 1 — Registry + loader.** Add `src/lib/exams/`, move AEM questions to
  `src/content/questions/ad0-e128.json`, and make `src/lib/sanity.ts` load per exam.
  Retire the module-global.
- **Phase 2 — Real domains for AEM.** Replace the single "General" category with actual
  AEM domains (currently untagged — needs a categorisation pass).
- **Phase 3 — Exam-scoped API + routes.** Add `?exam=`, add `/[exam]/*`, redirect the
  flat routes.
- **Phase 4 — Progress namespacing.** Move to `whetstone:progress:v2:<examId>`.
  Originally shipped with a one-time migration that read `aem-ace-progress` and
  rewrote `q_N` → `ad0-e128:NNNN`; **that migration was removed on 2026-08-27** at
  the owner's instruction — the app has a single user, who accepted discarding the
  old bucket. Vote/session keys moved `aemace.*` → `whetstone:*` in the same pass,
  also discarding prior votes.
- **Phase 5 — CCA-F content.** Run the authoring pipeline; add the manifest.
- **Phase 6 — Weighted generation.** Domain-weighted paper generation, used by CCA-F.
- **Phase 7 — CMS + mobile.** Add an `exam` document type and `exam` references to
  `question` / `category` / `finalExamPaper` in `sanity-schema.js`; verify the Android
  build bundles one exam's questions and check the APK size.

## Key Features

- **Interactive Quiz** — mixed practice with category, search and pool filters
  (`all` / `with-explanation` / `without-explanation`)
- **Q&A Catalog** — lazy-loaded, server-filtered browsing with inline vote controls
- **Final Exam** — curated, time-boxed paper (2 min/question; 50 questions → 100 min),
  frozen as an immutable paper for consistency
- **Anonymous curation** — session-based upvote/downvote with toggle semantics; no auth
- **Community submissions** — moderated question submission queue
- **Progress tracking** — localStorage attempt history, per-question mastery buckets
  (new / learning / familiar / mastered), streaks, and weak-area queries
- **Dual-mode delivery** — Astro SSR on Vercel; static + Capacitor for offline Android
- *(planned)* Exam picker, per-exam progress dashboards, domain-weighted papers

## Tech Stack

- **Astro 5** — hybrid: `output: 'server'` for web, `output: 'static'` when
  `BUILD_TARGET=mobile`
- **Vue 3** SFCs (`<script setup lang="ts">`) for interactive islands; React is also
  installed but only because the Sanity Studio integration requires it
- **TypeScript**, **Tailwind 3**
- **Sanity** — CMS for votes, submissions and frozen papers; Studio at `/admin`, gated
  by `ENABLE_SANITY_STUDIO`. Currently bypassed in favour of local questions.
- **Vercel** — `@astrojs/vercel`, `functionPerRoute: false`, `maxDuration: 60`,
  web analytics on
- **Capacitor 8** (Android) — `npm run mobile`, `npm run apk`
- **pdftotext** (poppler) — offline source extraction for the authoring pipeline

## Constraints & Requirements

- **No authentication.** Progress is device-local; curation is session-anonymous.
  Multi-exam must not smuggle in an account system.
- **Licence safety.** `sources/` holds copyrighted Cognizant and
  claudecertificationguide.com material. It stays out of git and out of every build;
  authored questions must be original, not reproductions.
- **Offline parity.** Every feature must degrade to the local path — `src/lib/data.ts`
  short-circuits votes and submissions in native mode, and new features must too.
- **Mobile bundle size.** The Android build is static and self-contained; the corpus
  grows linearly per exam, so per-exam dynamic imports are required, not optional.
- **Backward compatibility.** Existing `/quiz`, `/catalog`, `/final-exam` URLs and
  existing localStorage progress must keep working.
- **Mobile routing quirk.** Mobile builds use `build.format: 'file'` and
  `trailingSlash: 'never'` so the Capacitor WebView resolves `quiz.html`. Dynamic
  `/[exam]/*` routes must be verified against this — it is the likeliest breakage.
- **Env vars** — `SANITY_CONTRIBUTER_TOKEN`, `SANITY_EDITOR_TOKEN`,
  `ENABLE_SANITY_STUDIO`.

## Open Questions

1. ~~**Rebrand?**~~ **Resolved: Whetstone** ("sharpen your edge before the exam").
   Applied to UI, `package.json`, PWA manifest, Capacitor `appId`/`appName`, docs and
   the `WHET` ticket prefix. The GitHub repo is now `prototowb/Whetstone` (GitHub
   redirects the old name) and the working directory is `nc-projects/Whetstone`, so
   the generated agent context reads `Whetstone`. Still outstanding: the Vercel
   project/domain, which is dashboard-only and changes the default deploy URL.
2. **CCA-F exam format** — question count, duration and passing score are *not* stated
   in `sources/`. The manifest currently mirrors the AEM convention (50 questions,
   2 min each) and omits `passingScore` rather than invent one. Still needs the
   official guide.
3. **Domain 2 weight** — 18% is inferred by subtraction. Confirm against the official
   guide.
4. **AEM domain tagging** — the 5272-line pool is untagged. Categorise it, or leave AEM
   single-category and let only CCA-F be domain-weighted?
5. **Exam-picker default** — remember the last exam, or always land on the picker?
6. **Windows-first sources** — the Cognizant labs are PowerShell-first. Do authored
   questions stay OS-neutral, or mirror the source's Windows bias?

---

> **Note for AI Agents**: expand this file with the user rather than around them — the
> Open Questions above are genuinely open. Once settled, extract architecture decisions
> into `PROJECT_ARCHITECTURE.md`, which supersedes any generic `ARCHITECTURE.md`.
