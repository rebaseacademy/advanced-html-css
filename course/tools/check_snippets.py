"""Check that every code snippet in tutorial.md matches the tagged commits.

Each snippet the students add or read is preceded by a comment such as
<!-- snippet type step-3 finished/css/style.css -->. This script reads the file
at that tag in this repository and checks the snippet appears in it word for
word. Snippets without the comment are examples, and are listed but not
checked.
"""

import re
import sys

from build_tutorial import COURSE, show

SNIPPET = r"(?:<!-- snippet \w+ (\S+) (\S+) -->\n)?```(\w*)\n(.*?)\n```"


def main():
    """Check every snippet and exit with 1 if any of them doesn't match."""
    text = (COURSE / "tutorial.md").read_text()
    checked = failed = examples = 0
    for m in re.finditer(SNIPPET, text, re.DOTALL):
        tag, path, _lang, code = m.groups()
        if not tag:
            examples += 1
            continue
        checked += 1
        if code not in "\n".join(show(tag, path)):
            failed += 1
            first = code.splitlines()[0]
            print(f"MISMATCH {tag} {path}: block starting {first!r}")
    summary = f"{checked} snippets checked, {failed} mismatches"
    print(f"{summary}, {examples} examples not checked")
    sys.exit(1 if failed else 0)


if __name__ == "__main__":
    main()
