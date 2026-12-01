// Browser checks for one tutorial step.
// Usage: node check-step.mjs <step> [base-url]
// Runs in Chromium, Firefox and WebKit at 320, 375 and 1440px,
// takes screenshots and exercises the interactive parts that exist
// at that step. Prints a list of problems (empty list = pass).
import { mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { chromium, firefox, webkit } from "playwright";

const step = Number(process.argv[2]);
const base = process.argv[3] ?? "http://127.0.0.1:8123";
const out = fileURLToPath(
  new URL(`./screenshots/step-${step}/`, import.meta.url),
);
mkdirSync(out, { recursive: true });

const pageNames = ["index", "about", "projects", "contact"];
const widths = [320, 375, 1440];
const engines = { chromium, firefox, webkit };
const problems = [];
const notes = [];
const fail = (msg) => problems.push(msg);
const note = (msg) => notes.push(msg);
const shot = (page, name, full = false) =>
  page.screenshot({ path: `${out}${name}.png`, fullPage: full });

async function open(page, name) {
  await page.goto(`${base}/${name}.html`, { waitUntil: "networkidle" });
  await page.waitForTimeout(1500); // let entrance animations finish
}

for (const [engineName, engine] of Object.entries(engines)) {
  let browser;
  try {
    browser = await engine.launch();
  } catch {
    note(`${engineName}: could not launch on this machine, skipped`);
    continue;
  }

  // 1. Every page at every width: overflow, console errors, screenshots
  for (const width of widths) {
    const context = await browser.newContext({
      viewport: { width, height: 900 },
    });
    const page = await context.newPage();
    page.on("console", (m) => {
      if (m.type() === "error")
        fail(`${engineName} ${width}px console error: ${m.text()}`);
    });
    page.on("pageerror", (e) => fail(`${engineName} page error: ${e}`));
    for (const name of pageNames) {
      await open(page, name);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      );
      if (overflow > 0)
        fail(
          `${engineName} ${width}px ${name}: scrolls sideways by ${overflow}px`,
        );
      await shot(page, `${engineName}-${width}-${name}`, true);
    }
    await context.close();
  }

  // 2. Interactions on a phone-sized screen
  const phone = await browser.newContext({
    viewport: { width: 375, height: 800 },
  });
  const p = await phone.newPage();

  if (step >= 2) {
    await open(p, "index");
    await p.click(".menu-button");
    await p.waitForTimeout(600);
    const isOpen = await p.evaluate(() =>
      document.querySelector("#site-nav").matches(":popover-open"),
    );
    if (!isOpen) fail(`${engineName}: menu button did not open the popover`);
    await shot(p, `${engineName}-375-menu-open`);
    await p.click(".close-button");
    await p.waitForTimeout(400);
    const stillOpen = await p.evaluate(() =>
      document.querySelector("#site-nav").matches(":popover-open"),
    );
    if (stillOpen)
      fail(`${engineName}: close button did not close the popover`);
  }

  if (step >= 3) {
    await open(p, "projects");
    // Tapping a card focuses it (tabindex="0"), and :focus-within flips it
    await p.click(".card .card-front h2");
    await p.waitForTimeout(900);
    const flipped = await p.evaluate(() => {
      const inner = document.querySelector(".card-inner");
      return getComputedStyle(inner).transform;
    });
    if (!/matrix3d\(-1/.test(flipped))
      fail(
        `${engineName}: tapping a card did not flip it (transform ${flipped})`,
      );
    await shot(p, `${engineName}-375-card-flipped`);
  }

  if (step >= 4) {
    await open(p, "projects");
    await p.click(".card .card-front h2");
    await p.waitForTimeout(900);
    await p.click(".card .card-back button");
    await p.waitForTimeout(600);
    const dialogOpen = await p.evaluate(
      () => document.querySelector("dialog")?.matches(":modal") ?? false,
    );
    if (!dialogOpen)
      fail(`${engineName}: Details button did not open the dialog`);
    await shot(p, `${engineName}-375-dialog-open`);
    await p.click("dialog[open] .close-button");
    await p.waitForTimeout(120);
    await shot(p, `${engineName}-375-dialog-closing`);
    await p.waitForTimeout(500);
    const closed = await p.evaluate(
      () => !document.querySelector("dialog").open,
    );
    if (!closed) fail(`${engineName}: Close button did not close the dialog`);
  }

  if (step >= 5) {
    await open(p, "about");
    const summaries = await p.$$(".faq summary");
    await summaries[1].click();
    await p.waitForTimeout(400);
    const openCount = await p.$$eval(".faq details[open]", (d) => d.length);
    if (openCount !== 1)
      fail(`${engineName}: ${openCount} FAQ items open, expected exactly 1`);
    const bar = await p.evaluate(() => {
      const fill = document.querySelector(".skill-bar");
      return getComputedStyle(fill, "::before").transform;
    });
    note(`${engineName}: first skill bar ends at ${bar}`);
    await shot(p, `${engineName}-375-about-faq`, true);
  }

  if (step >= 6) {
    await open(p, "contact");
    const errorsOnLoad = await p.$$eval(
      ".error",
      (els) => els.filter((e) => getComputedStyle(e).display !== "none").length,
    );
    if (errorsOnLoad)
      fail(`${engineName}: ${errorsOnLoad} errors visible on page load`);
    await p.click(".contact-form [type=submit]");
    await p.waitForTimeout(400);
    const errorsAfter = await p.$$eval(
      ".error",
      (els) => els.filter((e) => getComputedStyle(e).display !== "none").length,
    );
    const total = await p.$$eval(".error", (els) => els.length);
    if (errorsAfter !== total)
      fail(
        `${engineName}: ${errorsAfter} of ${total} errors shown after empty submit`,
      );
    await shot(p, `${engineName}-375-form-errors`, true);
    await p.fill("#name", "Amina Bello");
    await p.fill("#email", "amina@example.com");
    await p.click("#message");
    await p.waitForTimeout(200);
    await shot(p, `${engineName}-375-form-partly-valid`, true);
  }

  if (step >= 7) {
    await open(p, "index");
    // Safari only tabs to links with Option+Tab (Alt+Tab) by default
    await p.keyboard.press(engineName === "webkit" ? "Alt+Tab" : "Tab");
    const skip = await p.evaluate(() => {
      const a = document.activeElement;
      const r = a.getBoundingClientRect();
      return { cls: a.className, top: r.top, bottom: r.bottom };
    });
    if (skip.cls !== "skip-link" || skip.bottom < 0)
      fail(
        `${engineName}: first Tab should show the skip link (${JSON.stringify(skip)})`,
      );
    await shot(p, `${engineName}-375-skip-link`);
    const snap = await p.evaluate(async () => {
      const c = document.querySelector(".carousel");
      c.scrollBy({ left: 150, behavior: "instant" });
      await new Promise((r) => setTimeout(r, 800));
      const first = c.querySelectorAll("li")[1];
      return Math.round(
        first.getBoundingClientRect().left - c.getBoundingClientRect().left,
      );
    });
    note(
      `${engineName}: after a small scroll, slide 2 sits ${snap}px from the carousel edge`,
    );
    await p.locator(".carousel").scrollIntoViewIfNeeded();
    await shot(p, `${engineName}-375-carousel`);
  }
  await phone.close();

  // 3. Desktop checks
  const desk = await browser.newContext({
    viewport: { width: 1440, height: 900 },
  });
  const d = await desk.newPage();
  if (step >= 2) {
    await open(d, "index");
    const nav = await d.evaluate(() => {
      const n = document.querySelector("#site-nav");
      const b = document.querySelector(".menu-button");
      return {
        navDisplay: getComputedStyle(n).display,
        buttonDisplay: getComputedStyle(b).display,
        navTop: n.getBoundingClientRect().top,
      };
    });
    if (
      nav.navDisplay === "none" ||
      nav.buttonDisplay !== "none" ||
      nav.navTop > 120
    )
      fail(`${engineName} desktop nav wrong: ${JSON.stringify(nav)}`);
    await d.hover(".site-nav a[href='about.html']");
    await d.waitForTimeout(500);
    await shot(d, `${engineName}-1440-nav-hover`);
  }
  if (step >= 3) {
    await open(d, "projects");
    await d.hover(".card");
    await d.waitForTimeout(900);
    await shot(d, `${engineName}-1440-card-hover`);
  }
  await desk.close();

  // 4. Reduced motion
  const calm = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    reducedMotion: "reduce",
  });
  const r = await calm.newPage();
  if (step >= 3) {
    await open(r, "projects");
    const t = await r.evaluate(
      () =>
        getComputedStyle(document.querySelector(".card-inner"))
          .transitionDuration,
    );
    if (!/^0s/.test(t))
      fail(`${engineName}: flip still animates with reduced motion (${t})`);
  }
  if (step >= 5) {
    await open(r, "about");
    const a = await r.evaluate(
      () =>
        getComputedStyle(document.querySelector(".skill-bar"), "::before")
          .animationName,
    );
    if (a !== "none")
      fail(`${engineName}: skill bars still animate with reduced motion`);
  }
  await calm.close();

  await browser.close();
}

console.log(notes.length ? `Notes:\n- ${notes.join("\n- ")}` : "");
console.log(
  problems.length
    ? `PROBLEMS:\n- ${problems.join("\n- ")}`
    : `Step ${step}: no problems found`,
);
process.exitCode = problems.length ? 1 : 0;
