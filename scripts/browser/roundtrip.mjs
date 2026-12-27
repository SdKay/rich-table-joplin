// Playwright is not a dependency of this project (it brings a browser): it is taken from where the script is run.
import { createRequire } from 'node:module';
const { chromium } = createRequire(process.cwd() + '/')('playwright');
import { readFileSync } from 'node:fs';
const html = readFileSync(new URL('../../out/note.html', import.meta.url), 'utf8');
const original = readFileSync(new URL('../../out/note.md', import.meta.url), 'utf8');
const b = await chromium.launch(); const page = await b.newPage();
await page.setContent(`<body>${html}</body>`);
// What Joplin's rich-text editor does when it saves: for every .joplin-editable, write open + the source text + close.
const restored = await page.evaluate(() => [...document.querySelectorAll('.joplin-editable')].map(el => {
  const s = el.querySelector('.joplin-source');
  return s.dataset.joplinSourceOpen + s.textContent + s.dataset.joplinSourceClose;
}));
await b.close();
// the original fence, as it stands in the note (open fence line .. close fence line, with a trailing newline like the editor writes)
const start = original.indexOf('```rich-table'); const end = original.indexOf('\n```\n', start) + 5;
const fence = original.slice(start, end);
console.log('blocks restored:', restored.length);
console.log('byte-identical to the fence in the note:', restored[0] === fence);
if (restored[0] !== fence) { console.log(JSON.stringify(restored[0].slice(0, 80))); console.log(JSON.stringify(fence.slice(0, 80))); }
{
  const a = restored[0], bb = fence;
  let i = 0; while (i < a.length && a[i] === bb[i]) i++;
  console.log('lengths', a.length, bb.length, '| first difference at', i, JSON.stringify(a.slice(i - 10, i + 25)), 'vs', JSON.stringify(bb.slice(i - 10, i + 25)));
}
