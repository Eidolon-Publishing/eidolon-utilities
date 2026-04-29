import { buildTagSelector, parseSelector } from "../core/selectors.js";
import { resolveSelector as resolveSelectorDefault } from "../core/resolver.js";

export function createPlaceablePickerState(options = {}) {
	return {
		selections: [...(options.selections ?? [])],
		placeableType: options.placeableType ?? "Tile",
		tagMode: options.tagMode ?? "any"
	};
}

export function addTagSelectorToPickerState(state, rawTags) {
	const raw = typeof rawTags === "string" ? rawTags.trim() : "";
	if (!raw) return false;

	const tags = raw.split(",").map((tag) => tag.trim()).filter(Boolean);
	if (tags.length === 0) return false;

	const selector = buildTagSelector(tags, state.tagMode);
	if (!selector || state.selections.includes(selector)) return false;

	state.selections.push(selector);
	return true;
}

export function addIdSelectorToPickerState(state, docId) {
	const selector = buildIdSelector(docId);
	if (!selector || state.selections.includes(selector)) return false;

	state.selections.push(selector);
	return true;
}

export function toggleIdSelectorInPickerState(state, docId) {
	const selector = buildIdSelector(docId);
	if (!selector) return false;

	const index = state.selections.indexOf(selector);
	if (index >= 0) {
		state.selections.splice(index, 1);
	} else {
		state.selections.push(selector);
	}
	return true;
}

export function removePickerSelectionAt(state, index) {
	if (!Number.isInteger(index) || index < 0 || index >= state.selections.length) return false;
	state.selections.splice(index, 1);
	return true;
}

export function getPickerSelectedIds(selections, resolveSelector = resolveSelectorDefault) {
	const ids = new Set();
	for (const selector of selections) {
		const parsed = parseSelector(selector);
		if (parsed.type === "id") {
			ids.add(parsed.value);
			continue;
		}

		const resolved = resolveSelector(selector);
		if (resolved?.placeables) {
			for (const { doc } of resolved.placeables) {
				if (doc?.id) ids.add(doc.id);
			}
		}
	}
	return ids;
}

export function createPlaceablePickerViewModel({
	state,
	tilePlaceables = [],
	resolveSelector = resolveSelectorDefault
}) {
	const selectedIds = getPickerSelectedIds(state.selections, resolveSelector);
	const tiles = tilePlaceables.map((tile, index) => {
		const doc = tile.document;
		const id = doc.id;
		const name = doc.texture?.src
			? doc.texture.src.split("/").pop().replace(/\.[^.]+$/, "")
			: `Tile ${index + 1}`;

		return {
			id,
			name: name.length > 20 ? `${name.slice(0, 18)}...` : name,
			thumbnailSrc: doc.texture?.src ?? null,
			selected: selectedIds.has(id)
		};
	});

	return {
		selections: state.selections,
		selectionCount: state.selections.length,
		tagModeIsAny: state.tagMode === "any",
		tagModeIsAll: state.tagMode === "all",
		tagPreviewCount: 0,
		tiles,
		tileCount: tiles.length
	};
}

export function getTagPreviewMessage({ rawTags, tagMode, tagger, sceneId }) {
	const raw = typeof rawTags === "string" ? rawTags.trim() : "";
	if (!raw) return "";

	const tags = raw.split(",").map((tag) => tag.trim()).filter(Boolean);
	if (tags.length === 0) return "";
	if (!tagger) return "Tagger not available";

	const matches = tagger.getByTag(tags, {
		sceneId,
		matchAny: tagMode === "any"
	});
	const count = matches?.length ?? 0;
	return `${count} matching placeable(s)`;
}

function buildIdSelector(docId) {
	return docId ? `id:${docId}` : "";
}
