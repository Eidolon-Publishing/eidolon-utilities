import { collectLinkedWallIds } from "../model/wall-link-view-model.js";

export async function addSelectedWallsToBehavior({
	controlled = [],
	sourceDoorId,
	currentLinks = {},
	ensureDefaultState = async () => {}
} = {}) {
	const excludeIds = collectLinkedWallIds(currentLinks);
	const addedDocs = [];

	for (const wallPlaceable of controlled) {
		const doc = wallPlaceable?.document;
		if (!doc || doc.id === sourceDoorId) continue;
		if (excludeIds.has(doc.id)) continue;

		await ensureDefaultState(doc);
		excludeIds.add(doc.id);
		addedDocs.push(doc);
	}

	return {
		addedDocs,
		addedCount: addedDocs.length
	};
}

export async function recaptureLinkedWallDefaults({
	links = {},
	getWall,
	captureDefaultState = async () => {}
} = {}) {
	let count = 0;
	for (const wallIds of Object.values(links)) {
		for (const wallId of wallIds) {
			const wallDoc = getWall?.(wallId);
			if (!wallDoc) continue;
			await captureDefaultState(wallDoc);
			count++;
		}
	}

	return { count };
}

export function selectLinkedWallPlaceables({
	wallIds = [],
	getWall,
	canvasWalls = globalThis.canvas?.walls,
	notifications = globalThis.ui?.notifications
} = {}) {
	if (!Array.isArray(wallIds) || wallIds.length === 0) {
		notifications?.info?.("No walls to select.");
		return { selected: 0, deselected: false };
	}

	canvasWalls?.activate?.();
	const placeables = wallIds.map((id) => getWall?.(id)?.object).filter(Boolean);
	const allSelected = placeables.length > 0 && placeables.every((placeable) => placeable.controlled);

	if (allSelected) {
		for (const placeable of placeables) placeable.release();
		return { selected: 0, deselected: true };
	}

	canvasWalls?.releaseAll?.();
	let selected = 0;
	for (const placeable of placeables) {
		placeable.control({ releaseOthers: false });
		selected++;
	}
	notifications?.info?.(`Selected ${selected} wall(s).`);
	return { selected, deselected: false };
}

export function highlightLinkedWalls({
	links = {},
	getWall,
	behaviors,
	highlightWall,
	defaultColor = 0xFF6B2B
} = {}) {
	let highlighted = 0;
	for (const [name, wallIds] of Object.entries(links)) {
		const color = behaviors?.get?.(name)?.highlightColor ?? defaultColor;
		for (const wallId of wallIds) {
			const wallDoc = getWall?.(wallId);
			const placeable = wallDoc?.object;
			if (!placeable) continue;
			highlightWall(placeable, { color });
			highlighted++;
		}
	}
	return { highlighted };
}
