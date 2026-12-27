# rich-table-joplin

Draws ` ```rich-table ` blocks in Joplin's note viewer. Read-only. `src/markdownItContentScript.ts` is a markdown-it content script
that writes a placeholder where a block is (wrapped as `joplin-editable`, with the block kept as `joplin-source`, so the rich-text
editor does not lose it); `src/joplin-mount.ts` runs in the viewer and draws the placeholders.

Status: a prototype. Run in Joplin 3.7.27 on Windows: the plugin loads, the viewer draws the blocks with their sources hidden,
and an edit saved from the rich-text editor leaves every block byte for byte. Not checked: that Joplin follows a change of its
theme by redrawing the viewer (the table is coloured when it is mounted), other platforms, and mobile.

To try it, build, set Options → Plugins → advanced settings → Development plugins to this repository's `dist/` folder (the
project root is not enough), and restart Joplin.

The colours are the page's: before each mounting, `installThemeFromPage` reads the text colour, the ground and the font that
the viewer gives its body, and derives the lines and tints from them, so a dark theme gives a dark table. No `--joplin-*`
variable is used. Joplin writes its theme as `--joplin-<property>` variables for a plugin's own panels (`useThemeCss.ts`); the
note's style sheet (`noteStyle.ts`) puts the values into the rules, and no code that sets those variables in the note viewer
was found, so the table does not depend on them.

## Build and check

1. `npm install` takes `@sdkxyx/rich-table-render` from npm. To try an unpublished change to that package, build it in the `rich-table` repository and run `npm install ../rich-table/packages/render --no-save`; without `--no-save` the link would be written into `package.json`.
2. Then `npm run api` (takes Joplin's API declarations from the generator package on npm into `api/`),
   `npm run typecheck`, `npm run build` (writes `dist/`).
3. `npm run simulate` renders a note with markdown-it and the content script and writes `out/viewer.html`, `out/note.html`.
4. From a folder that has Playwright: `node /path/to/rich-table-joplin/scripts/browser/view.mjs` draws the page and switches sheets;
   `roundtrip.mjs` checks that the rich-text editor's HTML-to-Markdown step gives back the block unchanged.

Cells are drawn by the package's small built-in Markdown (emphasis, code, links, lists, tasks, quotes, code blocks without colour; no maths): the viewer script cannot reach the markdown-it
instance, which is in the content script.

## License

[AGPL-3.0](LICENSE). The table format, the renderer and the editing layer are the packages of
[rich-table](https://github.com/SdKay/rich-table); the Obsidian plugin is
[obsidian-rich-table](https://github.com/SdKay/obsidian-rich-table).
