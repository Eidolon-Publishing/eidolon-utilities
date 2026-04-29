export function countUniqueTargets(state) {
	const selectors = new Set();
	const data = state.data;
	const active = data.cinematics?.[state.activeCinematicName];
	if (!active) return 0;

	function collectFromTimeline(timeline) {
		for (const entry of timeline ?? []) {
			if (entry.tweens) {
				for (const tw of entry.tweens) {
					if (tw.target) selectors.add(tw.target);
				}
			}
			if (entry.before) for (const sel of Object.keys(entry.before)) selectors.add(sel);
			if (entry.after) for (const sel of Object.keys(entry.after)) selectors.add(sel);
			if (entry.parallel?.branches) {
				for (const branch of entry.parallel.branches) collectFromTimeline(branch);
			}
		}
	}

	if (active.segments) {
		for (const seg of Object.values(active.segments)) {
			if (seg.setup) for (const sel of Object.keys(seg.setup)) selectors.add(sel);
			if (seg.landing) for (const sel of Object.keys(seg.landing)) selectors.add(sel);
			if (seg.gate?.target) selectors.add(seg.gate.target);
			collectFromTimeline(seg.timeline);
		}
	} else {
		if (active.setup) for (const sel of Object.keys(active.setup)) selectors.add(sel);
		if (active.landing) for (const sel of Object.keys(active.landing)) selectors.add(sel);
		collectFromTimeline(active.timeline);
	}
	return selectors.size;
}
