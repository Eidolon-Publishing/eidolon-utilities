/**
 * updateTiles orchestrator.
 *
 * Applies criteria-driven file selection to all tiles carrying
 * tile criteria flags on a scene.
 */
import { FLAG_TILE_CRITERIA, FLAG_TILE_FILE_INDEX, MODULE_ID } from "./constants.js";
import { getCollectionSize, nowMs } from "./utils.js";
import { normalizeTileCriteria } from "./tile-criteria.js";
import { invalidateTileMatcherCache } from "./tile-matcher.js";
import { createDependencyIndexManager } from "./dependency-index.js";
import { updateDocumentsInChunks } from "./batch-updater.js";
import { buildTileCriteriaUpdate } from "./tile-update-builder.js";
import {
	collectTileTextureTransitionSources,
	preloadTexturesThrottled,
	scheduleTextureCleanup
} from "./tile-texture-lifecycle.js";
import { createLogger } from "../../common/observability/logger.js";

const logger = createLogger("criteria-engine.tiles");
const log = (message, context = {}) => logger.debug(message, context);
const MAX_PRELOAD_TILE_PIXELS = 4096 * 4096;

// ── Tile dependency index ──────────────────────────────────────────────────

const tileDeps = createDependencyIndexManager({
	label: "tile",
	extractKeys(tile) {
		const tileCriteria = tile.getFlag(MODULE_ID, FLAG_TILE_CRITERIA)
			?? tile.getFlag(MODULE_ID, FLAG_TILE_FILE_INDEX);
		if (!tileCriteria) return null;

		const normalized = normalizeTileCriteria(tileCriteria, { files: null });
		if (!normalized?.variants?.length) return [];

		const keys = [];
		for (const variant of normalized.variants) {
			for (const key of Object.keys(variant.criteria ?? {})) {
				if (key) keys.push(key);
			}
		}
		return keys;
	}
});

// ── Cache invalidation ─────────────────────────────────────────────────────

export function invalidateTileCriteriaCaches(scene = null, tile = null) {
	tileDeps.invalidate(scene ?? undefined);

	if (tile) {
		invalidateTileMatcherCache(tile);
	} else if (!scene) {
		invalidateTileMatcherCache(null);
	}
}

// ── Orchestrator ───────────────────────────────────────────────────────────

export async function updateTiles(state, scene, options = {}) {
	const start = nowMs();
	const metrics = {
		total: 0,
		scanned: 0,
		updated: 0,
		chunks: 0,
		skipped: {
			unaffected: 0,
			noCriteria: 0,
			noFiles: 0,
			noMatch: 0,
			unchanged: 0
		},
		durationMs: 0
	};

	scene = scene ?? game.scenes?.viewed;
	if (!scene) {
		metrics.durationMs = nowMs() - start;
		return metrics;
	}

	const collection = scene.getEmbeddedCollection("Tile") ?? [];
	metrics.total = getCollectionSize(collection);

	const tiles = tileDeps.getAffectedDocs(scene, collection, options.changedKeys);
	metrics.scanned = tiles.length;
	if (!tiles.length) {
		metrics.skipped.unaffected = metrics.total;
		metrics.durationMs = nowMs() - start;
		return metrics;
	}

	const tileUpdates = [];

	for (const tile of tiles) {
		const update = buildTileCriteriaUpdate(tile, state, metrics);
		if (!update) continue;
		tileUpdates.push(update);
		if (update.texture?.src) {
			log("Tile texture selected.", { tileId: tile.id, src: update.texture.src });
		}
	}

	if (tileUpdates.length > 0) {
		const { previousTextureSources, newTextureSources } = collectTileTextureTransitionSources(scene, collection, tileUpdates);

		// Pre-load new textures sequentially to avoid a CPU spike from
		// decoding many 8K images in parallel. Once cached, Tile.draw()
		// fetches them instantly instead of triggering concurrent decodes.
		const hasOversizedTextureUpdate = tileUpdates.some((update) => {
			if (!update.texture?.src) return false;
			const tile = scene.tiles?.get?.(update._id) ?? collection?.get?.(update._id);
			const pixelCount = Number(tile?.width ?? 0) * Number(tile?.height ?? 0);
			return pixelCount > MAX_PRELOAD_TILE_PIXELS;
		});

		if (newTextureSources.length > 1 && !hasOversizedTextureUpdate) {
			const preloaded = await preloadTexturesThrottled(newTextureSources);
			if (preloaded > 0) {
				log("Pre-loaded tile textures.", { preloaded, total: newTextureSources.length });
			}
		}

		const textureUpdateCount = tileUpdates.filter((update) => Boolean(update.texture?.src)).length;
		const chunkSize = textureUpdateCount > 1 ? 1 : options.chunkSize;
		metrics.chunks = await updateDocumentsInChunks(scene, "Tile", tileUpdates, chunkSize);
		metrics.updated = tileUpdates.length;

		// Schedule cleanup of old textures no longer used by any tile.
		// Delayed to let Foundry finish drawing with new textures first.
		if (previousTextureSources.size > 0) {
			scheduleTextureCleanup(scene, previousTextureSources, { log });
		}
	}

	metrics.durationMs = nowMs() - start;
	return metrics;
}
