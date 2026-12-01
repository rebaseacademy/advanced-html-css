# Project: Make the portfolio yours and ship it

**Course:** Advanced HTML & CSS · **Time:** 2–3 days after class
**Rebase Code Camp** · _Skills Over Certificates_

## The goal

In class, everyone built the same portfolio for a made-up developer, Larissa
Mbarga. Now turn it into **your** portfolio, the one you'll send to employers,
and put it online.

You keep everything we built together, you make it look and sound like you,
and you add two new techniques of your own choice.

## What you hand in

On the portal, submit two links:

1. **The pull request** on GitHub with your work. The **Lint** check
   (Super-Linter) must be green.
2. **The live site** on GitHub Pages, for example
   `https://your-username.github.io/portfolio/`.

## Requirements

### 1. Your real content

Replace every placeholder:

- your own photo (a real photo, not the SVG), name, bio and timeline
- your real skills and levels
- the projects you've built at Rebase so far, with a screenshot, a short
  description and working links (live site and code) for each:
  - your Bash projects
  - the New York Times layout replica
  - Whitepace (SaaS landing page)
  - Morent (car rental site)
- your own testimonials (from a classmate, a mentor or anyone you've helped)
  and your own FAQ answers
- your real GitHub, LinkedIn and email links in the footer and on the Contact
  page

Search your files for `Larissa`, `example.com` and `.svg` before you submit.
Nothing from the placeholder should be left.

### 2. Your own colour theme

Give the site your own colours **by changing the custom properties in `:root`
only**. Don't add colours anywhere else in the CSS. You may also change the
fonts in `:root`. Check that text stays easy to read on its background.

### 3. Everything from class still works

The phone menu, the flip cards, the project dialogs, the skill bars, the
timeline, the FAQ, the contact form errors, the carousel, the skip link and
the focus rings must all still work, on a phone and on a laptop.

### 4. At least two extra techniques

Add **at least two** techniques we didn't build in class. Choose from the menu
below, or ask your instructor before you use something else.

In your `README.md`, add a section called **Extra techniques** that lists each
one and says which page it's on.

### 5. No JavaScript

No `<script>` tags, no `.js` files and no `onclick`-style attributes. Use HTML
and CSS only, as in class.

### 6. Online, with passing checks

- The repository has the **Lint** workflow from the starter
  (`.github/workflows/lint.yml`), and it passes on your pull request.
  **No CI means automatic rejection.** Run `npm run check` before you push to
  catch problems early.
- Super-Linter also checks the wording of your `README.md`. It prefers some
  terms over others, for example `site` rather than `website`,
  `Visual Studio Code` rather than `VS Code` and `style sheet` rather than
  `stylesheet`. If the Lint check fails on `NATURAL_LANGUAGE`, open its log:
  it tells you which word to change.
- The site is deployed on **GitHub Pages**: in your repository, go to
  Settings › Pages, choose "Deploy from a branch" and pick your branch and the
  `/ (root)` folder. Keep all paths relative (`css/style.css`, not
  `/css/style.css`), or your CSS and images won't load on GitHub Pages.
- Every page passes the [W3C HTML validator](https://validator.w3.org/nu/)
  with **zero errors**. Keep all your CSS in `css/style.css`: the validator
  also checks CSS written inside your HTML (in `<style>` tags), and it doesn't
  know some newer properties yet, such as `container-type`.

### 7. Works for everyone

- It works on a phone 320px wide (nothing scrolls sideways or gets cut off)
  and on a desktop.
- You can use every part of it with the keyboard only, and you can always see
  where the focus is.
- With "reduce motion" turned on, nothing spins or slides, including your
  extra techniques.

## Menu of extra techniques

Each one must work without JavaScript, work with the keyboard if people can
interact with it, and respect reduced motion if it moves.

| Technique                                       | Ideas and tips                                                                                                                                                                                                                                                                                                |
| ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Tooltip with anchor positioning and popover** | A small `popover` opened by a button with `commandfor`, placed next to its button with `anchor-name`, `position-anchor` and `position-area`. Anchor positioning works in all current browsers. Opening a tooltip on hover (`interestfor`) isn't in every browser yet, so open it on click.                    |
| **Scroll-driven or entrance animation**         | Sections that fade in as you scroll, with `animation-timeline: view()`. This isn't in every browser yet, so put it inside `@supports (animation-timeline: view())` and make sure content is fully visible without it. Or a staggered entrance animation on page load with `@keyframes` and `animation-delay`. |
| **Dark/light theme switch**                     | A checkbox, and `:root:has(#theme:checked) { … }` that swaps your colour tokens. Without JavaScript the page can't remember the choice, so it resets on every page. That's fine. Make sure both themes are readable.                                                                                          |
| **Image gallery in a `<dialog>`**               | Small screenshots of a project that open a large version in a dialog with `command="show-modal"`.                                                                                                                                                                                                             |
| **`clip-path` shapes**                          | Your photo in a hexagon or a blob, or a section with a slanted or wavy edge.                                                                                                                                                                                                                                  |
| **CSS counters**                                | Number your timeline or your projects automatically with `counter-reset`, `counter-increment` and `content: counter(…)`.                                                                                                                                                                                      |
| **Gradient border with a pseudo-element**       | A colourful border made by a `::before` with a gradient sitting just behind the card.                                                                                                                                                                                                                         |
| **Page-to-page view transitions**               | Go further than the class bonus: give elements a `view-transition-name` so, for example, the header stays still while the content changes. Chrome and Safari only, so pages must still work normally in Firefox.                                                                                              |
| **Hover-reveal**                                | A caption or extra details that slide over an image on hover **and** on focus, for example on your About photo or in a gallery. (The project cards already flip, so choose another element.)                                                                                                                  |

## Optional: make the contact form really send

`action="#"` only reloads the page. To receive messages without writing a
server, you can use a free form service such as
[Formspree](https://formspree.io/), [Web3Forms](https://web3forms.com/) or
[FormSubmit](https://formsubmit.co/). Each gives you an address to put in
`action`, and you change the form to `method="post"`. Check their current free
plan, and read their instructions: some don't accept file uploads on the free
plan. This is optional and not graded.

## Rebase AI policy

Work that is flagged as AI-generated is rejected, and its author is suspended
for one month. You may reuse the code we wrote together in class (every
student has it). **Your content, your theme and your extra techniques must be
your own work.**

## How it's graded

Reviewers use the checklist on the portal. You can use it to check your own
work before you submit. Every check must pass.
