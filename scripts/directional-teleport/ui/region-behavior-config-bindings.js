import { buildFolderPath } from "../model/region-picker-index.js";
import { activateDirectionPills } from "./direction-pill-controller.js";
import { activateRegionPicker } from "./region-picker-controller.js";

export function bindDirectionalTeleportConfigInteractions(app, element) {
	const containers = element.querySelectorAll(".eidutil-direction-pills");
	if (containers.length) {
		const eventSelect = element.querySelector('select[name="system.event"]');
		for (const container of containers) activateDirectionPills(container, eventSelect);
	}

	const currentScene = app.document?.parent?.parent;
	const currentSceneId = currentScene?.id;
	const currentSceneFolder = buildFolderPath(currentScene?.folder);
	const pickers = element.querySelectorAll(".eidutil-region-picker");
	for (const picker of pickers) activateRegionPicker(picker, currentSceneId, currentSceneFolder);
}
