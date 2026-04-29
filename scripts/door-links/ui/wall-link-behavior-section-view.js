import { ensureDefaultState } from "../core/flag-utils.js";
import {
	collectLinkedWallIds
} from "../model/wall-link-view-model.js";
import {
	addSelectedWallsToBehavior,
	selectLinkedWallPlaceables
} from "../controllers/wall-link-actions-controller.js";
import { enterWallPickMode } from "./wall-picker.js";
import { buildWallEntry } from "./wall-link-entry-view.js";
import { readLinksFromDOM } from "./wall-link-dom-reader.js";
import { CONTAINER_CLASS } from "./wall-link-view-constants.js";

export function buildBehaviorSection(behaviorName, behaviorDef, wallIds, doorDoc, scene, onLinksChanged) {
	const section = document.createElement("div");
	section.classList.add("dl-behavior-section");
	section.dataset.behavior = behaviorName;

	const { count, wallList } = appendBehaviorSectionChrome(section, behaviorDef, wallIds);

	function updateCount() {
		const rows = wallList.querySelectorAll(".dl-wall-entry");
		count.textContent = `(${rows.length})`;
	}

	function handleRemove(_wallId, _behavior) {
		updateCount();
		onLinksChanged();
	}

	for (const wallId of wallIds) {
		const wallDoc = scene.walls.get(wallId);
		if (!wallDoc) continue;
		wallList.appendChild(buildWallEntry(wallDoc, behaviorName, doorDoc, handleRemove));
	}

	bindPickButton(section, wallList, {
		behaviorName,
		doorDoc,
		onLinksChanged,
		updateCount,
		handleRemove
	});
	bindAddSelectedButton(section, wallList, {
		behaviorDef,
		doorDoc,
		onLinksChanged,
		updateCount,
		handleRemove
	});
	bindSelectAllButton(section, wallList, scene);

	return section;
}

function appendBehaviorSectionChrome(section, behaviorDef, wallIds) {
	const header = document.createElement("div");
	header.classList.add("dl-behavior-section__header");
	const icon = document.createElement("i");
	icon.className = behaviorDef.icon;
	const title = document.createElement("span");
	title.classList.add("dl-behavior-section__title");
	title.textContent = behaviorDef.label;
	const count = document.createElement("span");
	count.classList.add("dl-behavior-section__count");
	count.textContent = `(${wallIds.length})`;

	const headerActions = document.createElement("span");
	headerActions.classList.add("dl-behavior-section__header-actions");
	headerActions.append(
		createHeaderButton("dl-select-all", "fa-solid fa-arrows-to-dot", "Select all linked walls on canvas"),
		createHeaderButton("dl-add-selected", "fa-solid fa-object-group", "Add selected walls"),
		createHeaderButton("dl-pick-wall", "fa-solid fa-crosshairs", "Pick from canvas")
	);
	header.append(icon, title, count, headerActions);
	section.appendChild(header);

	const desc = document.createElement("p");
	desc.classList.add("dl-behavior-section__desc");
	desc.textContent = behaviorDef.description;
	section.appendChild(desc);

	const wallList = document.createElement("div");
	wallList.classList.add("dl-behavior-section__walls");
	section.appendChild(wallList);

	return { count, wallList };
}

function createHeaderButton(actionClass, iconClass, title) {
	const button = document.createElement("button");
	button.type = "button";
	button.classList.add("dl-header-btn", actionClass);
	button.innerHTML = `<i class="${iconClass}"></i>`;
	button.title = title;
	return button;
}

function bindPickButton(section, wallList, {
	behaviorName,
	doorDoc,
	onLinksChanged,
	updateCount,
	handleRemove
}) {
	section.querySelector(".dl-pick-wall")?.addEventListener("click", (event) => {
		event.stopPropagation();
		enterWallPickMode({
			sourceDoorId: doorDoc.id,
			getExcludeIds: () => collectLinkedWallIds(readLinksFromDOM(section.closest(`.${CONTAINER_CLASS}`))),
			onPick: async (wallDoc) => {
				await ensureDefaultState(wallDoc);
				wallList.appendChild(buildWallEntry(wallDoc, behaviorName, doorDoc, handleRemove));
				updateCount();
				onLinksChanged();
			},
			onUnpick: (wallDoc) => {
				const container = section.closest(`.${CONTAINER_CLASS}`);
				const entry = container?.querySelector(`.dl-wall-entry[data-wall-id="${wallDoc.id}"]`);
				if (!entry) return;
				entry.remove();
				for (const sec of container.querySelectorAll(".dl-behavior-section")) {
					const rows = sec.querySelectorAll(".dl-wall-entry");
					sec.querySelector(".dl-behavior-section__count").textContent = `(${rows.length})`;
				}
				onLinksChanged();
			}
		});
	});
}

function bindAddSelectedButton(section, wallList, {
	behaviorDef,
	doorDoc,
	onLinksChanged,
	updateCount,
	handleRemove
}) {
	section.querySelector(".dl-add-selected")?.addEventListener("click", async (event) => {
		event.stopPropagation();
		const controlled = canvas.walls?.controlled ?? [];
		if (controlled.length === 0) {
			ui.notifications?.warn("No walls selected. Select walls on the canvas first.");
			return;
		}

		const result = await addSelectedWallsToBehavior({
			controlled,
			sourceDoorId: doorDoc.id,
			currentLinks: readLinksFromDOM(section.closest(`.${CONTAINER_CLASS}`)),
			ensureDefaultState
		});

		for (const doc of result.addedDocs) {
			wallList.appendChild(buildWallEntry(doc, section.dataset.behavior, doorDoc, handleRemove));
		}

		if (result.addedCount > 0) {
			updateCount();
			onLinksChanged();
			ui.notifications?.info(`Added ${result.addedCount} wall(s) to ${behaviorDef.label}.`);
		} else {
			ui.notifications?.warn("No eligible walls in selection (doors and already-linked walls are excluded).");
		}
	});
}

function bindSelectAllButton(section, wallList, scene) {
	section.querySelector(".dl-select-all")?.addEventListener("click", (event) => {
		event.stopPropagation();
		const ids = [...wallList.querySelectorAll(".dl-wall-entry")].map((element) => element.dataset.wallId);
		selectLinkedWallPlaceables({
			wallIds: ids,
			getWall: (id) => scene.walls.get(id),
			canvasWalls: canvas.walls,
			notifications: ui.notifications
		});
	});
}
