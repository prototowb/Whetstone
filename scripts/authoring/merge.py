#!/usr/bin/env python3
"""Stages 3 and 5: gate the authored CCA-F questions, then mint frozen IDs.

Re-runs the objective gates independently of the authoring/verify agents —
self-reported checks are not evidence. Notably the verbatim-overlap gate, which
is the licence boundary: no normalised 8-word window of a question, option or
explanation may appear in the source extracts.

Usage: python3 scripts/authoring/merge.py [--write]
Without --write it reports only.
"""
from __future__ import annotations

import json
import re
import sys
from collections import Counter, defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
EXTRACT = ROOT / "build" / "extract"
DEST = ROOT / "src/content/questions/cca-f.json"

DOMAINS = {
    "agentic-architecture": (1, 0.27),
    "tool-design-mcp": (2, 0.18),
    "claude-code-config": (3, 0.20),
    "prompt-engineering": (4, 0.20),
    "context-management": (5, 0.15),
}
DIFFICULTIES = {"beginner", "intermediate", "advanced"}
SHINGLE = 8
BANNED = ("all of the above", "none of the above", "both a and b")


def norm(text: str) -> list[str]:
    return re.sub(r"[^a-z0-9 ]+", " ", str(text).lower()).split()


def shingles(words: list[str], n: int = SHINGLE) -> set[tuple[str, ...]]:
    return {tuple(words[i : i + n]) for i in range(max(0, len(words) - n + 1))}


def load_source_shingles() -> set[tuple[str, ...]]:
    index: set[tuple[str, ...]] = set()
    files = sorted(EXTRACT.glob("domain-*.txt"))
    if not files:
        print(f"error: no extracts in {EXTRACT} — run extract.py first", file=sys.stderr)
        sys.exit(1)
    for f in files:
        index |= shingles(norm(f.read_text(encoding="utf-8")))
    return index


def candidate_files() -> list[Path]:
    verified = sorted((ROOT / "build" / "verified").glob("domain-*.json"))
    if verified:
        return verified
    generated = sorted((ROOT / "build" / "generated").glob("domain-*.json"))
    if generated:
        print("warn: no verified/ output — falling back to generated/ (ungated by the verify pass)")
    return generated


def main() -> int:
    write = "--write" in sys.argv
    src_index = load_source_shingles()
    files = candidate_files()
    if not files:
        print("error: no authored questions found under build/", file=sys.stderr)
        return 1

    accepted: list[dict] = []
    rejects: Counter[str] = Counter()
    detail: list[str] = []
    seen_norm: set[str] = set()

    for path in files:
        try:
            batch = json.loads(path.read_text(encoding="utf-8"))
        except Exception as exc:
            print(f"error: {path.name} does not parse: {exc}", file=sys.stderr)
            return 1
        if not isinstance(batch, list):
            print(f"error: {path.name} is not a JSON array", file=sys.stderr)
            return 1

        for q in batch:
            qid = f"{path.stem}#{batch.index(q)}"

            def bad(reason: str) -> None:
                rejects[reason] += 1
                detail.append(f"  {reason:22} {qid}  {str(q.get('question'))[:64]}")

            domain = q.get("domain")
            options = q.get("options") or []
            correct = q.get("correctAnswers") or []
            question = str(q.get("question") or "").strip()
            explanation = str(q.get("explanation") or "").strip()

            if domain not in DOMAINS:
                bad("unknown-domain"); continue
            if not (2 <= len(options) <= 6):
                bad("option-count"); continue
            if not correct or any(not isinstance(i, int) or i < 0 or i >= len(options) for i in correct):
                bad("correct-index"); continue
            if bool(q.get("isMultipleChoice")) != (len(correct) > 1):
                q["isMultipleChoice"] = len(correct) > 1  # repairable, not fatal
            if q.get("difficulty") not in DIFFICULTIES:
                q["difficulty"] = "intermediate"
            if len(explanation.split()) < 25:
                bad("thin-explanation"); continue
            if any(b in o.lower() for o in options for b in BANNED):
                bad("banned-option"); continue

            key = " ".join(norm(question))
            if key in seen_norm:
                bad("duplicate"); continue

            # licence gate — independent of what the agents reported
            text = " ".join([question, *map(str, options), explanation])
            if shingles(norm(text)) & src_index:
                bad("verbatim-overlap"); continue

            seen_norm.add(key)
            accepted.append(q)

    # mint ids: domain order, stable within domain
    accepted.sort(key=lambda q: (DOMAINS[q["domain"]][0], str(q.get("taskStatement") or "")))
    for i, q in enumerate(accepted, 1):
        q["id"] = f"cca-f:{i:04d}"
        q["examId"] = "cca-f"

    # ---- report ----
    print(f"accepted {len(accepted)}   rejected {sum(rejects.values())}")
    if rejects:
        print("\nrejections:")
        for reason, n in rejects.most_common():
            print(f"  {n:3}  {reason}")
        for line in detail[:12]:
            print(line)
        if len(detail) > 12:
            print(f"  ... {len(detail) - 12} more")

    print("\nper domain (target = blueprint weight x 100):")
    by_domain: dict[str, list[dict]] = defaultdict(list)
    for q in accepted:
        by_domain[q["domain"]].append(q)
    for name, (n, weight) in sorted(DOMAINS.items(), key=lambda kv: kv[1][0]):
        got = len(by_domain.get(name, []))
        share = 100 * got / len(accepted) if accepted else 0
        print(f"  D{n} {name:24} {got:3}  target {round(weight*100):3}   actual share {share:4.1f}%")

    ts = Counter(str(q.get("taskStatement") or "?") for q in accepted)
    print(f"\ntask statements covered: {len(ts)}")
    thin = [k for k, v in sorted(ts.items()) if v < 2]
    if thin:
        print(f"  thin (<2 questions): {', '.join(thin)}")

    pos = Counter(q["correctAnswers"][0] for q in accepted if q["correctAnswers"])
    total = sum(pos.values()) or 1
    print("\ncorrect-answer position:")
    for idx in sorted(pos):
        print(f"  index {idx}: {pos[idx]:3}  {100*pos[idx]/total:4.1f}%")

    diff = Counter(q["difficulty"] for q in accepted)
    print(f"\ndifficulty: {dict(diff)}")

    if write:
        DEST.write_text(json.dumps(accepted, indent=2) + "\n", encoding="utf-8")
        print(f"\nwrote {len(accepted)} questions -> {DEST.relative_to(ROOT)}")
    else:
        print("\n(dry run — pass --write to emit src/content/questions/cca-f.json)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
