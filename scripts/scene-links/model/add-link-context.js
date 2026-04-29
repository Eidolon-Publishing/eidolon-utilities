import { localize } from "../../time-triggers/core/utils.js";

export function buildAddLinkContext({
	currentScene,
	scenes,
	localizeFn = localize
} = {}) {
	const groups = buildSceneGroups(scenes, currentScene?.id);
	return {
		groups,
		hasScenes: groups.some((group) => group.scenes.length > 0),
		sceneName: currentScene?.name ?? "",
		labels: buildAddLinkLabels(localizeFn)
	};
}

export function buildSceneGroups(scenes, excludeId = null) {
	const groupMap = new Map();

	for (const scene of scenes ?? []) {
		if (scene.id === excludeId) continue;
		const path = getFolderPath(scene) || "— No Folder —";
		if (!groupMap.has(path)) groupMap.set(path, []);
		groupMap.get(path).push({ id: scene.id, name: scene.name });
	}

	return [...groupMap.keys()]
		.sort((a, b) => a.localeCompare(b))
		.map((path) => ({
			path,
			scenes: groupMap.get(path).sort((a, b) => a.name.localeCompare(b.name))
		}));
}

export function getFolderPath(scene) {
	const parts = [];
	let folder = scene?.folder;
	while (folder) {
		parts.unshift(folder.name);
		folder = folder.folder;
	}
	return parts.join(" / ");
}

function buildAddLinkLabels(localizeFn) {
	return {
		target: localizeFn("EIDOLON.SceneLinks.Target", "Target Scene"),
		label: localizeFn("EIDOLON.SceneLinks.Label", "Label"),
		reverseLink: localizeFn(
			"EIDOLON.SceneLinks.AddDialog.ReverseLink",
			"Also add reverse link on target scene"
		),
		reverseLabel: localizeFn("EIDOLON.SceneLinks.AddDialog.ReverseLabel", "Reverse label"),
		add: localizeFn("EIDOLON.SceneLinks.AddLink", "Add Link"),
		cancel: localizeFn("EIDOLON.SceneLinks.Cancel", "Cancel"),
		browseTitle: localizeFn("EIDOLON.SceneLinks.Picker.Browse", "Browse scenes by folder"),
		uuidTitle: localizeFn("EIDOLON.SceneLinks.Picker.UUID", "Enter scene ID or UUID"),
		sidebarTitle: localizeFn("EIDOLON.SceneLinks.Picker.Sidebar", "Click a scene in the sidebar"),
		sidebarWaiting: localizeFn(
			"EIDOLON.SceneLinks.Picker.SidebarWaiting",
			"Click a scene in the Scenes sidebar…"
		)
	};
}
