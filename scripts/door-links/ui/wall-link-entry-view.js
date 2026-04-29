import { getAllBehaviors } from "../core/behavior-registry.js";
import { getDefaultState } from "../core/flag-utils.js";
import {
	classifyWall,
	formatWallCoords,
	shortWallId
} from "../model/wall-link-view-model.js";
import { highlightWall } from "./wall-highlight.js";

export function buildWallEntry(wallDoc, behaviorName, doorDoc, onRemove) {
	const row = document.createElement("div");
	row.classList.add("dl-wall-entry");
	row.dataset.wallId = wallDoc.id;
	row.style.cursor = "pointer";
	row.title = "Click to select on canvas";
	row.addEventListener("click", () => {
		const placeable = wallDoc.object;
		if (!placeable) return;
		canvas.walls?.activate();
		if (placeable.controlled) {
			placeable.release();
		} else {
			placeable.control({ releaseOthers: !globalThis.keyboard?.isModifierActive(KeyboardManager.MODIFIER_KEYS.SHIFT) });
		}
	});

	const { label: wallType, cssClass: pillClass } = classifyWall(wallDoc);
	row.classList.add(pillClass);
	row.title = wallType;

	const info = document.createElement("div");
	info.classList.add("dl-wall-entry__info");

	const coords = document.createElement("span");
	coords.classList.add("dl-wall-entry__coords");
	coords.textContent = `#${shortWallId(wallDoc.id)}  ${formatWallCoords(wallDoc)}`;
	info.appendChild(coords);

	const defaultState = getDefaultState(wallDoc);
	if (defaultState) {
		const badge = document.createElement("span");
		badge.classList.add("dl-wall-entry__defaults");
		badge.textContent = `L:${defaultState.light} M:${defaultState.move} S:${defaultState.sight} Snd:${defaultState.sound}`;
		info.appendChild(badge);
	}

	const actions = document.createElement("span");
	actions.classList.add("dl-wall-entry__actions");

	const highlightBtn = document.createElement("button");
	highlightBtn.type = "button";
	highlightBtn.classList.add("dl-wall-entry__btn");
	highlightBtn.innerHTML = '<i class="fa-solid fa-eye"></i>';
	highlightBtn.title = "Highlight on canvas";
	highlightBtn.addEventListener("click", (event) => {
		event.stopPropagation();
		const placeable = wallDoc.object;
		if (!placeable) return;
		highlightWall(placeable, { color: getAllBehaviors().get(behaviorName)?.highlightColor ?? 0xFF6B2B });
	});

	const removeBtn = document.createElement("button");
	removeBtn.type = "button";
	removeBtn.classList.add("dl-wall-entry__btn", "dl-wall-entry__btn--remove");
	removeBtn.innerHTML = '<i class="fa-solid fa-xmark"></i>';
	removeBtn.title = "Remove link";
	removeBtn.addEventListener("click", (event) => {
		event.stopPropagation();
		row.remove();
		onRemove(wallDoc.id, behaviorName);
	});

	actions.append(highlightBtn, removeBtn);
	row.append(info, actions);
	return row;
}
