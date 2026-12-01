# Review checklist: Advanced HTML & CSS portfolio

Grade each check **Pass** or **Fail**, and write one sentence for every Fail.
The project is accepted when all ten checks pass. A Fail on a check marked ⛔
means automatic rejection: stop the review there.

Every student's repository contains the code we wrote together in class. That
is expected and is not a problem. Judge the personal content, the theme and
the extra techniques.

| #    | Check                                 | How to check it                                                                                                                                                                                                                                                                                  |
| ---- | ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1 ⛔ | **CI is set up and green**            | The repository has `.github/workflows/lint.yml` (Super-Linter). The Lint check on the pull request is green.                                                                                                                                                                                     |
| 2    | **Pull request and live site**        | Both links open. The live site's four pages load with their CSS, fonts and images (no broken paths).                                                                                                                                                                                             |
| 3    | **Real content, no placeholders**     | Real photo, name, bio, skills, timeline, testimonials and FAQ. The Bash projects, NYT replica, Whitepace and Morent are all there, each with a working live link and code link. No "Larissa", no `example.com` links, no placeholder SVGs.                                                       |
| 4    | **Own colour theme via tokens only**  | The colours are different from the class site. In `css/style.css`, colours are only defined inside `:root`; the rest of the file uses `var(--…)`.                                                                                                                                                |
| 5    | **Every class technique still works** | Phone width: the menu opens and closes. Desktop: normal nav. Cards flip on hover, on tap and with Tab. Details opens and closes a dialog. Skill bars grow. Only one FAQ answer opens at a time. Empty Send shows the error messages. The carousel snaps. The skip link appears on the first Tab. |
| 6    | **Two extra techniques**              | The `README.md` has an "Extra techniques" section listing at least two. Both work, come from the menu (or were approved), and weren't covered in class.                                                                                                                                          |
| 7 ⛔ | **No JavaScript**                     | No `<script>` tags, no `.js` files and no `on…=` attributes anywhere in the repository.                                                                                                                                                                                                          |
| 8    | **HTML validator: zero errors**       | Each of the four live pages, checked at validator.w3.org/nu, shows zero errors. Warnings are fine.                                                                                                                                                                                               |
| 9    | **Phone and desktop**                 | At 320px wide, no page scrolls sideways and nothing is cut off or overlapping. At desktop width, the layout uses the space well.                                                                                                                                                                 |
| 10   | **Keyboard and reduced motion**       | With the keyboard only, every interactive part on every page can be reached and used, and the focus is always visible. With reduced motion on, nothing spins or slides, including the extras.                                                                                                    |

**AI policy:** if you think the personal content or the extras are
AI-generated, don't grade it. Flag it to the instructor and follow the Rebase
AI policy process.
