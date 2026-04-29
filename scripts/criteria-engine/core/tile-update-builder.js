import { FLAG_TILE_CRITERIA, FLAG_TILE_FILE_INDEX, MODULE_ID } from "./constants.js";
import { getFilePath, normalizeFilePath } from "./tile-targets.js";
import { getCompiledTileMatcher, selectTileFileIndexFromCompiled } from "./tile-matcher.js";
import { createLogger } from "../../common/observability/logger.js";

const logger = createLogger("criteria-engine.tiles");

export function buildTileCriteriaUpdate(tile, state, metrics) {
	const tileCriteria = tile.getFlag(MODULE_ID, FLAG_TILE_CRITERIA)
		?? tile.getFlag(MODULE_ID, FLAG_TILE_FILE_INDEX);
	if (!tileCriteria) {
		metrics.skipped.noCriteria += 1;
		return null;
	}

	const files = tile.getFlag("monks-active-tiles", "files");
	if (!files?.length) {
		metrics.skipped.noFiles += 1;
		return null;
	}

	const matchIndex = resolveMatchedFileIndex(tile, tileCriteria, files, state);
	if (!Number.isInteger(matchIndex) || matchIndex < 0 || matchIndex >= files.length) {
		logger.warn("Tile has no valid file match for criteria state.", { tileId: tile.id, state });
		metrics.skipped.noMatch += 1;
		return null;
	}

	const update = buildTileUpdatePayload(tile, files, matchIndex);
	if (!update) {
		metrics.skipped.unchanged += 1;
		return null;
	}

	return update;
}

function resolveMatchedFileIndex(tile, tileCriteria, files, state) {
	const compiled = getCompiledTileMatcher(tile, tileCriteria, files);
	return selectTileFileIndexFromCompiled(compiled, state);
}

function buildTileUpdatePayload(tile, files, matchIndex) {
	const nextFileIndex = matchIndex;
	const currentFileIndex = Number(tile.getFlag("monks-active-tiles", "fileindex"));
	const shouldUpdateFileIndex = currentFileIndex !== nextFileIndex;

	const shouldUpdateSelection = files.some((file, index) => Boolean(file?.selected) !== (index === matchIndex));

	const currentTextureSrc = normalizeFilePath(tile.texture?.src ?? tile._source?.texture?.src ?? "");
	const nextTextureSrcRaw = getFilePath(files[matchIndex]);
	const nextTextureSrc = normalizeFilePath(nextTextureSrcRaw);
	const shouldUpdateTexture = Boolean(nextTextureSrc) && nextTextureSrc !== currentTextureSrc;

	if (!shouldUpdateSelection && !shouldUpdateFileIndex && !shouldUpdateTexture) return null;

	const update = {
		_id: tile._id
	};

	if (shouldUpdateSelection) {
		update["flags.monks-active-tiles.files"] = files.map((file, index) => ({
			...file,
			selected: index === matchIndex
		}));
	}

	if (shouldUpdateFileIndex) {
		update["flags.monks-active-tiles.fileindex"] = nextFileIndex;
	}

	if (shouldUpdateTexture) {
		update.texture = { src: nextTextureSrcRaw };
	}

	return update;
}
