#!/bin/sh
# The type declarations of Joplin's plugin API, which `src/index.ts` is checked against. They are Joplin's, so they are not
# kept here: this takes them from the plugin generator's package on npm into `api/`.
set -e
SCRATCH=$(mktemp -d)
trap 'rm -rf "$SCRATCH"' EXIT
(cd "$SCRATCH" && npm pack generator-joplin@3.7.2 --silent >/dev/null && tar xzf generator-joplin-3.7.2.tgz)
rm -rf api
mkdir -p api
cp -r "$SCRATCH/package/generators/app/templates/api/." api/
cp "$SCRATCH/package/generators/app/templates/api_index.ts" api/index.ts
