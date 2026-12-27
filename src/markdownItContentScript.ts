// Rich Table in Joplin's note viewer. What is Joplin's here is the shape of a markdown-it content script and the
// `joplin-editable` wrapper its rich-text editor needs; the fence rule, finding the text, the placeholder and drawing it are the packages'.
import { richTableFence } from '@sdkxyx/rich-table-render/placeholder';

const FILES = ['theme-defaults.css', 'rich-table.css', 'joplin-mount.js'];

export default function () {
	return {
		plugin(markdownIt: any) {
			// The rich-text editor turns the HTML back into Markdown when it saves; without the source kept beside the placeholder the
			// block would be lost. The close marker starts with a line break of its own, so the trailing one in the source is left out
			// (Joplin's Mermaid rule does the same).
			richTableFence(markdownIt, {
				wrap: (placeholder, source) => `<div class="joplin-editable"><pre class="joplin-source" hidden data-joplin-language="rich-table" `
					+ `data-joplin-source-open="\`\`\`rich-table&#10;" data-joplin-source-close="&#10;\`\`\`&#10;">${markdownIt.utils.escapeHtml(source.trimEnd())}</pre>`
					+ `${placeholder}</div>`,
			});
		},
		assets() {
			return FILES.map(name => ({ name }));
		},
	};
}
