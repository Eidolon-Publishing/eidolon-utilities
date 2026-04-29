export function computeStepDuration(entry) {
	return Math.max(500, entry.duration ?? 500);
}

export function computeParallelDuration(entry) {
	const branches = entry.parallel?.branches ?? [];
	let maxDuration = 0;

	for (const branch of branches) {
		let branchDuration = 0;
		for (const branchEntry of branch) {
			branchDuration += computeTimelineEntryDuration(branchEntry);
		}
		maxDuration = Math.max(maxDuration, branchDuration);
	}

	return Math.max(500, maxDuration);
}

export function computeTimelineEntryDuration(entry) {
	if (entry.delay != null) return entry.delay;
	if (entry.await != null) return 0;
	if (entry.emit != null) return 0;
	if (entry.transitionTo != null) return 0;
	if (entry.sound != null) return entry.sound.fireAndForget ? 0 : (entry.sound.duration ?? 0);
	if (entry.stopSound != null) return 0;
	if (entry.parallel != null) return computeParallelDuration(entry);
	return computeStepDuration(entry);
}

export function computeTotalDuration(timeline = []) {
	return timeline.reduce((sum, entry) => sum + computeTimelineEntryDuration(entry), 0);
}
