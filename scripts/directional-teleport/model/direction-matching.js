export const ALL_DIRECTIONS = ["left", "right", "up", "down"];
export const DIRECTION_LABELS = { left: "Left", right: "Right", up: "Up", down: "Down" };
export const DIRECTION_ICONS = {
	left: "fa-arrow-left",
	right: "fa-arrow-right",
	up: "fa-arrow-up",
	down: "fa-arrow-down"
};
export const DIRECTION_ICONS_FROM = {
	left: "fa-arrow-right",
	right: "fa-arrow-left",
	up: "fa-arrow-down",
	down: "fa-arrow-up"
};

const ENTER_FROM_BY_MOVEMENT = {
	left: "right",
	right: "left",
	up: "down",
	down: "up"
};

export function detectDirection(from, to) {
	const dx = to.x - from.x;
	const dy = to.y - from.y;
	if (Math.abs(dx) >= Math.abs(dy)) {
		return dx >= 0 ? "right" : "left";
	}
	return dy >= 0 ? "down" : "up";
}

export function findEnterSegment(segments, segmentTypes) {
	return findMovementSegment(segments, segmentTypes?.ENTER, "first");
}

export function findExitSegment(segments, segmentTypes) {
	return findMovementSegment(segments, segmentTypes?.EXIT, "last");
}

export function matchesDirection(segments, directionsStr, eventType, segmentTypes) {
	const allowedDirs = parseDirectionSet(directionsStr);
	if (allowedDirs.size === 0) return true;

	const segment =
		eventType === "enter"
			? findEnterSegment(segments, segmentTypes)
			: findExitSegment(segments, segmentTypes);

	if (!segment) return false;

	const movementDirection = detectDirection(segment.from, segment.to);
	if (eventType === "enter") {
		return allowedDirs.has(ENTER_FROM_BY_MOVEMENT[movementDirection]);
	}
	return allowedDirs.has(movementDirection);
}

export function parseDirectionSet(directionsStr) {
	const values = typeof directionsStr === "string" && directionsStr
		? directionsStr.split(",")
		: [];
	return new Set(values.filter((direction) => ALL_DIRECTIONS.includes(direction)));
}

function findMovementSegment(segments, targetType, mode) {
	if (!Array.isArray(segments) || targetType === undefined) return null;
	if (mode === "last") {
		for (let i = segments.length - 1; i >= 0; i--) {
			if (segments[i]?.type === targetType) return segments[i];
		}
		return null;
	}

	for (const segment of segments) {
		if (segment?.type === targetType) return segment;
	}
	return null;
}
