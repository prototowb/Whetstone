# Production Deploy

Promote a validated change to production behind a mandatory human approval gate, then verify and record it.

**Use when:** deploy to production, production deploy, promote to prod, ship to prod, prod approval

> **Frontier profile.** The generic methodology for this workflow is intentionally omitted — a modern agent already knows it, and every retained line taxes attention. The non-derivable, project-specific specifics (coverage targets, conventions, release gates) live in the host docs — PROJECT_STATUS.md, TESTING.md, BRANCHING.md, and the supervision gates. Reinstall with `pg init --profile verbose` for the full playbook.
