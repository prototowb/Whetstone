# Question Authoring Pipeline — CCA-F

How the Claude Certified Architect — Foundations question pool gets built from
`sources/claude-exam/`. **Implemented** — see the run log at the bottom for what
the first pass actually produced.

## Why this document exists

CCA-F has **no question bank at all**. Its sources are theory, labs and workbooks,
so every question has to be *written*. That made authoring a content workstream
running alongside the multi-exam refactor rather than a step inside it.

The contrast that motivated this document has since gone away: the AEM pool
arrived as ready-made Q&A dumps needing no authoring (225 questions from
`data123.js` + `data128.js`), and that exam was **retired on 2026-08-27**. CCA-F
is now the only pool, which means *every question the app ships is
machine-authored* and this pipeline is the only thing standing between the
sources and the user. Treat its gates accordingly.

## Corpus inventory

20 PDFs, **150,388 words / 565 pages**, in four independent sets. Measured with
`pdftotext`; totals per domain:

| Domain | Weight | Task stmts | Cert-guide | Cognizant labs | Nuggets | Workbooks | Total words |
|---|---|---|---|---|---|---|---|
| 1 Agentic Architecture & Orchestration | 27% | 7 | 8,534 | 17,971 | 5,824 | 6,160 | 38,489 |
| 2 Tool Design & MCP Integration | 18%* | 5 | 5,263 | 12,071 | 5,276 | 5,542 | 28,152 |
| 3 Claude Code Configuration & Workflows | 20% | 6 | 6,909 | 12,759 | 2,462 | 7,562 | 29,692 |
| 4 Prompt Engineering & Structured Output | 20% | 6 | 5,756 | 11,167 | 2,827 | 6,707 | 26,457 |
| 5 Context Management & Reliability | 15% | 6 | 6,615 | 11,647 | 2,450 | 6,886 | 27,598 |

\* inferred by subtraction; see `PROJECT_SPECIFICATIONS.md`.

What each set is good for — they are not interchangeable:

- **`Claudecertificationguide.com/`** — task-statement prose with explicit
  *"Common Exam Distractor"* and *"Key Concept"* callouts. **The highest-value set:**
  it names the wrong answers the real exam uses, which is exactly what distractor
  generation needs. Also flags where the exam guide (v1.0) diverges from current API
  behaviour.
- **`Cognizant Theory/`** — the largest set (65,615 w), hands-on labs. Best for
  applied/scenario questions. **Windows/PowerShell-first** — see risks.
- **`Domain Nuggets from Cognizant/`** — seven ~10-minute nuggets per domain, each
  mapped to one task statement. Best for the task-statement → concept skeleton.
- **`claudecertificationguide.com workbooks/`** — premium workbooks, worked examples
  and numbers (latency figures, cache ratios). Good for quantitative questions.

## Unit of coverage: the task statement

30 task statements total. Coverage is tracked per task statement, never per PDF — that
way the pool provably spans the blueprint instead of over-indexing on whichever
document was most quotable.

```
1.1 Agentic Loops                       3.1 CLAUDE.md Hierarchy, Scoping, Modularity
1.2 Multi-Agent Orchestration           3.2 Custom Slash Commands and Skills
1.3 Subagent Invocation & Context       3.3 Path-Specific Rules
1.4 Workflow Enforcement and Handoff    3.4 Plan Mode vs Direct Execution
1.5 Agent SDK Hooks                     3.5 Iterative Refinement Techniques
1.6 Task Decomposition Strategies       3.6 CI/CD Integration
1.7 Session State and Resumption
                                        4.1 System Prompts with Explicit Criteria
2.1 Tool Interface Design               4.2 Few-Shot Prompting
2.2 Structured Error Responses          4.3 Structured Output with Tool Use
2.3 Tool Distribution & Tool Choice     4.4 Validation, Retry, Feedback Loops
2.4 MCP Server Integration              4.5 Batch Processing Strategies
2.5 Built-in Tools                      4.6 Multi-Instance and Multi-Pass Review

5.1 Context Window Management           5.4 Codebase Exploration & Degradation
5.2 Escalation & Ambiguity Resolution   5.5 Human Review & Confidence Calibration
5.3 Error Propagation in Multi-Agent    5.6 Information Provenance & Synthesis
```

