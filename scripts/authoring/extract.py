#!/usr/bin/env python3
"""Stage 0 of the CCA-F authoring pipeline: PDF -> reviewable text.

Deterministic, offline, no network. Writes one file per domain into
build/extract/ (gitignored) with source-set and page markers preserved so every
generated question can cite provenance.

Usage: python3 scripts/authoring/extract.py
"""
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
SRC = ROOT / "sources" / "claude-exam"
OUT = ROOT / "build" / "extract"

# label -> directory; label is what a generated question cites as its source set
SETS = {
    "cert-guide": "Claudecertificationguide.com",
    "labs": "Cognizant Theory",
    "nuggets": "Domain Nuggets from Cognizant",
    "workbook": "claudecertificationguide.com workbooks",
}

DOMAINS = {
    1: "Agentic Architecture & Orchestration",
    2: "Tool Design & MCP Integration",
    3: "Claude Code Configuration & Workflows",
    4: "Prompt Engineering & Structured Output",
    5: "Context Management & Reliability",
}


def find_pdf(directory: Path, domain: int) -> Path | None:
    """The one PDF in `directory` belonging to `domain` (domain-N or Domain_N)."""
    pat = re.compile(rf"(domain[-_]{domain})(?![0-9])", re.I)
    hits = [p for p in sorted(directory.glob("*.pdf")) if pat.search(p.name)]
    if len(hits) > 1:
        print(f"  warn: {len(hits)} matches for domain {domain} in {directory.name}")
    return hits[0] if hits else None


def pdf_text(pdf: Path) -> str:
    """pdftotext output with form feeds turned into explicit page markers."""
    r = subprocess.run(["pdftotext", str(pdf), "-"], capture_output=True, text=True)
    if r.returncode != 0:
        raise RuntimeError(f"pdftotext failed on {pdf}: {r.stderr.strip()}")
    pages = r.stdout.split("\f")
    return "\n".join(
        f"\n[[page {i}]]\n{page.strip()}" for i, page in enumerate(pages, 1) if page.strip()
    )


def main() -> int:
    if not SRC.is_dir():
        print(f"error: {SRC} not found — sources are local-only and gitignored", file=sys.stderr)
        return 1
    OUT.mkdir(parents=True, exist_ok=True)

    for n, title in DOMAINS.items():
        parts = [f"# Domain {n}: {title}\n"]
        found = 0
        for label, dirname in SETS.items():
            pdf = find_pdf(SRC / dirname, n)
            if pdf is None:
                print(f"  warn: no domain-{n} PDF in {dirname!r}")
                continue
            parts.append(f"\n\n{'=' * 78}\n== SOURCE SET: {label} ({pdf.name})\n{'=' * 78}\n")
            parts.append(pdf_text(pdf))
            found += 1
        text = "\n".join(parts)
        dest = OUT / f"domain-{n}.txt"
        dest.write_text(text, encoding="utf-8")
        print(f"  domain {n}: {found} sets, {len(text.split()):>6} words -> {dest.relative_to(ROOT)}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
