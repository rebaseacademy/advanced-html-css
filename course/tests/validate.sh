#!/usr/bin/env bash
# Run the W3C Nu HTML Checker on the four pages. Prints errors and warnings.
here="$(cd "$(dirname "$0")" && pwd)"
cd "$here/../.." || exit 1
# The finished site, then the starter pages
java -jar "$here/node_modules/vnu-jar/build/dist/vnu.jar" --format gnu --also-check-css \
	finished/index.html finished/about.html finished/projects.html finished/contact.html \
	starter/index.html starter/about.html starter/projects.html starter/contact.html index.html 2>&1
