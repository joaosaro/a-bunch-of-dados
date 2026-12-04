"""Count the words of an article draft and enforce the length limits.

Inputs: editorial/<slug>/rascunho.md, with each version between
<!-- essencial --> ... <!-- /essencial --> and, optionally,
<!-- completo --> ... <!-- /completo -->.
Outputs: one line per version on stdout; exit status 1 if the essential
version is missing or a version is over its limit.

Not counted: headings, HTML comments, visualisation markers ([V1: ...]),
editor notes and other bracketed tags, and table separators.

Usage: python3 -I scripts/count-words.py editorial/<slug>/rascunho.md
"""

import re
import sys
from pathlib import Path

LIMITS = {"essencial": 500, "completo": 1800}


def count(text):
    text = re.sub(r"<!--.*?-->", " ", text, flags=re.S)
    # Link: keep the label, drop the address.
    text = re.sub(r"\[([^\]]*)\]\([^)]*\)", r"\1", text)
    # Any other bracketed block is a marker or a note, not article text.
    text = re.sub(r"\[[^\]]*\]", " ", text)
    text = re.sub(r"^#.*$", " ", text, flags=re.M)
    return sum(1 for token in text.split() if any(char.isalnum() for char in token))


def main():
    if len(sys.argv) != 2:
        sys.exit("usage: count-words.py editorial/<slug>/rascunho.md")
    draft = Path(sys.argv[1]).read_text(encoding="utf-8")
    failed = False
    for name, limit in LIMITS.items():
        blocks = re.findall(rf"<!-- {name} -->(.*?)<!-- /{name} -->", draft, flags=re.S)
        opened = draft.count(f"<!-- {name} -->")
        closed = draft.count(f"<!-- /{name} -->")
        if opened != len(blocks) or closed != len(blocks):
            print(f"{name}: unmatched markers")
            failed = True
        elif blocks:
            words = sum(count(block) for block in blocks)
            over = words > limit
            failed = failed or over
            print(f"{name}: {words} words (limit {limit}){' OVER' if over else ''}")
        elif name == "essencial":
            print("essencial: missing")
            failed = True
    sys.exit(1 if failed else 0)


if __name__ == "__main__":
    main()
