// Build the branded PDF of the tutorial: course/tutorial.pdf
//
//   node build_pdf.mjs
//
// 1. Turns tutorial.md into HTML (marked + highlight.js), with a label on
//    every code block (Type this / Paste this / Read this / Example only).
// 2. Prints it with Chromium (Playwright) in two passes: the first pass finds
//    the page of every section (with pdftotext from poppler), the second
//    fills in the table of contents.
// 3. Prints the cover separately, with no footer, and joins the two (pdf-lib).
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import hljs from "highlight.js";
import { Marked } from "marked";
import { PDFArray, PDFDict, PDFDocument, PDFName } from "pdf-lib";
import { chromium } from "playwright";

const here = (p) => fileURLToPath(new URL(p, import.meta.url));
const md = readFileSync(here("../tutorial.md"), "utf8");
const OUT = here("../tutorial.pdf");

const escapeHtml = (s) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function highlight(code, lang) {
  if (lang && hljs.getLanguage(lang)) {
    return hljs.highlight(code, { language: lang }).value;
  }
  return escapeHtml(code);
}

function codeBlock(code, lang, kind, file) {
  const labels = {
    type: ["Type this", "type"],
    paste: ["Paste this", "paste"],
    read: ["Read this", "read"],
    starter: ["Already in your starter", "read"],
    example: ["Example only · don't add this to your site", "example"],
    terminal: ["Terminal", "terminal"],
  };
  const [label, cls] = labels[kind] ?? [null, "plain"];
  const lines = code.split("\n").length;
  const head = label
    ? `<div class="code-head"><span class="badge">${label}</span>${
        file ? `<span class="file">${escapeHtml(file)}</span>` : ""
      }</div>`
    : "";
  const keep = lines <= 34 ? " keep" : "";
  return `<figure class="code code-${cls}${keep}">${head}<pre><code class="hljs">${highlight(
    code,
    lang,
  )}</code></pre></figure>`;
}

// --- 1. Split off the title block (the cover is built separately)
const body = md.slice(md.indexOf("\n---\n") + 5);

