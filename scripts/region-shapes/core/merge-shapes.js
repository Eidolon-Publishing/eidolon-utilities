// ── Region shape merge (pure logic) ──────────────────────────────────────────
//
// Unions all overlapping non-hole shapes into merged polygons using ClipperLib.
// ClipperLib is dependency-injected so the module can be unit-tested with the
// npm `clipper-lib` package (same library Foundry bundles as window.ClipperLib).
//
// The algorithm mirrors Foundry's own Region#_createClipperPolyTree pipeline:
// convert each shape → ClipperLib IntPoint paths, union with ctUnion, walk the
// resulting PolyTree to extract outer contours and any inner holes created by
// the union (e.g. donut shapes).

import { walkClipperPolyTree } from "./clipper-poly-tree.js";
import { clipperPathToPolygonShape, shapeToClipperPath } from "./shape-clipper-paths.js";

/** Default scaling factor — matches Region.CLIPPER_SCALING_FACTOR. */
const DEFAULT_SCALING_FACTOR = 100;

/** Default number of vertices for circle/ellipse approximation. */
const DEFAULT_VERTEX_COUNT = 32;

export { clipperPathToPolygonShape, shapeToClipperPath } from "./shape-clipper-paths.js";

/**
 * Merge all overlapping non-hole shapes into unified polygons using ClipperLib,
 * then subtract holes from the result.
 *
 * Holes that are fully interior become inner contours (preserved as holes).
 * Holes that breach the perimeter reshape the outer boundary.
 *
 * @param {object[]} shapes          Array of shape data objects from region.shapes
 * @param {object} CL               ClipperLib namespace (injected)
 * @param {object} [options]
 * @param {number} [options.scalingFactor=100]  Integer scaling factor
 * @param {number} [options.vertexCount=32]     Vertices for circle/ellipse approximation
 * @returns {object[]|null}          Merged shapes array, or null if nothing to merge
 */
export function mergeShapes(shapes, CL, options = {}) {
	const sf = options.scalingFactor ?? DEFAULT_SCALING_FACTOR;
	const vertexCount = options.vertexCount ?? DEFAULT_VERTEX_COUNT;

	// Partition into non-holes and holes
	const nonHoles = [];
	const holes = [];
	for (const shape of shapes) {
		if (shape.hole) {
			holes.push(shape);
		} else {
			nonHoles.push(shape);
		}
	}

	// Need at least 2 non-holes to merge, or 1+ non-holes with holes to subtract
	if (nonHoles.length <= 1 && holes.length === 0) return null;
	if (nonHoles.length === 0) return null;

	// Convert all non-hole shapes to ClipperLib paths
	const nonHolePaths = [];
	for (const shape of nonHoles) {
		nonHolePaths.push(shapeToClipperPath(shape, sf, CL, { vertexCount }));
	}

	// Step 1: Union non-hole shapes
	const unionClipper = new CL.Clipper();
	unionClipper.AddPaths(nonHolePaths, CL.PolyType.ptSubject, true);
	const unionTree = new CL.PolyTree();
	unionClipper.Execute(CL.ClipType.ctUnion, unionTree, CL.PolyFillType.pftNonZero, CL.PolyFillType.pftNonZero);

	// Step 2: If holes exist, subtract them from the union result
	let finalTree = unionTree;
	if (holes.length > 0) {
		// Extract outer contours only as subjects for the difference pass
		const unionOuters = [];
		for (const { path, hole } of walkClipperPolyTree(unionTree)) {
			if (!hole) unionOuters.push(path);
		}

		// Union overlapping holes into clean combined cutouts
		const rawHolePaths = [];
		for (const shape of holes) {
			const path = shapeToClipperPath(shape, sf, CL, { vertexCount });
			// Ensure CCW for union pass (Clipper treats CCW as positive area)
			if (!CL.Clipper.Orientation(path)) path.reverse();
			rawHolePaths.push(path);
		}
		const holeUnionClipper = new CL.Clipper();
		holeUnionClipper.AddPaths(rawHolePaths, CL.PolyType.ptSubject, true);
		const holeUnionSolution = new CL.Paths();
		holeUnionClipper.Execute(CL.ClipType.ctUnion, holeUnionSolution, CL.PolyFillType.pftNonZero, CL.PolyFillType.pftNonZero);

		// Flip to CW for the difference pass
		const holePaths = [];
		for (const path of holeUnionSolution) {
			if (CL.Clipper.Orientation(path)) path.reverse();
			holePaths.push(path);
		}

		const diffClipper = new CL.Clipper();
		diffClipper.AddPaths(unionOuters, CL.PolyType.ptSubject, true);
		diffClipper.AddPaths(holePaths, CL.PolyType.ptClip, true);
		finalTree = new CL.PolyTree();
		diffClipper.Execute(CL.ClipType.ctDifference, finalTree, CL.PolyFillType.pftNonZero, CL.PolyFillType.pftNonZero);
	}

	// Walk the final tree and convert back to polygon shapes
	const merged = [];
	for (const { path, hole } of walkClipperPolyTree(finalTree)) {
		merged.push(clipperPathToPolygonShape(path, sf, hole));
	}
	return merged;
}
