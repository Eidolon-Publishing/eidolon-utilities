import { shapeToClipperPath } from "./shape-clipper-paths.js";

/**
 * Get ClipperLib paths for all non-hole shapes in a region.
 * @param {object[]} shapes  Region shape data
 * @param {number} sf        Scaling factor
 * @param {object} CL        ClipperLib namespace
 * @param {number} vc        Vertex count for curves
 * @returns {object[][]}     Array of ClipperLib IntPoint paths
 */
export function nonHoleShapePaths(shapes, sf, CL, vc) {
	const paths = [];
	for (const shape of shapes) {
		if (shape.hole) continue;
		paths.push(shapeToClipperPath(shape, sf, CL, { vertexCount: vc }));
	}
	return paths;
}

/**
 * Union an array of ClipperLib paths into a single solution.
 * @param {object[][]} paths  Array of IntPoint paths
 * @param {object} CL         ClipperLib namespace
 * @returns {object[][]}      Unioned paths
 */
export function unionClipperPaths(paths, CL) {
	if (paths.length === 0) return [];
	if (paths.length === 1) return [paths[0]];
	const clipper = new CL.Clipper();
	clipper.AddPaths(paths, CL.PolyType.ptSubject, true);
	const solution = new CL.Paths();
	clipper.Execute(CL.ClipType.ctUnion, solution, CL.PolyFillType.pftNonZero, CL.PolyFillType.pftNonZero);
	return solution;
}

/**
 * Test whether two sets of paths have any meaningful geometric intersection.
 * @param {object[][]} pathsA
 * @param {object[][]} pathsB
 * @param {object} CL   ClipperLib namespace
 * @param {number} sf   Scaling factor used to compute area threshold
 * @returns {boolean}
 */
export function clipperPathsHaveAreaIntersection(pathsA, pathsB, CL, sf) {
	const clipper = new CL.Clipper();
	clipper.AddPaths(pathsA, CL.PolyType.ptSubject, true);
	clipper.AddPaths(pathsB, CL.PolyType.ptClip, true);
	const solution = new CL.Paths();
	clipper.Execute(CL.ClipType.ctIntersection, solution, CL.PolyFillType.pftNonZero, CL.PolyFillType.pftNonZero);
	const minArea = 4 * sf * sf;
	return solution.some((path) => Math.abs(CL.Clipper.Area(path)) > minArea);
}

/**
 * Subtract clip paths from subject paths and return the resulting PolyTree.
 * @param {object[][]} subjectPaths
 * @param {object[][]} clipPaths
 * @param {object} CL
 * @returns {object}
 */
export function subtractClipperPathsToPolyTree(subjectPaths, clipPaths, CL) {
	const clipper = new CL.Clipper();
	clipper.AddPaths(subjectPaths, CL.PolyType.ptSubject, true);
	clipper.AddPaths(clipPaths, CL.PolyType.ptClip, true);
	const polyTree = new CL.PolyTree();
	clipper.Execute(CL.ClipType.ctDifference, polyTree, CL.PolyFillType.pftNonZero, CL.PolyFillType.pftNonZero);
	return polyTree;
}
