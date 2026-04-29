export function formatWallCoords(wallDoc) {
	const [x1, y1, x2, y2] = wallDoc.c ?? [0, 0, 0, 0];
	return `(${x1},${y1}) → (${x2},${y2})`;
}

export function shortWallId(wallId) {
	return wallId.length > 8 ? wallId.slice(0, 8) + "…" : wallId;
}

export function collectLinkedWallIds(links) {
	const ids = new Set();
	for (const wallIds of Object.values(links ?? {})) {
		for (const id of wallIds) ids.add(id);
	}
	return ids;
}

export function classifyWall(wallDoc) {
	const s = wallDoc.sight ?? 20;
	const m = wallDoc.move ?? 20;

	if (s === 0) return { label: "Invisible Wall", cssClass: "dl-pill--invisible" };
	if (s === 10) return { label: "Terrain Wall", cssClass: "dl-pill--terrain" };
	if ([30, 40].includes(s)) return { label: "Window", cssClass: "dl-pill--window" };
	if (m === 0 && wallDoc.door === 0) return { label: "Ethereal Wall", cssClass: "dl-pill--ethereal" };

	if (wallDoc.door === 1) {
		const ds = wallDoc.ds ?? 0;
		if (ds === 2) return { label: "Locked Door", cssClass: "dl-pill--door-locked" };
		if (ds === 1) return { label: "Open Door", cssClass: "dl-pill--door-open" };
		return { label: "Door", cssClass: "dl-pill--door" };
	}

	if (wallDoc.door === 2) {
		const ds = wallDoc.ds ?? 0;
		if (ds === 2) return { label: "Locked Secret Door", cssClass: "dl-pill--door-locked" };
		if (ds === 1) return { label: "Open Secret Door", cssClass: "dl-pill--secret-open" };
		return { label: "Secret Door", cssClass: "dl-pill--secret" };
	}

	return { label: "Basic Wall", cssClass: "dl-pill--wall" };
}

export function pruneDoorLinks(rawLinks, hasWall) {
	let pruned = false;
	const links = {};

	for (const [behavior, ids] of Object.entries(rawLinks ?? {})) {
		const valid = ids.filter((id) => hasWall(id));
		if (valid.length !== ids.length) pruned = true;
		if (valid.length > 0) links[behavior] = valid;
	}

	return {
		links,
		pruned
	};
}
