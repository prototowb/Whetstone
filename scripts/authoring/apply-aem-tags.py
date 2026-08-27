#!/usr/bin/env python3
"""Phase 2: apply topical domains to the AEM pool.

Reads the tagging batches from build/tagging/output-*.json and writes the
`domain` field into src/content/questions/ad0-e128.json. Ids are matched
exactly; a batch that misses or invents an id is a hard error, because a
silently-untagged question would fall back to the first declared domain and be
mis-filed forever.

The taxonomy is TOPICAL. Adobe publishes no section weighting we have a source
for, so the manifest leaves `weight` unset and papers are drawn uniformly.

Usage: python3 scripts/authoring/apply-aem-tags.py [--write]
"""
from __future__ import annotations

import json
import sys
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
POOL = ROOT / "src/content/questions/ad0-e128.json"
TAGS = ROOT / "build" / "tagging"

TAXONOMY = [
    "components-templates",
    "osgi-services",
    "content-jcr",
    "dispatcher-caching",
    "workflows",
    "build-deploy-ops",
    "security-permissions",
    "assets-msm-i18n",
    "testing-debugging",
]


def main() -> int:
    write = "--write" in sys.argv
    pool = json.loads(POOL.read_text(encoding="utf-8"))
    by_id = {q["id"]: q for q in pool}

    tags: dict[str, dict] = {}
    files = sorted(TAGS.glob("output-*.json"))
    if not files:
        print(f"error: no tagging output in {TAGS}", file=sys.stderr)
        return 1

    for f in files:
        for row in json.loads(f.read_text(encoding="utf-8")):
            qid, domain = row.get("id"), row.get("domain")
            if qid not in by_id:
                print(f"error: {f.name} tagged unknown id {qid!r}", file=sys.stderr)
                return 1
            if domain not in TAXONOMY:
                print(f"error: {f.name} used undeclared domain {domain!r} for {qid}", file=sys.stderr)
                return 1
            if qid in tags:
                print(f"error: {qid} tagged twice (second in {f.name})", file=sys.stderr)
                return 1
            tags[qid] = row

    missing = [q["id"] for q in pool if q["id"] not in tags]
    if missing:
        print(f"error: {len(missing)} question(s) untagged, first: {missing[:5]}", file=sys.stderr)
        return 1

    dist = Counter(tags[q["id"]]["domain"] for q in pool)
    conf = Counter(tags[q["id"]].get("confidence", "?") for q in pool)

    print(f"tagged {len(tags)}/{len(pool)} questions across {len(files)} batches")
    print("\ndistribution:")
    for domain in TAXONOMY:
        n = dist.get(domain, 0)
        bar = "#" * round(40 * n / max(dist.values()))
        print(f"  {domain:22} {n:3}  {bar}")
    print(f"\nconfidence: {dict(conf)}")

    low = [qid for qid, r in tags.items() if r.get("confidence") == "low"]
    if low:
        print(f"\nlow confidence ({len(low)}) — spot-check these first:")
        for qid in low[:10]:
            print(f"  {qid}  {tags[qid]['domain']:22} {tags[qid].get('rationale','')[:60]}")
        if len(low) > 10:
            print(f"  ... {len(low) - 10} more")

    if write:
        for q in pool:
            row = tags[q["id"]]
            q["domain"] = row["domain"]
            q["domainConfidence"] = row.get("confidence", "medium")
        POOL.write_text(json.dumps(pool, indent=2) + "\n", encoding="utf-8")
        print(f"\nwrote {POOL.relative_to(ROOT)}")
    else:
        print("\n(dry run — pass --write to apply)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
