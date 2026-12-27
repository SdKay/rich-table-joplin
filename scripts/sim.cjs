// A stand-in for Joplin's viewer, written from its documentation: markdown-it plus the plugin's `default(context)`.
const MarkdownIt = require('markdown-it');
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const out = path.join(root, 'out');
fs.mkdirSync(out, { recursive: true });
const dark = process.argv[2] === 'dark';
const theme = dark ? { color: '#dddddd', background: '#2d3136', url: '#7cb5ff' } : { color: '#32373f', background: '#ffffff', url: '#155baf' };
const script = require(path.join(root, 'dist/markdownItContentScript.js')).default();
const md = new MarkdownIt({ html: true });
script.plugin(md, {});
const assets = (typeof script.assets === 'function' ? script.assets({}) : script.assets);
const block = ['---', 'version: 3', 'active_sheet: s_1', 'sheets:', '  - id: s_1', '    name: 水果', '    columns:', '      - { id: c_a, name: 名称 }', '      - { id: c_b, name: 数量, type: number }', '    rows:',
  '      - id: r_1', '        cells:', '          c_a: |-', '            ```python', '            x = "<b>&</b>"', '            ```', '          c_b: 3', '  - id: s_2', '    name: 蔬菜', '    columns:', '      - { id: c_a, name: 名称 }', '    rows:', '      - { id: r_1, cells: { c_a: 韭菜 } }', '---'].join('\n');
const note = `# 笔记\n\n前文。\n\n\`\`\`rich-table\n${block}\n\`\`\`\n\n\`\`\`js\nconst x = 1\n\`\`\`\n\n后文。\n`;
const html = md.render(note);
fs.writeFileSync(path.join(out, 'note.html'), html); fs.writeFileSync(path.join(out, 'note.md'), note); fs.writeFileSync(path.join(out, 'block.txt'), block);
const files = assets.map(a => a.name);
const page = `<!doctype html><html><head><meta charset="utf-8"><style>body{font-family:Roboto,sans-serif;color:${theme.color};background-color:${theme.background};padding:16px;max-width:680px}a{color:${theme.url}}</style>` +
  files.filter(f => f.endsWith('.css')).map(f => `<link rel="stylesheet" href="../dist/${f}">`).join('') + `</head><body>${html}` +
  files.filter(f => f.endsWith('.js')).map(f => `<script src="../dist/${f}"></script>`).join('') + '</body></html>';
fs.writeFileSync(path.join(out, dark ? 'viewer-dark.html' : 'viewer.html'), page);
console.log('assets:', files.join(', '));
console.log('editable wrappers:', (html.match(/class="joplin-editable"/g) || []).length, '| plain js fence kept:', html.includes('language-js'));
