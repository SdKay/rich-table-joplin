// Playwright is not a dependency of this project (it brings a browser): it is taken from where the script is run.
import { createRequire } from 'node:module';
const { chromium } = createRequire(process.cwd() + '/')('playwright');
const b = await chromium.launch();
const page = await b.newPage({ viewport: { width: 720, height: 420 } });
const errors = []; page.on('pageerror', e => errors.push(String(e.message).split('\n')[0]));
page.on('response', r => { if (r.status() >= 400) errors.push(r.status() + ' ' + r.url().split('/').pop()); });
await page.goto('file://' + new URL('../../out/viewer.html', import.meta.url).pathname + '');
await page.waitForSelector('.rich-table-embed table', { timeout: 6000 }); await page.waitForTimeout(500);
const state = () => page.evaluate(() => ({ active: document.querySelector('.bt-sheet-tab-active')?.textContent, cell: document.querySelector('tbody td')?.textContent, hiddenSource: getComputedStyle(document.querySelector('.joplin-source')).display, code: document.querySelectorAll('.bt-td pre').length }));
console.log('drawn   :', JSON.stringify(await state()));
await page.locator('.bt-sheet-tab', { hasText: '蔬菜' }).click();
await page.waitForFunction(() => document.querySelector('tbody td')?.textContent === '韭菜');
console.log('switched:', JSON.stringify(await state()));
// the viewer replaces its content when the note changes: the observer in joplin-mount.js draws what is new, and leaves this alone
await page.evaluate(() => { document.body.appendChild(document.createElement('p')).textContent = 'a later paragraph'; });
await page.waitForTimeout(400);
console.log('after a DOM change elsewhere:', JSON.stringify(await state()));
console.log('errors:', errors);
await page.screenshot({ path: new URL('../../out/viewer.png', import.meta.url).pathname });
await b.close();