## Targets

Pool target **300 questions**, allocated by blueprint weight so a domain-weighted paper
can always be drawn without exhausting a domain:

| Domain | Weight | Target | Task stmts | Per task stmt |
|---|---|---|---|---|
| 1 | 27% | 81 | 7 | 11–12 |
| 2 | 18% | 54 | 5 | 11 |
| 3 | 20% | 60 | 6 | 10 |
| 4 | 20% | 60 | 6 | 10 |
| 5 | 15% | 45 | 6 | 7–8 |

Difficulty mix per task statement: ~30% beginner (recall), ~50% intermediate (applied),
~20% advanced (scenario / distractor-heavy). Generate ~1.6× target and let the review
gate cull — expect real rejection, not rubber-stamping.

## Pipeline

Six stages. Offline tooling under `scripts/authoring/`, run by hand. **Nothing here runs
at build time**, and no stage output that contains source text is ever committed.

### Stage 0 — Extract

`pdftotext -layout` each PDF → `build/extract/<domain>/<set>.txt` (gitignored).
Deterministic, offline, no network. Keep page numbers for provenance.

### Stage 1 — Segment

Split each extract on task-statement headings into units:

```json
{ "taskStatement": "1.1", "domain": "agentic-architecture",
  "title": "Agentic Loops",
  "chunks": [{ "set": "cert-guide", "page": 1, "text": "..." }],
  "distractorHints": ["iteration caps as primary stopping mechanism", "..."],
  "keyConcepts": ["stop_reason is the only reliable loop signal"] }
```

`distractorHints` and `keyConcepts` are harvested from the *"Common Exam Distractor"*
and *"Key Concept"* callouts. This is the step that makes generation good rather than
generic — feed the model the real wrong answers, not invented ones.

### Stage 2 — Generate

One pass per task statement (~5k words in, well within one context). Model writes
candidates against a fixed schema. Prompt contract:

- Ground every question in the supplied chunks. No outside knowledge.
- **Never reuse source wording.** Restate the concept in original prose.
- Exactly one defensible correct answer, unless explicitly authoring a
  multi-select — then say so and make every correct option independently correct.
- Prefer *applied* framings ("a developer's agent stops mid-task; what's the cause?")
  over recall ("what does stop_reason mean?").
- Draw wrong answers from `distractorHints` first — plausible-but-wrong beats absurd.
- Banned: "all/none of the above", double negatives, "which is NOT" as the dominant
  form, options of wildly unequal length (a length tell), trick questions turning on
  a single adjective.
- Every question carries an `explanation` that says why each wrong option is wrong,
  and `sources` provenance.
- Where sources disagree with current API behaviour (the cert guide flags several),
  author to the **exam guide**, and note the divergence in the explanation.

### Stage 3 — Automated gates

Reject before a human ever sees it. Cheap, deterministic, and the licence gate is
non-negotiable:

| Gate | Rule |
|---|---|
| Schema | 2–6 options; ≥1 correct; `isMultipleChoice` ⇔ `correctAnswers.length > 1` |
| **Verbatim overlap** | No normalised 8-gram of `question`/`options`/`explanation` may appear in any source extract. Hard fail — this is the licence boundary. |
| Exact dedup | Normalised question text unique within the pool |
| Near dedup | Trigram Jaccard ≥ 0.8 against any existing question → flag for review |
| Answer position | Correct index approximately uniform across the pool (χ² check) — kills positional bias |
| Option hygiene | No "all/none of the above"; longest option isn't correct >40% of the time |
| Coverage | Every task statement reaches its target before the pool is declared done |
| Explanation | Present, ≥40 words, mentions why distractors fail |

### Stage 4 — Human review

Nothing enters the pool unreviewed. Reviewer sees the candidate beside its source
chunk and picks accept / edit / reject, with a required reason on reject (reasons feed
back into the Stage 2 prompt). Budget ~1–2 min per question ⇒ ~8–10 hours for 300 at
1.6× generation. Cheapest as a small local review UI reusing the existing
`QuestionSubmission.vue` styling.

### Stage 5 — Emit and freeze

