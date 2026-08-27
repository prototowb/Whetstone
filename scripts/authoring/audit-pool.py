#!/usr/bin/env python3
"""Mechanical quality audit of a question pool.

Finds the defect classes that make a question unanswerable or unfair, rather
than judging content. Runs over any pool under src/content/questions/.

Usage: python3 scripts/authoring/audit-pool.py [examId ...]
Exit code is non-zero when a BLOCKING defect is present (a question that cannot
be answered correctly as written).
"""
from __future__ import annotations

import json
import re
import sys
from collections import Counter, defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
POOLS = ROOT / "src/content/questions"

# Options that are obviously authoring placeholders rather than real answers.
PLACEHOLDER = re.compile(
    r"^(one\s+)?(an)?other\s*(option|answer)?\.{0,3}$|^\.{2,}$|^n/?a$|^tbd$|^option\s*\d*$",
    re.I,
)
# Characters that indicate a corrupted paste rather than intentional typography.
SUSPECT_CHARS = re.compile(r"[�​]")
PICK_N = re.compile(r"\b(choose|select|pick)\s+(two|three|2|3)\b", re.I)
WORD_N = {"two": 2, "2": 2, "three": 3, "3": 3}


def trigrams(text: str) -> set[str]:
    t = re.sub(r"[^a-z0-9 ]+", " ", text.lower())
    t = re.sub(r"\s+", " ", t).strip()
    return {t[i : i + 3] for i in range(max(0, len(t) - 2))}


def jaccard(a: set[str], b: set[str]) -> float:
    return len(a & b) / len(a | b) if a | b else 0.0


def audit(exam_id: str) -> tuple[int, int]:
    path = POOLS / f"{exam_id}.json"
    pool = json.loads(path.read_text(encoding="utf-8"))
    blocking: list[str] = []
    warnings: list[str] = []

    for q in pool:
        qid = q["id"]
        options = q.get("options") or []
        correct = q.get("correctAnswers") or []
        stem = str(q.get("question") or "")

        # --- blocking: cannot be answered correctly as written ---
        if len(options) < 2:
            blocking.append(f"{qid}  fewer than 2 options")
        if not correct:
            blocking.append(f"{qid}  no correct answer marked")
        if any(not isinstance(i, int) or i < 0 or i >= len(options) for i in correct):
            blocking.append(f"{qid}  correctAnswers index out of range")
        dupes = [o for o, n in Counter(o.strip().lower() for o in options).items() if n > 1 and o]
        if dupes:
            blocking.append(f"{qid}  duplicate option text: {dupes[0][:50]!r}")
        ph = [o for o in options if PLACEHOLDER.match(o.strip())]
        if ph:
            blocking.append(f"{qid}  placeholder option: {ph[0][:40]!r}")
        m = PICK_N.search(stem)
        if m:
            want = WORD_N.get(m.group(2).lower())
            if want and len(correct) != want:
                blocking.append(
                    f"{qid}  stem says {m.group(0)!r} but {len(correct)} answer(s) marked"
                )

        # --- warnings: answerable but degraded ---
        if SUSPECT_CHARS.search(stem) or any(SUSPECT_CHARS.search(o) for o in options):
            warnings.append(f"{qid}  corrupted characters")
        if len(stem.split()) < 5:
            warnings.append(f"{qid}  stem is {len(stem.split())} words: {stem[:50]!r}")
        if "?" not in stem and not re.search(r"\b(which|what|how|select|choose|identify)\b", stem, re.I):
            warnings.append(f"{qid}  stem asks nothing: {stem[:60]!r}")
        if len(correct) == 1 and len(options) >= 3:
            lengths = [len(o.split()) for o in options]
            longest = max(lengths)
            if lengths[correct[0]] == longest and longest >= 2 * sorted(lengths)[-2]:
                warnings.append(f"{qid}  length tell: correct option is 2x the next longest")

    # --- near-duplicate questions ---
    grams = {q["id"]: trigrams(str(q.get("question") or "")) for q in pool}
    ids = list(grams)
    near: list[str] = []
    by_domain: dict[str, list[str]] = defaultdict(list)
    for q in pool:
        by_domain[q.get("domain", "?")].append(q["id"])
    for group in by_domain.values():  # only compare within a domain — cheap and relevant
        for i, a in enumerate(group):
            for b in group[i + 1 :]:
                score = jaccard(grams[a], grams[b])
                if score >= 0.8:
                    near.append(f"{a} ~ {b}  ({score:.2f} similar)")

    print(f"\n=== {exam_id} — {len(pool)} questions ===")
    print(f"BLOCKING {len(blocking)}   warnings {len(warnings)}   near-duplicates {len(near)}")
    for label, items in (("BLOCKING", blocking), ("warning", warnings), ("near-duplicate", near)):
        if not items:
            continue
        print(f"\n{label}:")
        for line in items[:15]:
            print(f"  {line}")
        if len(items) > 15:
            print(f"  ... {len(items) - 15} more")
    return len(blocking), len(warnings) + len(near)


def main() -> int:
    exams = sys.argv[1:] or [p.stem for p in sorted(POOLS.glob("*.json"))]
    total_blocking = 0
    for exam_id in exams:
        blocking, _ = audit(exam_id)
        total_blocking += blocking
    print(f"\ntotal blocking defects: {total_blocking}")
    return 1 if total_blocking else 0


if __name__ == "__main__":
    raise SystemExit(main())
