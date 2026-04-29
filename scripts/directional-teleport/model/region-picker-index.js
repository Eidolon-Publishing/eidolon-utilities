export function buildRegionIndex(scenes) {
	const entries = [];
	for (const scene of scenes ?? []) {
		const folderPath = buildFolderPath(scene.folder);
		for (const region of scene.regions ?? []) {
			const uuid = region.uuid;
			const regionName = region.name || "Unnamed Region";
			const sceneName = scene.name || "Unnamed Scene";
			const searchText = `${folderPath} ${sceneName} ${regionName}`.toLowerCase();
			entries.push({ uuid, sceneId: scene.id, regionName, sceneName, folderPath, searchText });
		}
	}
	return entries;
}

export function buildFolderPath(folder) {
	if (!folder) return "";
	const parts = [];
	let current = folder;
	while (current) {
		parts.unshift(current.name);
		current = current.folder;
	}
	return parts.join(" / ");
}

export function filterRegionIndex(index, filter) {
	const q = (filter || "").toLowerCase().trim();
	return q ? index.filter((region) => region.searchText.includes(q)) : index;
}

export function buildRegionGroups(
	matches,
	{
		currentSceneId = null,
		currentSceneFolder = "",
		sharedPathDepth = () => 0
	} = {}
) {
	const groups = new Map();
	const sceneIdByKey = new Map();
	const folderByKey = new Map();
	for (const match of matches ?? []) {
		const key = match.sceneName + (match.folderPath ? ` (${match.folderPath})` : "");
		if (!groups.has(key)) {
			groups.set(key, []);
			sceneIdByKey.set(key, match.sceneId);
			folderByKey.set(key, match.folderPath);
		}
		groups.get(key).push(match);
	}

	return [...groups.keys()]
		.sort((a, b) => {
			const aIsCurrent = sceneIdByKey.get(a) === currentSceneId;
			const bIsCurrent = sceneIdByKey.get(b) === currentSceneId;
			if (aIsCurrent !== bIsCurrent) return aIsCurrent ? -1 : 1;
			const depthA = sharedPathDepth(currentSceneFolder, folderByKey.get(a));
			const depthB = sharedPathDepth(currentSceneFolder, folderByKey.get(b));
			if (depthA !== depthB) return depthB - depthA;
			return a.localeCompare(b);
		})
		.map((key) => ({
			key,
			isCurrentScene: sceneIdByKey.get(key) === currentSceneId,
			items: groups.get(key)
		}));
}

export function parseRegionUuid(uuid) {
	if (typeof uuid !== "string") return null;
	const match = uuid.match(/^Scene\.([^.]+)\.Region\.([^.]+)$/);
	if (!match) return null;
	return {
		sceneId: match[1],
		regionId: match[2]
	};
}

export function resolveRegionUuid(uuid, scenes) {
	const parsed = parseRegionUuid(uuid);
	if (!parsed) return null;
	const scene = scenes?.get?.(parsed.sceneId);
	if (!scene) return null;
	const region = scene.regions?.get?.(parsed.regionId);
	return region ?? null;
}
