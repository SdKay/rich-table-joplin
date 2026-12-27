// The plugin's main script. All it does is register the content script that draws the blocks.
import joplin from 'api';
import { ContentScriptType } from 'api/types';

joplin.plugins.register({
	onStart: async function () {
		await joplin.contentScripts.register(ContentScriptType.MarkdownItPlugin, 'rich-table', './markdownItContentScript.js');
	},
});
