"""Count the words of an article draft and enforce the length limits.

Inputs: editorial/<slug>/rascunho.md, with the article body between
<!-- artigo --> ... <!-- /artigo --> (workflow 4.0 and later).
Drafts of articles published with workflow 3.0 keep their two versions,
<!-- essencial --> ... <!-- /essencial --> and, optionally,
<!-- completo --> ... <!-- /completo -->, and are still checked.
Outputs: one line per version on stdout; exit status 1 if the article (or,
in a 3.0 draft, the essential version) is missing, a marker is unmatched or
a version is over its limit.

Not counted: headings, HTML comments, visualisation markers ([V1: ...]),
editor notes and other bracketed tags, and table separators.

Usage: python3 -I scripts/count-words.py editorial/<slug>/rascunho.md
"""

import re
import sys
from pathlib import Path

LIMITS = {"artigo": 1800, "essencial": 500, "completo": 1800}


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
    found = set()
    for name, limit in LIMITS.items():
        blocks = re.findall(rf"<!-- {name} -->(.*?)<!-- /{name} -->", draft, flags=re.S)
        opened = draft.count(f"<!-- {name} -->")
        closed = draft.count(f"<!-- /{name} -->")
        if opened != len(blocks) or closed != len(blocks):
            print(f"{name}: unmatched markers")
            failed = True
        elif blocks:
            found.add(name)
            words = sum(count(block) for block in blocks)
            over = words > limit
            failed = failed or over
            print(f"{name}: {words} words (limit {limit}){' OVER' if over else ''}")
    if "completo" in found and "essencial" not in found:
        # A 3.0 draft always has the essential version.
        print("essencial: missing")
        failed = True
    elif not found and not failed:
        print("artigo: missing")
        failed = True
    sys.exit(1 if failed else 0)


if __name__ == "__main__":
    main()
