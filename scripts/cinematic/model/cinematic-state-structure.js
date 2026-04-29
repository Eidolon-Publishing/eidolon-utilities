import {
	CURRENT_CINEMATIC_VERSION,
	migrateCinematicV3ToV4,
	migrateCinematicV4ToV5
} from "./cinematic-state-migrations.js";

export function emptyCinematicSegment() {
	return { timeline: [] };
}

export function emptyCinematic() {
	return {
		trigger: "canvasReady",
		tracking: true,
		entry: "main",
		segments: {
			"main": emptyCinematicSegment(),
		},
	};
}

export function emptyCinematicState() {
	return {
		version: CURRENT_CINEMATIC_VERSION,
		cinematics: {
			"default": emptyCinematic(),
		},
	};
}

export function getInitialSegmentName(data, cinematicName, requestedSegmentName = null) {
	const cinematic = data?.cinematics?.[cinematicName];
	return requestedSegmentName ?? cinematic?.entry ?? "main";
}

export function migrateCinematicFlagData(flag, { clone }) {
	let cloned = flag ? clone(flag) : null;
	const loadedHash = flag ? clone(flag) : null;

	if (cloned && (cloned.version ?? 1) < 3) {
		const { version, ...rest } = cloned;
		cloned = { version: 3, cinematics: { "default": rest } };
	}

	if (cloned && cloned.version === 3) {
		for (const [name, data] of Object.entries(cloned.cinematics ?? {})) {
			cloned.cinematics[name] = migrateCinematicV3ToV4(data);
		}
		cloned.version = 4;
	}

	if (cloned && cloned.version === 4) {
		for (const [name, data] of Object.entries(cloned.cinematics ?? {})) {
			cloned.cinematics[name] = migrateCinematicV4ToV5(data);
		}
		cloned.version = CURRENT_CINEMATIC_VERSION;
	}

	return { data: cloned, loadedHash };
}

export function isCinematicFlagStale({ loadedHash, currentFlag, objectsEqual }) {
	if (!loadedHash || !currentFlag) return false;
	return !objectsEqual(currentFlag, loadedHash);
}
