import { FLAG_TILE_CRITERIA, FLAG_TILE_FILE_INDEX, MODULE_ID } from "../core/constants.js";
import { buildTileCriteriaFromFileIndex } from "../core/tile-criteria.js";
import { buildFileIndex, DEFAULT_BRACKET_VALUE, parseFileTags } from "./bracket-tag-parser.js";

export async function indexTile(tile, positionMap, valuesByKey, { dryRun = false, valueOverrides = null } = {}) {
	const files = tile.getFlag("monks-active-tiles", "files");
	if (!files?.length) return null;

	const fileIndex = buildFileIndex(files, positionMap, DEFAULT_BRACKET_VALUE, valueOverrides);
	const tileCriteria = buildTileCriteriaFromFileIndex(fileIndex, { files });
	collectTileValues({ files, positionMap, valuesByKey, valueOverrides });

	if (!dryRun) {
		await tile.setFlag(MODULE_ID, FLAG_TILE_CRITERIA, tileCriteria);
		if (typeof tile.unsetFlag === "function") {
			await tile.unsetFlag(MODULE_ID, FLAG_TILE_FILE_INDEX);
		}
	}

	return { files: files.length };
}

function collectTileValues({ files, positionMap, valuesByKey, valueOverrides }) {
	for (const file of files) {
		const tags = parseFileTags(file?.name);
		if (!tags) continue;
		for (const [pos, key] of Object.entries(positionMap)) {
			const value = tags[Number(pos)];
			if (value == null) continue;
			const overrideKey = valueOverrides?.[pos]?.[value];
			const resolvedKey = overrideKey ?? key;
			if (valuesByKey[resolvedKey]) {
				valuesByKey[resolvedKey].add(value);
			}
		}
	}
}
