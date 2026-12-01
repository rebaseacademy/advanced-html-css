# Advanced HTML & CSS: build a portfolio with no JavaScript

**Rebase Code Camp** · October 2026 batch · 5-hour class
_Skills Over Certificates_

---

## Welcome

### What we build today

Together we build one portfolio site with four pages: **Home**, **About**,
**Projects** and **Contact**. By the end of the day it has:

- a menu that slides in on phones
- project cards that flip over in 3D
- pop-up windows with project details
- skill bars that grow, a timeline and a list of questions that open and close
- a contact form that turns red or green by itself
- a row of testimonials you scroll sideways

All of it works with **HTML and CSS only**. There is no JavaScript anywhere.
After class, your project is to make this portfolio your own and put it
online.

### How every step works

Every step follows the same loop:

1. **The idea.** We explain one new thing in plain words, with a tiny example.
2. **Build it.** We add it to the portfolio, one small piece at a time. After
   each piece, **How it works** explains every new line.
3. **Check it works.** We look at it in the browser.

Each step ends with **Common mistakes**, a short **Recap** and **Test
yourself** questions. The answers are at the back.

### How to read the code blocks

Every code block has a label that tells you what to do with it:

- **Type this.** This is the new technique. Type it yourself: typing is how
  your fingers and your brain learn it. Don't copy and paste these.
- **Paste this.** Content (text, more cards like the first one) or CSS you
  already know. Paste it to save time, then read it.
- **Already in your starter.** Code that's already in your files. Read it,
  don't type it.
- **Example only.** A small demo to explain an idea. Don't add it to your
  site.

Each "Type this" and "Paste this" block also says which file it goes in. The
instruction above it says where in the file. Every block is exactly the same
as the reference code, so you can always compare.

### Fallen behind?

That's normal, and it's fine. The reference repository has a tag for each
step: `start`, `step-0`, `step-1` and so on up to `step-7`. A tag is a saved
copy of the whole site at the end of that step.

1. Open the reference repository on GitHub and click **Tags**.
2. Download the ZIP file of the last step you finished.
3. Inside it, open the `finished` folder and copy its files into your
   `portfolio` folder. Then carry on with the next step.

Copying files replaces yours, so commit your own work first.

---

## Before class

### 1. Check your browser

We use features that need **Chrome 135, Firefox 144 or Safari 26.2**, or
newer. Open `browser-check.html` (your instructor shares it). Every line
should show a ✅. If you see a ❌, update your browser. If your computer can't
update it, tell your instructor before class.

### 2. Install your tools

