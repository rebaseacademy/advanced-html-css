# Course materials: Advanced HTML & CSS

Instructor files for the class. The student-facing code is in the rest of
this repository: `starter/` (what students copy at the start) and `finished/`
(the finished site). Each tag, `start` and `step-0` to `step-7`, holds
`starter/` plus `finished/` as it is at the end of that step. The tags don't
include this folder; it lives on `main` only.

| File                                               | What it is                                                                                                             |
| -------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `tutorial.md`                                      | The tutorial students follow in class. **Generated**, don't edit it by hand.                                           |
| `tutorial.pdf`                                     | The branded PDF of the tutorial. **Generated** by `tools/build_pdf.mjs`.                                               |
| `tutorial.src.md`                                  | The tutorial source. Code blocks are `@@ tag \| file \| start \| end @@` lines that pull code from the tagged commits. |
| `project-brief.md`                                 | The project brief for the portal.                                                                                      |
| `review-checklist.md`                              | The 10-check review checklist for the portal.                                                                          |
| `browser-check.html`                               | A no-JavaScript page students open before class to check their browser.                                                |
| `tools/build_tutorial.py`                          | Builds `tutorial.md` from `tutorial.src.md`.                                                                           |
| `tools/check_snippets.py`                          | Checks every code snippet in `tutorial.md` against its tag.                                                            |
| `tools/build_pdf.mjs`, `tools/pdf.css`             | Build `tutorial.pdf` from `tutorial.md` (Chromium via Playwright, poppler's `pdftotext`, pdf-lib).                     |
| `tools/check-links.mjs`, `tools/contact-sheet.mjs` | Review helpers: check the contents links, make page thumbnails.                                                        |
| `tests/check-step.mjs`                             | Playwright checks for one step (Chromium, Firefox, WebKit at 320, 375 and 1440px).                                     |
| `tests/validate.sh`                                | Runs the W3C Nu HTML Checker on the finished and starter pages.                                                        |
| `tests/superlinter-all-tags.sh`                    | Runs Super-Linter, with the CI settings, on every tag. Needs Docker.                                                   |
| `tests/screenshots/`                               | Screenshots from the last test run, one folder per step. Not committed.                                                |

## Common jobs

After changing the portfolio and re-tagging, rebuild and check the tutorial:

```bash
python3 tools/build_tutorial.py
python3 tools/check_snippets.py
```

Then rebuild the PDF (needs poppler for `pdftotext`, for example
`brew install poppler`):

```bash
cd tools && npm install && npx playwright install chromium && node build_pdf.mjs
```

Run the browser checks for a step against a local server:

```bash
python3 -m http.server 8123 --directory ../finished
```

```bash
cd tests && npm install && npx playwright install && node check-step.mjs 7
```
