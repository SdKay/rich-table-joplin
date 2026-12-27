// Runs in the note viewer. The package's script has already defined `window.RichTable`.
// The viewer sets the note's text colour and ground on its body; the table follows them (the page's theme is read again
// before each mounting, so a change of Joplin's theme is followed once the viewer redraws).
declare const RichTable: {
	installThemeFromPage(doc?: Document): () => void;
	watchEmbeds(root: ParentNode, options?: { beforeMount?: () => void }): { schedule(): void; observe(): void };
};

const watcher = RichTable.watchEmbeds(document, { beforeMount: () => { RichTable.installThemeFromPage(document); } });
watcher.schedule();
// The viewer replaces its content when the note changes.
watcher.observe();
