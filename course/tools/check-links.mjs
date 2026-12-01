// List the internal links on the contents page and the page each one opens.
import { readFileSync } from "node:fs";
import { getDocument } from "pdfjs-dist/legacy/build/pdf.mjs";

const doc = await getDocument({
  data: new Uint8Array(readFileSync(process.argv[2])),
}).promise;
const page = await doc.getPage(2);
const links = (await page.getAnnotations()).filter((a) => a.subtype === "Link");
for (const l of links.slice(0, 20)) {
  let dest = l.dest;
  if (typeof dest === "string") dest = await doc.getDestination(dest);
  const target = dest ? (await doc.getPageIndex(dest[0])) + 1 : l.url;
  console.log("link ->", target);
}
console.log(links.length, "links on the contents page");
