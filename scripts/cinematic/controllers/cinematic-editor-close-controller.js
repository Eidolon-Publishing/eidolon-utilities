export async function promptUnsavedChangesAction({ DialogClass = globalThis.Dialog } = {}) {
	return new Promise((resolve) => {
		new DialogClass({
			title: "Unsaved Changes",
			content: "<p>You have unsaved cinematic changes.</p>",
			buttons: {
				save: { label: "Save & Close", icon: '<i class="fas fa-save"></i>', callback: () => resolve("save") },
				discard: { label: "Discard", icon: '<i class="fas fa-trash"></i>', callback: () => resolve("discard") },
				cancel: { label: "Cancel", icon: '<i class="fas fa-times"></i>', callback: () => resolve("cancel") },
			},
			default: "cancel",
			close: () => resolve("cancel"),
		}).render(true);
	});
}

export async function resolveCinematicEditorClose({
	dirty,
	force = false,
	flushPending = null,
	save = null,
	DialogClass = globalThis.Dialog,
} = {}) {
	flushPending?.();

	if (!dirty || force) return { proceed: true, action: "close" };

	const action = await promptUnsavedChangesAction({ DialogClass });
	if (action === "cancel") return { proceed: false, action };
	if (action === "save") await save?.();
	return { proceed: true, action };
}
