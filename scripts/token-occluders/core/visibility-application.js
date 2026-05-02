export function applyOccludedTokenVisibility({
	token,
	occlusion,
	mouse = globalThis.MouseInteractionManager,
	canvas = globalThis.canvas,
	constants = globalThis.CONST
}) {
	if (!occlusion?.occluded) return { changed: false, refreshedOcclusion: false };

	const wasVisible = token.visible;
	token.visible = false;
	if (token.mesh) token.mesh.visible = false;
	if (token.visible !== wasVisible) mouse?.emulateMoveEvent?.();

	const shouldRefreshOcclusion = token.layer?.occlusionMode === constants?.TOKEN_OCCLUSION_MODES?.VISIBLE;
	if (shouldRefreshOcclusion) {
		canvas?.perception?.update?.({ refreshOcclusion: true });
	}

	return {
		changed: token.visible !== wasVisible,
		refreshedOcclusion: !!shouldRefreshOcclusion
	};
}
