export function getTokenCenter(token) {
	if (token?.center) return token.center;
	return {
		x: token.x + (token.w / 2),
		y: token.y + (token.h / 2),
	};
}

export function getTokenTestPoints(token) {
	const center = getTokenCenter(token);
	const width = Number(token?.w ?? 0);
	const height = Number(token?.h ?? 0);
	if (!(width > 0) || !(height > 0)) return [center];

	const insetX = Math.max(Math.min(width * 0.25, width / 2), 1);
	const insetY = Math.max(Math.min(height * 0.25, height / 2), 1);
	const left = token.x + insetX;
	const right = token.x + width - insetX;
	const top = token.y + insetY;
	const bottom = token.y + height - insetY;

	return dedupePoints([
		center,
		{ x: left, y: top },
		{ x: right, y: top },
		{ x: left, y: bottom },
		{ x: right, y: bottom },
	]);
}

export function wallBlocksSegment(wallPlaceable, source, target) {
	return inspectWallIntersection(wallPlaceable, source, target).blocks;
}

export function inspectWallIntersection(wallPlaceable, source, target) {
	const coords = wallPlaceable?.document?.c ?? wallPlaceable?.coords ?? wallPlaceable?.c;
	const wallId = wallPlaceable?.document?.id ?? wallPlaceable?.id ?? null;
	const edge = wallPlaceable?.edge ?? wallPlaceable?.document?.object?.edge ?? null;
	if (!Array.isArray(coords) || coords.length !== 4) {
		return { wallId, blocks: false, reason: "invalid-coords", intersectionRatio: null, directionalAllows: null, coords: null };
	}

	const intersection = getWallIntersection(edge, source, target, coords);
	if (!intersection) {
		return { wallId, blocks: false, reason: "no-segment-intersection", intersectionRatio: null, directionalAllows: null, coords };
	}
	const ratio = intersection.t1 ?? null;

	const rayLike = { angle: Math.atan2(target.y - source.y, target.x - source.x) };
	if (typeof wallPlaceable?.canRayIntersect === "function") {
		const directionalAllows = wallPlaceable.canRayIntersect(rayLike);
		return {
			wallId,
			blocks: directionalAllows,
			reason: directionalAllows ? "intersects-and-direction-allows" : "intersects-but-direction-blocks",
			intersectionRatio: ratio,
			directionalAllows,
			coords,
			rayAngle: rayLike.angle,
		};
	}

	return {
		wallId,
		blocks: true,
		reason: "intersects-no-direction-check",
		intersectionRatio: ratio,
		directionalAllows: null,
		coords,
		rayAngle: rayLike.angle,
	};
}

function getWallIntersection(edge, source, target, coords) {
	const EdgeClass = globalThis.foundry?.canvas?.geometry?.edges?.Edge;
	const VertexClass = globalThis.foundry?.canvas?.geometry?.edges?.PolygonVertex;
	if (edge && EdgeClass && VertexClass?.fromPoint) {
		const rayEdge = new EdgeClass(
			VertexClass.fromPoint(source),
			VertexClass.fromPoint(target),
			{ type: "sight" },
		);
		return edge.getIntersection(rayEdge) ?? null;
	}

	const intersection = globalThis.foundry?.utils?.lineLineIntersection?.(
		{ x: coords[0], y: coords[1] },
		{ x: coords[2], y: coords[3] },
		source,
		target,
		{ t1: true },
	) ?? null;
	if (!intersection || intersection.t0 < 0 || intersection.t0 > 1
		|| intersection.t1 < 0 || intersection.t1 > 1) return null;
	return intersection;
}

function dedupePoints(points) {
	const seen = new Set();
	const deduped = [];
	for (const point of points) {
		const key = `${Math.round(point.x * 1000)}:${Math.round(point.y * 1000)}`;
		if (seen.has(key)) continue;
		seen.add(key);
		deduped.push(point);
	}
	return deduped;
}
