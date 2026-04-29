import { getAllBehaviors } from "../core/behavior-registry.js";
import {
	captureDefaultState,
	getDoorLinks,
	setDoorLinks
} from "../core/flag-utils.js";
import {
	pruneDoorLinks
} from "../model/wall-link-view-model.js";
import {
	highlightLinkedWalls,
	recaptureLinkedWallDefaults
} from "../controllers/wall-link-actions-controller.js";
import { highlightWall } from "./wall-highlight.js";
import { buildBehaviorSection } from "./wall-link-behavior-section-view.js";
import { readLinksFromDOM } from "./wall-link-dom-reader.js";
import { CONTAINER_CLASS } from "./wall-link-view-constants.js";

export { readLinksFromDOM } from "./wall-link-dom-reader.js";
export { CONTAINER_CLASS } from "./wall-link-view-constants.js";

export function buildDoorLinksContent(doc, scene, refreshFn) {
	const container = document.createElement("div");
	container.classList.add(CONTAINER_CLASS);

	const rawLinks = getDoorLinks(doc);
	const { links, pruned } = pruneDoorLinks(rawLinks, (id) => scene.walls.has(id));
	if (pruned) setDoorLinks(doc, links);

	const behaviors = getAllBehaviors();

	const onLinksChanged = () => {
		const currentLinks = readLinksFromDOM(container);
		setDoorLinks(doc, currentLinks);
	};

	for (const [name, def] of behaviors) {
		const wallIds = links[name] ?? [];
		container.appendChild(buildBehaviorSection(name, def, wallIds, doc, scene, onLinksChanged));
	}

	const recaptureBtn = document.createElement("button");
	recaptureBtn.type = "button";
	recaptureBtn.classList.add("dl-btn", "dl-btn--recapture");
	recaptureBtn.innerHTML = '<i class="fa-solid fa-camera-rotate"></i> Re-capture defaults';
	recaptureBtn.title = "Snapshot current wall properties as the closed-door default for all linked walls";
	recaptureBtn.addEventListener("click", async (event) => {
		event.stopPropagation();
		const currentLinks = readLinksFromDOM(container);
		const result = await recaptureLinkedWallDefaults({
			links: currentLinks,
			getWall: (wallId) => scene.walls.get(wallId),
			captureDefaultState
		});
		ui.notifications?.info(`Re-captured defaults for ${result.count} linked wall(s).`);
		refreshFn();
	});
	container.appendChild(recaptureBtn);

	highlightLinkedWalls({
		links,
		getWall: (wallId) => scene.walls.get(wallId),
		behaviors: getAllBehaviors(),
		highlightWall
	});

	const syncSelection = (wallPlaceable, controlled) => {
		const id = wallPlaceable.document?.id ?? wallPlaceable.id;
		const entry = container.querySelector(`.dl-wall-entry[data-wall-id="${id}"]`);
		if (entry) entry.classList.toggle("dl-wall-entry--selected", controlled);
	};
	const selectionHookId = Hooks.on("controlWall", syncSelection);
	container._dlSelectionHookId = selectionHookId;

	for (const entry of container.querySelectorAll(".dl-wall-entry")) {
		const wallDoc = scene.walls.get(entry.dataset.wallId);
		if (wallDoc?.object?.controlled) entry.classList.add("dl-wall-entry--selected");
	}

	return container;
}
