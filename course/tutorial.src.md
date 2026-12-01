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

@@ start | starter/index.html | <!doctype html> | EOF | read @@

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

@@ step-0 | finished/css/style.css | Step 0: Setup ^1 | /* Base styles */ | type @@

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

@@ step-0 | finished/css/style.css | /* Base styles */ | /* Header, written with nesting */ | paste @@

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

@@ step-0 | finished/css/style.css | /* Header, written with nesting */ | .page-intro { | type @@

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

@@ step-0 | finished/css/style.css | .page-intro { | EOF | paste @@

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

@@ step-1 | finished/index.html | <section class="hero"> | |    </main> | paste @@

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

@@ step-1 | finished/css/style.css | /* Home: hero */ | Step 1: Pseudo-elements ^1 | paste @@

**How it works**

- `.hero` is a grid. On screens 48rem (768px) and wider, it gets two columns:
  `1.3fr 1fr` makes the text column a bit wider than the photo column.
- `.hero mark` replaces the default yellow with our highlight token and
  rounds its corners. `color: inherit` keeps the heading's text colour.
- `.button` makes a pill-shaped link. `.button-ghost` is a second, lighter
  style for the less important button.

**3. Type the underline under the nav links.** For now it just appears and
disappears. In step 2 we make it grow smoothly.

@@ step-1 | finished/css/style.css | Step 1: Pseudo-elements ^1 | /* Blob behind | type @@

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

@@ step-1 | finished/css/style.css | /* Blob behind | /* "Open to work" badge | type @@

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

@@ step-1 | finished/css/style.css | /* "Open to work" badge | /* An arrow added | type @@

**How it works**

- `.badge` is positioned absolutely inside `.hero-photo`, near the bottom
  left, and hangs over the photo's edge (`left: -1rem`).
- `&::before` is the green dot: an empty `inline-block` box, 0.65rem square,
  made round by `border-radius: 50%`. `margin-right` leaves space before the
  text.

**6. Type an arrow made of text.**

@@ step-1 | finished/css/style.css | /* An arrow added | /* Big first letter */ | type @@

**How it works**

- This time `content` holds text: a space and an arrow. It appears at the end
  of every `.text-link`, so you never have to type the arrow in your HTML.

**7. Type the drop cap and the selection colours.**

@@ step-1 | finished/css/style.css | /* Big first letter */ | /* Colours of selected text */ | type @@

**How it works**

- `::first-letter` selects only the first letter of the paragraph.
- `float: left` lets the next lines of text wrap around the big letter.
- `font-size: 3.6em` makes it 3.6 times the paragraph's text size.
  `line-height: 0.8` stops it from pushing the lines apart.

@@ step-1 | finished/css/style.css | /* Colours of selected text */ | EOF | type @@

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

@@ step-2 | finished/index.html | <header class="site-header"> | =</header> | paste @@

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

@@ step-2 | finished/css/style.css | /* Motion: starts fast | =--ease-out | type @@

**How it works**

- `cubic-bezier()` takes four numbers that shape the speed curve. You don't
  need to understand the numbers: this curve starts fast and ends slowly.
  Sites like [easings.net](https://easings.net/) show curves you can copy.

**3. Replace the nav underline rule from step 1** with this version. It swaps
`opacity` for `transform`, and adds a transition.

@@ step-2 | finished/css/style.css | /* Underline under the nav links */ | /* Blob behind | type @@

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

@@ step-2 | finished/css/style.css | Step 2: Popover menu ^1 | /* On phones, the open menu | type @@

**How it works**

- The first rule styles three things at once: the span and its two
  pseudo-elements. Each one is a 1.5rem by 3px rounded bar.
- `.menu-icon` gets `position: relative`. Its `::before` and `::after` are
  absolute, moved 0.5rem up (`top: -0.5rem`) and 0.5rem down
  (`top: 0.5rem`). Three bars: a hamburger.

**5. Type the open menu panel and its Close button.**

@@ step-2 | finished/css/style.css | /* On phones, the open menu | /* On bigger screens | type @@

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

@@ step-2 | finished/css/style.css | /* On bigger screens | /* Buttons move | type @@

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

@@ step-2 | finished/css/style.css | /* Buttons move | EOF | type @@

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

@@ step-3 | finished/projects.html | Things I have built so far ^1 | =</p> | paste @@

**2. After the intro's `</section>`, type the grid and the first card.** Look
at the structure: `.card` › `.card-inner` › two `.card-face`s.

@@ step-3 | finished/projects.html | <ul class="project-grid"> | =|        </li> | type @@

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

@@ step-3 | finished/projects.html | |        <li> | =|      </ul> | paste @@

**4. At the end of `style.css`, type some 2D transforms around the site:** a
tilted badge, buttons that shrink when pressed, and a slanted bar under each
page title.

@@ step-3 | finished/css/style.css | Step 3: Transforms ^1 | /* Projects grid. | type @@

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

@@ step-3 | finished/css/style.css | /* Projects grid. | /* The card lifts | type @@

**How it works**

- `repeat(auto-fit, minmax(16rem, 1fr))` makes as many columns as fit, each at
  least 16rem wide. Three on a laptop, one on a phone, with no media query.
- `> li` (nested) means "each `li` directly inside the grid".
  `container-type: inline-size` turns each one into a container that the card
  inside can measure.
- `.project-featured` stretches from the first column line to the last
  (`1 / -1`), so it's as wide as the whole grid.

**6. Type the card, the part that turns, and the flip.**

@@ step-3 | finished/css/style.css | /* The card lifts | /* Both faces share | type @@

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

@@ step-3 | finished/css/style.css | /* Both faces share | /* The back starts | type @@

**How it works**

- `grid-area: 1 / 1` stacks both faces in the same cell, so the card is as
  tall as the taller face.
- `backface-visibility: hidden` hides each face when it's turned away from
  you.
- `overflow: hidden` clips the screenshot to the face's rounded corners.
- The rest styles the front: the image with a line under it, the title, and
  the short tag line.

**8. Type the back face.**

@@ step-3 | finished/css/style.css | /* The back starts | |.tech-list { | type @@

**How it works**

- `transform: rotateY(180deg)` turns the back face around before we start.
  When `.card-inner` turns 180° too, the two turns add up to 360°, so the back
  faces us the right way round.
- A flex column with `justify-content: center` puts the content in the middle
  of the green face.

**Paste the tech tags and the links** after it.

@@ step-3 | finished/css/style.css | |.tech-list { | /* When the card's column | paste @@

**How it works**

- `border: 2px solid currentColor` draws each tag's border in the text colour.
  `currentColor` is a handy keyword: on the green back, it's the light text
  colour.
- `color: inherit` on the links makes them use the same light colour as the
  rest of the back face.

**9. Type the container query.**

@@ step-3 | finished/css/style.css | /* When the card's column | /* Less motion: no 3D spin | type @@

**How it works**

- These rules apply to any card whose container (its `li`) is at least 36rem
  wide. Only the featured card is that wide, and only on bigger screens.
- The front becomes a grid with two columns: picture (3 parts) and text (2
  parts). The image fills its column (`height: 100%`, `object-fit: cover`)
  and gets a line on its right instead of underneath.
- The title gets bigger, and the back gets more padding and bigger text.

**10. Type the reduced-motion rule.**

@@ step-3 | finished/css/style.css | /* Less motion: no 3D spin | EOF | type @@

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

@@ step-4 | finished/projects.html | class="details-button" ^1 | =</button> | type @@

**How it works**

- `commandfor="dialog-mboa"` points to the dialog we're about to add, which
  has `id="dialog-mboa"`. `command="show-modal"` opens it as a modal.

**Paste it into the other three cards** and change `commandfor` to
`dialog-flowdesk`, `dialog-kribi` and `dialog-shell`.

**2. After the grid's closing `</ul>`, type the first dialog.**

@@ step-4 | finished/projects.html | id="dialog-mboa" ^1 | =</dialog> | type @@

**How it works**

- `aria-labelledby="dialog-mboa-title"` points to the dialog's heading, which
  has `id="dialog-mboa-title"`. Screen readers announce that name when the
  dialog opens.
- The Close button reuses the `close-button` class from step 2, with
  `command="close"`.
- `alt=""` on the image means "decorative": the same picture is already on the
  card, so screen readers can skip it.

**3. Paste the other three dialogs** after it, before `</main>`.

@@ step-4 | finished/projects.html | id="dialog-flowdesk" ^1 | |    </main> | paste @@

**4. At the end of `style.css`, paste the Details button style.**

@@ step-4 | finished/css/style.css | Step 4: Dialogs ^1 | /* The dialog box | paste @@

**5. Type the dialog box and its backdrop.**

@@ step-4 | finished/css/style.css | /* The dialog box | /* Reuse the Close | type @@

**How it works**

- `width: min(40rem, 100% - 2rem)` keeps the dialog readable on a laptop and
  inside the screen on a phone.
- The extra top padding (`--space-xl`) leaves room for the Close button.
- `&::backdrop` darkens the page behind the dialog: 60% of our ink colour.

**6. Type the Close button position.**

@@ step-4 | finished/css/style.css | /* Reuse the Close | /* Closed: see-through | type @@

**How it works**

- In step 2, a media query hides `.close-button` on big screens. Here,
  `.project-dialog .close-button` (two classes) is more specific than
  `.close-button` (one class), so it wins: the dialog's Close button stays
  visible on every screen.
- `position: absolute` with `top` and `right` puts it in the dialog's top
  right corner.

**7. Type the animation: closed, open, and where the opening starts.**

@@ step-4 | finished/css/style.css | /* Closed: see-through | /* The same idea slides | type @@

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

@@ step-4 | finished/css/style.css | /* The same idea slides | |  .project-dialog::backdrop, ^2 | type @@

**How it works**

- `:popover-open` is a pseudo-class that matches only while the menu is open,
  so this never touches the desktop nav.
- `@starting-style` starts the open menu 100% of its own width to the right,
  off the screen. The transition slides it into place.
- We only animate the opening: when you tap a link, the menu closes straight
  away and the next page loads.

**9. Type the reduced-motion rule.**

@@ step-4 | finished/css/style.css | |  .project-dialog::backdrop, ^2 | EOF | type @@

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

@@ step-5 | finished/about.html | <div class="about-columns"> | =|      </div> | paste @@

**How it works**

- Each skill is a list item with a name, a level in words and an empty
  `<span class="skill-bar">`. The words matter: they tell everyone, including
  screen reader users, what the bar shows.
- The timeline is an ordered list (`<ol>`), because the events happen in
  order. `<time datetime="2026-10">` gives each date in a format computers
  understand.

**2. Paste the "learning next" list.**

@@ step-5 | finished/about.html | <h2>What I'm learning next</h2> ^1 | <section class="about-section faq"> | paste @@

**3. Paste the FAQ.** Every `<details>` has `name="faq"`. The first one is
`open`.

@@ step-5 | finished/about.html | <section class="about-section faq"> | =|      </section> | paste @@

**How it works**

- `name="faq"` on all four makes them one accordion.
- `open` on the first one shows its answer when the page loads.

**4. At the end of `style.css`, paste the About page layout.**

@@ step-5 | finished/css/style.css | Step 5: Keyframe ^1 | /* Skill bars. | paste @@

**5. Type the skill bars and their keyframes.**

@@ step-5 | finished/css/style.css | /* Skill bars. | /* Timeline: | type @@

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

@@ step-5 | finished/css/style.css | /* Timeline: | /* Coloured bullets */ | type @@

**How it works**

- `.timeline` has `position: relative` and padding on the left, to make room
  for the line and the dots.
- `&::before` on the list is the line: 3px wide, from the top to the bottom
  of the list (`top` and `bottom` both set).
- Each `li` has `position: relative`, and its `&::before` is a yellow dot
  with an ink border, moved 2.5rem to the left to sit on the line.

**7. Type the coloured bullets.**

@@ step-5 | finished/css/style.css | /* Coloured bullets */ | /* FAQ. | type @@

**How it works**

- `li::marker` selects each bullet. We make it green and a bit bigger
  (`1.4em` means 1.4 times the text size).

**8. Type the FAQ.**

@@ step-5 | finished/css/style.css | /* FAQ. | /* Less motion: no growing | type @@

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

@@ step-5 | finished/css/style.css | /* Less motion: no growing | EOF | type @@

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

@@ step-6 | finished/contact.html | <div class="contact-layout"> | =|      </div> | paste @@

Now look closely at one field. Every field has the same three parts: a
label, an input and a hidden error message.

@@ step-6 | finished/contact.html | <div class="field"> | =|          </div> | read @@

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

@@ step-6 | finished/css/style.css | Step 6: A form ^1 | /* The form. accent-color | paste @@

**3. Type the form rule.** One `accent-color` line paints every radio and
checkbox.

@@ step-6 | finished/css/style.css | /* The form. accent-color | |.field { | type @@

**How it works**

- `accent-color: var(--color-accent)` on the form colours every radio button
  and checkbox inside it green when ticked.
- The nested `.button` rule fixes our link-style button for a real `<button>`:
  `font: inherit` uses the page font (buttons don't by default),
  `justify-self: start` stops it stretching across the grid, and
  `cursor: pointer` shows it's clickable.

**4. Paste the field styles.**

@@ step-6 | finished/css/style.css | |.field { | ::placeholder { | paste @@

**How it works**

- `.field > input` means "an input directly inside a `.field`". The radios and
  the checkbox are inside labels, not directly inside `.field`, so they keep
  their own look.

**5. Type the placeholder, the focus ring and the file button.**

@@ step-6 | finished/css/style.css | ::placeholder { | /* A clear ring | type @@

@@ step-6 | finished/css/style.css | /* A clear ring | /* The "Browse" | type @@

@@ step-6 | finished/css/style.css | /* The "Browse" | /* Error messages | type @@

**How it works**

- `::placeholder` with `opacity: 1`: Firefox makes placeholders see-through
  by default, so we set it back to fully visible and use our muted colour.
- `outline` with `outline-offset` draws a 3px green ring just outside the
  field when you reach it with the keyboard.
- `::file-selector-button` styles the "Choose file" button like a small
  yellow pill.

**6. Type the validation styles.** This is the heart of the step.

@@ step-6 | finished/css/style.css | /* Error messages | EOF | type @@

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

@@ step-7 | finished/index.html | <section class="testimonials"> | =|      </section> | paste @@

**How it works**

- Each testimonial is a `<figure>`: the quote is a `<blockquote>`, and the
  `<figcaption>` says who said it.
- The avatar has `alt=""` because the person's name is right next to it.

**2. In all four pages, type the skip link** as the very first thing inside
`<body>`.

@@ step-7 | finished/index.html | class="skip-link" | <header class="site-header"> | type @@

**How it works**

- `href="#main"` jumps to the element with `id="main"`: the `<main>` we
  prepared in step 0.

**3. At the end of `style.css`, type the carousel.**

@@ step-7 | finished/css/style.css | Step 7: Scroll snap ^1 | |.testimonial { | type @@

**How it works**

- `display: grid` with `grid-auto-flow: column` puts every slide in a new
  column, so they form one long row.
- `overflow-x: auto` lets the row scroll sideways. The padding leaves room
  for the cards' shadows.
- `scroll-snap-type: x mandatory` on the row: always stop on a slide.
- `scroll-snap-align: start` on each slide: line up the slide's start with
  the row's start.

**4. Paste the testimonial card.** The big quote mark is a `::before`.

@@ step-7 | finished/css/style.css | |.testimonial { | /* Skip link: | paste @@

**How it works**

- `height: 100%` makes every card as tall as the tallest one.
- `content: "“"` draws a big opening quote mark in our green, placed above
  the quote with `position: absolute`.

**5. Type the skip link and the focus ring.**

@@ step-7 | finished/css/style.css | /* Skip link: | /* One clear focus ring | type @@

**How it works**

- `position: absolute` with `top` and `left` places the link in the top left
  corner, above the header (`z-index: 100`).
- `translateY(-200%)` moves it up by twice its own height, out of sight.
- `&:focus` brings it back (`transform: none`) as soon as it gets focus.

@@ step-7 | finished/css/style.css | /* One clear focus ring | /* Bonus: | type @@

**How it works**

- `:focus-visible` on its own applies to every element on the page.
  `outline-offset: 3px` leaves a gap, so the ring doesn't touch the element.
- `.card-back :focus-visible` swaps the colour on the green back of the
  cards. It's more specific than `:focus-visible` alone, so it wins.

**6. Bonus: type the page transitions.**

@@ step-7 | finished/css/style.css | /* Bonus: | EOF | type @@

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
