/** A unique destination Level, or the current Level when a same-scene Region spans it. */
export function resolveDestinationLevel(originToken, destinationRegion) {
	const scene = destinationRegion.parent;
	const regionLevels = Array.from(destinationRegion.levels ?? []);
	const levels = regionLevels.length ? regionLevels : Array.from(scene.levels.keys());
	if (levels.some((id) => !scene.levels.has(id))) {
		throw new Error(`${destinationRegion.uuid} references a missing destination Level.`);
	}
	if (levels.length === 1) return levels[0];
	if (originToken.parent === scene && levels.includes(originToken.level)) return originToken.level;
	throw new Error(`${destinationRegion.uuid} has no unambiguous destination Level. Assign the destination Region to one Level.`);
}
