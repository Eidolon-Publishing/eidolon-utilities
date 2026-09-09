/** Preserve authored roof groups without borrowing another token's elevation.
 * Only directly occluded source tiles propagate a group; iteration order cannot
 * turn a linked recipient into an accidental transitive source.
 */
export function expandLinkedOcclusion({ occluded, tiles = [], tokens = [] }) {
	const linked = tiles.flatMap(tile => {
		const flags = tile.document?.flags?.betterroofs;
		const groups = typeof flags?.occlusionLinkId === "string"
			? flags.occlusionLinkId.split(",").map(id => id.trim()).filter(Boolean) : [];
		if (!groups.length || !tile.mesh?.isOccludable) return [];
		return [{ tile, groups, source: flags.occlusionLinkSource === true }];
	});
	const direct = new Set(occluded);
	for (const token of tokens) {
		const elevation = token.document?.elevation;
		if (!Number.isFinite(elevation)) continue;
		const activeGroups = new Set();
		for (const { tile, groups, source } of linked) {
			if (!source || !direct.has(tile.mesh) || tile.document.elevation <= elevation) continue;
			// Core's aggregate set may have been occluded by a different token.
			if (!tile.mesh.testOcclusion(token)) continue;
			for (const group of groups) activeGroups.add(group);
		}
		if (!activeGroups.size) continue;
		for (const { tile, groups } of linked) {
			if (tile.document.elevation > elevation && groups.some(group => activeGroups.has(group))) {
				occluded.add(tile.mesh);
			}
		}
	}
	return occluded;
}
