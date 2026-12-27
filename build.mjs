import { build } from 'esbuild';
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const assets = require('@sdkxyx/rich-table-render/assets');
mkdirSync('dist', { recursive: true });
// The plugin itself, which only registers the content script. `joplin` is a global the app gives it; `npm run api` fetches the declarations.
await build({ entryPoints: ['src/index.ts'], outfile: 'dist/index.js', bundle: true, platform: 'browser', format: 'iife', target: 'chrome120', logLevel: 'warning', alias: { api: './api/index.ts', 'api/types': './api/types.ts' } });
copyFileSync('manifest.json', 'dist/manifest.json');
// A Joplin plugin loads its content script as a CommonJS module with a `default` export.
await build({ entryPoints: ['src/markdownItContentScript.ts'], outfile: 'dist/markdownItContentScript.js', bundle: true, platform: 'node', format: 'cjs', target: 'node18', logLevel: 'warning' });
const mount = await build({ entryPoints: ['src/joplin-mount.ts'], write: false, bundle: true, platform: 'browser', format: 'iife', target: 'chrome120', logLevel: 'warning' });
// One file: the viewer adds plugin scripts to the page as they come, so a second file could run before the package's global exists.
writeFileSync('dist/joplin-mount.js', `${readFileSync(assets.script, 'utf8')};
${mount.outputFiles[0].text}`);
copyFileSync(assets.themeDefaults, 'dist/theme-defaults.css');
copyFileSync(assets.css, 'dist/rich-table.css');
console.log('built');
