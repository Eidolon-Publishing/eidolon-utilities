/**
 * Walk a ClipperLib PolyTree and extract all contour paths with their hole status.
 * @param {object} polyTree  ClipperLib PolyTree
 * @returns {Array<{path: object[], hole: boolean}>}
 */
export function walkClipperPolyTree(polyTree) {
	const results = [];
	const stack = [];

	const children = polyTree.Childs();
	for (let i = children.length - 1; i >= 0; i--) {
		stack.push(children[i]);
	}

	while (stack.length > 0) {
		const node = stack.pop();
		results.push({ path: node.Contour(), hole: node.IsHole() });
		const nodeChildren = node.Childs();
		for (let i = nodeChildren.length - 1; i >= 0; i--) {
			stack.push(nodeChildren[i]);
		}
	}

	return results;
}
