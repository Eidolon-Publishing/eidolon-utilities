export function parseEntryPath(path) {
	if (!path) return null;
	if (path === "setup") return { type: "setup" };
	if (path === "landing") return { type: "landing" };

	const parts = path.split(".");
	if (parts[0] === "timeline") {
		const index = Number(parts[1]);
		if (parts.length === 2) return { type: "timeline", index };
		// timeline.N.parallel.branches.B.E
		if (parts[2] === "parallel" && parts[3] === "branches" && parts.length >= 6) {
			return {
				type: "branch",
				index,
				branchIndex: Number(parts[4]),
				branchEntryIndex: Number(parts[5]),
			};
		}
	}
	return null;
}

export function getEntryAtPath(path, state) {
	const parsed = parseEntryPath(path);
	if (!parsed) return null;
	if (parsed.type === "setup") return state.setup;
	if (parsed.type === "landing") return state.landing;
	if (parsed.type === "timeline") return state.timeline[parsed.index];
	if (parsed.type === "branch") {
		return state.timeline[parsed.index]?.parallel?.branches?.[parsed.branchIndex]?.[parsed.branchEntryIndex];
	}
	return null;
}

export function getTimelineIndexFromPath(path) {
	const parsed = parseEntryPath(path);
	if (!parsed || parsed.type !== "timeline") return null;
	return parsed.index;
}