// --- 2. Swap labelled snippets for placeholders. Their HTML goes back in
//        after the Markdown is parsed (blank lines in code would end an HTML
//        block early).
const snippets = [];
const labelled = body.replace(
  /<!-- snippet (\w+) (\S+) (\S+) -->\n```(\w*)\n([\s\S]*?)\n```/g,
  (_m, kind, tag, path, lang, code) => {
    const file = path.replace(/^(finished|starter)\//, "");
    const k = kind === "read" && tag === "start" ? "starter" : kind;
    snippets.push(codeBlock(code, lang, k, file));
    return `\n<div data-snippet="${snippets.length - 1}"></div>\n`;
  },
);

// --- 3. Markdown to HTML. Unlabelled code blocks are examples or terminal
const slug = (s) =>
  s
    .toLowerCase()
    .replace(/<[^>]+>/g, "")
    .replace(/&[a-z]+;/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
const toc = [];
const marked = new Marked({
  renderer: {
    code({ text, lang }) {
      if (lang === "bash") return codeBlock(text, lang, "terminal");
      if (lang === "css" || lang === "html")
        return codeBlock(text, lang, "example");
      return codeBlock(text, lang || "plaintext", "plain");
    },
    heading({ tokens, depth }) {
      const html = this.parser.parseInline(tokens);
      const id = slug(html);
      if (depth === 2) {
        const step = html.match(/^Step (\d+) · (.*)$/);
        toc.push({ id, title: step ? step[2] : html, step: step?.[1] ?? null });
        if (step) {
          return `<header class="step-banner" id="${id}"><span class="step-num">${step[1]}</span><div><p class="step-kicker">Step ${step[1]}</p><h2>${step[2]}</h2></div></header>`;
        }
        return `<h2 id="${id}" class="section-title">${html}</h2>`;
      }
      return `<h${depth} id="${id}">${html}</h${depth}>`;
    },
    hr() {
      return "";
    },
  },
});
const content = marked
  .parse(labelled)
  .replace(
    /<div data-snippet="(\d+)"><\/div>/g,
    (_m, i) => snippets[Number(i)],
  );
if (content.includes("data-snippet"))
  throw new Error("A snippet placeholder was not replaced");

// --- 4. The page
const css = readFileSync(here("pdf.css"), "utf8");
const page = (inner, pageNumbers = {}) => `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<title>Advanced HTML &amp; CSS · Rebase Code Camp</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@500;600;700;800&family=Inter:ital,wght@0,400;0,600;0,700;1,400&family=JetBrains+Mono:wght@400;600&display=swap" rel="stylesheet">
<style>${css}</style></head>
<body>${inner(pageNumbers)}</body></html>`;

const tocHtml = (numbers) => `
<section class="toc">
  <p class="toc-kicker">Inside this tutorial</p>
  <h2 class="toc-title">Contents</h2>
  <ol>
    ${toc
      .map(
        (t) =>
          `<li class="${t.step !== null ? "toc-step" : ""}"><a href="#${t.id}">${
            t.step !== null
              ? `<span class="toc-num">${t.step}</span>`
              : `<span class="toc-num"></span>`
          }<span class="toc-text">${t.title}</span><span class="toc-dots"></span><span class="toc-page">${
            numbers[t.id] ?? "00"
          }</span></a></li>`,
      )
      .join("")}
  </ol>
</section>`;

const bodyPage = (numbers) =>
  `${tocHtml(numbers)}<main class="content">${content}</main>`;

const coverPage = () => `
<section class="cover">
  <div class="cover-top"><span class="mark"></span>Rebase Code Camp</div>
  <div class="cover-glyph" aria-hidden="true">&lt;/&gt;</div>
  <div class="cover-main">
    <p class="cover-kicker">Class tutorial · October 2026 batch · 5 hours</p>
    <h1>Advanced HTML&nbsp;&amp;&nbsp;CSS</h1>
    <p class="cover-sub">Build a portfolio with no JavaScript, one step at a time</p>
    <ul class="cover-list">
      <li>Pseudo-elements</li><li>Popovers</li><li>Transitions</li>
      <li>3D transforms</li><li>Container queries</li><li>Dialogs</li>
      <li>Keyframes</li><li>Smart forms</li><li>Scroll snap</li>
    </ul>
  </div>
  <p class="cover-tagline">Skills Over Certificates</p>
</section>`;

// --- 5. Restructure the HTML into styled boxes (runs in the page before printing)
function restructure() {
  const wrap = (start, stop, cls) => {
    const box = document.createElement("div");
    box.className = cls;
    start.before(box);
    let node = start;
    while (node && !stop(node)) {
      const next = node.nextElementSibling;
      box.append(node);
      node = next;
    }
    return box;
  };
  const isBoundary = (n) =>
    n.matches("h2, h3, header.step-banner") ||
    (n.matches("p") && /^(Catch up:|Break:)/.test(n.textContent.trim()));

  // Boxes for the end-of-step sections
  const boxes = {
    "Check it works": "box box-check",
    "Common mistakes": "box box-mistakes",
    Recap: "box box-recap",
    "Test yourself": "box box-test",
    "Final checks": "box box-final",
  };
  for (const h3 of [...document.querySelectorAll("main h3")]) {
    const cls = boxes[h3.textContent.trim()];
    if (cls) wrap(h3, (n) => n !== h3 && isBoundary(n), cls);
  }

  // "How it works" explanations
  for (const p of [...document.querySelectorAll("main p")]) {
    if (p.textContent.trim() !== "How it works") continue;
    p.classList.add("how-title");
    wrap(
      p,
      (n) =>
        n !== p &&
        (isBoundary(n) ||
          n.matches("figure, div.box, div.how") ||
          (n.matches("p") &&
            n.firstElementChild?.tagName === "STRONG" &&
            n.firstChild === n.firstElementChild)),
      "how",
    );
  }

  for (const p of document.querySelectorAll("main p")) {
    const t = p.textContent.trim();
    if (/^Example only/.test(t) && t.endsWith(":")) p.remove();
    else if (/^Time:/.test(t)) p.className = "meta";
    else if (/^Goal:/.test(t)) p.className = "goal";
    else if (/^Catch up:/.test(t)) p.className = "catchup";
    else if (/^Break:/.test(t)) p.className = "break-banner";
    else if (/^\d+\. /.test(t) && p.firstElementChild?.tagName === "STRONG")
      p.className = "instruction";
  }

  // Keep each "Catch up" pill with the box above it
  for (const pill of document.querySelectorAll("main .catchup")) {
    const prev = pill.previousElementSibling;
    if (prev?.classList.contains("box")) prev.append(pill);
  }

  // Show each break at the top of the next step, under its banner
  for (const brk of [...document.querySelectorAll("main .break-banner")]) {
    let next = brk.nextElementSibling;
    while (next && !next.matches("header.step-banner"))
      next = next.nextElementSibling;
    if (!next) continue;
    const meta = next.nextElementSibling?.matches(".meta")
      ? next.nextElementSibling
      : next;
    meta.after(brk);
  }
}

// --- 6. Print
const footer = `<div style="width:100%;font-family:Helvetica,Arial,sans-serif;font-size:7.5px;color:#6b6475;padding:0 16mm;display:flex;justify-content:space-between;align-items:center;">
  <span><b style="color:#662D91">Rebase Code Camp</b> · Advanced HTML &amp; CSS</span>
  <span>Skills Over Certificates · <b style="color:#1d1626" class="pageNumber"></b></span></div>`;

async function render(browser, html, path, withFooter, restructureIt) {
  const tab = await browser.newPage();
  await tab.setContent(html, { waitUntil: "networkidle" });
  await tab.evaluate(() => document.fonts.ready);
  if (restructureIt) await tab.evaluate(restructure);
  if (process.env.DEBUG_HTML && restructureIt)
    writeFileSync(process.env.DEBUG_HTML, await tab.content());
  await tab.pdf({
    path,
    format: "A4",
    printBackground: true,
    preferCSSPageSize: false,
    displayHeaderFooter: withFooter,
    headerTemplate: "<span></span>",
    footerTemplate: withFooter ? footer : "<span></span>",
    margin: withFooter
      ? { top: "16mm", bottom: "18mm", left: "16mm", right: "16mm" }
      : { top: "0", bottom: "0", left: "0", right: "0" },
  });
  await tab.close();
}

function sectionPages(pdfPath) {
  const text = execFileSync("pdftotext", ["-layout", pdfPath, "-"], {
    encoding: "utf8",
  });
  const pages = text.split("\f").map((p) => p.replace(/\s+/g, " "));
  const numbers = {};
  let from = 1; // page 1 is the contents page
  for (const t of toc) {
    const title = t.title
      .replace(/<[^>]+>/g, "")
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/&amp;/g, "&")
      .replace(/\s+/g, " ")
      .trim();
    const needle = t.step !== null ? `Step ${t.step} ${title}` : title;
    let found = pages.findIndex((p, i) => i >= from && p.includes(needle));
    if (found < 0)
      found = pages.findIndex((p, i) => i >= from && p.includes(title));
    if (found < 0) throw new Error(`Could not find the page of "${title}"`);
    numbers[t.id] = found + 1;
    from = found;
  }
  return numbers;
}

const browser = await chromium.launch();
const work = mkdtempSync(join(tmpdir(), "tutorial-pdf-"));
const tmpBody = join(work, "body.pdf");
const tmpCover = join(work, "cover.pdf");
await render(browser, page(bodyPage), tmpBody, true, true);
const numbers = sectionPages(tmpBody);
await render(browser, page(bodyPage, numbers), tmpBody, true, true);
const check = sectionPages(tmpBody);
for (const id of Object.keys(numbers)) {
  if (numbers[id] !== check[id])
    throw new Error(`Page numbers moved for ${id}`);
}
await render(browser, page(coverPage), tmpCover, false, false);
await browser.close();

const out = await PDFDocument.create();
for (const file of [tmpCover, tmpBody]) {
  const src = await PDFDocument.load(readFileSync(file));
  const pages = await out.copyPages(src, src.getPageIndices());
  for (const p of pages) out.addPage(p);
  // Keep the contents links working: copy the named destinations, pointing
  // them at the copied pages
  const dests = src.catalog.lookupMaybe(PDFName.of("Dests"), PDFDict);
  if (!dests) continue;
  const newRef = new Map(
    src.getPages().map((p, i) => [p.ref.toString(), pages[i].ref]),
  );
  const outDests =
    out.catalog.lookupMaybe(PDFName.of("Dests"), PDFDict) ??
    out.context.obj({});
  for (const [name, value] of dests.entries()) {
    const dest = src.context.lookup(value, PDFArray);
    const items = dest.asArray();
    const copy = out.context.obj([]);
    copy.push(newRef.get(items[0].toString()));
    for (const item of items.slice(1)) copy.push(item);
    outDests.set(name, copy);
  }
  out.catalog.set(PDFName.of("Dests"), outDests);
}
out.setTitle("Advanced HTML & CSS: build a portfolio with no JavaScript");
out.setAuthor("Rebase Code Camp");
out.setSubject("Class tutorial, October 2026 batch");
writeFileSync(OUT, await out.save());
console.log(`Wrote ${OUT} (${out.getPageCount()} pages). Sections:`, numbers);
