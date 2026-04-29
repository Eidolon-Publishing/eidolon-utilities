export const DEFAULT_STEP_ENTRY = { duration: 1000, tweens: [] };
export const DEFAULT_SOUND_ENTRY = { src: "", volume: 0.8, loop: false, duration: 0, fireAndForget: false };
export const DEFAULT_TWEEN = { type: "tile-prop", target: "", attribute: "alpha", value: 1 };

export function insertTimelineEntry(timeline, entry, index = -1) {
	const next = [...timeline];
	if (index < 0 || index >= next.length) {
		next.push(entry);
	} else {
		next.splice(index, 0, entry);
	}
	return next;
}

export function moveTimelineEntry(timeline, fromIndex, toIndex) {
	if (fromIndex === toIndex) return timeline;
	if (fromIndex < 0 || fromIndex >= timeline.length) return timeline;
	if (toIndex < 0 || toIndex >= timeline.length) return timeline;
	const next = [...timeline];
	const [entry] = next.splice(fromIndex, 1);
	next.splice(toIndex, 0, entry);
	return next;
}

export function removeTimelineEntry(timeline, index) {
	if (index < 0 || index >= timeline.length) return timeline;
	const next = [...timeline];
	next.splice(index, 1);
	return next;
}

export function updateTimelineEntry(timeline, index, patch, clone = (value) => value) {
	return timeline.map((entry, entryIndex) => {
		if (entryIndex !== index) return entry;
		return { ...clone(entry), ...patch };
	});
}

export function mutateTimelineEntry(timeline, index, mutate, clone = (value) => value) {
	if (index < 0 || index >= timeline.length) return timeline;
	return timeline.map((entry, entryIndex) => {
		if (entryIndex !== index) return entry;
		return mutate(clone(entry));
	});
}

export function addTweenToEntry(entry, tween = null) {
	return {
		...entry,
		tweens: [...(entry.tweens ?? []), tween ?? { ...DEFAULT_TWEEN }],
	};
}

export function updateEntryTween(entry, tweenIndex, patch) {
	return {
		...entry,
		tweens: (entry.tweens ?? []).map((tween, index) => {
			if (index !== tweenIndex) return tween;
			return { ...tween, ...patch };
		}),
	};
}

export function removeEntryTween(entry, tweenIndex) {
	return {
		...entry,
		tweens: (entry.tweens ?? []).filter((_, index) => index !== tweenIndex),
	};
}

export function setEntryDuration(entry, duration) {
	return { ...entry, duration: Math.max(0, duration) };
}

export function addParallelBranch(entry) {
	if (!entry.parallel) return entry;
	return {
		...entry,
		parallel: {
			...entry.parallel,
			branches: [...entry.parallel.branches, []],
		},
	};
}

export function removeParallelBranch(entry, branchIndex) {
	if (!entry.parallel) return entry;
	const branches = entry.parallel.branches.filter((_, index) => index !== branchIndex);
	if (branches.length < 1) return entry;
	return { ...entry, parallel: { ...entry.parallel, branches } };
}

export function addParallelBranchEntry(entry, branchIndex, branchEntry = null) {
	if (!entry.parallel) return entry;
	const branches = entry.parallel.branches.map((branch, index) => {
		if (index !== branchIndex) return branch;
		return [...branch, branchEntry ?? { ...DEFAULT_STEP_ENTRY, tweens: [] }];
	});
	return { ...entry, parallel: { ...entry.parallel, branches } };
}

export function removeParallelBranchEntry(entry, branchIndex, branchEntryIndex) {
	if (!entry.parallel) return entry;
	const branches = entry.parallel.branches.map((branch, index) => {
		if (index !== branchIndex) return branch;
		return branch.filter((_, entryIndex) => entryIndex !== branchEntryIndex);
	});
	return { ...entry, parallel: { ...entry.parallel, branches } };
}

export function updateParallelBranchEntry(entry, branchIndex, branchEntryIndex, patch, clone = (value) => value) {
	if (!entry.parallel) return entry;
	const branches = entry.parallel.branches.map((branch, index) => {
		if (index !== branchIndex) return branch;
		return branch.map((branchEntry, entryIndex) => {
			if (entryIndex !== branchEntryIndex) return branchEntry;
			return { ...clone(branchEntry), ...patch };
		});
	});
	return { ...entry, parallel: { ...entry.parallel, branches } };
}

export function moveParallelBranchEntry(entry, branchIndex, fromIndex, toIndex) {
	if (fromIndex === toIndex) return entry;
	if (!entry.parallel) return entry;
	const branches = entry.parallel.branches.map((branch, index) => {
		if (index !== branchIndex) return branch;
		if (fromIndex < 0 || fromIndex >= branch.length) return branch;
		if (toIndex < 0 || toIndex >= branch.length) return branch;
		const nextBranch = [...branch];
		const [item] = nextBranch.splice(fromIndex, 1);
		nextBranch.splice(toIndex, 0, item);
		return nextBranch;
	});
	return { ...entry, parallel: { ...entry.parallel, branches } };
}
