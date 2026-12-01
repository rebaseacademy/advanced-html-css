#!/usr/bin/env bash
# Run Super-Linter (same settings as .github/workflows/lint.yml) on every tag.
# Usage: superlinter-all-tags.sh <work-dir> [tags...]
# Each tag is cloned into <work-dir>/<tag> and linted there.
set -u
here="$(cd "$(dirname "$0")" && pwd)"
repo="$here/../.."
work="$1"
shift
tags=("$@")
if [ ${#tags[@]} -eq 0 ]; then
	tags=(start step-0 step-1 step-2 step-3 step-4 step-5 step-6 step-7)
fi
mkdir -p "$work"
for tag in "${tags[@]}"; do
	dir="$work/$tag"
	if [ ! -d "$dir" ]; then
		git clone -q "$repo" "$dir"
	fi
	git -C "$dir" fetch -q --tags origin
	git -C "$dir" checkout -q --force "$tag"
	docker run --rm --platform linux/amd64 \
		-e RUN_LOCAL=true -e DEFAULT_BRANCH=main -e LOG_LEVEL=INFO \
		-e VALIDATE_CSS=false -e VALIDATE_CSS_PRETTIER=false \
		-e VALIDATE_HTML_PRETTIER=false -e VALIDATE_JSON_PRETTIER=false \
		-e IGNORE_GITIGNORED_FILES=true \
		-e FILTER_REGEX_EXCLUDE='(^|/)course/tutorial(\.src)?\.md$' \
		-v "$dir":/tmp/lint ghcr.io/super-linter/super-linter:slim-v9.0.0 \
		>"$work/$tag.log" 2>&1
	status=$?
	failed=$(grep -a -o "Errors found in [A-Z_]*" "$work/$tag.log" | sed 's/Errors found in //' | sort -u | tr '\n' ' ')
	echo "$tag: exit $status ${failed:+FAILED: $failed}"
done
