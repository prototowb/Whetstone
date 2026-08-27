#!/usr/bin/env python3
"""Stages 3 and 5: gate the authored CCA-F questions, then mint frozen IDs.

Re-runs the objective gates independently of the authoring/verify agents —
self-reported checks are not evidence. Notably the verbatim-overlap gate, which
is the licence boundary: no normalised 8-word window of a question, option or
explanation may appear in the source extracts.

Usage: python3 scripts/authoring/merge.py [--write] [--from build/verified/round2]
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


def candidate_files(explicit: str | None = None) -> list[Path]:
    """Candidate batches to ingest.

    Globs RECURSIVELY on purpose. An authoring round writes into its own
    subdirectory (build/verified/round2/...), and a non-recursive glob silently
    read only the previous round — which, because every prior question is
    already shipped, produced "accepted 0 new" and looked like a legitimate
    result rather than a missed directory. Always print what was read.
    """
    if explicit:
        d = Path(explicit)
        if not d.is_absolute():
            d = ROOT / d
        files = sorted(d.rglob("*.json"))
        if not files:
            print(f"error: no *.json under {d}", file=sys.stderr)
        return files

    verified = sorted((ROOT / "build" / "verified").rglob("domain-*.json"))
    if verified:
        return verified
    generated = sorted((ROOT / "build" / "generated").rglob("domain-*.json"))
    if generated:
        print("warn: no verified/ output — falling back to generated/ (ungated by the verify pass)")
    return generated


def main() -> int:
    write = "--write" in sys.argv
    explicit = None
    if "--from" in sys.argv:
        explicit = sys.argv[sys.argv.index("--from") + 1]
    src_index = load_source_shingles()
    files = candidate_files(explicit)
    if not files:
        print("error: no authored questions found under build/", file=sys.stderr)
        return 1
    print(f"reading {len(files)} candidate file(s):")
    for f in files:
        print(f"  {f.relative_to(ROOT)}")

    # The shipped pool is authoritative and append-only. Ids are frozen because
    # user progress keys on them, so a re-run may only ADD — never renumber.
    shipped: list[dict] = []
    if DEST.exists():
        shipped = json.loads(DEST.read_text(encoding="utf-8"))
    next_id = 1 + max(
        (int(q["id"].split(":")[1]) for q in shipped if str(q.get("id", "")).startswith("cca-f:")),
        default=0,
    )
    if shipped:
        print(f"shipped pool: {len(shipped)} questions, next free id cca-f:{next_id:04d}")

    accepted: list[dict] = []
    rejects: Counter[str] = Counter()
    detail: list[str] = []
    # Seed the dedup set from the shipped pool: a candidate that merely reworders
    # an existing question is a duplicate even though it is new to this batch.
    seen_norm: set[str] = {" ".join(norm(q["question"])) for q in shipped}
    shipped_shingles = [(q["id"], shingles(norm(q["question"]), 3)) for q in shipped]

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

            # near-dup against the shipped pool: trigram Jaccard >= 0.8
            cand_tri = shingles(norm(question), 3)
            near = None
            for sid, tri in shipped_shingles:
                union = len(cand_tri | tri)
                if union and len(cand_tri & tri) / union >= 0.8:
                    near = sid
                    break
            if near:
                bad(f"near-dup-of-{near}"); continue

            seen_norm.add(key)
            shipped_shingles.append((f"new#{len(accepted)}", cand_tri))
            accepted.append(q)

    # mint ids: domain order, stable within domain, continuing after the shipped pool
    accepted.sort(key=lambda q: (DOMAINS[q["domain"]][0], str(q.get("taskStatement") or "")))
    for i, q in enumerate(accepted, next_id):
        q["id"] = f"cca-f:{i:04d}"
        q["examId"] = "cca-f"

    # ---- report ----
    print(f"\naccepted {len(accepted)} new   rejected {sum(rejects.values())}")
    if rejects:
        print("\nrejections:")
        for reason, n in rejects.most_common():
            print(f"  {n:3}  {reason}")
        for line in detail[:12]:
            print(line)
        if len(detail) > 12:
            print(f"  ... {len(detail) - 12} more")

    print("\nper domain (target = blueprint weight x 300):")
    by_domain: dict[str, list[dict]] = defaultdict(list)
    for q in shipped + accepted:
        by_domain[q["domain"]].append(q)
    for name, (n, weight) in sorted(DOMAINS.items(), key=lambda kv: kv[1][0]):
        got = len(by_domain.get(name, []))
        pool = len(shipped) + len(accepted)
        share = 100 * got / pool if pool else 0
        target = round(weight * 300)
        print(f"  D{n} {name:24} {got:3}/{target:3}  weight {round(weight*100):2}%"
              f"   actual share {share:4.1f}%")

    ts = Counter(str(q.get("taskStatement") or "?") for q in shipped + accepted)
    print(f"\ntask statements covered: {len(ts)}")
    thin = [f"{k}({v})" for k, v in sorted(ts.items()) if v < 7]
    if thin:
        print(f"  under the 7-per-statement floor: {', '.join(thin)}")

    pos = Counter(q["correctAnswers"][0] for q in accepted if q["correctAnswers"])
    total = sum(pos.values()) or 1
    print("\ncorrect-answer position:")
    for idx in sorted(pos):
        print(f"  index {idx}: {pos[idx]:3}  {100*pos[idx]/total:4.1f}%")

    diff = Counter(q["difficulty"] for q in shipped + accepted)
    print(f"\ndifficulty: {dict(diff)}")

    # ---- answer-position bias (chi-square, uniform expectation) ----
    # Position bias was a real defect last round; the plan called for this check
    # and the code did not have it.
    combined = shipped + accepted
    pos_all = Counter(q["correctAnswers"][0] for q in combined if q.get("correctAnswers"))
    if pos_all:
        k = max(pos_all) + 1
        expected = sum(pos_all.values()) / k
        chi2 = sum((pos_all.get(i, 0) - expected) ** 2 / expected for i in range(k))
        # df = k-1; 0.01 critical values for df 1..5
        crit = {1: 6.63, 2: 9.21, 3: 11.34, 4: 13.28, 5: 15.09}.get(k - 1, 15.09)
        verdict = "BIASED" if chi2 > crit else "ok"
        print(f"\npooled answer-position chi2 = {chi2:.2f} (crit {crit} at p=0.01) -> {verdict}")
        if verdict == "BIASED":
            print("  correct answers are not uniformly placed — reshuffle before shipping")

    if write:
        before = {q["id"]: q for q in shipped}
        DEST.write_text(json.dumps(combined, indent=2) + "\n", encoding="utf-8")

        # Verify the append-only guarantee rather than trusting it: every
        # previously shipped record must come back byte-identical.
        after = {q["id"]: q for q in json.loads(DEST.read_text(encoding="utf-8"))}
        moved = [i for i, q in before.items() if after.get(i) != q]
        if moved:
            print(f"\nFATAL: {len(moved)} frozen ids changed: {moved[:5]}", file=sys.stderr)
            return 1
        print(f"\nwrote {len(combined)} questions ({len(shipped)} kept + {len(accepted)} new)"
              f" -> {DEST.relative_to(ROOT)}")
        print(f"  frozen-id check: {len(before)} pre-existing records byte-identical")
    else:
        print(f"\n(dry run — would write {len(shipped)} + {len(accepted)} = {len(combined)};"
              " pass --write to emit)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
