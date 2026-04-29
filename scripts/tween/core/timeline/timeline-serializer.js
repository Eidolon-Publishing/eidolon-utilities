/**
 * Serialize a segment array to the JSON-safe sequence format.
 * @param {Array<object>} segments
 * @returns {Array}
 */
export function serializeTimelineSegments(segments) {
	const out = [];
	for (const segment of segments) {
		if (segment.kind === "delay") {
			out.push({ delay: segment.ms });
		} else if (segment.kind === "await") {
			out.push({ await: segment.config });
		} else if (segment.kind === "emit") {
			out.push({ emit: segment.signal });
		} else if (segment.kind === "parallel") {
			out.push({
				parallel: {
					branches: segment.branches.map((branch) => serializeTimelineSegments(branch)),
					join: segment.join,
					overflow: segment.overflow,
				},
			});
		} else {
			out.push(serializeStepEntries(segment.data.entries));
		}
	}
	return out;
}

function serializeStepEntries(entries) {
	return entries.map((entryData) => {
		const entry = { type: entryData.type, params: entryData.params };
		if (Object.keys(entryData.opts).length > 0) entry.opts = entryData.opts;
		if (entryData.detach) entry.detach = true;
		return entry;
	});
}
