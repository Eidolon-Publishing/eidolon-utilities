export function listCanvasReadyCinematics(wrapper) {
	return Object.entries(wrapper?.cinematics ?? {})
		.filter(([, data]) => !data.trigger || data.trigger === "canvasReady")
		.map(([name, data]) => ({ name, data }));
}

export function findSavedProgressCandidate(sceneId, cinematics, getProgress) {
	for (const { name } of cinematics) {
		const savedProgress = getProgress(sceneId, name);
		if (savedProgress) return { name, savedProgress };
	}
	return null;
}

export function isCinematicSeen(sceneId, { name, data }, hasSeen) {
	return data.tracking !== false && hasSeen(sceneId, name);
}

export function findFirstUnseenCinematic(sceneId, cinematics, hasSeen) {
	return cinematics.find((entry) => !isCinematicSeen(sceneId, entry, hasSeen)) ?? null;
}

export function listSeenCinematics(sceneId, cinematics, hasSeen, { exceptName = null } = {}) {
	return cinematics.filter((entry) => {
		if (entry.name === exceptName) return false;
		return isCinematicSeen(sceneId, entry, hasSeen);
	});
}