Install [Visual Studio Code](https://code.visualstudio.com/) and
[Node.js](https://nodejs.org/) (choose the LTS version).

### 3. Get the starter

Download the reference repository as a ZIP file (**Code** › **Download ZIP**)
and unzip it. Copy the `starter` folder to where you keep your projects and
rename it `portfolio`.

### 4. Make it your own repository

Open a terminal inside your `portfolio` folder and run:

```bash
git init
npm install
git add .
git commit -m "Start from the starter"
```

`git init` turns the folder into a Git repository. `npm install` installs
**Biome**, the tool that formats your code and checks your CSS. Our GitHub
check (Super-Linter) runs the same Biome, so if your files pass on your
computer, they pass on GitHub.

### 5. Open it in Visual Studio Code

Open the `portfolio` folder in Visual Studio Code (**File** › **Open Folder**). When
Visual Studio Code suggests the **Biome** extension, install it. From now on, every time you
save, Biome tidies your file: it fixes the indentation, the spaces and the
line breaks. If your code suddenly moves around when you save, that's Biome
doing its job.

**Tip:** commit at the end of every step, for example
`git commit -am "Step 1: pseudo-elements"`. If something goes wrong later, you
can always get back to a step that worked.

### Your browser's developer tools

We use the browser's **developer tools** (DevTools) to check our work. Open
them with **F12**, or **Ctrl+Shift+I** (Windows, Linux) or **Cmd+Option+I**
(Mac). Three things you'll use today:

- **Device toolbar** (the phone-and-tablet icon, or **Ctrl+Shift+M** /
  **Cmd+Shift+M**): shows your page at a phone's width.
- **Elements panel:** click any element to see which CSS rules apply to it,
  and which ones are crossed out because another rule won.
- **Rendering panel** (⋮ › More tools › Rendering): lets you pretend your
  computer asks for reduced motion.

### The plan for today

| Step | Time      | Page           | What you build                                    |
| ---- | --------- | -------------- | ------------------------------------------------- |
| 0    | 0:00–0:20 | All            | Design tokens and base styles                     |
| 1    | 0:20–1:00 | Home           | Hero with pseudo-element decorations              |
| 2    | 1:00–1:30 | All            | Phone menu (popover) and transitions              |
| —    | 1:30–1:45 | Break          |                                                   |
| 3    | 1:45–2:40 | Projects       | Transforms, 3D flip cards, container queries      |
| 4    | 2:40–3:10 | Projects       | Pop-up windows (`<dialog>`) that animate          |
| 5    | 3:10–3:45 | About          | Keyframe animations, timeline, FAQ                |
| —    | 3:45–4:00 | Break          |                                                   |
| 6    | 4:00–4:35 | Contact        | A form that styles itself                         |
| 7    | 4:35–5:00 | Home, wrap-up  | Testimonials carousel, focus styles, final checks |

---

## Step 0 · Setup: design tokens and base styles

**Time:** 0:00–0:20 · **Pages:** all four

**Goal:** your starter already has four pages that share one header, one
footer and one CSS file. In this step you write the "design tokens" that
control every colour, font and size, and the base styles for the whole site.

### The idea

**One folder, four pages, one style sheet.** Every page links to the same
`css/style.css`. Change one line of CSS and all four pages change. Here's your
starter:

```text
portfolio/
├── index.html      ← Home
├── about.html
├── projects.html
├── contact.html
├── css/
│   └── style.css   ← one stylesheet for every page
├── images/
└── …               ← set-up files: README.md, package.json, biome.json,
                      .github/ and .vscode/
```

**Custom properties** (also called CSS variables) give a name to a value. You
write the value once, in `:root`, and use it anywhere with `var()`. `:root`
means "the whole page": anything you put there is available everywhere.

**Example only:**

```css
:root {
  --color-accent: #1f7a4c;
}

.button {
  background-color: var(--color-accent);
}
```

A custom property's name always starts with two dashes. Why bother? After
class, your project asks you to give the site your own colours. With custom
properties that's about ten lines in one place, not a hunt through a
1,000-line file. We call these named values **design tokens**: the small
building blocks of a design.

**`clamp()`** picks a size between a minimum and a maximum:
`clamp(smallest, preferred, largest)`. The preferred size usually uses `vw`.
1vw is 1% of the screen's width, so the size grows with the screen.

**Example only:**

```css
h1 {
  /* 2.5rem on phones, 5rem on big screens, smooth in between */
  font-size: clamp(2.5rem, 1.6rem + 4.5vw, 5rem);
}
```

On a 320px phone, `1.6rem + 4.5vw` works out smaller than 2.5rem, so the
heading stays at 2.5rem. On a 1440px laptop it works out bigger than 5rem, so
it stops at 5rem. In between, it grows smoothly. No media queries needed.

`clamp()` has two little sisters. **`min()`** picks the smaller of two
values, and **`max()`** the bigger. `width: min(72rem, 100% - 2rem)` means
"72rem wide, unless the screen is too narrow: then the full width minus
2rem".

**Nesting** lets you write a rule inside another rule. Inside `.site-header`,
writing `.logo { }` means `.site-header .logo`: a `.logo` inside the header.
Use `&` to stick something onto the parent itself, like `&:hover` (the header
when you hover it) or `&::after`.

**Example only:**

```css
.site-header {
  padding: 1rem;

  .logo {
    font-weight: 800; /* means .site-header .logo */
  }

  &:hover {
    background-color: white; /* means .site-header:hover */
  }
}
```

Nesting keeps everything about one component together, so it's easier to
find.

**Two CSS rules to remember all day.** When two rules set the same property
on the same element, the browser picks one:

1. **The more specific selector wins.** An ID beats a class, and a class
   beats an element name. `.card .button` (two classes) beats `.button` (one
   class).
2. **If they're equally specific, the later one in the file wins.** That's
   the **cascade**.

We'll use both of these on purpose in steps 2 and 4.

### Build it

**1. Look around your starter.** Open your `portfolio` folder in Visual Studio Code. The
four pages are already there, and each one links to `css/style.css`. The
style sheet is empty except for a comment at the top. Open `index.html`.

<!-- snippet read start starter/index.html -->
```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Larissa Mbarga | Frontend developer</title>
    <meta
      name="description"
      content="Larissa Mbarga is a junior frontend developer in Yaoundé, Cameroon."
    >
    <link rel="icon" href="images/favicon.svg" type="image/svg+xml">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link
      href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..800&family=DM+Sans:ital,opsz,wght@0,9..40,400..700;1,9..40,400..700&display=swap"
      rel="stylesheet"
    >
    <link rel="stylesheet" href="css/style.css">
  </head>
  <body>
    <header class="site-header">
      <a class="logo" href="index.html">Larissa<span>.</span></a>
      <nav class="site-nav" aria-label="Main">
        <ul>
          <li><a href="index.html" aria-current="page">Home</a></li>
          <li><a href="about.html">About</a></li>
          <li><a href="projects.html">Projects</a></li>
          <li><a href="contact.html">Contact</a></li>
        </ul>
      </nav>
    </header>

    <main id="main">
      <section class="page-intro">
        <h1>Larissa Mbarga</h1>
        <p>Junior frontend developer in Yaoundé, Cameroon.</p>
      </section>
    </main>

    <footer class="site-footer">
      <p>© 2026 Larissa Mbarga. Built with HTML and CSS only.</p>
      <ul class="social-links">
        <li><a href="https://github.com/">GitHub</a></li>
        <li><a href="https://www.linkedin.com/">LinkedIn</a></li>
        <li><a href="mailto:hello@example.com">Email</a></li>
      </ul>
    </footer>
  </body>
</html>
```

**How it works**

- `<meta name="viewport" …>` tells phones to use their real width instead of
  pretending to be a desktop. Without it, media queries don't work on phones.
- The three `<link>` lines that mention `fonts.googleapis.com` load our two
  fonts from Google Fonts. `preconnect` starts the connection early, so the
  fonts arrive faster.
- `<link rel="stylesheet" href="css/style.css">` connects the page to our CSS
  file. The path has no slash at the start, so it works when you open the
  file directly and on GitHub Pages.
- `aria-current="page"` on the Home link tells screen readers which page
  you're on. Our CSS uses it too, in step 1. Each page puts it on its own
  link.
- `id="main"` on `<main>` is a target we jump to in step 7.

The other three pages are the same, except for the `<title>`, the description,
the `aria-current` link and the text in the page intro.

**2. In `css/style.css`, below the comment, type the design tokens.**

<!-- snippet type step-0 finished/css/style.css -->
```css
/* ==================================================
   Step 0: Setup
   ================================================== */

/* Design tokens: change these to re-theme the whole site */
:root {
  /* Colours */
  --color-paper: #fbf5ea;
  --color-surface: #fffdf8;
  --color-line: #e9dfcc;
  --color-ink: #1f1b16;
  --color-muted: #5c5346;
  --color-accent: #1f7a4c;
  --color-on-accent: #fffdf8;
  --color-highlight: #ffc93c;
  --color-error: #b3261e;

  /* Fonts */
  --font-heading: "Bricolage Grotesque", "Arial Black", sans-serif;
  --font-body: "DM Sans", "Segoe UI", system-ui, sans-serif;

  /* Font sizes: clamp(smallest, preferred, largest) */
  --text-small: 0.875rem;
  --text-body: clamp(1rem, 0.95rem + 0.25vw, 1.125rem);
  --text-h3: clamp(1.25rem, 1.1rem + 0.6vw, 1.5rem);
  --text-h2: clamp(1.75rem, 1.35rem + 1.8vw, 2.75rem);
  --text-h1: clamp(2.5rem, 1.6rem + 4.5vw, 5rem);

  /* Spacing */
  --space-xs: 0.5rem;
  --space-s: 1rem;
  --space-m: 1.5rem;
  --space-l: clamp(2rem, 1.5rem + 2vw, 3rem);
  --space-xl: clamp(3rem, 2rem + 5vw, 6rem);

  /* Shapes */
  --radius: 1rem;
  --border: 2px solid var(--color-ink);
  --shadow: 6px 6px 0 var(--color-ink);
}
```

**How it works**

- Every line inside `:root { }` creates one custom property. Nothing changes
  on screen yet: we've only given names to values.
- **Colours:** `paper` is the page background, `surface` the background of
  boxes, `line` a faint line colour, `ink` the text, `muted` softer text,
  `accent` our green, `on-accent` the text colour on top of green,
  `highlight` our yellow, and `error` the red for form errors.
- **Fonts:** each font has backups after the comma. If Bricolage Grotesque
  can't load (no internet in class?), the browser uses Arial Black, then any
  sans-serif font.
- **Font sizes:** `--text-small` never changes. The others use `clamp()`, so
  they grow with the screen. Headings grow a lot, body text only a little.
- **Spacing:** five steps from extra small (`xs`) to extra large (`xl`). The
  two big ones also use `clamp()`, so they breathe on large screens.
- **Shapes:** a token can hold a whole value, like `2px solid` plus a colour.
  `--border` and `--shadow` use `var(--color-ink)`, so if you change the ink
  colour, the borders and shadows follow.

**3. Below the tokens, paste the base styles.** You know almost all of this
already. Notice how every value comes from a token.

<!-- snippet paste step-0 finished/css/style.css -->
```css
/* Base styles */
*,
*::before,
*::after {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: var(--font-body);
  font-size: var(--text-body);
  line-height: 1.6;
  color: var(--color-ink);
  background-color: var(--color-paper);
  background-image: radial-gradient(var(--color-line) 1.5px, transparent 1.5px);
  background-size: 24px 24px;
}

h1,
h2,
h3 {
  margin: 0 0 var(--space-s);
  font-family: var(--font-heading);
  line-height: 1.1;
  letter-spacing: -0.02em;
}

h1 {
  font-size: var(--text-h1);
  font-weight: 800;
}

h2 {
  font-size: var(--text-h2);
}

h3 {
  font-size: var(--text-h3);
}

p {
  margin: 0 0 var(--space-s);
}

img {
  display: block;
  max-width: 100%;
  height: auto;
}

a {
  color: var(--color-accent);
}

/* Page width: 72rem at most, with a 1rem gap on each side on phones */
.site-header,
main,
.site-footer {
  width: min(72rem, 100% - 2rem);
  margin-right: auto;
  margin-left: auto;
}

main {
  padding: var(--space-xl) 0;
}
```

**How it works**

- `box-sizing: border-box` on everything means a box's `width` includes its
  padding and border. Sizes then behave the way you expect.
- On `body`, `background-image: radial-gradient(…)` with
  `background-size: 24px 24px` draws a tiny dot every 24px: the dotted
  "paper" behind the whole site.
- `img { display: block; max-width: 100%; height: auto; }` stops images from
  ever being wider than their box, and keeps their shape.
- The page width rule uses `min()`. On a laptop, the header, `main` and the
  footer are 72rem wide and centred by `margin-left: auto` and
  `margin-right: auto`. On a phone, they're the screen width minus 1rem on
  each side.

**4. Below that, type the header.** This is your first nesting.

<!-- snippet type step-0 finished/css/style.css -->
```css
/* Header, written with nesting */
.site-header {
  position: sticky;
  top: var(--space-s);
  z-index: 10;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-xs) var(--space-m);
  margin-top: var(--space-s);
  padding: var(--space-xs) var(--space-m);
  border: var(--border);
  border-radius: var(--radius);
  background-color: var(--color-surface);
  box-shadow: var(--shadow);

  .logo {
    font-family: var(--font-heading);
    font-size: 1.5rem;
    font-weight: 800;
    color: var(--color-ink);
    text-decoration: none;

    span {
      color: var(--color-accent);
    }
  }
}

.site-nav {
  ul {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-xs) var(--space-m);
    margin: 0;
    padding: 0;
    list-style: none;
  }

  a {
    font-weight: 600;
    color: var(--color-ink);
    text-decoration: none;
  }
}
```

**How it works**

- `position: sticky` with `top: var(--space-s)` keeps the header in view when
  you scroll: it sticks 1rem from the top of the screen.
- `z-index: 10` keeps the header above the rest of the page while it sticks.
- `display: flex` with `justify-content: space-between` puts the logo on the
  left and the nav on the right. `flex-wrap: wrap` lets the nav drop onto a
  new line if there isn't room.
- Inside `.site-header`, the nested `.logo` rule means `.site-header .logo`,
  and the `span` inside it means `.site-header .logo span`: the green dot
  after "Larissa".
- `.site-nav` uses nesting too: `ul` and `a` style the list and the links
  inside the nav only. `list-style: none` removes the bullets.

**5. At the end of the file, paste the page intro and the footer.**

<!-- snippet paste step-0 finished/css/style.css -->
```css
.page-intro {
  max-width: 44rem;

  p {
    font-size: 1.25rem;
    color: var(--color-muted);
  }
}

/* Footer */
.site-footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-s);
  padding: var(--space-m) 0 var(--space-l);
  border-top: var(--border);
  font-size: var(--text-small);

  p {
    margin: 0;
  }

  .social-links {
    display: flex;
    gap: var(--space-m);
    margin: 0;
    padding: 0;
    list-style: none;
  }

  a {
    font-weight: 600;
    color: var(--color-ink);
  }
}
```

**How it works**

- `.page-intro` limits the intro text to 44rem, because long lines are tiring
  to read. Its paragraph is bigger and softer (`--color-muted`).
- The footer is a flexbox like the header, with a line on top
  (`border-top`).

### Check it works

- Open `index.html` in your browser (double-click it, or drag it into a
  browser window). Click through all four pages. The header sticks to the top
  when you scroll.
- Make the window narrower and wider. The big heading grows and shrinks
  smoothly. That's `clamp()`.
- In `:root`, change `--color-accent` to `#c2362b` and save. Reload: every
  green thing turns red. Change it back. That's what design tokens are for.
- In the device toolbar, choose a phone. The nav links squash onto two lines.
  We fix that in step 2.

### Common mistakes

- `var(color-accent)` without the two dashes. It must be
  `var(--color-accent)`.
- Writing the tokens outside `:root { … }`. A custom property only works
  inside a rule, between the curly brackets.
- `min(72rem, 100%-2rem)` without spaces. Inside `min()`, `clamp()` and
  `calc()`, put spaces around `+` and `-`.
- Forgetting a closing `}`. Everything after it stops working. Biome's
  formatting looks strange when this happens: that's your clue.

### Recap

- One style sheet styles all four pages.
- Custom properties (design tokens) live in `:root` and are used with
  `var()`.
- `clamp()`, `min()` and `max()` make sizes fluid without media queries.
- Nesting keeps a component's rules together. `&` means "this same element".

### Test yourself

1. You want every green thing on the site to become orange. What do you
   change, and why does it work everywhere?
2. What size is `clamp(1rem, 0.95rem + 0.25vw, 1.125rem)` on a very wide
   screen?
3. Rewrite `.site-footer p { margin: 0; }` using nesting.

**Catch up:** tag `step-0`.

---

## Step 1 · Pseudo-elements

**Time:** 0:20–1:00 · **Page:** Home

**Goal:** a Home page hero with a photo, a coloured shape behind it, an "Open
to work" badge, an underline under the nav links and a big first letter. All
the decorations come from CSS, with no extra HTML.

### The idea

Every element has two invisible extra boxes you can switch on with CSS:
**`::before`** (inside the element, before its content) and **`::after`**
(inside, after its content). They're called **pseudo-elements**: "pseudo"
because they aren't in your HTML. CSS creates them.

A pseudo-element only appears when you give it **`content`**. The content can
be text, or empty (`""`) when you want a shape.

**Example only:**

```css
.price::before {
  content: "$"; /* text: "10" becomes "$10" */
}

.dot::before {
  content: ""; /* empty: we want a shape */
  display: inline-block;
  width: 0.5rem;
  height: 0.5rem;
  border-radius: 50%;
  background-color: green;
}
```

**Placing a shape.** For a shape behind or around something, we give the
pseudo-element `position: absolute`, and the element itself
`position: relative`. `relative` on the parent says "measure from my edges",
so `top`, `left` and friends place the shape inside it. **`inset`** is a
shortcut for `top`, `right`, `bottom` and `left`, in that order, like
`margin`.

**Pseudo-element or real element?** Ask yourself: _is it decoration, or is it
information?_

- Decoration (a dot, a line, a shape, an arrow) → pseudo-element.
- Information someone needs to read or click → a real HTML element.

The words "Open to work" are information, so they're a real `<p>`. The green
dot next to them is decoration, so it's a `::before`. Screen readers may skip
CSS content, so never put important words in `content`.

Two more pseudo-elements style **part** of an element:

- **`::first-letter`** styles the first letter of a paragraph, to make a big
  "drop cap" like in a magazine.
- **`::selection`** styles the text you select with the mouse.

**One colon or two?** Pseudo-elements use **two** colons (`::before`). Things
like `:hover` use **one**: they're pseudo-**classes**. A pseudo-class
describes a state ("when hovered"), a pseudo-element is a new box.

### Build it

**1. In `index.html`, replace the whole `<section class="page-intro">` with
the hero and a short intro.**

<!-- snippet paste step-1 finished/index.html -->
```html
      <section class="hero">
        <div class="hero-text">
          <p class="eyebrow">Hello, I'm Larissa</p>
          <h1>
            I build <mark>friendly</mark> websites that work on every screen.
          </h1>
          <p class="hero-intro">
            Junior frontend developer in Yaoundé, Cameroon. I write clean,
            accessible HTML and CSS, and I learn something new every day.
          </p>
          <div class="hero-actions">
            <a class="button" href="projects.html">See my work</a>
            <a class="button button-ghost" href="contact.html">Contact me</a>
          </div>
        </div>
        <div class="hero-photo">
          <img
            src="images/portrait.svg"
            alt="Portrait of Larissa Mbarga"
            width="400"
            height="480"
          >
          <p class="badge">Open to work</p>
        </div>
      </section>

      <section class="intro">
        <h2>A little about me</h2>
        <p class="drop-cap">
          Before October 2026 I had never written a line of code. Then I joined
          a coding bootcamp, learned how computers and the command line work,
          and built my first web pages. Today I turn designs into websites that
          load fast, read well on a cheap phone and work with a keyboard.
        </p>
        <a class="text-link" href="about.html">More about me</a>
      </section>
```

**How it works**

- The hero has two columns: `.hero-text` (the words and buttons) and
  `.hero-photo` (the photo and badge).
- `<mark>` highlights a word. Browsers paint it yellow by default. We'll style
  it.
- The `<img>` sits inside a wrapper `<div class="hero-photo">`. That wrapper
  is important: it will hold our blob.
- `width="400" height="480"` tells the browser the image's shape before it
  loads, so the page doesn't jump.
- The paragraph with `class="drop-cap"` will get the big first letter.

**2. At the end of `style.css`, paste the hero layout and the buttons.** This
is grid and flexbox you know.

<!-- snippet paste step-1 finished/css/style.css -->
```css
/* Home: hero */
.hero {
  display: grid;
  gap: var(--space-xl);
  align-items: center;
}

@media (min-width: 48rem) {
  .hero {
    grid-template-columns: 1.3fr 1fr;
  }
}

.eyebrow {
  font-weight: 700;
  color: var(--color-accent);
}

.hero mark {
  padding: 0 0.1em;
  border-radius: 0.2em;
  background-color: var(--color-highlight);
  color: inherit;
}

.hero-intro {
  max-width: 34rem;
  font-size: 1.25rem;
  color: var(--color-muted);
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-s);
  margin-top: var(--space-l);
}

.intro {
  max-width: 44rem;
  padding-top: var(--space-xl);
}

/* Buttons */
.button {
  display: inline-block;
  padding: 0.75rem 1.5rem;
  border: var(--border);
  border-radius: 999px;
  background-color: var(--color-accent);
  color: var(--color-on-accent);
  font-weight: 700;
  text-decoration: none;
  box-shadow: 4px 4px 0 var(--color-ink);
}

.button-ghost {
  background-color: var(--color-surface);
  color: var(--color-ink);
}
```

**How it works**

- `.hero` is a grid. On screens 48rem (768px) and wider, it gets two columns:
  `1.3fr 1fr` makes the text column a bit wider than the photo column.
- `.hero mark` replaces the default yellow with our highlight token and
  rounds its corners. `color: inherit` keeps the heading's text colour.
- `.button` makes a pill-shaped link. `.button-ghost` is a second, lighter
  style for the less important button.

**3. Type the underline under the nav links.** For now it just appears and
disappears. In step 2 we make it grow smoothly.

<!-- snippet type step-1 finished/css/style.css -->
```css
/* ==================================================
   Step 1: Pseudo-elements
   ================================================== */

/* Underline under the nav links */
.site-nav a {
  position: relative;

  &::after {
    content: "";
    position: absolute;
    bottom: -0.25rem;
    left: 0;
    width: 100%;
    height: 3px;
    border-radius: 3px;
    background-color: var(--color-accent);
    opacity: 0;
  }

  &:hover::after,
  &[aria-current="page"]::after {
    opacity: 1;
  }
}
```

**How it works**

- `position: relative` on the link makes it the box the underline is placed
  in.
- `&::after` means `.site-nav a::after`: an extra box at the end of each
  link.
- `content: ""` switches it on. It's empty because we want a shape, not text.
- `position: absolute` with `bottom: -0.25rem`, `left: 0` and `width: 100%`
  places a 3px-tall line just under the link, as wide as the link.
- `opacity: 0` hides it. On `&:hover` (when you hover the link) and on
  `&[aria-current="page"]` (the link to the page you're on), `opacity: 1`
  shows it. That's why we added `aria-current` to the HTML.

**4. Type the blob behind the photo.**

<!-- snippet type step-1 finished/css/style.css -->
```css
/* Blob behind the photo. An <img> can't have ::before, so we use its wrapper */
.hero-photo {
  position: relative;
  width: 80%;
  max-width: 24rem;
  margin: 0 auto;

  &::before {
    content: "";
    position: absolute;
    inset: -2rem -2rem 3rem 3rem;
    border-radius: 42% 58% 63% 37% / 41% 44% 56% 59%;
    background-color: var(--color-highlight);
  }

  img {
    position: relative;
    border: var(--border);
    border-radius: var(--radius);
    box-shadow: var(--shadow);
  }
}
```

**How it works**

- `.hero-photo` has `position: relative`, so the blob is placed inside it.
  `width: 80%` and `max-width: 24rem` keep the photo a sensible size, and
  `margin: 0 auto` centres it.
- `&::before` is the blob. `inset: -2rem -2rem 3rem 3rem` places its edges:
  2rem above and to the right of the photo, 3rem in from the bottom and the
  left. So it peeks out at the top right.
- `border-radius` with a `/` gives each corner a different curve. That makes
  the round, uneven blob shape. Try changing the numbers.
- The `img` also gets `position: relative`. When two positioned elements
  overlap, the one that comes later in the HTML is painted on top.
  `::before` comes first, the image comes after, so the photo sits on top of
  the blob.

**5. Type the badge and its dot.**

<!-- snippet type step-1 finished/css/style.css -->
```css
/* "Open to work" badge with a green dot */
.badge {
  position: absolute;
  bottom: 1.5rem;
  left: -1rem;
  margin: 0;
  padding: 0.4rem 1rem;
  border: var(--border);
  border-radius: 999px;
  background-color: var(--color-surface);
  font-weight: 700;
  box-shadow: 4px 4px 0 var(--color-ink);

  &::before {
    content: "";
    display: inline-block;
    width: 0.65rem;
    height: 0.65rem;
    margin-right: 0.5rem;
    border-radius: 50%;
    background-color: var(--color-accent);
  }
}
```

**How it works**

- `.badge` is positioned absolutely inside `.hero-photo`, near the bottom
  left, and hangs over the photo's edge (`left: -1rem`).
- `&::before` is the green dot: an empty `inline-block` box, 0.65rem square,
  made round by `border-radius: 50%`. `margin-right` leaves space before the
  text.

**6. Type an arrow made of text.**

<!-- snippet type step-1 finished/css/style.css -->
```css
/* An arrow added with text content */
.text-link {
  font-weight: 700;

  &::after {
    content: " →";
  }
}
```

**How it works**

- This time `content` holds text: a space and an arrow. It appears at the end
  of every `.text-link`, so you never have to type the arrow in your HTML.

**7. Type the drop cap and the selection colours.**

<!-- snippet type step-1 finished/css/style.css -->
```css
/* Big first letter */
.drop-cap::first-letter {
  float: left;
  margin: 0.1em 0.12em 0 0;
  font-family: var(--font-heading);
  font-size: 3.6em;
  font-weight: 800;
  line-height: 0.8;
  color: var(--color-accent);
}
```

**How it works**

- `::first-letter` selects only the first letter of the paragraph.
- `float: left` lets the next lines of text wrap around the big letter.
- `font-size: 3.6em` makes it 3.6 times the paragraph's text size.
  `line-height: 0.8` stops it from pushing the lines apart.

<!-- snippet type step-1 finished/css/style.css -->
```css
/* Colours of selected text */
::selection {
  background-color: var(--color-highlight);
  color: var(--color-ink);
}
```

**How it works**

- `::selection` on its own (with no element before it) applies to the whole
  page. Only a few properties work on it, mainly `color` and
  `background-color`.

### Check it works

- A green line sits under "Home". Hover the other links: their line appears.
- A yellow blob peeks out from behind the photo.
- The badge has a green dot. The "More about me" link ends with an arrow.
- The paragraph under "A little about me" starts with a big green letter.
- Select some text with your mouse: it turns yellow.
- In DevTools' Elements panel, open the badge's `<p>`: you'll see `::before`
  listed inside it. That's the dot.

### Common mistakes

- **Forgetting `content: ""`.** Without `content`, a pseudo-element doesn't
  exist, so nothing shows. This is the number one mistake.
- **Putting `::before` on the `<img>`.** Images can't have pseudo-elements,
  because an image can't contain other boxes. That's why the blob is on the
  wrapper `<div class="hero-photo">`.
- **Forgetting `position: relative` on the parent.** The absolute shape then
  places itself against the whole page and flies off into a corner.
- **One colon instead of two** (`:before`). Old browsers accepted it, but use
  two colons for pseudo-elements.

### Recap

- `::before` and `::after` add decoration without extra HTML. They need
  `content`.
- Absolute pseudo-elements are placed inside the nearest parent with
  `position: relative`.
- Decoration → pseudo-element. Information → real HTML.
- `::first-letter` and `::selection` style part of an element.

### Test yourself

1. Why is the blob on `.hero-photo` and not on the `<img>`?
2. Your `::after` doesn't show at all. What's the first thing you check?
3. A small "New!" label tells visitors that a project is recent. Should it be
   a pseudo-element? Why?

**Catch up:** tag `step-1`.

---

## Step 2 · A phone menu with popover, and transitions

**Time:** 1:00–1:30 · **Pages:** all four

**Goal:** on phones, a hamburger button opens the menu as a panel that slides
over the page. On bigger screens, the same nav shows as a normal row of links.
Plus smooth movement with transitions.

### The idea

**Popover.** Give an element the `popover` attribute and the browser hides
it. When something opens it, it floats above everything else, in the **top
layer**: a special layer above the whole page. It closes when you press Esc or
click outside it. You get all of that for free, with no JavaScript.

**Invoker commands.** A `<button>` can open and close a popover with two
attributes:

- `commandfor="…"` says which element to control: you give it that element's
  `id`.
- `command="…"` says what to do: `toggle-popover` (open if closed, close if
  open), `show-popover` or `hide-popover`.

**Example only:**

```html
<button type="button" commandfor="tip" command="toggle-popover">Help</button>
<div id="tip" popover>Click outside me to close me.</div>
```

**The trap: popover's own styles.** The browser gives every popover default
styles. It's `display: none` until it's opened. When open, it's
`position: fixed`, placed in the middle of the screen with `inset: 0` and
`margin: auto`, with a border, some padding and a white background. That's
great for a phone menu. But on a laptop we want our nav to be a normal row of
links in the header. So, in a media query for bigger screens, we undo every
one of those defaults, one line each, and hide the hamburger button.

**The hamburger icon** is three lines. One empty `<span>` draws the middle
line, and its `::before` and `::after` draw the top and bottom lines. Step 1's
skills again.

**`::backdrop`** is a pseudo-element that open popovers (and, in step 4,
dialogs) get behind them, covering the page. We colour it with
`color-mix(in srgb, var(--color-ink) 40%, transparent)`: 40% of our ink
colour mixed with see-through. Because it uses our token, it changes with the
theme.

**Transitions** make a change happen gradually instead of instantly.

**Example only:**

```css
.box {
  background-color: white;
  transition: background-color 0.3s ease-out;
  /*          what to animate   how long  speed curve */
}

.box:hover {
  background-color: yellow;
}
```

You put the `transition` on the normal state, not the hover state, so it
works in both directions: in and out.

The **timing function** is the speed curve. `linear` is a robot: the same
speed all the way. `ease-in` starts slowly, `ease-out` ends slowly,
`ease-in-out` does both. `cubic-bezier(…)` is a custom curve. We store ours
in a token, `--ease-out`: it starts fast and settles gently, which feels
natural, like a real object slowing down.

**What can animate?** Anything with an "in-between": numbers, lengths,
colours, `opacity`, `transform`. What can't? Things that are either on or
off, like `display` and `font-family`. There's no halfway between `block` and
`none`. (Step 4 shows how to cheat.)

**Animate `transform` and `opacity`, not `width`, `height` or `top`.** When
`width` changes, the browser must work out the layout of the whole page again,
60 times a second. On a cheap phone, that stutters. `transform` and `opacity`
only move or fade a picture the browser has already drawn, which is cheap and
smooth. So the underline doesn't grow its `width`. It uses
`transform: scaleX(0)` (squashed flat to nothing) and `scaleX(1)` (full
size), with `transform-origin: left` so it grows from the left. We study
transforms properly in step 3.

### Build it

**1. In all four pages, replace the `<header>` with this one.** Paste it, then
in each page move `aria-current="page"` to that page's own link, as in step 0.

<!-- snippet paste step-2 finished/index.html -->
```html
    <header class="site-header">
      <a class="logo" href="index.html">Larissa<span>.</span></a>
      <button
        class="menu-button"
        type="button"
        commandfor="site-nav"
        command="toggle-popover"
        aria-label="Menu"
      >
        <span class="menu-icon"></span>
      </button>
      <nav class="site-nav" id="site-nav" popover aria-label="Main">
        <button
          class="close-button"
          type="button"
          commandfor="site-nav"
          command="hide-popover"
        >
          Close
        </button>
        <ul>
          <li><a href="index.html" aria-current="page">Home</a></li>
          <li><a href="about.html">About</a></li>
          <li><a href="projects.html">Projects</a></li>
          <li><a href="contact.html">Contact</a></li>
        </ul>
      </nav>
    </header>
```

**How it works**

- The hamburger `<button>` has `commandfor="site-nav"`, matching the nav's
  `id="site-nav"`, and `command="toggle-popover"`. Click it and the nav opens.
  Click again and it closes.
- `aria-label="Menu"` gives the button a name for screen readers, because it
  has no visible text, only the icon.
- The `<nav>` now has `popover`, so it's hidden until the button opens it.
- The Close button sits inside the nav, so it appears inside the open menu.
  It uses `command="hide-popover"`.
- `type="button"` says these buttons don't submit anything.

**2. In `style.css`, add a motion token** at the end of `:root`, after the
`--shadow` line.

<!-- snippet type step-2 finished/css/style.css -->
```css
  /* Motion: starts fast, ends slowly */
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
```

**How it works**

- `cubic-bezier()` takes four numbers that shape the speed curve. You don't
  need to understand the numbers: this curve starts fast and ends slowly.
  Sites like [easings.net](https://easings.net/) show curves you can copy.

**3. Replace the nav underline rule from step 1** with this version. It swaps
`opacity` for `transform`, and adds a transition.

<!-- snippet type step-2 finished/css/style.css -->
```css
/* Underline under the nav links */
.site-nav a {
  position: relative;

  &::after {
    content: "";
    position: absolute;
    bottom: -0.25rem;
    left: 0;
    width: 100%;
    height: 3px;
    border-radius: 3px;
    background-color: var(--color-accent);
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 0.3s var(--ease-out);
  }

  &:hover::after,
  &[aria-current="page"]::after {
    transform: scaleX(1);
  }
}
```

**How it works**

- `transform: scaleX(0)` squashes the line to zero width. It's still there,
  just flat.
- `transform-origin: left` pins the line at its left end, so it grows from the
  left.
- `transition: transform 0.3s var(--ease-out)` says: when `transform`
  changes, take 0.3 seconds, using our curve.
- On hover, `transform: scaleX(1)` brings it back to full size, and the
  transition animates the change.

**4. At the end of the file, type the hamburger button.**

<!-- snippet type step-2 finished/css/style.css -->
```css
/* ==================================================
   Step 2: Popover menu and transitions
   ================================================== */

/* Hamburger: one span for the middle line, ::before and ::after for the others */
.menu-button {
  padding: 0.85rem 0.6rem;
  border: var(--border);
  border-radius: 0.5rem;
  background-color: var(--color-surface);
  cursor: pointer;
}

.menu-icon,
.menu-icon::before,
.menu-icon::after {
  display: block;
  width: 1.5rem;
  height: 3px;
  border-radius: 3px;
  background-color: var(--color-ink);
}

.menu-icon {
  position: relative;

  &::before,
  &::after {
    content: "";
    position: absolute;
    left: 0;
  }

  &::before {
    top: -0.5rem;
  }

  &::after {
    top: 0.5rem;
  }
}
```

**How it works**

- The first rule styles three things at once: the span and its two
  pseudo-elements. Each one is a 1.5rem by 3px rounded bar.
- `.menu-icon` gets `position: relative`. Its `::before` and `::after` are
  absolute, moved 0.5rem up (`top: -0.5rem`) and 0.5rem down
  (`top: 0.5rem`). Three bars: a hamburger.

**5. Type the open menu panel and its Close button.**

<!-- snippet type step-2 finished/css/style.css -->
```css
/* On phones, the open menu is a panel on the right */
.site-nav {
  inset: 0 0 0 auto;
  width: min(20rem, 85vw);
  height: 100%;
  margin: 0;
  padding: var(--space-m);
  border: 0;
  border-left: var(--border);
  background-color: var(--color-surface);
  color: var(--color-ink);

  ul {
    flex-direction: column;
    gap: var(--space-m);
    font-size: 1.5rem;
  }

  &::backdrop {
    background-color: color-mix(in srgb, var(--color-ink) 40%, transparent);
  }
}

.close-button {
  display: block;
  margin: 0 0 var(--space-l) auto;
  padding: 0.4rem 1rem;
  border: var(--border);
  border-radius: 999px;
  background-color: var(--color-surface);
  color: var(--color-ink);
  font: inherit;
  font-weight: 700;
  cursor: pointer;
}
```

**How it works**

- These rules only show when the popover is open, because a closed popover is
  `display: none`.
- `inset: 0 0 0 auto` pins the panel to the top, right and bottom, and lets
  the left side be wherever the width ends. With `height: 100%`, it's a tall
  panel on the right.
- `width: min(20rem, 85vw)`: 20rem wide, but never more than 85% of the
  screen, so you can still see a bit of the page.
- `margin: 0`, `border: 0` and our own padding and background replace the
  browser's popover defaults.
- Nested `ul` turns the links into a column with bigger text.
- `&::backdrop` darkens the page behind the open menu.
- The Close button has `display: block` and `margin: … auto` (auto on the
  left), which pushes it to the right.

**6. Type the desktop reset.** Read each line: each one undoes one popover
default.

<!-- snippet type step-2 finished/css/style.css -->
```css
/* On bigger screens, undo the popover styles: it's a normal nav again */
@media (min-width: 48rem) {
  .menu-button,
  .close-button {
    display: none;
  }

  .site-nav {
    display: block;
    position: static;
    inset: auto;
    width: auto;
    height: auto;
    margin: 0;
    padding: 0;
    border: 0;
    background: none;
    overflow: visible;

    ul {
      flex-direction: row;
      font-size: inherit;
    }
  }
}
```

**How it works**

- Inside the media query, these rules only apply on screens 48rem or wider.
- `.menu-button` and `.close-button` disappear: on a laptop you don't need
  them.
- `display: block` makes the nav visible even though the popover is "closed".
  Our CSS beats the browser's default styles.
- `position: static`, `inset: auto`, `width: auto`, `height: auto`,
  `margin: 0`, `padding: 0`, `border: 0`, `background: none` and
  `overflow: visible` undo every popover default, so the nav sits in the
  header like normal content.
- The nested `ul` goes back to a row with normal-size text.
- This works because of the cascade: these rules come later in the file than
  the phone styles, and they're just as specific, so they win.

**7. Type the button transitions.**

<!-- snippet type step-2 finished/css/style.css -->
```css
/* Buttons move and change colour smoothly */
.button {
  transition:
    transform 0.2s var(--ease-out),
    background-color 0.2s;

  &:hover {
    transform: translateY(-3px);
  }
}

.button-ghost:hover {
  background-color: var(--color-highlight);
}
```

**How it works**

- `transition` can list several properties, separated by commas: here
  `transform` and `background-color`, each with its own duration.
- On hover, `translateY(-3px)` lifts the button 3px. The ghost button also
  turns yellow, and the colour fades in because `background-color` is in the
  transition list.

### Check it works

- In the device toolbar, choose a phone. Click the hamburger: the menu panel
  appears on the right and the page goes darker.
- Close it three ways: the Close button, the Esc key, a click on the dark
  area.
- Make the window wide: the hamburger disappears and the links sit in the
  header.
- Hover a nav link: the underline grows from the left. Hover a button: it
  lifts.

### Common mistakes

- **The button does nothing.** Check that `commandfor="site-nav"` matches
  `id="site-nav"` exactly. Also check your browser version: very old browsers
  ignore `commandfor`.
- **The nav is missing or stuck in a corner on a laptop.** One of the reset
  lines is missing. `display: block` makes it visible, and `position: static`
  and `inset: auto` put it back in the header.
- **The underline grows from the middle.** You forgot
  `transform-origin: left`.
- **The transition only works one way.** You put `transition` on the
  `:hover` rule. Put it on the normal rule.

### Recap

- `popover` makes a floating panel. `commandfor` plus `command` open and
  close it, with no JavaScript.
- The browser styles popovers. To show the same nav normally on big screens,
  undo those styles in a media query.
- `transition` animates changes. Animate `transform` and `opacity` for smooth
  results.

### Test yourself

1. Which two attributes connect a button to a popover, and what goes in each?
2. Why does the underline animate `transform`, not `width`?
3. On a laptop, what would happen without the `display: block` line in the
   media query?

**Catch up:** tag `step-2`.

**Break: 1:30–1:45**

---

## Step 3 · Transforms, 3D flip cards and container queries

**Time:** 1:45–2:40 · **Page:** Projects

**Goal:** a Projects page where each card flips over to show more, on a
laptop, on a phone and with the keyboard. A big "featured" card that changes
its layout because it's wide, not because the screen is.

### The idea

**Transforms** move, turn, resize or slant an element, without moving
anything around it. The page layout stays the same, which is why transforms
are smooth.

**Example only:**

```css
.a {
  transform: translateY(-0.5rem); /* move up */
}
.b {
  transform: rotate(-4deg); /* turn 4 degrees anticlockwise */
}
.c {
  transform: scale(0.95); /* shrink to 95% */
}
.d {
  transform: skewX(-20deg); /* slant sideways */
}
.e {
  transform: translateY(-0.5rem) rotate(-4deg); /* several at once */
}
```

`transform-origin` is the pin the element turns or grows around. It's the
centre by default. In step 2 we set it to `left` so the underline grows from
the left.

**3D.** `rotateY()` turns an element around a vertical line, like a door or a
page in a book. Three properties make it look real:

- **`perspective`** (on the parent): how far your eye is from the screen, for
  example `1000px`. A small value is dramatic, a big value is gentle. Without
  it, a 3D turn looks flat.
- **`transform-style: preserve-3d`**: the children share the same 3D space,
  so the two faces of the card turn together.
- **`backface-visibility: hidden`**: hide an element when its back faces you.

**The flip card recipe:**

1. The card has `perspective`.
2. Inside it, `.card-inner` has `transform-style: preserve-3d` and a
   transition.
3. Two faces sit on top of each other (both in the same grid cell), each with
   `backface-visibility: hidden`.
4. The back face starts turned around (`rotateY(180deg)`), so at first we see
   its hidden back. On hover, we turn `.card-inner` by 180°: the front turns
   away from us and the back turns to face us.

**The touchscreen trap.** Phones have no mouse, so `:hover` never really
happens. Keyboard users don't hover either. So the card also flips on
**`:focus-within`**, which means "I have focus, or something inside me does".
A tap on a phone only gives focus to things that can be focused, so we make
the card focusable with **`tabindex="0"`**. Now a tap flips it, a tap
elsewhere flips it back, and the Tab key flips it too.

Biome warns that making a non-interactive element focusable can confuse
people. Linters are usually right, but here we have a good reason. So we
switch the rule off for that one element, with a comment that says why:
`<!-- biome-ignore lint/a11y/noNoninteractiveTabindex: reason -->`.

**Reduced motion.** Some people feel dizzy or sick when things spin or slide
on screen. They can turn on "Reduce motion" in their phone or computer
settings, and CSS can read it with `@media (prefers-reduced-motion: reduce)`.
For them, the card switches faces instantly instead of spinning. We cover
this fully in step 5.

**Container queries.** A media query asks "how wide is the **screen**?". A
container query asks "how wide is the **box I'm in**?". That's better for
components that appear in different places: our featured card is wide on a
laptop, so it puts the picture beside the text. The small cards on the same
screen stay stacked.

**Example only:**

```css
.wrapper {
  container-type: inline-size; /* "my children may ask how wide I am" */
}

@container (min-width: 36rem) {
  .card {
    display: grid;
    grid-template-columns: 3fr 2fr;
  }
}
```

### Build it

**1. In `projects.html`, change the intro paragraph** so visitors know they
can flip the cards.

<!-- snippet paste step-3 finished/projects.html -->
```html
        <p>
          Things I have built so far, from Bash scripts to full websites. Hover
          over a card, or tap it, to see more.
        </p>
```

**2. After the intro's `</section>`, type the grid and the first card.** Look
at the structure: `.card` › `.card-inner` › two `.card-face`s.

<!-- snippet type step-3 finished/projects.html -->
```html
      <ul class="project-grid">
        <li class="project-featured">
          <!-- biome-ignore lint/a11y/noNoninteractiveTabindex: tapping the card must focus it, so it flips on touch screens -->
          <article class="card" tabindex="0">
            <div class="card-inner">
              <div class="card-face card-front">
                <img
                  src="images/project-news.svg"
                  alt="The Daily Mboa home page, laid out like a printed newspaper"
                  width="640"
                  height="400"
                >
                <div class="card-text">
                  <h2>The Daily Mboa</h2>
                  <p class="card-tag">Newspaper layout replica</p>
                </div>
              </div>
              <div class="card-face card-back">
                <p>
                  A copy of a big newspaper's home page, built from a
                  screenshot. My first real layout with CSS Grid: columns, thin
                  rules between stories and a classic masthead.
                </p>
                <ul class="tech-list">
                  <li>HTML</li>
                  <li>CSS Grid</li>
                  <li>Media queries</li>
                </ul>
                <p class="card-links">
                  <a href="https://example.com/">Live site</a>
                  <a href="https://github.com/">Code</a>
                </p>
              </div>
            </div>
          </article>
        </li>
```

**How it works**

- The grid is a list, `<ul class="project-grid">`, because it's a list of
  projects. The first item has `class="project-featured"`.
- The `biome-ignore` comment explains why the next line breaks a linter rule.
  Biome reads it and skips that one warning.
- `<article class="card" tabindex="0">` is the card. `tabindex="0"` makes it
  focusable by tap and by the Tab key.
- `.card-inner` is the part that turns. It holds two faces.
- `.card-front` has the screenshot and the title. `.card-back` has the
  description, the technologies and the links.

**3. Paste the other three cards** after the first `</li>`, before `</ul>`.

<!-- snippet paste step-3 finished/projects.html -->
```html
        <li>
          <!-- biome-ignore lint/a11y/noNoninteractiveTabindex: tapping the card must focus it, so it flips on touch screens -->
          <article class="card" tabindex="0">
            <div class="card-inner">
              <div class="card-face card-front">
                <img
                  src="images/project-saas.svg"
                  alt="Flowdesk landing page with a big headline and a sign-up button"
                  width="640"
                  height="400"
                >
                <div class="card-text">
                  <h2>Flowdesk</h2>
                  <p class="card-tag">SaaS landing page</p>
                </div>
              </div>
              <div class="card-face card-back">
                <p>
                  A one-page website for a made-up productivity app, built pixel
                  by pixel from a Figma design.
                </p>
                <ul class="tech-list">
                  <li>HTML</li>
                  <li>Flexbox</li>
                  <li>Figma</li>
                </ul>
                <p class="card-links">
                  <a href="https://example.com/">Live site</a>
                  <a href="https://github.com/">Code</a>
                </p>
              </div>
            </div>
          </article>
        </li>
        <li>
          <!-- biome-ignore lint/a11y/noNoninteractiveTabindex: tapping the card must focus it, so it flips on touch screens -->
          <article class="card" tabindex="0">
            <div class="card-inner">
              <div class="card-face card-front">
                <img
                  src="images/project-cars.svg"
                  alt="Kribi Rides car rental site showing cars for hire"
                  width="640"
                  height="400"
                >
                <div class="card-text">
                  <h2>Kribi Rides</h2>
                  <p class="card-tag">Five-page car rental site</p>
                </div>
              </div>
              <div class="card-face card-back">
                <p>
                  Home, search, car details, payment and dashboard pages for a
                  car rental company, all from one Figma file.
                </p>
                <ul class="tech-list">
                  <li>HTML</li>
                  <li>CSS Grid</li>
                  <li>Flexbox</li>
                </ul>
                <p class="card-links">
                  <a href="https://example.com/">Live site</a>
                  <a href="https://github.com/">Code</a>
                </p>
              </div>
            </div>
          </article>
        </li>
        <li>
          <!-- biome-ignore lint/a11y/noNoninteractiveTabindex: tapping the card must focus it, so it flips on touch screens -->
          <article class="card" tabindex="0">
            <div class="card-inner">
              <div class="card-face card-front">
                <img
                  src="images/project-bash.svg"
                  alt="Terminal running a script that sorts files into folders"
                  width="640"
                  height="400"
                >
                <div class="card-text">
                  <h2>Shell Helpers</h2>
                  <p class="card-tag">Bash scripts</p>
                </div>
              </div>
              <div class="card-face card-back">
                <p>
                  Small scripts that sort my Downloads folder and back up my
                  projects. They taught me to love the terminal.
                </p>
                <ul class="tech-list">
                  <li>Bash</li>
                  <li>Git</li>
                  <li>GitHub</li>
                </ul>
                <p class="card-links">
                  <a href="https://github.com/">Code</a>
                </p>
              </div>
            </div>
          </article>
        </li>
      </ul>
```

**4. At the end of `style.css`, type some 2D transforms around the site:** a
tilted badge, buttons that shrink when pressed, and a slanted bar under each
page title.

<!-- snippet type step-3 finished/css/style.css -->
```css
/* ==================================================
   Step 3: Transforms, flip cards and container queries
   ================================================== */

/* A few 2D transforms around the site */
.badge {
  transform: rotate(-4deg);
}

.button:active {
  transform: scale(0.95);
}

.page-intro h1::after {
  content: "";
  display: block;
  width: 5rem;
  height: 0.6rem;
  margin-top: 0.75rem;
  background-color: var(--color-highlight);
  transform: skewX(-20deg);
}
```

**How it works**

- `.badge { transform: rotate(-4deg); }` tilts the "Open to work" badge on
  Home, like a sticker.
- `.button:active` applies while you press the button down. `scale(0.95)`
  shrinks it a little, so it feels pressed. The transition from step 2
  animates it.
- `.page-intro h1::after` is another pseudo-element: a yellow bar under every
  page title. `display: block` puts it on its own line, and `skewX(-20deg)`
  slants it.

**5. Type the grid.** Each grid cell becomes a container.

<!-- snippet type step-3 finished/css/style.css -->
```css
/* Projects grid. Each cell is a container the card can measure */
.project-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr));
  gap: var(--space-l);
  margin: var(--space-l) 0 0;
  padding: 0;
  list-style: none;

  > li {
    container-type: inline-size;
  }
}

.project-featured {
  grid-column: 1 / -1;
}
```

**How it works**

- `repeat(auto-fit, minmax(16rem, 1fr))` makes as many columns as fit, each at
  least 16rem wide. Three on a laptop, one on a phone, with no media query.
- `> li` (nested) means "each `li` directly inside the grid".
  `container-type: inline-size` turns each one into a container that the card
  inside can measure.
- `.project-featured` stretches from the first column line to the last
  (`1 / -1`), so it's as wide as the whole grid.

**6. Type the card, the part that turns, and the flip.**

<!-- snippet type step-3 finished/css/style.css -->
```css
/* The card lifts on hover. perspective gives the flip its depth */
.card {
  border-radius: var(--radius);
  perspective: 1000px;
  transition: transform 0.3s var(--ease-out);

  &:hover,
  &:focus-within {
    transform: translateY(-0.5rem);
  }
}

.card-inner {
  display: grid;
  height: 100%;
  transform-style: preserve-3d;
  transition: transform 0.7s var(--ease-out);
}

/* Flip on hover, and on focus for keyboards and touch screens */
.card:hover .card-inner,
.card:focus-within .card-inner {
  transform: rotateY(180deg);
}
```

**How it works**

- `.card` gets `perspective: 1000px`, so its children turn in 3D.
- On `&:hover` and `&:focus-within`, `translateY(-0.5rem)` lifts the card.
  Its `transition` makes the lift smooth.
- `.card-inner` is a grid (both faces will share its one cell), with
  `transform-style: preserve-3d` and a slower transition: 0.7 seconds.
- `.card:hover .card-inner` and `.card:focus-within .card-inner` turn the
  inner part by 180°. That's the flip.

**7. Type the faces.** `grid-area: 1 / 1` puts both faces in row 1, column 1,
so they sit on top of each other.

<!-- snippet type step-3 finished/css/style.css -->
```css
/* Both faces share one grid cell, so they sit on top of each other */
.card-face {
  grid-area: 1 / 1;
  overflow: hidden;
  border: var(--border);
  border-radius: var(--radius);
  background-color: var(--color-surface);
  box-shadow: var(--shadow);
  backface-visibility: hidden;
}

.card-front img {
  width: 100%;
  border-bottom: var(--border);
}

.card-text {
  padding: var(--space-m);

  h2 {
    margin-bottom: 0.25rem;
    font-size: var(--text-h3);
  }
}

.card-tag {
  margin: 0;
  color: var(--color-muted);
}
```

**How it works**

- `grid-area: 1 / 1` stacks both faces in the same cell, so the card is as
  tall as the taller face.
- `backface-visibility: hidden` hides each face when it's turned away from
  you.
- `overflow: hidden` clips the screenshot to the face's rounded corners.
- The rest styles the front: the image with a line under it, the title, and
  the short tag line.

**8. Type the back face.**

<!-- snippet type step-3 finished/css/style.css -->
```css
/* The back starts turned around, so it faces us after the flip */
.card-back {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: var(--space-s);
  padding: var(--space-m);
  background-color: var(--color-accent);
  color: var(--color-on-accent);
  transform: rotateY(180deg);

  p {
    margin: 0;
  }
}
```

**How it works**

- `transform: rotateY(180deg)` turns the back face around before we start.
  When `.card-inner` turns 180° too, the two turns add up to 360°, so the back
  faces us the right way round.
- A flex column with `justify-content: center` puts the content in the middle
  of the green face.

**Paste the tech tags and the links** after it.

<!-- snippet paste step-3 finished/css/style.css -->
```css
.tech-list {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-xs);
  margin: 0;
  padding: 0;
  list-style: none;

  li {
    padding: 0.1rem 0.75rem;
    border: 2px solid currentColor;
    border-radius: 999px;
    font-size: var(--text-small);
    font-weight: 700;
  }
}

.card-links {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-m);

  a {
    font-weight: 700;
    color: inherit;
  }
}
```

**How it works**

- `border: 2px solid currentColor` draws each tag's border in the text colour.
  `currentColor` is a handy keyword: on the green back, it's the light text
  colour.
- `color: inherit` on the links makes them use the same light colour as the
  rest of the back face.

**9. Type the container query.**

<!-- snippet type step-3 finished/css/style.css -->
```css
/* When the card's column is wide, put the picture next to the text */
@container (min-width: 36rem) {
  .card-front {
    display: grid;
    grid-template-columns: 3fr 2fr;

    img {
      height: 100%;
      object-fit: cover;
      border-right: var(--border);
      border-bottom: 0;
    }
  }

  .card-text {
    align-self: center;

    h2 {
      font-size: var(--text-h2);
    }
  }

  .card-back {
    padding: var(--space-l);
    font-size: 1.25rem;
  }
}
```

**How it works**

- These rules apply to any card whose container (its `li`) is at least 36rem
  wide. Only the featured card is that wide, and only on bigger screens.
- The front becomes a grid with two columns: picture (3 parts) and text (2
  parts). The image fills its column (`height: 100%`, `object-fit: cover`)
  and gets a line on its right instead of underneath.
- The title gets bigger, and the back gets more padding and bigger text.

**10. Type the reduced-motion rule.**

<!-- snippet type step-3 finished/css/style.css -->
```css
/* Less motion: no 3D spin, the faces switch instantly */
@media (prefers-reduced-motion: reduce) {
  .card,
  .card-inner {
    transition: none;
  }
}
```

**How it works**

- When the visitor has asked for reduced motion, `transition: none` removes
  both the lift and the spin. The card still flips, but instantly.

### Check it works

- On a laptop, hover a card: it lifts and flips to show the description, the
  tech tags and the links.
- Press Tab until a card is focused: it flips. Tab again into its links: it
  stays flipped.
- On a phone-sized window, the featured card is stacked like the others. Make
  the window wide: the featured card puts its picture on the left. The small
  cards stay stacked. That's the container query.
- On Home, the badge is tilted. Press and hold a button: it shrinks a little.
  Every page title has a slanted yellow bar.
- Turn on reduced motion in the Rendering panel ("Emulate CSS media feature
  prefers-reduced-motion" › reduce). The cards now switch faces instantly.

### Common mistakes

- **`perspective` on the element that turns,** instead of its parent. The
  flip looks flat.
- **Forgetting `backface-visibility: hidden`.** You see the back of the front
  face, with mirror-image text.
- **Forgetting `transform: rotateY(180deg)` on the back face.** After the
  flip, the back face's text is mirrored.
- **Forgetting `container-type`.** Then `@container` never matches anything.

### Recap

- `transform` moves, turns, scales and slants without changing the layout.
- A 3D flip needs `perspective`, `preserve-3d`, `backface-visibility` and a
  pre-turned back face.
- `:focus-within` plus `tabindex="0"` makes hover effects work for touch and
  keyboard users.
- Container queries let a component adapt to the box it's in.

### Test yourself

1. Which element gets `perspective`, and which one turns?
2. Why does each card have `tabindex="0"`?
3. What's the difference between a media query and a container query?

**Catch up:** tag `step-3`.

---

## Step 4 · Dialogs that animate in and out

**Time:** 2:40–3:10 · **Page:** Projects

**Goal:** a **Details** button on each card that opens a pop-up window with
more about the project. It fades and slides in, the page behind goes dark, and
it closes smoothly.

### The idea

**`<dialog>`** is a pop-up window built into HTML. Opened as a **modal**, it:

- appears in the top layer, above everything
- blocks the rest of the page until it closes
- moves keyboard focus inside itself, and back to the button when it closes
- closes with the Esc key
- gets a `::backdrop` behind it, which we can style

We open and close it with the same invoker commands as the popover, but with
different command names: `command="show-modal"` to open,
`command="close"` to close.

**Example only:**

```html
<button type="button" commandfor="hello" command="show-modal">Open</button>

<dialog id="hello">
  <p>Hello!</p>
  <button type="button" commandfor="hello" command="close">Close</button>
</dialog>
```

**Animating something that appears.** A closed dialog is `display: none`.
When it opens, it just appears: there's no "before" style for a transition to
start from. **`@starting-style`** gives it one. It says: "the first time you
appear, start from these styles". Then the normal transition takes it to its
open style. That's all you need for the opening.

**Animating something that disappears.** When the dialog closes, it gets
`display: none` and leaves the top layer straight away, so there's no time to
see a fade. `transition-behavior: allow-discrete` on `display` and `overlay`
says: "wait until the other transitions have finished before you switch these
off". (`overlay` is the property that keeps the dialog in the top layer.) We
write it inside the `transition` list:
`display 0.3s allow-discrete, overlay 0.3s allow-discrete`.

**Browser note:** the opening animates in every browser. The closing animation
needs the `overlay` property, which only Chrome has today. In Safari, and as
far as we know Firefox, the dialog simply closes instantly. Nothing breaks.

### Build it

**1. In `projects.html`, add a Details button to each card,** inside
`<p class="card-links">`, after the Code link. Type it in the first card.

<!-- snippet type step-4 finished/projects.html -->
```html
                  <button
                    class="details-button"
                    type="button"
                    commandfor="dialog-mboa"
                    command="show-modal"
                  >
                    Details
                  </button>
```

**How it works**

- `commandfor="dialog-mboa"` points to the dialog we're about to add, which
  has `id="dialog-mboa"`. `command="show-modal"` opens it as a modal.

**Paste it into the other three cards** and change `commandfor` to
`dialog-flowdesk`, `dialog-kribi` and `dialog-shell`.

**2. After the grid's closing `</ul>`, type the first dialog.**

<!-- snippet type step-4 finished/projects.html -->
```html
      <dialog
        id="dialog-mboa"
        class="project-dialog"
        aria-labelledby="dialog-mboa-title"
      >
        <button
          class="close-button"
          type="button"
          commandfor="dialog-mboa"
          command="close"
        >
          Close
        </button>
        <h2 id="dialog-mboa-title">The Daily Mboa</h2>
        <img src="images/project-news.svg" alt="" width="640" height="400">
        <p>
          I rebuilt the home page of a famous newspaper from a single
          screenshot, with no design file. The hardest part was the many columns
          that change at every screen size, so I planned the grid on paper first
          and then built it one section at a time.
        </p>
        <h3>What I learned</h3>
        <ul>
          <li>Plan a complex layout on paper before writing CSS.</li>
          <li>Name the parts of a page with grid-template-areas.</li>
          <li>Test a layout at many screen widths, not just mine.</li>
        </ul>
      </dialog>
```

**How it works**

- `aria-labelledby="dialog-mboa-title"` points to the dialog's heading, which
  has `id="dialog-mboa-title"`. Screen readers announce that name when the
  dialog opens.
- The Close button reuses the `close-button` class from step 2, with
  `command="close"`.
- `alt=""` on the image means "decorative": the same picture is already on the
  card, so screen readers can skip it.

**3. Paste the other three dialogs** after it, before `</main>`.

<!-- snippet paste step-4 finished/projects.html -->
```html
      <dialog
        id="dialog-flowdesk"
        class="project-dialog"
        aria-labelledby="dialog-flowdesk-title"
      >
        <button
          class="close-button"
          type="button"
          commandfor="dialog-flowdesk"
          command="close"
        >
          Close
        </button>
        <h2 id="dialog-flowdesk-title">Flowdesk</h2>
        <img src="images/project-saas.svg" alt="" width="640" height="400">
        <p>
          My first time working from a real Figma file. Instead of guessing, I
          learned to read the exact spacing, font sizes and colours from the
          design.
        </p>
        <h3>What I learned</h3>
        <ul>
          <li>Inspect a Figma design for sizes and colours.</li>
          <li>Build button and card styles I can reuse.</li>
          <li>Make a one-page site responsive with Flexbox.</li>
        </ul>
      </dialog>

      <dialog
        id="dialog-kribi"
        class="project-dialog"
        aria-labelledby="dialog-kribi-title"
      >
        <button
          class="close-button"
          type="button"
          commandfor="dialog-kribi"
          command="close"
        >
          Close
        </button>
        <h2 id="dialog-kribi-title">Kribi Rides</h2>
        <img src="images/project-cars.svg" alt="" width="640" height="400">
        <p>
          Five pages that share one header, one footer and one stylesheet.
          Keeping them all consistent taught me how to organise a bigger CSS
          file.
        </p>
        <h3>What I learned</h3>
        <ul>
          <li>Share one stylesheet across several pages.</li>
          <li>Build search and payment forms.</li>
          <li>Work on a bigger project with Git branches.</li>
        </ul>
      </dialog>

      <dialog
        id="dialog-shell"
        class="project-dialog"
        aria-labelledby="dialog-shell-title"
      >
        <button
          class="close-button"
          type="button"
          commandfor="dialog-shell"
          command="close"
        >
          Close
        </button>
        <h2 id="dialog-shell-title">Shell Helpers</h2>
        <img src="images/project-bash.svg" alt="" width="640" height="400">
        <p>
          Before I wrote any HTML, I learned the command line. These scripts
          move files into the right folders and make dated backups of my
          projects.
        </p>
        <h3>What I learned</h3>
        <ul>
          <li>Write and run Bash scripts.</li>
          <li>Use variables, loops and conditions.</li>
          <li>Save my work with Git and GitHub.</li>
        </ul>
      </dialog>
```

**4. At the end of `style.css`, paste the Details button style.**

<!-- snippet paste step-4 finished/css/style.css -->
```css
/* ==================================================
   Step 4: Dialogs, and animating things that appear
   ================================================== */

.details-button {
  padding: 0.25rem 1rem;
  border: 2px solid var(--color-ink);
  border-radius: 999px;
  background-color: var(--color-surface);
  color: var(--color-ink);
  font: inherit;
  font-weight: 700;
  cursor: pointer;
}
```

**5. Type the dialog box and its backdrop.**

<!-- snippet type step-4 finished/css/style.css -->
```css
/* The dialog box and the dark layer behind it */
.project-dialog {
  width: min(40rem, 100% - 2rem);
  padding: var(--space-xl) var(--space-l) var(--space-l);
  border: var(--border);
  border-radius: var(--radius);
  background-color: var(--color-surface);
  color: var(--color-ink);
  box-shadow: var(--shadow);

  img {
    margin-bottom: var(--space-m);
    border: var(--border);
    border-radius: 0.5rem;
  }

  &::backdrop {
    background-color: color-mix(in srgb, var(--color-ink) 60%, transparent);
  }
}
```

**How it works**

- `width: min(40rem, 100% - 2rem)` keeps the dialog readable on a laptop and
  inside the screen on a phone.
- The extra top padding (`--space-xl`) leaves room for the Close button.
- `&::backdrop` darkens the page behind the dialog: 60% of our ink colour.

**6. Type the Close button position.**

<!-- snippet type step-4 finished/css/style.css -->
```css
/* Reuse the Close button from step 2, in the top corner */
.project-dialog .close-button {
  display: block;
  position: absolute;
  top: var(--space-s);
  right: var(--space-s);
  margin: 0;
}
```

**How it works**

- In step 2, a media query hides `.close-button` on big screens. Here,
  `.project-dialog .close-button` (two classes) is more specific than
  `.close-button` (one class), so it wins: the dialog's Close button stays
  visible on every screen.
- `position: absolute` with `top` and `right` puts it in the dialog's top
  right corner.

**7. Type the animation: closed, open, and where the opening starts.**

<!-- snippet type step-4 finished/css/style.css -->
```css
/* Closed: see-through and a little lower.
   allow-discrete keeps it on screen until the closing animation ends */
.project-dialog,
.project-dialog::backdrop {
  opacity: 0;
  transition:
    opacity 0.3s var(--ease-out),
    transform 0.3s var(--ease-out),
    display 0.3s allow-discrete,
    overlay 0.3s allow-discrete;
}

.project-dialog {
  transform: translateY(2rem) scale(0.96);
}

/* Open: fully visible, in its normal place */
.project-dialog[open],
.project-dialog[open]::backdrop {
  opacity: 1;
}

.project-dialog[open] {
  transform: none;
}

/* Where the opening animation starts from */
@starting-style {
  .project-dialog[open],
  .project-dialog[open]::backdrop {
    opacity: 0;
  }

  .project-dialog[open] {
    transform: translateY(2rem) scale(0.96);
  }
}
```

**How it works**

- **Closed:** the dialog and its backdrop have `opacity: 0`, and the dialog is
  2rem lower and slightly smaller (`translateY(2rem) scale(0.96)`).
- The `transition` list animates `opacity` and `transform`, and keeps
  `display` and `overlay` switched on until those finish
  (`allow-discrete`). That's what animates the closing.
- **Open:** `[open]` is the attribute the browser adds while the dialog is
  open. `.project-dialog[open]` is fully visible, in its normal place
  (`transform: none`).
- **`@starting-style`:** the open dialog's first moment. It starts invisible
  and low, and the transition carries it up to the open style. That animates
  the opening.

**8. Type the sliding phone menu.** It's the same trick, on the popover from
step 2.

<!-- snippet type step-4 finished/css/style.css -->
```css
/* The same idea slides the phone menu in from the right */
.site-nav:popover-open {
  transition: transform 0.3s var(--ease-out);
}

@starting-style {
  .site-nav:popover-open {
    transform: translateX(100%);
  }
}
```

**How it works**

- `:popover-open` is a pseudo-class that matches only while the menu is open,
  so this never touches the desktop nav.
- `@starting-style` starts the open menu 100% of its own width to the right,
  off the screen. The transition slides it into place.
- We only animate the opening: when you tap a link, the menu closes straight
  away and the next page loads.

**9. Type the reduced-motion rule.**

<!-- snippet type step-4 finished/css/style.css -->
```css
@media (prefers-reduced-motion: reduce) {
  .project-dialog,
  .project-dialog::backdrop,
  .site-nav:popover-open {
    transition: none;
  }
}
```

### Check it works

- Flip a card and click **Details**: the window fades and slides up, and the
  page goes dark.
- Close it with the Close button, then again with Esc. In Chrome it fades out.
- After it closes, press Tab: focus carries on from the Details button, not
  from the top of the page.
- On a phone-sized window, open the menu: it slides in from the right.

### Common mistakes

- **`command="show-popover"` on a dialog.** Dialogs use `show-modal` and
  `close`.
- **`@starting-style` on `.project-dialog` instead of
  `.project-dialog[open]`.** The starting style must describe the _open_
  dialog's first moment.
- **No closing animation in Chrome.** Check the `allow-discrete` parts of the
  `transition` list, and the commas between the parts.
- **The Close button is missing on a laptop.** Check the
  `.project-dialog .close-button` rule: it needs both classes to beat the
  step 2 rule.

### Recap

- `<dialog>` is a built-in pop-up window. `show-modal` and `close` work with
  `commandfor`.
- `@starting-style` animates an element as it appears.
- `allow-discrete` on `display` and `overlay` lets an element animate as it
  disappears.

### Test yourself

1. What does `@starting-style` describe?
2. Why does the closing animation need `allow-discrete` on `display`?
3. How does the dialog close without JavaScript?

**Catch up:** tag `step-4`.

---

## Step 5 · Keyframes, a timeline, `::marker` and an FAQ

**Time:** 3:10–3:45 · **Page:** About

**Goal:** an About page with skill bars that grow when the page loads, a
timeline drawn with pseudo-elements, coloured bullets, and a list of questions
where only one answer opens at a time.

### The idea

**Transition or animation?** A transition goes from A to B when something
changes, like a hover. An **animation** runs by itself, as soon as the page
loads, and can have as many steps as you like. You describe the steps with
**`@keyframes`**.

**Example only:**

```css
@keyframes pulse {
  from {
    transform: scale(1);
  }
  50% {
    transform: scale(1.2);
  }
  to {
    transform: scale(1);
  }
}

.dot {
  animation: pulse 2s ease-in-out infinite;
  /*         name  length  curve  how many times */
}
```

`from` is the start (0%), `to` is the end (100%), and you can add any
percentage in between.

**A keyframe with only `from`.** If you leave out `to`, the animation ends at
the element's normal style. Each skill bar has its own normal width, so one
`@keyframes grow { from { transform: scaleX(0); } }` makes every bar grow from
nothing to its own level.

**Each bar's level lives in the HTML,** as a custom property in a `style`
attribute: `style="--level: 0.9"`. This sets `--level` for that one element.
The CSS reads it with `transform: scaleX(var(--level))`: 0.9 means 90% wide.
Again we use `scaleX`, not `width`, so it stays smooth.

**The timeline** is a list. Its vertical line is the list's `::before`, and
each dot is an item's `::before`, both placed with `position: absolute`.

**`::marker`** is the bullet (or number) of a list item. You can change its
`color` and `font-size` in every browser. (Changing its `content` doesn't work
in Safari yet, so we don't.)

**`<details>` and `<summary>`** make a question that opens and closes, built
into HTML. Click the `<summary>` to open or close the rest. Give several
`<details>` the same **`name`** and only one can be open at a time: opening
one closes the others. That's an **accordion**.

To use our own +/− icon instead of the browser's triangle:

1. Hide the triangle: `list-style: none` on `summary`, plus
   `summary::-webkit-details-marker { display: none; }` for Safari.
2. Draw a plus with two bars: `::before` is the flat bar, `::after` is the
   same bar turned 90°, standing up.
3. When the details is open (`details[open]`), turn the standing bar back to
   0°. It lies down on top of the other bar, and the plus becomes a minus.

**Coming soon:** animating the answer's height as it opens needs
`::details-content` and `interpolate-size`, which aren't in every browser yet.
Today we fade the answer in with a keyframe instead.

**Reduced motion, properly.** "Reduce motion" is a setting on every system:
Windows (Animation effects), macOS and iOS (Reduce motion), Android (Remove
animations). It helps people with motion sickness, migraines or attention
difficulties. Our rule: **big movement off** (spinning, sliding, growing),
small colour changes are fine. So far we've done it for the flip cards (step
3), and the dialog and the menu (step 4). Today we add the skill bars and the
FAQ.

### Build it

**1. In `about.html`, after the intro's `</section>`, paste the skills and the
timeline.** Look for `style="--level: …"` on each bar.

<!-- snippet paste step-5 finished/about.html -->
```html
      <div class="about-columns">
        <section class="about-section">
          <h2>Skills</h2>
          <ul class="skill-list">
            <li>
              <span class="skill-name">HTML</span>
              <span class="skill-level">Confident</span>
              <span class="skill-bar" style="--level: 0.9"></span>
            </li>
            <li>
              <span class="skill-name">CSS</span>
              <span class="skill-level">Confident</span>
              <span class="skill-bar" style="--level: 0.85"></span>
            </li>
            <li>
              <span class="skill-name">Git and GitHub</span>
              <span class="skill-level">Comfortable</span>
              <span class="skill-bar" style="--level: 0.7"></span>
            </li>
            <li>
              <span class="skill-name">Bash</span>
              <span class="skill-level">Comfortable</span>
              <span class="skill-bar" style="--level: 0.6"></span>
            </li>
            <li>
              <span class="skill-name">Figma</span>
              <span class="skill-level">Learning</span>
              <span class="skill-bar" style="--level: 0.45"></span>
            </li>
            <li>
              <span class="skill-name">JavaScript</span>
              <span class="skill-level">Next up</span>
              <span class="skill-bar" style="--level: 0.1"></span>
            </li>
          </ul>
        </section>

        <section class="about-section">
          <h2>My journey so far</h2>
          <ol class="timeline">
            <li>
              <p class="timeline-date">
                <time datetime="2024-09">September 2024</time>
              </p>
              <h3>Maths student</h3>
              <p>
                I started a maths degree at the University of Yaoundé I and
                found out how much I love solving problems.
              </p>
            </li>
            <li>
              <p class="timeline-date">
                <time datetime="2026-10">October 2026</time>
              </p>
              <h3>Joined a coding bootcamp</h3>
              <p>
                Intro to computing, then Bash, Git and GitHub. My first scripts
                and my first pull requests.
              </p>
            </li>
            <li>
              <p class="timeline-date">
                <time datetime="2026-11">November 2026</time>
              </p>
              <h3>First websites</h3>
              <p>
                A newspaper layout, then two websites built from Figma designs.
              </p>
            </li>
            <li>
              <p class="timeline-date">
                <time datetime="2026-12">December 2026</time>
              </p>
              <h3>This portfolio</h3>
              <p>
                Advanced HTML and CSS, with no JavaScript at all. JavaScript is
                next.
              </p>
            </li>
          </ol>
        </section>
      </div>
```

**How it works**

- Each skill is a list item with a name, a level in words and an empty
  `<span class="skill-bar">`. The words matter: they tell everyone, including
  screen reader users, what the bar shows.
- The timeline is an ordered list (`<ol>`), because the events happen in
  order. `<time datetime="2026-10">` gives each date in a format computers
  understand.

**2. Paste the "learning next" list.**

<!-- snippet paste step-5 finished/about.html -->
```html
      <section class="about-section">
        <h2>What I'm learning next</h2>
        <ul class="learning-list">
          <li>JavaScript, to make pages that respond to people</li>
          <li>Testing my websites with a screen reader</li>
          <li>Responsive images that load fast on mobile data</li>
        </ul>
      </section>
```

**3. Paste the FAQ.** Every `<details>` has `name="faq"`. The first one is
`open`.

<!-- snippet paste step-5 finished/about.html -->
```html
      <section class="about-section faq">
        <h2>Questions people ask me</h2>
        <details name="faq" open>
          <summary>Are you looking for work?</summary>
          <p>
            Yes! I'm looking for a junior frontend role or an internship, in
            Yaoundé or remote.
          </p>
        </details>
        <details name="faq">
          <summary>What do you use to build websites?</summary>
          <p>
            VS Code, a browser and its developer tools, Git and GitHub. For
            designs I use Figma.
          </p>
        </details>
        <details name="faq">
          <summary>Can you work on an existing website?</summary>
          <p>
            Yes. I can read HTML and CSS written by other people, fix layout
            problems and make pages work on phones.
          </p>
        </details>
        <details name="faq">
          <summary>Why is there no JavaScript on this site?</summary>
          <p>
            I wanted to see how far HTML and CSS can go on their own. The menu,
            the pop-up windows and this list of questions all work without it.
          </p>
        </details>
      </section>
```

**How it works**

- `name="faq"` on all four makes them one accordion.
- `open` on the first one shows its answer when the page loads.

**4. At the end of `style.css`, paste the About page layout.**

<!-- snippet paste step-5 finished/css/style.css -->
```css
/* ==================================================
   Step 5: Keyframe animations, timeline, ::marker, FAQ
   ================================================== */

/* About page layout */
.about-section {
  margin-top: var(--space-xl);
}

@media (min-width: 48rem) {
  .about-columns {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: var(--space-xl);
  }
}
```

**5. Type the skill bars and their keyframes.**

<!-- snippet type step-5 finished/css/style.css -->
```css
/* Skill bars. Each bar sets its own --level in the HTML */
.skill-list {
  display: grid;
  gap: var(--space-m);
  margin: 0;
  padding: 0;
  list-style: none;

  li {
    display: grid;
    grid-template-columns: 1fr auto;
    gap: 0.25rem;
  }
}

.skill-name {
  font-weight: 700;
}

.skill-level {
  color: var(--color-muted);
}

.skill-bar {
  grid-column: 1 / -1;
  height: 1rem;
  overflow: hidden;
  border: var(--border);
  border-radius: 999px;
  background-color: var(--color-surface);

  &::before {
    content: "";
    display: block;
    height: 100%;
    background-color: var(--color-accent);
    transform: scaleX(var(--level));
    transform-origin: left;
    animation: grow 1.2s var(--ease-out);
  }
}

/* Only "from": the bar grows from nothing to its own --level */
@keyframes grow {
  from {
    transform: scaleX(0);
  }
}
```

**How it works**

- Each `li` is a grid: the name on the left, the level on the right, and the
  bar underneath across both columns (`grid-column: 1 / -1`).
- `.skill-bar` is the empty track: a rounded outline. `overflow: hidden`
  clips the green fill to its rounded ends.
- `&::before` is the green fill. `transform: scaleX(var(--level))` sets its
  width from the HTML, and `transform-origin: left` makes it grow from the
  left.
- `animation: grow 1.2s var(--ease-out)` plays the `grow` keyframes once, over
  1.2 seconds.
- `@keyframes grow` only has `from { transform: scaleX(0); }`, so each bar
  grows from nothing to its own `--level`.

**6. Type the timeline.**

<!-- snippet type step-5 finished/css/style.css -->
```css
/* Timeline: the line and the dots are pseudo-elements */
.timeline {
  position: relative;
  margin: 0;
  padding: 0 0 0 2.5rem;
  list-style: none;

  &::before {
    content: "";
    position: absolute;
    top: 0.5rem;
    bottom: 0.5rem;
    left: 0.55rem;
    width: 3px;
    background-color: var(--color-ink);
  }

  li {
    position: relative;
    padding-bottom: var(--space-m);

    &::before {
      content: "";
      position: absolute;
      top: 0.3rem;
      left: -2.5rem;
      width: 1.25rem;
      height: 1.25rem;
      border: var(--border);
      border-radius: 50%;
      background-color: var(--color-highlight);
    }
  }

  h3 {
    margin-bottom: 0.25rem;
  }
}

.timeline-date {
  margin: 0;
  font-size: var(--text-small);
  font-weight: 700;
  color: var(--color-accent);
}
```

**How it works**

- `.timeline` has `position: relative` and padding on the left, to make room
  for the line and the dots.
- `&::before` on the list is the line: 3px wide, from the top to the bottom
  of the list (`top` and `bottom` both set).
- Each `li` has `position: relative`, and its `&::before` is a yellow dot
  with an ink border, moved 2.5rem to the left to sit on the line.

**7. Type the coloured bullets.**

<!-- snippet type step-5 finished/css/style.css -->
```css
/* Coloured bullets */
.learning-list li::marker {
  color: var(--color-accent);
  font-size: 1.4em;
}
```

**How it works**

- `li::marker` selects each bullet. We make it green and a bit bigger
  (`1.4em` means 1.4 times the text size).

**8. Type the FAQ.**

<!-- snippet type step-5 finished/css/style.css -->
```css
/* FAQ. name="faq" in the HTML lets only one answer open at a time */
.faq details {
  max-width: 44rem;
  margin-bottom: var(--space-s);
  border: var(--border);
  border-radius: var(--radius);
  background-color: var(--color-surface);

  p {
    margin: 0;
    padding: 0 var(--space-m) var(--space-m);
  }
}

.faq summary {
  position: relative;
  padding: var(--space-s) 3.5rem var(--space-s) var(--space-m);
  font-weight: 700;
  cursor: pointer;
  list-style: none;

  /* Safari draws its own triangle; hide it */
  &::-webkit-details-marker {
    display: none;
  }

  /* A plus sign made of two bars */
  &::before,
  &::after {
    content: "";
    position: absolute;
    top: calc(50% - 1.5px);
    right: var(--space-m);
    width: 1rem;
    height: 3px;
    border-radius: 3px;
    background-color: var(--color-ink);
    transition: transform 0.3s var(--ease-out);
  }

  &::after {
    transform: rotate(90deg);
  }
}

/* Open: the upright bar lies down, so the plus becomes a minus */
.faq details[open] summary::after {
  transform: rotate(0deg);
}

/* The answer fades in when it appears */
.faq details[open] p {
  animation: fade-in 0.4s var(--ease-out);
}

@keyframes fade-in {
  from {
    opacity: 0;
    transform: translateY(-0.5rem);
  }
}
```

**How it works**

- Each `details` is a box. Its answer paragraph gets padding.
- On `summary`, `list-style: none` hides the triangle in most browsers, and
  `&::-webkit-details-marker` hides it in Safari. `cursor: pointer` shows it's
  clickable.
- `&::before, &::after` draw two identical bars on the right of the question,
  centred with `top: calc(50% - 1.5px)` (half the height, minus half the
  bar). `&::after` is turned 90°: together they make a plus.
- `.faq details[open] summary::after` turns the standing bar to 0°. It lies
  on the other bar: a minus. The `transition` animates the turn.
- `.faq details[open] p` plays the `fade-in` keyframes when the answer
  appears.

**9. Type the reduced-motion rule.**

<!-- snippet type step-5 finished/css/style.css -->
```css
/* Less motion: no growing bars, no fading answers, no spinning icon */
@media (prefers-reduced-motion: reduce) {
  .skill-bar::before,
  .faq details[open] p {
    animation: none;
  }

  .faq summary::before,
  .faq summary::after {
    transition: none;
  }
}
```

**How it works**

- `animation: none` stops the bars growing and the answers fading, so the
  bars are simply full. `transition: none` stops the icon turning.

### Check it works

- Reload the About page: the bars grow from the left to different lengths.
- The timeline has a line with a yellow dot for each event.
- The "learning next" bullets are green.
- Open the second question: the first one closes. The + turns into a −, and
  the answer fades in.
- With reduced motion on, the bars are already full when the page loads.

### Common mistakes

- **A typo between `animation: grow` and `@keyframes grow`.** Nothing
  happens, and there's no error. Check the spelling.
- **The bars grow from the middle.** `transform-origin: left` is missing.
- **All the dots are at the top of the timeline.** `position: relative` is
  missing on the `li`.
- **Several answers open at once.** One `<details>` is missing `name="faq"`.

### Recap

- `@keyframes` plus `animation` run an animation by itself. With only `from`,
  it ends at the element's normal style.
- A custom property in a `style` attribute passes a value from the HTML to
  the CSS.
- `::marker` styles list bullets. `<details name="…">` makes an accordion.
- Reduced motion: turn off big movement for people who ask.

### Test yourself

1. What's the difference between a transition and an animation?
2. Why does `@keyframes grow` only have a `from`?
3. What makes only one FAQ answer open at a time?

**Catch up:** tag `step-5`.

**Break: 3:45–4:00**

---

## Step 6 · A form that styles itself

**Time:** 4:00–4:35 · **Page:** Contact

**Goal:** a contact form that shows friendly errors in red and correct fields
in green, with CSS only, plus our own colours on the radio buttons, the
checkbox and the file button.

### The idea

**The browser already checks forms.** `required`, `type="email"` and
`minlength="20"` are rules. CSS can see which fields follow them with
`:valid`, and which break them with `:invalid`.

**But `:invalid` shouts too early.** Try it for a minute. Add this to the end
of your CSS:

**Example only (try it, then delete it):**

```css
.field > :invalid {
  border-color: red;
}
```

Reload the Contact page: every required field is red before you've typed
anything. Rude! Now change `:invalid` to `:user-invalid` and reload. Nothing
is red. **`:user-invalid`** waits until the visitor has typed in a field and
left it, or pressed Send. **`:user-valid`** does the same for correct fields.
Delete the example before you go on.

**`:has()` lets a parent react to what's inside it.**
`.field:has(:user-invalid)` means "a `.field` that contains a field the user
got wrong". With it, the whole field can react: the label turns red and the
error message appears. People call `:has()` the "parent selector", because
before it, CSS could only style things inside or after an element, never the
element that contains it.

**Error messages with CSS only.** Each message is in the HTML from the start,
hidden with `display: none`. `:has()` shows it when it's needed.
`aria-describedby` links each message to its input, so screen readers read it
too.

**An `<input>` can't have `::after`**, just like an `<img>` in step 1. So the
green ✓ for a correct field goes on its **label**.

Four more helpers:

- **`accent-color`** colours radio buttons and checkboxes in one line.
- **`::placeholder`** styles the hint text inside an empty field. Keep it
  readable, and never use it instead of a label: it disappears when you type.
- **`::file-selector-button`** styles the "Choose file" button inside a file
  field.
- **`:focus-visible`** shows a focus ring when the browser thinks you need one
  (when you use the keyboard), but not every time you click with a mouse.
  Never remove focus outlines without putting something clear in their place.

**When you press Send on an empty form,** the browser also shows its own
little message on the first problem. That's normal without JavaScript. Don't
add `novalidate` to hide it: the form would then send anyway, and
`:user-invalid` would never show.

**There's no server yet.** `action="#"` just reloads the page. Your project
brief explains how to connect a free form service later.

### Build it

**1. In `contact.html`, after the intro's `</section>`, paste the form and the
side box.**

<!-- snippet paste step-6 finished/contact.html -->
```html
      <div class="contact-layout">
        <form class="contact-form" action="#">
          <div class="field">
            <label class="field-label" for="name">Your name</label>
            <input
              id="name"
              name="name"
              type="text"
              autocomplete="name"
              placeholder="Amina Bello"
              required
              aria-describedby="name-error"
            >
            <p class="error" id="name-error">Please tell me your name.</p>
          </div>

          <div class="field">
            <label class="field-label" for="email">Email address</label>
            <input
              id="email"
              name="email"
              type="email"
              autocomplete="email"
              placeholder="amina@example.com"
              required
              aria-describedby="email-error"
            >
            <p class="error" id="email-error">
              Please enter an email address like name@example.com.
            </p>
          </div>

          <fieldset class="field">
            <legend class="field-label">What is it about?</legend>
            <label class="choice">
              <input type="radio" name="topic" value="job" required>
              A job
            </label>
            <label class="choice">
              <input type="radio" name="topic" value="internship">
              An internship
            </label>
            <label class="choice">
              <input type="radio" name="topic" value="project">
              A freelance project
            </label>
            <p class="error">Please choose one.</p>
          </fieldset>

          <div class="field">
            <label class="field-label" for="message">Message</label>
            <textarea
              id="message"
              name="message"
              rows="5"
              minlength="20"
              placeholder="Tell me a little about it"
              required
              aria-describedby="message-error"
            ></textarea>
            <p class="error" id="message-error">
              Please write at least 20 characters.
            </p>
          </div>

          <div class="field">
            <label class="field-label" for="brief">
              Attach a job description or project brief (optional)
            </label>
            <input id="brief" name="brief" type="file" accept=".pdf,.doc,.docx">
          </div>

          <label class="choice">
            <input type="checkbox" name="updates">
            Email me when you publish a new project
          </label>

          <button class="button" type="submit">Send message</button>
        </form>

        <aside class="contact-aside">
          <h2>Other ways to reach me</h2>
          <ul>
            <li><a href="mailto:hello@example.com">hello@example.com</a></li>
            <li><a href="https://github.com/">GitHub</a></li>
            <li><a href="https://www.linkedin.com/">LinkedIn</a></li>
          </ul>
          <p>
            I live in Yaoundé, Cameroon. My time zone is West Africa Time
            (UTC+1).
          </p>
        </aside>
      </div>
```

Now look closely at one field. Every field has the same three parts: a
label, an input and a hidden error message.

<!-- snippet read step-6 finished/contact.html -->
```html
          <div class="field">
            <label class="field-label" for="name">Your name</label>
            <input
              id="name"
              name="name"
              type="text"
              autocomplete="name"
              placeholder="Amina Bello"
              required
              aria-describedby="name-error"
            >
            <p class="error" id="name-error">Please tell me your name.</p>
          </div>
```

**How it works**

- `for="name"` on the label matches `id="name"` on the input. Clicking the
  label puts the cursor in the field, and screen readers read the label.
- `required` is the rule: this field can't be empty.
- `autocomplete="name"` lets the browser offer to fill it in.
- `aria-describedby="name-error"` points to the error message's `id`, so
  screen readers read the message with the field.
- The radio buttons sit in a `<fieldset>` with a `<legend>`: the legend is
  the question, and the radios are the answers. One `required` on the first
  radio makes the whole group required.

**2. At the end of `style.css`, paste the page layout.**

<!-- snippet paste step-6 finished/css/style.css -->
```css
/* ==================================================
   Step 6: A form that styles itself
   ================================================== */

/* Contact page layout */
.contact-layout {
  display: grid;
  gap: var(--space-l);
  align-items: start;
  margin-top: var(--space-l);
}

@media (min-width: 48rem) {
  .contact-layout {
    grid-template-columns: 2fr 1fr;
    gap: var(--space-xl);
  }
}

.contact-aside {
  padding: var(--space-m);
  border: var(--border);
  border-radius: var(--radius);
  background-color: var(--color-highlight);
  box-shadow: var(--shadow);

  h2 {
    font-size: var(--text-h3);
  }

  a {
    font-weight: 700;
    color: var(--color-ink);
  }
}
```

**3. Type the form rule.** One `accent-color` line paints every radio and
checkbox.

<!-- snippet type step-6 finished/css/style.css -->
```css
/* The form. accent-color paints radios and checkboxes in our green */
.contact-form {
  display: grid;
  gap: var(--space-m);
  accent-color: var(--color-accent);

  .button {
    justify-self: start;
    font: inherit;
    font-weight: 700;
    cursor: pointer;
  }
}
```

**How it works**

- `accent-color: var(--color-accent)` on the form colours every radio button
  and checkbox inside it green when ticked.
- The nested `.button` rule fixes our link-style button for a real `<button>`:
  `font: inherit` uses the page font (buttons don't by default),
  `justify-self: start` stops it stretching across the grid, and
  `cursor: pointer` shows it's clickable.

**4. Paste the field styles.**

<!-- snippet paste step-6 finished/css/style.css -->
```css
.field {
  display: grid;
  gap: 0.35rem;
  margin: 0;
  padding: 0;
  border: 0;
}

.field-label {
  padding: 0;
  font-weight: 700;
}

.field > input,
.field > textarea {
  width: 100%;
  padding: 0.75rem 1rem;
  border: var(--border);
  border-radius: 0.5rem;
  background-color: var(--color-surface);
  color: var(--color-ink);
  font: inherit;
}

.field > textarea {
  resize: vertical;
}

.choice {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  cursor: pointer;

  input {
    width: 1.25rem;
    height: 1.25rem;
    margin: 0;
  }
}
```

**How it works**

- `.field > input` means "an input directly inside a `.field`". The radios and
  the checkbox are inside labels, not directly inside `.field`, so they keep
  their own look.

**5. Type the placeholder, the focus ring and the file button.**

<!-- snippet type step-6 finished/css/style.css -->
```css
::placeholder {
  color: var(--color-muted);
  font-style: italic;
  opacity: 1;
}
```

<!-- snippet type step-6 finished/css/style.css -->
```css
/* A clear ring when you reach a field with the keyboard */
.field > input:focus-visible,
.field > textarea:focus-visible {
  outline: 3px solid var(--color-accent);
  outline-offset: 2px;
}
```

<!-- snippet type step-6 finished/css/style.css -->
```css
/* The "Browse" button inside the file field */
::file-selector-button {
  margin-right: 1rem;
  padding: 0.4rem 1rem;
  border: var(--border);
  border-radius: 999px;
  background-color: var(--color-highlight);
  color: var(--color-ink);
  font: inherit;
  font-weight: 700;
  cursor: pointer;
}
```

**How it works**

- `::placeholder` with `opacity: 1`: Firefox makes placeholders see-through
  by default, so we set it back to fully visible and use our muted colour.
- `outline` with `outline-offset` draws a 3px green ring just outside the
  field when you reach it with the keyboard.
- `::file-selector-button` styles the "Choose file" button like a small
  yellow pill.

**6. Type the validation styles.** This is the heart of the step.

<!-- snippet type step-6 finished/css/style.css -->
```css
/* Error messages are hidden until they're needed */
.error {
  display: none;
  margin: 0;
  font-size: var(--text-small);
  font-weight: 700;
  color: var(--color-error);
}

/* :user-invalid waits until the user has had a go (or pressed Send) */
.field > :user-invalid {
  border-color: var(--color-error);
}

.field > :user-valid {
  border-color: var(--color-accent);
}

/* :has() lets the whole field react to the input inside it */
.field:has(:user-invalid) {
  .field-label {
    color: var(--color-error);
  }

  .error {
    display: block;
  }
}

.field:has(:user-valid) .field-label::after {
  content: " ✓";
  color: var(--color-accent);
}
```

**How it works**

- `.error` hides every message with `display: none`.
- `.field > :user-invalid` gives a wrong field a red border, and
  `.field > :user-valid` gives a correct one a green border.
- `.field:has(:user-invalid)` finds each field that contains a wrong input.
  Inside it, the nested rules turn its label red and show its message with
  `display: block`.
- `.field:has(:user-valid) .field-label::after` adds a green ✓ after the
  label of each correct field.

### Check it works

- Load the Contact page: nothing is red.
- Press **Send message** with the form empty: all four messages appear, the
  labels turn red, and the browser shows its own bubble on the name field.
- Type your name and press Tab: the name label gets a green ✓.
- Type `amina` in the email field and press Tab: it turns red. Add
  `@example.com`: it turns green.
- The radio buttons and the checkbox are green when ticked. The file button is
  a yellow pill.
- Press Tab through the form: each field shows a green focus ring.

### Common mistakes

- **A space in `.field:has(:user-invalid)`.** `.field :has(…)` (with a space)
  means something else: a child of `.field` that has an invalid field.
- **The label's `for` doesn't match the input's `id`.** Clicking the label no
  longer puts the cursor in the field, and screen readers lose the label.
- **Using `:invalid` in the final code.** Visitors see a red form before
  they've done anything.

### Recap

- `:user-invalid` and `:user-valid` react only after the visitor has had a
  go.
- `:has()` lets a parent style itself based on what's inside it.
- Error messages can live in the HTML, hidden, and appear with CSS.
- `accent-color`, `::placeholder`, `::file-selector-button` and
  `:focus-visible` style the rest of the form.

### Test yourself

1. What's the difference between `:invalid` and `:user-invalid`?
2. What does `.field:has(:user-invalid) .error` select?
3. Why does the green ✓ go on the label, not on the input?

**Catch up:** tag `step-6`.

---

## Step 7 · Carousel, focus styles and final checks

**Time:** 4:35–5:00 · **Pages:** Home, then all

**Goal:** a row of testimonials you scroll sideways that stops neatly on each
one, a "Skip to content" link, one clear focus ring for the whole site, and a
final check of everything.

### The idea

**Scroll snap.** A box with `overflow-x: auto` scrolls sideways when its
content is too wide. Add `scroll-snap-type: x mandatory` to the box and
`scroll-snap-align: start` to each slide, and the scrolling always stops with
a slide neatly at the start. We make the row with grid:
`grid-auto-flow: column` puts every item in a new column, and
`grid-auto-columns: min(85%, 28rem)` sets each slide's width. On a phone, 85%
wide leaves the next slide peeking in: a hint that there's more.

Keyboard users need to reach the scrolling box to scroll it with the arrow
keys, so it gets `tabindex="0"` (with the same `biome-ignore` comment as the
cards) and an `aria-label` that names it.

**Coming soon:** previous/next buttons and dots for carousels in pure CSS
(`::scroll-button()` and `::scroll-marker`). Only Chrome has them today.

**The skip link** is the first link on every page. It waits just above the
screen (`transform: translateY(-200%)`) and slides into view when it gets
focus. Keyboard users press Tab once, then Enter, and jump past the menu to
the main content, on every page.

**One focus ring for the whole site.** A single `:focus-visible` rule gives
every link, button, card and carousel the same clear ring. On the green back
of a card, a green ring would disappear, so there we use the light colour.

**Safari note:** by default, Safari's Tab key skips links. Press Option+Tab,
or turn on Safari › Settings › Advanced › "Press Tab to highlight each item".

**Bonus: page transitions.** One rule makes pages fade into each other when
you click a link, with no JavaScript: `@view-transition { navigation: auto; }`.
Chrome and Safari support it. Firefox just changes page normally, so nothing
breaks. We wrap it in `prefers-reduced-motion: no-preference`, which means
"only if the visitor hasn't asked for less motion". It needs a local server
(for example the Live Server extension in Visual Studio Code). It doesn't work when you
double-click the file.

### Build it

**1. In `index.html`, after the "A little about me" `</section>`, paste the
testimonials.**

<!-- snippet paste step-7 finished/index.html -->
```html
      <section class="testimonials">
        <h2>Kind words</h2>
        <p>Scroll sideways to read more.</p>
        <!-- biome-ignore lint/a11y/noNoninteractiveTabindex: keyboard users need to reach the scrolling area to scroll it -->
        <ul class="carousel" tabindex="0" aria-label="Testimonials">
          <li>
            <figure class="testimonial">
              <blockquote>
                <p>
                  Larissa asks great questions and never gives up on a bug. Her
                  pull requests are some of the easiest I review.
                </p>
              </blockquote>
              <figcaption>
                <img src="images/avatar-1.svg" alt="" width="48" height="48">
                <p><strong>Brice Tchoumi</strong> Mentor, coding bootcamp</p>
              </figcaption>
            </figure>
          </li>
          <li>
            <figure class="testimonial">
              <blockquote>
                <p>
                  We built a website together in one weekend. Larissa kept our
                  CSS tidy and explained every change.
                </p>
              </blockquote>
              <figcaption>
                <img src="images/avatar-2.svg" alt="" width="48" height="48">
                <p><strong>Aïcha Mohamadou</strong> Classmate</p>
              </figcaption>
            </figure>
          </li>
          <li>
            <figure class="testimonial">
              <blockquote>
                <p>
                  Larissa turned my old flyer into a simple website that my
                  customers can read on their phones. Fast and friendly.
                </p>
              </blockquote>
              <figcaption>
                <img src="images/avatar-3.svg" alt="" width="48" height="48">
                <p><strong>Paul Ekwalla</strong> Owner, Ekwalla Prints</p>
              </figcaption>
            </figure>
          </li>
        </ul>
      </section>
```

**How it works**

- Each testimonial is a `<figure>`: the quote is a `<blockquote>`, and the
  `<figcaption>` says who said it.
- The avatar has `alt=""` because the person's name is right next to it.

**2. In all four pages, type the skip link** as the very first thing inside
`<body>`.

<!-- snippet type step-7 finished/index.html -->
```html
    <a class="skip-link" href="#main">Skip to content</a>
```

**How it works**

- `href="#main"` jumps to the element with `id="main"`: the `<main>` we
  prepared in step 0.

**3. At the end of `style.css`, type the carousel.**

<!-- snippet type step-7 finished/css/style.css -->
```css
/* ==================================================
   Step 7: Scroll snap, focus styles and final touches
   ================================================== */

/* Testimonials: a row you scroll sideways. Each slide snaps into place */
.testimonials {
  padding-top: var(--space-xl);
}

.carousel {
  display: grid;
  grid-auto-columns: min(85%, 28rem);
  grid-auto-flow: column;
  gap: var(--space-m);
  margin: 0;
  padding: var(--space-xs) var(--space-xs) var(--space-m);
  overflow-x: auto;
  list-style: none;
  scroll-snap-type: x mandatory;

  > li {
    scroll-snap-align: start;
  }
}
```

**How it works**

- `display: grid` with `grid-auto-flow: column` puts every slide in a new
  column, so they form one long row.
- `overflow-x: auto` lets the row scroll sideways. The padding leaves room
  for the cards' shadows.
- `scroll-snap-type: x mandatory` on the row: always stop on a slide.
- `scroll-snap-align: start` on each slide: line up the slide's start with
  the row's start.

**4. Paste the testimonial card.** The big quote mark is a `::before`.

<!-- snippet paste step-7 finished/css/style.css -->
```css
.testimonial {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: 100%;
  margin: 0;
  padding: var(--space-m);
  border: var(--border);
  border-radius: var(--radius);
  background-color: var(--color-surface);
  box-shadow: var(--shadow);

  blockquote {
    position: relative;
    margin: 0 0 var(--space-m);
    padding-top: 2.5rem;
    font-size: 1.125rem;

    /* A big decorative quote mark */
    &::before {
      content: "“";
      position: absolute;
      top: -0.5rem;
      left: 0;
      font-family: var(--font-heading);
      font-size: 5rem;
      line-height: 1;
      color: var(--color-accent);
    }

    p {
      margin: 0;
    }
  }

  figcaption {
    display: flex;
    align-items: center;
    gap: var(--space-s);
    font-size: var(--text-small);

    img {
      border-radius: 50%;
    }

    p {
      margin: 0;
    }

    strong {
      display: block;
      font-size: 1rem;
    }
  }
}
```

**How it works**

- `height: 100%` makes every card as tall as the tallest one.
- `content: "“"` draws a big opening quote mark in our green, placed above
  the quote with `position: absolute`.

**5. Type the skip link and the focus ring.**

<!-- snippet type step-7 finished/css/style.css -->
```css
/* Skip link: waits above the screen until a keyboard user tabs to it */
.skip-link {
  position: absolute;
  top: var(--space-s);
  left: var(--space-s);
  z-index: 100;
  padding: 0.5rem 1rem;
  border: var(--border);
  border-radius: 0.5rem;
  background-color: var(--color-highlight);
  color: var(--color-ink);
  font-weight: 700;
  transform: translateY(-200%);

  &:focus {
    transform: none;
  }
}
```

**How it works**

- `position: absolute` with `top` and `left` places the link in the top left
  corner, above the header (`z-index: 100`).
- `translateY(-200%)` moves it up by twice its own height, out of sight.
- `&:focus` brings it back (`transform: none`) as soon as it gets focus.

<!-- snippet type step-7 finished/css/style.css -->
```css
/* One clear focus ring for every link, button, card and carousel */
:focus-visible {
  outline: 3px solid var(--color-accent);
  outline-offset: 3px;
}

/* On the green back of a card, a green ring would disappear */
.card-back :focus-visible {
  outline-color: var(--color-on-accent);
}
```

**How it works**

- `:focus-visible` on its own applies to every element on the page.
  `outline-offset: 3px` leaves a gap, so the ring doesn't touch the element.
- `.card-back :focus-visible` swaps the colour on the green back of the
  cards. It's more specific than `:focus-visible` alone, so it wins.

**6. Bonus: type the page transitions.**

<!-- snippet type step-7 finished/css/style.css -->
```css
/* Bonus: pages fade into each other (Chrome and Safari; others just switch) */
@media (prefers-reduced-motion: no-preference) {
  @view-transition {
    navigation: auto;
  }
}
```

### Check it works

- On Home, scroll the testimonials sideways (swipe, use a trackpad, or click
  the row and use the arrow keys). Each slide stops neatly at the left edge.
- On any page, press Tab once: a yellow "Skip to content" link appears at the
  top left. Press Enter: you jump to the main content.
- Keep pressing Tab: everything you reach has a green ring.
- Bonus: with Live Server, click between pages in Chrome: they fade.

### Common mistakes

- **`scroll-snap-type` on the slides.** It goes on the scrolling box. The
  slides get `scroll-snap-align`.
- **Nothing scrolls.** `overflow-x: auto` is missing on the box.
- **`outline: none` somewhere.** Then keyboard users can't see where they
  are. Remove it.

### Final checks

Do these before you push. Your project review uses the same list.

1. **Phone width.** In the device toolbar, set the width to 320px. Check
   every page: nothing scrolls sideways, nothing is cut off.
2. **Keyboard only.** Put your mouse away. Tab through every page. Can you
   reach and use everything (menu, cards, Details, dialogs, FAQ, form,
   carousel)? Can you always see where you are?
3. **Reduced motion.** Turn it on in the Rendering panel. Nothing spins or
   slides.
4. **HTML validator.** At [validator.w3.org/nu](https://validator.w3.org/nu/),
   choose "File upload" and check each page. You want zero errors.
5. **Format and lint.** Run `npm run check`. Then commit, push, and check
   that the Lint action on GitHub is green.

### Recap

- Scroll snap makes a sideways row stop neatly on each item.
- A skip link and a clear `:focus-visible` ring make the site easy to use
  with a keyboard.
- `@view-transition` adds page-to-page fades with one rule.

### Test yourself

1. Which element gets `scroll-snap-type`, and which gets
   `scroll-snap-align`?
2. Why is the skip link the first link on the page?
3. Why is `@view-transition` inside
   `@media (prefers-reduced-motion: no-preference)`?

**Catch up:** tag `step-7`. This is the finished site.

---

## Your project

During class, everyone built the same portfolio. Your project is to **make it
yours and put it online** in 2–3 days. You'll:

- replace every placeholder with your real photo, bio, skills and projects
- give it your own colours by changing only the custom properties
- add at least two techniques we didn't build today
- deploy it on GitHub Pages, with the Lint check passing

The full brief and the checklist reviewers use are on the portal. No
JavaScript, and the personal parts must be your own work.

---

## Answers to "Test yourself"

**Step 0**

1. Change `--color-accent` in `:root`. Every rule uses `var(--color-accent)`
   instead of writing the colour, so they all follow.
2. 1.125rem. On a wide screen, `0.95rem + 0.25vw` is bigger than the maximum,
   so `clamp()` stops at the maximum.
3. `.site-footer { p { margin: 0; } }`

**Step 1**

1. An `<img>` can't have pseudo-elements, because it can't contain other
   boxes. The wrapper `<div>` can.
2. That it has `content` (even an empty `content: ""`).
3. No. It's information a visitor needs, so it should be real HTML that
   everyone, including screen reader users, can read.

**Step 2**

1. `commandfor`, with the popover's `id`, and `command`, with what to do, for
   example `toggle-popover`.
2. Changing `width` makes the browser recalculate the page layout on every
   frame. `transform` only moves an already-drawn picture, which is smooth.
3. The nav would be invisible: a closed popover is `display: none` until our
   CSS says otherwise.

**Step 3**

1. `.card` gets `perspective`. `.card-inner` turns.
2. So a tap or the Tab key can focus it, which triggers `:focus-within` and
   flips it. Phones and keyboards have no hover.
3. A media query measures the screen. A container query measures the box the
   component is in.

**Step 4**

1. The style an element starts from at the moment it appears, so a
   transition can animate from there to its normal style.
2. Without it, `display: none` happens straight away when the dialog closes,
   so there's no time to see the fade.
3. Its Close button has `commandfor` with the dialog's `id` and
   `command="close"`. Esc closes it too.

**Step 5**

1. A transition animates a change from A to B when something happens, like a
   hover. An animation runs by itself and can have many steps.
2. Without a `to`, the animation ends at the element's normal style. Each bar
   has its own normal width (`--level`), so one animation works for every
   bar.
3. They all have the same `name="faq"`.

**Step 6**

1. `:invalid` matches straight away, even on an empty form that hasn't been
   touched. `:user-invalid` waits until the visitor has typed and left the
   field, or pressed Send.
2. The error message inside any `.field` that contains a field the user got
   wrong.
3. An `<input>` can't have pseudo-elements, so we add the ✓ to its label.

**Step 7**

1. The scrolling box gets `scroll-snap-type`. Each slide gets
   `scroll-snap-align`.
2. So a keyboard user reaches it with one Tab press, before the menu.
3. So the fade only happens for visitors who haven't asked for less motion.

---

## Coming soon (not in every browser yet)

| Feature                                 | What it does                                          |
| --------------------------------------- | ----------------------------------------------------- |
| `::details-content`, `interpolate-size` | Smoothly animate a `<details>` opening to its height  |
| `closedby` on `<dialog>`                | Close a dialog by clicking outside it                 |
| `content` on `::marker`                 | Use any text or emoji as a list bullet (not Safari)   |
| `::scroll-button()`, `::scroll-marker`  | Carousel buttons and dots in pure CSS                 |

## Words we used

- **Accordion:** a list of sections where opening one closes the others.
- **Cascade:** the rule that, between two equally specific rules, the later
  one wins.
- **Container:** an element that its children can measure with `@container`.
- **Custom property:** a named value, like `--color-accent`, used with
  `var()`.
- **Design token:** a custom property that holds a design decision, like a
  colour, a font or a size.
- **Keyframes:** the steps of an animation.
- **Modal:** a window that blocks the rest of the page until you close it.
- **Pseudo-class:** a state an element can be in, like `:hover`,
  `:focus-visible`, `:user-invalid` or `:popover-open`.
- **Pseudo-element:** a box CSS adds without HTML, like `::before`,
  `::after`, `::marker`, `::backdrop` or `::placeholder`.
- **Specificity:** how precise a selector is. The more specific rule wins.
- **Top layer:** a layer above the whole page, where open popovers and modal
  dialogs live.
