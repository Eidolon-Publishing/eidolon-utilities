// ── Region overlap resolver (pure logic) ────────────────────────────────────
//
// Detects overlapping regions and resolves them by priority-based subtraction.
// Higher-priority regions (lower index) keep their full shape; lower-priority
// regions have the higher-priority shapes cookie-cut out of them.
//
// ClipperLib is dependency-injected for testability, same as merge-shapes.js.

import { walkClipperPolyTree } from "./clipper-poly-tree.js";
import {
	clipperPathsHaveAreaIntersection,
	nonHoleShapePaths,
	subtractClipperPathsToPolyTree,
	unionClipperPaths,
} from "./region-clipper-operations.js";
import { bboxesOverlap, regionShapesBBox } from "./region-shape-bounds.js";
import { clipperPathToPolygonShape } from "./shape-clipper-paths.js";

/** Default scaling factor — matches Region.CLIPPER_SCALING_FACTOR. */
const DEFAULT_SCALING_FACTOR = 100;

/** Default number of vertices for circle/ellipse approximation. */
const DEFAULT_VERTEX_COUNT = 32;

// ── Public API ───────────────────────────────────────────────────────────────

/**
 * Find regions that geometrically overlap with at least one other region.
 *
 * @param {object[]} regions  Array of region documents (must have `.shapes`)
 * @param {object} CL        ClipperLib namespace (injected)
 * @param {object} [options]
 * @param {number} [options.scalingFactor=100]
 * @param {number} [options.vertexCount=32]
 * @returns {object[]}        Subset of regions that overlap with at least one other
 */
export function findOverlappingRegions(regions, CL, options = {}) {
	const sf = options.scalingFactor ?? DEFAULT_SCALING_FACTOR;
	const vc = options.vertexCount ?? DEFAULT_VERTEX_COUNT;

	// Pre-compute bboxes and clipper paths for each region
	const entries = [];
	for (const region of regions) {
		const shapes = region.shapes ?? [];
		const bbox = regionShapesBBox(shapes);
		if (!bbox) continue; // Skip regions with no geometry
		const paths = nonHoleShapePaths(shapes, sf, CL, vc);
		if (paths.length === 0) continue;
		entries.push({ region, bbox, paths });
	}

	// Track which entries overlap with at least one other
	const overlapping = new Set();

	for (let i = 0; i < entries.length; i++) {
		for (let j = i + 1; j < entries.length; j++) {
			// Quick bbox rejection
			if (!bboxesOverlap(entries[i].bbox, entries[j].bbox)) continue;
			// Precise intersection test
			if (clipperPathsHaveAreaIntersection(entries[i].paths, entries[j].paths, CL, sf)) {
				overlapping.add(entries[i].region);
				overlapping.add(entries[j].region);
			}
		}
	}

	return [...overlapping];
}

/**
 * Resolve overlaps by priority-based subtraction.
 *
 * Index 0 = highest priority (kept intact). Each subsequent region has the
 * union of all higher-priority regions' non-hole shapes subtracted from it.
 *
 * @param {object[]} orderedRegions  Array of region documents, priority-ordered
 * @param {object} CL               ClipperLib namespace (injected)
 * @param {object} [options]
 * @param {number} [options.scalingFactor=100]
 * @param {number} [options.vertexCount=32]
 * @returns {Array<{region: object, newShapes: object[]}>}  Only regions whose shapes changed
 */
export function resolveOverlaps(orderedRegions, CL, options = {}) {
	const sf = options.scalingFactor ?? DEFAULT_SCALING_FACTOR;
	const vc = options.vertexCount ?? DEFAULT_VERTEX_COUNT;

	// Build cumulative union of higher-priority shapes as we go
	let cumulativePaths = [];
	const results = [];

	for (let i = 0; i < orderedRegions.length; i++) {
		const region = orderedRegions[i];
		const shapes = region.shapes ?? [];
		const paths = nonHoleShapePaths(shapes, sf, CL, vc);

		if (i === 0) {
			// Highest priority — keep intact, seed the cumulative union
			cumulativePaths = unionClipperPaths(paths, CL);
			continue;
		}

		if (paths.length === 0) continue;

		const polyTree = subtractClipperPathsToPolyTree(paths, cumulativePaths, CL);
		const newShapes = [];
		for (const { path, hole } of walkClipperPolyTree(polyTree)) {
			newShapes.push(clipperPathToPolygonShape(path, sf, hole));
		}

		// Preserve any original hole shapes (they were excluded from the subtraction)
		for (const shape of shapes) {
			if (shape.hole) newShapes.push(foundry.utils.deepClone(shape));
		}

		results.push({ region, newShapes });

		// Add this region's original paths to cumulative union
		// (we use the original paths, not the subtracted result, so that
		// the cookie-cut is always against the original intended coverage)
		const combined = [...cumulativePaths, ...paths];
		cumulativePaths = unionClipperPaths(combined, CL);
	}

	return results;
}
