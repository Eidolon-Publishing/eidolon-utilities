import { uniqueStringKeys } from "./utils.js";

let dependencyCache = new WeakMap();

export function getPlaceableDependencyIndex(scene, collectionsByType, { placeableTypes, getPresetsForDocument }) {
	const cached = dependencyCache.get(scene);
	if (cached && placeableTypes.every((type) => cached.collectionsByType.get(type) === collectionsByType.get(type))) {
		return cached;
	}

	const rebuilt = buildPlaceableDependencyIndex(collectionsByType, {
		placeableTypes,
		getPresetsForDocument
	});
	dependencyCache.set(scene, rebuilt);
	return rebuilt;
}

export function getDocsForChangedKeys(collection, indexEntry, changedKeys) {
	if (!indexEntry || !collection) return [];

	const normalizedChangedKeys = uniqueStringKeys(changedKeys);
	if (!normalizedChangedKeys.length) {
		if (typeof collection.get === "function") {
			return Array.from(indexEntry.allDocIds).map((id) => collection.get(id)).filter(Boolean);
		}
		return Array.from(collection).filter((doc) => indexEntry.allDocIds.has(doc.id));
	}

	const affectedIds = new Set();
	for (const key of normalizedChangedKeys) {
		const ids = indexEntry.keyToDocIds.get(key);
		if (!ids) continue;
		for (const id of ids) affectedIds.add(id);
	}

	if (!affectedIds.size) return [];

	if (typeof collection.get === "function") {
		return Array.from(affectedIds).map((id) => collection.get(id)).filter(Boolean);
	}

	return Array.from(collection).filter((doc) => affectedIds.has(doc.id));
}

export function invalidatePlaceableDependencyIndex(scene = null) {
	if (scene) {
		dependencyCache.delete(scene);
	} else {
		dependencyCache = new WeakMap();
	}
}

function buildPlaceableDependencyIndex(collectionsByType, { placeableTypes, getPresetsForDocument }) {
	const byType = new Map();

	for (const type of placeableTypes) {
		const collection = collectionsByType.get(type) ?? [];
		const allDocIds = new Set();
		const keyToDocIds = new Map();

		for (const doc of collection) {
			const presets = getPresetsForDocument(doc, type);
			if (!presets?.base) continue;

			allDocIds.add(doc.id);

			for (const key of getPresetDependencyKeys(presets)) {
				if (!keyToDocIds.has(key)) keyToDocIds.set(key, new Set());
				keyToDocIds.get(key).add(doc.id);
			}
		}

		byType.set(type, {
			allDocIds,
			keyToDocIds
		});
	}

	return {
		collectionsByType,
		byType
	};
}

function getPresetDependencyKeys(presets) {
	const keys = new Set();
	for (const rule of presets?.rules ?? []) {
		for (const key of Object.keys(rule?.criteria ?? {})) {
			if (key) keys.add(key);
		}
	}
	return Array.from(keys);
}
