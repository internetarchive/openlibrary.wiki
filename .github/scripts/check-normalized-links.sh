#!/usr/bin/env bash
set -euo pipefail

if ! command -v rg >/dev/null 2>&1; then
    echo "check-normalized-links: rg is required but not installed."
    exit 1
fi

if [ "$#" -eq 0 ]; then
    exit 0
fi

failed=0

# Disallow relative markdown doc links like:
# - (foo.md)
# - (./foo.md)
# - (../foo.md)
relative_matches="$(rg --pcre2 -nH '\]\((?!https?://|mailto:|#|/)(?:\./|\.\./)?[^)]+\.md(?:#[^)]+)?\)' "$@" || true)"
if [ -n "$relative_matches" ]; then
    echo "Found relative markdown links. Use root-absolute paths like /developers/quick-start.md instead:"
    echo "$relative_matches"
    failed=1
fi

# Disallow root-absolute docs links without .md for our docs sections.
missing_ext_matches="$(rg --pcre2 -nH '\]\(/(?:advanced|developers|designers|everyone|projects)(?![^)#]*\.md(?:#|\)|$))[^)]*\)' "$@" || true)"
if [ -n "$missing_ext_matches" ]; then
    echo "Found root-absolute docs links missing .md suffix:"
    echo "$missing_ext_matches"
    failed=1
fi

if [ "$failed" -ne 0 ]; then
    exit 1
fi

