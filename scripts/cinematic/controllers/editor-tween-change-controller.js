import { getEntryAtPath, parseEntryPath } from "../ui/detail-builder.js";

export function applyTweenChangeToState(state, { entryPath, tweenIndex, patch }) {
	const parsed = parseEntryPath(entryPath);
	if (!parsed) return { state, applied: false };

	if (parsed.type === "timeline") {
		return {
			state: state.updateTween(parsed.index, tweenIndex, patch),
			applied: true
		};
	}

	if (parsed.type === "branch") {
		const entry = getEntryAtPath(entryPath, state);
		if (!entry) return { state, applied: false };
		const tweens = (entry.tweens ?? []).map((tw, i) => i === tweenIndex ? { ...tw, ...patch } : tw);
		return {
			state: state.updateBranchEntry(parsed.index, parsed.branchIndex, parsed.branchEntryIndex, { tweens }),
			applied: true
		};
	}

	return { state, applied: false };
}
