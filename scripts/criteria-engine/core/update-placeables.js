/**
 * updatePlaceables orchestrator.
 *
 * Resolves presets for criteria-enabled placeables (lights, walls, sounds).
 * Uses the hooks registry for hidden light providers.
 */
import { resolveRules } from "./resolver.js";
import { getCollectionSize, nowMs } from "./utils.js";
import { getHiddenLightIds } from "./hooks-registry.js";
import { updateDocumentsInChunks } from "./batch-updater.js";
import { buildChangedPayload } from "./placeable-change-payload.js";
import {
	getDocsForChangedKeys,
	getPlaceableDependencyIndex,
	invalidatePlaceableDependencyIndex
} from "./placeable-dependency-index.js";
import {
	getPresetsForDocument,
	invalidatePlaceablePresetCache
} from "./placeable-preset-resolver.js";
import { PLACEABLE_TYPES } from "./placeable-types.js";
import { createLogger } from "../../common/observability/logger.js";

const logger = createLogger("criteria-engine.placeables");

// ── Cache invalidation ─────────────────────────────────────────────────────

export function invalidatePlaceableCriteriaCaches(scene = null, doc = null) {
	invalidatePlaceableDependencyIndex(scene);
	if (doc) invalidatePlaceablePresetCache(doc);
	else if (!scene) invalidatePlaceablePresetCache();
}

// ── Orchestrator ───────────────────────────────────────────────────────────

/**
 * Resolve presets for criteria-enabled placeables.
 */
export async function updatePlaceables(state, scene, options = {}) {
	const start = nowMs();
	const metrics = {
		total: 0,
		scanned: 0,
		updated: 0,
		chunks: 0,
		byType: {},
		durationMs: 0
	};

	scene = scene ?? game.scenes?.viewed;
	if (!scene) {
		metrics.durationMs = nowMs() - start;
		return metrics;
	}

	const hiddenIds = getHiddenLightIds(scene);
	const collectionsByType = new Map(
		PLACEABLE_TYPES.map((type) => [type, scene.getEmbeddedCollection(type) ?? []])
	);
	const dependencyIndex = getPlaceableDependencyIndex(scene, collectionsByType, {
		placeableTypes: PLACEABLE_TYPES,
		getPresetsForDocument
	});

	// Phase 1: Compute all updates upfront (fast, no I/O)
	const pendingUpdates = [];

	for (const type of PLACEABLE_TYPES) {
		const collection = collectionsByType.get(type) ?? [];
		const typeMetrics = {
			total: getCollectionSize(collection),
			scanned: 0,
			updated: 0,
			chunks: 0
		};

		const indexEntry = dependencyIndex.byType.get(type) ?? null;
		const docs = getDocsForChangedKeys(collection, indexEntry, options.changedKeys);
		typeMetrics.scanned = docs.length;

		metrics.total += typeMetrics.total;
		metrics.scanned += typeMetrics.scanned;
		metrics.byType[type] = typeMetrics;

		if (!docs.length) continue;

		const updates = [];

		for (const doc of docs) {
			const presets = getPresetsForDocument(doc, type);
			if (!presets?.base) continue;

			const resolved = resolveRules(presets.base, presets.rules ?? [], state);
			resolved._id = doc._id;

			if (type === "AmbientLight" && hiddenIds.has(doc._id)) {
				resolved.hidden = true;
			}

			const source = doc?._source ?? doc?.toObject?.() ?? {};
			const changed = buildChangedPayload(source, resolved);
			if (!changed) continue;

			updates.push(changed);
		}

		if (updates.length > 0) {
			pendingUpdates.push({ type, updates, typeMetrics });
		}
	}

	// Phase 2: Apply all types in parallel (one server round-trip each,
	// overlapping network I/O + coalescing canvas re-renders into one frame)
	if (pendingUpdates.length > 0) {
		await Promise.all(pendingUpdates.map(async ({ type, updates, typeMetrics }) => {
			typeMetrics.chunks = await updateDocumentsInChunks(scene, type, updates, options.chunkSize);
			typeMetrics.updated = updates.length;
			metrics.updated += updates.length;
			metrics.chunks += typeMetrics.chunks;
			logger.debug("Updated criteria placeables.", { type, count: updates.length });
		}));
	}

	metrics.durationMs = nowMs() - start;
	return metrics;
}
