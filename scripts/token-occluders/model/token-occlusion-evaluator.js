import {
	getTokenCenter,
	getTokenTestPoints,
	inspectWallIntersection
} from "./occlusion-geometry.js";

export function evaluateTokenOcclusionState({
	token,
	canvasReady,
	visionSources,
	occluderWalls,
	getCenter = getTokenCenter,
	getTestPoints = getTokenTestPoints,
	inspectIntersection = inspectWallIntersection
}) {
	if (!canvasReady) {
		return { occluded: false, reason: "canvas-not-ready", visionSourceCount: 0, wallCount: 0, viewers: [] };
	}

	if (visionSources.length === 0) {
		return { occluded: false, reason: "no-vision-sources", visionSourceCount: 0, wallCount: 0, viewers: [] };
	}

	const viewerIds = new Set(visionSources.map((source) => source.object?.id).filter(Boolean));
	if (viewerIds.has(token.id)) {
		return { occluded: false, reason: "token-is-vision-source", visionSourceCount: visionSources.length, wallCount: 0, viewers: [] };
	}

	if (occluderWalls.length === 0) {
		return { occluded: false, reason: "no-active-occluder-walls", visionSourceCount: visionSources.length, wallCount: 0, viewers: [] };
	}

	const target = getCenter(token);
	const targetPoints = getTestPoints(token);
	const viewers = [];
	for (const source of visionSources) {
		if (source.object?.id === token.id) {
			return { occluded: false, reason: "token-is-vision-source", visionSourceCount: visionSources.length, wallCount: occluderWalls.length, viewers };
		}

		const viewerResult = evaluateViewerOcclusion({
			source,
			targetPoints,
			occluderWalls,
			inspectIntersection
		});

		viewers.push(viewerResult);
		if (!viewerResult.blocked) {
			return {
				occluded: false,
				reason: "visible-to-at-least-one-viewer",
				visionSourceCount: visionSources.length,
				wallCount: occluderWalls.length,
				target,
				targetPoints,
				viewers,
			};
		}
	}

	return {
		occluded: true,
		reason: "blocked-for-all-viewers",
		visionSourceCount: visionSources.length,
		wallCount: occluderWalls.length,
		target,
		targetPoints,
		viewers,
	};
}

function evaluateViewerOcclusion({ source, targetPoints, occluderWalls, inspectIntersection }) {
	const sourcePoint = { x: source.x, y: source.y };
	const viewerResult = {
		viewerTokenId: source.object?.id ?? null,
		viewerTokenName: source.object?.name ?? null,
		sourcePoint,
		blocked: true,
		visibleSampleIndex: null,
		visibleSamplePoint: null,
		sampleChecks: [],
	};

	for (const [sampleIndex, samplePoint] of targetPoints.entries()) {
		const sampleResult = evaluateSampleOcclusion({
			sampleIndex,
			samplePoint,
			sourcePoint,
			occluderWalls,
			inspectIntersection
		});

		viewerResult.sampleChecks.push(sampleResult);
		if (!sampleResult.blocked) {
			viewerResult.blocked = false;
			viewerResult.visibleSampleIndex = sampleIndex;
			viewerResult.visibleSamplePoint = samplePoint;
			break;
		}
	}

	return viewerResult;
}

function evaluateSampleOcclusion({
	sampleIndex,
	samplePoint,
	sourcePoint,
	occluderWalls,
	inspectIntersection
}) {
	const sampleResult = {
		sampleIndex,
		targetPoint: samplePoint,
		blocked: false,
		blockingWallId: null,
		wallChecks: [],
	};

	for (const wall of occluderWalls) {
		const check = inspectIntersection(wall, sourcePoint, samplePoint);
		sampleResult.wallChecks.push(check);
		if (check.blocks) {
			sampleResult.blocked = true;
			sampleResult.blockingWallId = check.wallId;
			break;
		}
	}

	return sampleResult;
}
