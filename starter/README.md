# My portfolio

This is the starter project for the **Advanced HTML & CSS** class at Rebase
Code Camp. In class we turn it into a four-page portfolio site (Home, About,
Projects and Contact) with HTML and CSS only. There is no JavaScript.

## What's in here

- `index.html`, `about.html`, `projects.html` and `contact.html` are the four
  pages. They already link to the style sheet.
- `css/style.css` is the style sheet. It starts empty: we write it together.
- `images/` holds placeholder images. Replace them with your own in the
  project.

## Open the site

Open `index.html` in your browser.

The bonus page transitions at the end of step 7 only work when the site comes
from a local server, for example the Live Server extension in Visual Studio
Code.

## Formatting and linting

Every pull request runs [Super-Linter](https://github.com/super-linter/super-linter)
on GitHub. It uses [Biome](https://biomejs.dev/) to check the HTML and CSS
formatting and the CSS rules. Format your files before you push, or the check
fails.

Set it up once:

1. Install [Node.js](https://nodejs.org/) (the LTS version).
2. In this folder, run `npm install`. This installs Biome for this project.
3. In Visual Studio Code, install the **Biome** extension when it's suggested.
   The settings in `.vscode/` format your HTML and CSS every time you save.

Then you can run these commands at any time:

- `npm run format` formats every file.
- `npm run check` shows any formatting or CSS problems.

Super-Linter fails on Biome warnings as well as errors. We switch off one
Biome rule, `noDescendingSpecificity`, in `biome.json`: it raises false alarms
when two unrelated elements both use `::before` or `::after`.

Super-Linter also looks for copied code with jscpd. Every page repeats the same
header and footer, because HTML can't share them without JavaScript, so
`.github/linters/.jscpd.json` skips HTML files (and the SVG images). It only
reports copied blocks of about a dozen lines or more.

## Credits

The images are simple SVG placeholders drawn for this class. The fonts are
[Bricolage Grotesque](https://fonts.google.com/specimen/Bricolage+Grotesque)
and [DM Sans](https://fonts.google.com/specimen/DM+Sans) from Google Fonts.
