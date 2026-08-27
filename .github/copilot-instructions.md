<!-- proto-gear:agent-context begin -->
<!-- proto-gear | role: agent-context | regenerate: pg sync-context -->

# Agent Context — Whetstone

> Auto-generated index every agent should read on session start.
> Regenerate with `pg sync-context`. **Do not hand-edit** between the BEGIN/END markers — your changes will be overwritten.

## 📋 Reference Index

| File | Purpose | Read When |
|------|---------|-----------|
| `AGENTS.md` | Agent orchestration, roles, pre-flight checklist | First session or unclear on process |
| `SESSION_HANDOFF.md` | Rolling session handoff — what just shipped, what's pending | Start of every session — before anything else |
| `PROJECT_STATUS.md` | Current sprint, active tickets, project state | Every session before starting work |
| `PROJECT_SPECIFICATIONS.md` | Project planning doc — source for architecture | Starting features or design work (if exists) |
| `PROJECT_ARCHITECTURE.md` *(not present)* | Project-specific architecture (agent-extracted) | Design decisions (if exists) |
| `BRANCHING.md` | Git workflow, branch naming, commit format | Before any git operations |
| `TESTING.md` | TDD patterns, test pyramid, coverage targets | When writing tests |
| `.proto-gear/INDEX.md` | Capability catalog (full reference) | When the skim below is insufficient |
| `.proto-gear/lessons/` | Accumulated agent-written lessons (corrections, confirmed approaches) | When relevant; write one when you learn something worth keeping |

## 🛠 Available Capabilities

Look one up when the task in front of you calls for it — route by judgment, not
keyword match. Each is optional; skip any that doesn't earn its place.

**28 installed** — 7 skills, 17 workflows, 4 commands. Full catalog, with descriptions and triggers: `.proto-gear/INDEX.md`.

- `pg suggest "<task prose>"` — match the task in front of you to a capability
- `pg capabilities list [--type skill|workflow|command]` — browse the catalog
- `pg capabilities show <id>` — read one before applying it

## 🚨 Critical Rules

- NEVER commit directly to `main` — it lands only via a reviewed PR
- `development` is open: commit to it directly when it helps; feature branch + PR is still the norm for substantial or shared work, not a requirement
- Run `pg status` before starting work to see active tickets and current sprint
- Use `pg ticket create "title" --type feature` to register new work
- Use `pg ticket update ID --status IN_PROGRESS` when starting a ticket
- Never commit `sources/` — licensed third-party exam material, local only
- Question `_id`s are stable and exam-scoped — never index-derived; user progress keys on them
- Never mix exams in one quiz, exam paper, or progress bucket
- Each exam's questions load as their own lazy chunk — never a static import

## 🧭 Working Agreement

- Audit progress claims against tool results — don't report something done, passing, or fixed without checking the actual output.
- When the user is describing a problem rather than requesting a change, report what you find and stop; don't jump straight to editing.
- Pause for input only on destructive/irreversible actions, a scope change, or a decision only the user can make — otherwise keep moving.

## 🤖 CLI Commands

- `pg status` — Version, sprint, active tickets
- `pg context [--regenerate]` — Print this Agent Context to stdout
- `pg suggest "<task prose>" [--json]` — Match task prose to capabilities
- `pg ticket create/update/list` — Manage tickets in PROJECT_STATUS.md
- `pg capabilities list [--type ...] [--json]` — List capabilities (--json for agents)
- `pg capabilities show <name>` — Show a capability's details
- `pg capabilities tree <name>` — Show a capability's dependency tree
- `pg lessons [list|show <name>]` — Browse accumulated lessons (.proto-gear/lessons/)
- `pg agent list [--available]` — List configured + installable agents
- `pg agent install <name>` — Install a bundled agent
- `pg orchestration list [--json]` — Browse orchestration paradigms
- `pg orchestration show <id>` — Show a paradigm's roles + model tiers
- `pg module list/show [<name>]` — List/inspect department modules
- `pg --module <name> init-surface` — Render a module's state surface
- `pg pipeline [--json]` — Show the supervision pipeline to production
- `pg trace <ticket-id> [--json]` — Trace a ticket across disciplines to production
- `pg release <label> [--json]` — Aggregate a release's readiness verdict
- `pg sync-context` — Regenerate Agent Context + host files
- `pg sync-indexes` — Regenerate capability INDEX.md files
- `pg doctor [--fix] [--json]` — Audit for sync drift (--fix repairs)
- `pg guard branch` — Fail if on a protected branch (for hooks/CI)
- `pg hooks install` — Install the branch-guard pre-commit hook
- `pg help` — Full CLI help

## 🌐 Project

- **Project**: Whetstone
- **Tech / type**: Unknown
- **Proto Gear version**: n/a
- **Last release**: n/a
- **Capabilities installed**: 7 skills, 17 workflows, 4 commands
- **Generated**: 2026-08-27 07:54

<!-- proto-gear:agent-context end -->
