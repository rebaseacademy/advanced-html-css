# Advanced HTML & CSS: reference repository

The reference code for the **Advanced HTML & CSS** class at Rebase Code Camp.
In class, students build a four-page portfolio site (Home, About, Projects and
Contact) with HTML and CSS only. There is no JavaScript.

**Live site:** <https://rebaseacademy.github.io/advanced-html-css/>

## What's in here

- `starter/` is the project students start from: the four HTML pages, already
  linked to an empty style sheet, the placeholder images and the lint setup.
- `finished/` is the finished site, with all its files.
- `course/` holds the instructor materials: the tutorial (`tutorial.pdf` and
  `tutorial.md`), the project brief, the review checklist and the scripts that
  build and test them. See `course/README.md`.

## Start the class

1. Download this repository as a ZIP file (**Code** › **Download ZIP**) and
   unzip it.
2. Copy the `starter` folder to where you keep your projects and rename it
   `portfolio`. This is your project.
3. Follow the "Formatting and linting" set-up in `portfolio/README.md`.

## Fallen behind?

Each step of the class has a tag: `start`, `step-0`, `step-1` and so on up to
`step-7`. In each tag, `finished/` holds the whole site as it is at the end of
that step.

To catch up:

1. On GitHub, open **Tags** and download the ZIP file of the last step you
   finished.
2. From its `finished/` folder, copy the files you need into your project.
3. Carry on with the next step.

## Linting

This repository runs the same Super-Linter check as the starter. The
`biome.json` at the root applies to both folders. It skips
`starter/biome.json`, which only takes effect once the starter is copied out
as a project of its own. The duplicate-code check (jscpd) skips `starter/`, because
its set-up files repeat the ones at the root.
