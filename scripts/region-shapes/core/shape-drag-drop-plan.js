export const SHAPE_DRAG_MIME_TYPE = "application/x-foundry-region-shape";

export function serializeShapeDragPayload({ shape, sourceRegionUuid, sourceIndex }) {
	return JSON.stringify({ shape, sourceRegionUuid, sourceIndex });
}

export function parseShapeDragPayload(raw) {
	if (!raw) return null;
	try {
		const payload = JSON.parse(raw);
		if (!payload?.shape || payload.sourceRegionUuid == null) return null;
		return payload;
	} catch {
		return null;
	}
}

export function createShapeDropPlan({
	payload,
	targetRegionUuid,
	targetShapes,
	insertIndex,
	isMove,
	clone
}) {
	if (!payload?.shape || payload.sourceRegionUuid == null) return null;

	const sourceIndex = Number(payload.sourceIndex);
	if (!Number.isInteger(sourceIndex) || sourceIndex < 0) return null;

	const isSameRegion = payload.sourceRegionUuid === targetRegionUuid;
	const effectiveInsert = resolveInsertIndex(insertIndex, targetShapes.length);

	if (isSameRegion && !isMove && (effectiveInsert === sourceIndex || effectiveInsert === sourceIndex + 1)) {
		return null;
	}

	const shape = clone(payload.shape);

	if (isSameRegion) {
		const shapes = clone(targetShapes);
		shapes.splice(sourceIndex, 1);
		const postRemovalInsert = resolveInsertIndex(insertIndex, shapes.length);
		const adjustedIndex = sourceIndex < postRemovalInsert ? postRemovalInsert - 1 : postRemovalInsert;
		shapes.splice(adjustedIndex, 0, shape);
		return { targetShapes: shapes, sourceRemoval: null };
	}

	const targetUpdate = clone(targetShapes);
	targetUpdate.splice(effectiveInsert, 0, shape);
	return {
		targetShapes: targetUpdate,
		sourceRemoval: isMove
			? { sourceRegionUuid: payload.sourceRegionUuid, sourceIndex }
			: null
	};
}

function resolveInsertIndex(insertIndex, length) {
	return insertIndex === -1 ? length : insertIndex;
}
