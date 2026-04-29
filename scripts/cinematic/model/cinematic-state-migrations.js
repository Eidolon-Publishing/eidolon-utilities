export const CURRENT_CINEMATIC_VERSION = 5;

/** Interaction gate event types that trigger segment splits during migration. */
const INTERACTION_GATES = new Set(["click", "tile-click", "keypress"]);

/**
 * Migrate a v3 single cinematic object to v4 segment structure.
 * Splits flat timeline at interaction gate boundaries.
 */
export function migrateCinematicV3ToV4(v3Data) {
	const { trigger, tracking, synchronized, setup, landing, timeline = [] } = v3Data;

	const hasGates = timeline.some((entry) =>
		entry.await != null && INTERACTION_GATES.has(entry.await?.event ?? "click")
	);

	if (!hasGates) {
		const filtered = timeline.filter((entry) => entry.transitionTo == null);
		const transitionEntry = timeline.find((entry) => entry.transitionTo != null);
		const segment = { timeline: filtered };
		if (setup && Object.keys(setup).length) segment.setup = setup;
		if (landing && Object.keys(landing).length) segment.landing = landing;
		if (transitionEntry) {
			const transition = transitionEntry.transitionTo;
			if (transition.scene && transition.cinematic) {
				segment.next = { segment: transition.cinematic, scene: transition.scene };
			}
		}
		return {
			trigger,
			tracking,
			...(synchronized ? { synchronized } : {}),
			entry: "main",
			segments: { main: segment },
		};
	}

	const segments = {};
	let currentEntries = [];
	let segmentCounter = 1;
	let currentGate = null;
	const segmentOrder = [];

	function flushSegment() {
		const name = `segment-${segmentCounter++}`;
		const segment = { timeline: [...currentEntries] };
		if (currentGate) segment.gate = currentGate;
		segments[name] = segment;
		segmentOrder.push(name);
		currentEntries = [];
		currentGate = null;
		return name;
	}

	for (const entry of timeline) {
		if (entry.transitionTo != null) continue;

		if (entry.await != null && INTERACTION_GATES.has(entry.await?.event ?? "click")) {
			flushSegment();
			currentGate = { ...entry.await };
			delete currentGate.event;
			currentGate = { event: entry.await.event ?? "click", ...currentGate };
			continue;
		}

		currentEntries.push(entry);
	}

	if (currentEntries.length > 0 || currentGate) {
		flushSegment();
	}

	for (let i = 0; i < segmentOrder.length - 1; i++) {
		segments[segmentOrder[i]].next = segmentOrder[i + 1];
	}

	if (segmentOrder.length > 0) {
		if (setup && Object.keys(setup).length) {
			segments[segmentOrder[0]].setup = setup;
		}
		if (landing && Object.keys(landing).length) {
			segments[segmentOrder[segmentOrder.length - 1]].landing = landing;
		}
	}

	const transitionEntry = timeline.find((entry) => entry.transitionTo != null);
	if (transitionEntry && segmentOrder.length > 0) {
		const transition = transitionEntry.transitionTo;
		const lastSegment = segments[segmentOrder[segmentOrder.length - 1]];
		if (transition.scene && transition.cinematic) {
			lastSegment.next = { segment: transition.cinematic, scene: transition.scene };
		}
	}

	return {
		trigger,
		tracking,
		...(synchronized ? { synchronized } : {}),
		entry: segmentOrder[0] ?? "main",
		segments,
	};
}

/**
 * Migrate a v4 cinematic to v5 step-level duration model.
 */
export function migrateCinematicV4ToV5(v4Data) {
	if (!v4Data.segments) return v4Data;

	const migrated = foundry.utils.deepClone(v4Data);
	for (const segment of Object.values(migrated.segments)) {
		if (segment.timeline?.length) {
			segment.timeline = migrateTimelineEntriesV5(segment.timeline);
		}
	}
	return migrated;
}

function stripTween(tween) {
	const { duration, detach, ...rest } = tween;
	return rest;
}

export function migrateTimelineEntriesV5(entries) {
	const result = [];
	for (const entry of entries) {
		if (entry.delay != null || entry.await != null || entry.emit != null
			|| entry.transitionTo != null || entry.sound != null || entry.stopSound != null) {
			result.push(entry);
			continue;
		}

		if (entry.parallel?.branches) {
			const migratedBranches = entry.parallel.branches.map(
				(branch) => migrateTimelineEntriesV5(branch),
			);
			result.push({ ...entry, parallel: { ...entry.parallel, branches: migratedBranches } });
			continue;
		}

		if (!entry.tweens?.length) {
			result.push({ duration: 500, ...entry });
			continue;
		}

		const attached = [];
		const detached = [];
		for (const tween of entry.tweens) {
			if (tween.detach) detached.push(tween);
			else attached.push(tween);
		}

		if (detached.length === 0) {
			const maxDuration = Math.max(500, ...entry.tweens.map((tween) => tween.duration ?? 0));
			const { tweens, ...rest } = entry;
			result.push({
				...rest,
				duration: maxDuration,
				tweens: tweens.map(stripTween),
			});
		} else if (attached.length === 0) {
			const maxDuration = Math.max(500, ...detached.map((tween) => tween.duration ?? 0));
			const { tweens, ...rest } = entry;
			result.push({
				...rest,
				duration: maxDuration,
				tweens: detached.map(stripTween),
			});
		} else {
			const maxAttached = Math.max(500, ...attached.map((tween) => tween.duration ?? 0));
			const maxDetached = Math.max(500, ...detached.map((tween) => tween.duration ?? 0));
			const { tweens, ...rest } = entry;
			result.push({
				parallel: {
					branches: [
						[{ ...rest, duration: maxAttached, tweens: attached.map(stripTween) }],
						[{ duration: maxDetached, tweens: detached.map(stripTween) }],
					],
					join: "all",
					overflow: "detach",
				},
			});
		}
	}
	return result;
}
