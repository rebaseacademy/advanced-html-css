"""Build tutorial.md from tutorial.src.md.

Every line of the form

    @@ TAG | FILE | START | END | KIND @@

is replaced by a fenced code block copied from FILE as it is at git TAG
in this repository. The block starts at the first line containing START
and stops before the first later line containing END.

Marker options:
  START or END "EOF"   END only: copy to the end of the file
  "=" before END       include the END line itself
  "|" before a marker  the line must equal the marker exactly (spaces count)
  " ^N" after a marker move that boundary N lines up

KIND says what students do with the block: type, paste or read.

A comment before each block records the kind and where it came from, so
check_snippets.py can verify the finished tutorial and build_pdf.mjs can
label each block.
"""

import pathlib
import re
import subprocess
import sys

HERE = pathlib.Path(__file__).resolve().parent
COURSE = HERE.parent
REPO = COURSE.parent
LANG = {".html": "html", ".css": "css", ".json": "json", ".yml": "yaml"}
KINDS = ("type", "paste", "read")


def show(tag, path):
    """Return the lines of PATH as it is at git TAG."""
    return subprocess.run(
        ["git", "show", f"{tag}:{path}"],
        cwd=REPO,
        check=True,
        capture_output=True,
        text=True,
    ).stdout.splitlines()


def parse_marker(raw):
    """Split a START or END marker into (text, exact, inclusive, up)."""
    raw = raw.strip()
    up = 0
    m = re.search(r"\s\^(\d+)$", raw)
    if m:
        up = int(m.group(1))
        raw = raw[: m.start()]
    inclusive = raw.startswith("=")
    if inclusive:
        raw = raw[1:]
    exact = raw.startswith("|")
    if exact:
        raw = raw[1:]
    return raw, exact, inclusive, up


def find(lines, marker, exact, begin):
    """Return the index of the first line from BEGIN that matches MARKER."""
    for i in range(begin, len(lines)):
        line = lines[i].rstrip()
        if (exact and line == marker) or (not exact and marker in line):
            return i
    raise ValueError(f"marker not found: {marker!r}")


def find_start(lines, start):
    """Return (first line of the block, line the START marker matched)."""
    marker, exact, _, up = parse_marker(start)
    found = find(lines, marker, exact, 0)
    return found - up, found


def find_end(lines, end, after):
    """Return the index just past the block, searching after line AFTER."""
    marker, exact, inclusive, up = parse_marker(end)
    if marker == "EOF":
        return len(lines)
    found = find(lines, marker, exact, after + 1)
    return (found + 1 if inclusive else found) - up


def extract(tag, path, start, end):
    """Return the block of PATH at TAG between the START and END markers."""
    lines = show(tag, path)
    first, found = find_start(lines, start)
    block = lines[first : find_end(lines, end, found)]
    while block and not block[-1].strip():
        block.pop()
    if not block:
        raise ValueError(f"empty block: {tag} {path} {start!r}")
    return "\n".join(block)


def render(n, directive):
    """Return the Markdown lines for the @@ directive on line N."""
    parts = [p.strip() for p in directive.split(" | ")]
    if len(parts) != 5:
        sys.exit(f"line {n}: expected 5 fields, got {parts}")
    tag, path, start, end, kind = parts
    if kind not in KINDS:
        sys.exit(f"line {n}: kind must be type, paste or read, not {kind!r}")
    try:
        code = extract(tag, path, start, end)
    except (ValueError, subprocess.CalledProcessError) as err:
        sys.exit(f"line {n}: {err}")
    lang = LANG.get(pathlib.Path(path).suffix, "")
    return [f"<!-- snippet {kind} {tag} {path} -->", f"```{lang}", code, "```"]


def build(src, out):
    """Write OUT from SRC, replacing each @@ directive with its code block."""
    result = []
    count = 0
    for n, line in enumerate(src.read_text().splitlines(), 1):
        m = re.fullmatch(r"@@ (.+?) @@", line.strip())
        if m:
            result.extend(render(n, m.group(1)))
            count += 1
        else:
            result.append(line)
    out.write_text("\n".join(result) + "\n")
    print(f"Wrote {out.name} with {count} snippets")


if __name__ == "__main__":
    build(COURSE / "tutorial.src.md", COURSE / "tutorial.md")
