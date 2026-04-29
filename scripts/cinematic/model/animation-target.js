/**
 * Return the PIXI display object to animate for a given placeable.
 * Tiles prefer their mesh; Drawings animate their primary shape so text follows.
 */
export function getAnimationTarget(placeable) {
	if (placeable?.document?.documentName === "Drawing") {
		return placeable.shape ?? null;
	}
	if (placeable?.mesh) return placeable.mesh;
	if (placeable?.destroyed || !placeable?.transform) return null;
	return placeable ?? null;
}