Write `src/content/questions/cca-f.json` with **frozen** `cca-f:NNNN` IDs, assigned
once in review-acceptance order. Re-running the pipeline may only append.

```json
{
  "id": "cca-f:0001",
  "examId": "cca-f",
  "domain": "agentic-architecture",
  "taskStatement": "1.1",
  "question": "...",
  "options": ["...", "...", "...", "..."],
  "correctAnswers": [2],
  "isMultipleChoice": false,
  "difficulty": "intermediate",
  "explanation": "...",
  "sources": [{ "set": "cert-guide", "page": 3 }],
  "authoredAt": "2026-08-27",
  "reviewedBy": "..."
}
```

Note this is *richer* than the AEM raw shape (`{title, answers[], explanation,
resources}`). Author to the canonical schema and let the adapter map AEM's legacy shape
up to it — not the reverse.

### Stage 6 — Hand off to the app

Register the manifest, ship, and let the existing vote/submission loop take over
curation.

## Risks

- **Licence exposure** is the sharpest risk. Mitigated by the 8-gram gate plus human
  review, but the standing rule is: authored questions are *original work about* the
  material, never reproductions of it. `sources/` stays gitignored.
- **Windows bias.** The Cognizant labs are PowerShell-first. Author OS-neutral unless
  the task statement is genuinely shell-specific *(open question in the spec)*.
- **Source staleness.** The cert guide is written against exam guide v1.0 and flags
  places the live API has moved on. Authoring to the guide is right for exam prep but
  will age; keep the divergence notes in explanations.
- **Generated-content monotony.** 300 questions from one prompt template read alike.
  Vary framing per task statement and review for it.
- **Unverified blueprint.** Domain 2's 18% and CCA-F's format (count / duration /
  passing score) are still unconfirmed. Weighted paper generation depends on the first.

## Effort

| Stage | Effort |
|---|---|
| 0–1 extract + segment | ~half a day of scripting |
| 2 generate 30 × ~16 | a few hours of compute, cheap |
| 3 gates | ~a day (the 8-gram index is the only fiddly part) |
| 4 human review | ~8–10 hours, the real cost |
| 5–6 emit + wire up | ~half a day |

The bottleneck is human review, and it isn't compressible without lowering the bar.

---

## Run log — first pass (2026-08-27)

Stages 0-5 ran end to end. Tooling: `scripts/authoring/extract.py` (stage 0),
a 10-agent fan-out (5 authors + 5 adversarial verifiers, one pair per domain),
then `scripts/authoring/merge.py` (stages 3 and 5).

| | Result |
|---|---|
| Authored | 100 (27 / 18 / 20 / 20 / 15 — exactly the blueprint weights) |
| Kept by verify pass | 100, with **68 corrected** |
| Rejected by verify pass | 0 |
| Rejected by the independent merge gate | 2, both recovered by rewording |
| Shipped | **100**, ids `cca-f:0001`-`cca-f:0100` |
| Task statements covered | 30 / 30 |
| Difficulty | 27 beginner / 52 intermediate / 21 advanced |
| Correct-answer position | 27 / 26 / 25 / 22 across indices 0-3 |

What the adversarial pass actually caught — the reason it is worth running:

- **A systematic length tell.** The correct option was the longest in 10 of 17
  domain-2 items and 15 of 18 domain-4 items, against a chance expectation of
  ~4. A candidate could have scored well by always picking the longest option.
- **Meta-language leaking into explanations** — "the trap the sources call out",
  "the distractor the exam guide names outright". Unresolvable for a student who
  cannot see the sources.
- **Positional references in explanations** ("the third option describes...")
  which any later option reshuffle would silently falsify.
- **Near-duplicates** — two domain-1 items resolved to the same answer with the
  same refund scenario.
- **Defensible distractors** — a "select all that apply" item where an unlisted
  option was arguably also correct.
- **Source contradictions**, handled rather than tested: the sources disagree on
  whether subagents may spawn subagents, on pre-batch sample size, and on batch
  SLA cadence phrasing. Questions were authored so the disputed fact never
  decides the answer.

**The independent gate earned its place.** Every verifier reported zero 8-gram
overlap; `merge.py` found two genuine ones (`into per file passes plus a cross
file`, `few shot examples to the system prompt showing`). Self-reported checks
are not evidence — re-run the gates over the artefact.

