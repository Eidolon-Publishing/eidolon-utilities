import { escapeHtml } from "../../time-triggers/core/utils.js";
import { MODULE_ID } from "../../time-triggers/core/constants.js";

export async function promptExternalChangesAction({ DialogClass = globalThis.Dialog } = {}) {
	return new Promise((resolve) => {
		new DialogClass({
			title: "External Changes Detected",
			content: "<p>The scene's cinematic data was modified externally. Overwrite with your changes?</p>",
			buttons: {
				overwrite: { label: "Overwrite", icon: '<i class="fas fa-save"></i>', callback: () => resolve("overwrite") },
				reload: { label: "Reload", icon: '<i class="fas fa-sync"></i>', callback: () => resolve("reload") },
				cancel: { label: "Cancel", icon: '<i class="fas fa-times"></i>', callback: () => resolve("cancel") },
			},
			default: "cancel",
			close: () => resolve("cancel"),
		}).render(true);
	});
}

export async function saveCinematicFromEditor({
	scene,
	state,
	loadState,
	flushPending = null,
	DialogClass = globalThis.Dialog,
	notifications = globalThis.ui?.notifications,
	logger = globalThis.console,
} = {}) {
	if (!scene || !state) return { status: "missing-scene", state };

	flushPending?.();

	if (state.isStale(scene)) {
		const action = await promptExternalChangesAction({ DialogClass });
		if (action === "reload") {
			return {
				status: "reloaded",
				state: loadState(scene, state.activeCinematicName),
				dirty: false,
				resetHistory: true,
				notify: "Cinematic reloaded from scene.",
			};
		}
		if (action !== "overwrite") return { status: "cancelled", state };
	}

	try {
		await state.save(scene);
		return {
			status: "saved",
			state: loadState(scene, state.activeCinematicName),
			dirty: false,
			notify: "Cinematic saved.",
		};
	} catch (err) {
		logger?.error?.(`${MODULE_ID} | Cinematic save failed`, err);
		notifications?.error?.("Failed to save cinematic data.");
		return { status: "failed", state, error: err };
	}
}

export async function playCinematicFromEditor({
	sceneId,
	cinematicName,
	api = globalThis.game?.modules?.get?.(MODULE_ID)?.api?.cinematic,
	notifications = globalThis.ui?.notifications
} = {}) {
	if (!api?.play) {
		notifications?.warn?.("Cinematic API not available.");
		return false;
	}
	await api.play(sceneId, cinematicName);
	return true;
}

export async function resetCinematicTrackingFromEditor({
	sceneId,
	cinematicName,
	api = globalThis.game?.modules?.get?.(MODULE_ID)?.api?.cinematic,
	notifications = globalThis.ui?.notifications
} = {}) {
	if (!api?.reset) return false;
	await api.reset(sceneId, cinematicName);
	notifications?.info?.("Cinematic tracking reset.");
	return true;
}

export async function exportCinematicJsonFromEditor({
	data,
	clipboard = globalThis.navigator?.clipboard,
	DialogClass = globalThis.Dialog,
	notifications = globalThis.ui?.notifications,
	escape = escapeHtml
} = {}) {
	const json = JSON.stringify(data, null, 2);
	try {
		if (!clipboard?.writeText) throw new Error("Clipboard API unavailable.");
		await clipboard.writeText(json);
		notifications?.info?.("Cinematic JSON copied to clipboard.");
		return { copied: true, json };
	} catch {
		new DialogClass({
			title: "Cinematic JSON",
			content: `<textarea style="width:100%;height:300px;font-family:monospace;font-size:0.8rem">${escape(json)}</textarea>`,
			buttons: { ok: { label: "Close" } },
		}).render(true);
		return { copied: false, json };
	}
}
