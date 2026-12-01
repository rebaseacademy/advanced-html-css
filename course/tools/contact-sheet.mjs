// Make contact sheets (grids of page thumbnails) from pdftoppm output, for review.
import { readdirSync, writeFileSync } from "node:fs";
import { chromium } from "playwright";

const dir = process.argv[2];
const files = readdirSync(dir)
  .filter((f) => /^p-\d+\.png$/.test(f))
  .sort();
const per = 20;
const browser = await chromium.launch();
for (let i = 0; i < files.length; i += per) {
  const chunk = files.slice(i, i + per);
  const html = `<body style="margin:0;background:#888;display:grid;grid-template-columns:repeat(5,1fr);gap:6px;padding:6px;font:12px sans-serif">${chunk
    .map(
      (f) =>
        `<div><img src="${f}" style="width:100%;display:block;background:#fff"><div style="color:#fff">${f}</div></div>`,
    )
    .join("")}</body>`;
  const page = await browser.newPage({
    viewport: { width: 1400, height: 1000 },
  });
  const file = `${dir}/sheet.html`;
  writeFileSync(file, html);
  await page.goto(`file://${file}`, { waitUntil: "load" });
  await page.screenshot({
    path: `${dir}/sheet-${String(i / per + 1).padStart(2, "0")}.png`,
    fullPage: true,
  });
  await page.close();
}
await browser.close();