Still outstanding: **human review**. The pipeline's own plan calls for it and it
has not happened. 0 rejections across 100 machine-authored questions is a result
to be suspicious of, not to trust.

Also flagged by the agents: the `labs` and `nuggets` source sets substantially
duplicate each other (same seven-nugget structure), so effective source
diversity is three sets, not four.

---

## Run log — round 2 (2026-08-27)

Same shape as round 1 but 15 agents: **10 authors** (two per domain, splitting
that domain's task statements so neither sees the other's items) and **5
adversarial reviewers**, one per domain, instructed to return *corrections*
rather than verdicts.

| | Result |
|---|---|
| Authored | 319 (84 / 55 / 66 / 66 / 48) — 1.6× the 200 gap, on quota for all 30 task statements |
| Survived verify | 303 (16 dropped, all near/exact duplicates) |
| Rejected by the independent merge gate | **0** |
| Shipped | **303**, ids `cca-f:0101`–`cca-f:0403` |
| Pool total | **403** |

### The zero is real, and here is why that claim is trustworthy

Round 1's lesson was that a verifier reporting "clean" is worth nothing. So the
gate was **self-tested before being believed**: a genuine 12-word run lifted
from `build/extract/domain-1.txt` was planted and confirmed to trip the 8-gram
index, proving the gate detects what it claims to. Only then does 0 overlaps
across 303 candidates mean something.

An independent re-implementation (not importing `merge.py`) then re-checked
verbatim overlap, near-duplication, the length tell, schema and answerability.
It raised 8 items; **all 8 were false positives in my own regexes**, confirmed
by reading them: "None at all: the window on its own can exceed the whole
promise" is a substantive answer about batch cadence, not an "all/none of the
above" option, and every "meta-language" hit was the phrase *"the source"*
meaning the input document inside the scenario.

### What the reviewers actually caught

Round 1 corrected 68 of 100; round 2 corrected far fewer, because the authors
were given round 1's specific failure modes up front. The residue was
**structural and cross-file**, which is the part a single author cannot see:

- **Multi-select position bias** (domain 1): every multi-select in one file had
  `correctAnswers` exactly `[0,1,2]`. A learner reads that as "the first three
  are right". All five reordered.
- **Cross-file duplicates**: 4 of 9 domain-1 drops were items whose twin sat in
  the *other* author's file. Splitting by task statement prevents overlap within
  a statement but not across the domain.
- **A stem admitting two grounded answers**: the extract gives two causes for
  perpetual `tool_use`, and no option covered the second, so the stem now
  stipulates the lookup succeeds.
- **Schema drift**: the generated files omitted `examId`; added on all.

### Contested facts, handled not tested

The corpus self-contradicts on whether subagents may spawn subagents — the labs
and nuggets say they cannot, two other passages say they can and call the
restriction "an exam simplification". No surviving question's answer hinges on
it. The one item touching the `Task`→`Agent` rename is grounded on the
reconciled statement ("renamed to Agent, Task still works as an alias").

### Known residue

- **The shipped first 100 still carry a length tell.** The correct option is the
  longest in **40 of 93** single-select items against a chance expectation of
  ~23 — **1.72×**. Round 1's verify pass reported fixing this and did not. The
  303 new questions measure **0.82×** (58 of 283, chance ~71), i.e. clean. A
  student can beat the original 100 by always picking the longest option; they
  cannot beat the new ones that way. Needs a targeted pass over
  `cca-f:0001`–`0100`.
- **Overshoot**: 403 against a 300 target, because the verify pass culled 16 of
  319 rather than the ~119 the 1.6× ratio assumed. Domain shares stayed close to
  blueprint (25.3 / 17.9 / 21.1 / 21.3 / 14.4 against 27 / 18 / 20 / 20 / 15),
  so the surplus was kept rather than trimmed.
- **Task statement 1.5 has 9 items** against 10–12 elsewhere, because two of its
  candidates duplicated items kept in task 1.4.
- **303 of 403 questions are untriaged.** `docs/REVIEW_QUEUE.md` covers only the
  first 100; round 2 ran verify but not triage.
