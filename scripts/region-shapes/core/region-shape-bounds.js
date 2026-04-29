/**
 * Compute an axis-aligned bounding box for a region's non-hole shapes.
 * @param {object[]} shapes  Array of shape data from region.shapes
 * @returns {{minX: number, minY: number, maxX: number, maxY: number} | null}
 */
export function regionShapesBBox(shapes) {
	let minX = Infinity;
	let minY = Infinity;
	let maxX = -Infinity;
	let maxY = -Infinity;
	let hasPoints = false;

	for (const shape of shapes) {
		if (shape.hole) continue;
		switch (shape.type) {
			case "polygon":
				for (let i = 0; i < shape.points.length; i += 2) {
					const x = shape.points[i];
					const y = shape.points[i + 1];
					if (x < minX) minX = x;
					if (y < minY) minY = y;
					if (x > maxX) maxX = x;
					if (y > maxY) maxY = y;
					hasPoints = true;
				}
				break;
			case "rectangle": {
				const corners = [
					[shape.x, shape.y],
					[shape.x + shape.width, shape.y],
					[shape.x + shape.width, shape.y + shape.height],
					[shape.x, shape.y + shape.height],
				];
				if (shape.rotation) {
					const cx = shape.x + shape.width / 2;
					const cy = shape.y + shape.height / 2;
					const angle = (shape.rotation * Math.PI) / 180;
					const cos = Math.cos(angle);
					const sin = Math.sin(angle);
					for (const [ox, oy] of corners) {
						const dx = ox - cx;
						const dy = oy - cy;
						const rx = cos * dx - sin * dy + cx;
						const ry = sin * dx + cos * dy + cy;
						if (rx < minX) minX = rx;
						if (ry < minY) minY = ry;
						if (rx > maxX) maxX = rx;
						if (ry > maxY) maxY = ry;
						hasPoints = true;
					}
				} else {
					for (const [x, y] of corners) {
						if (x < minX) minX = x;
						if (y < minY) minY = y;
						if (x > maxX) maxX = x;
						if (y > maxY) maxY = y;
						hasPoints = true;
					}
				}
				break;
			}
			case "circle": {
				const r = shape.radius;
				if (shape.x - r < minX) minX = shape.x - r;
				if (shape.y - r < minY) minY = shape.y - r;
				if (shape.x + r > maxX) maxX = shape.x + r;
				if (shape.y + r > maxY) maxY = shape.y + r;
				hasPoints = true;
				break;
			}
			case "ellipse": {
				const rx = shape.radiusX;
				const ry = shape.radiusY;
				if (shape.x - rx < minX) minX = shape.x - rx;
				if (shape.y - ry < minY) minY = shape.y - ry;
				if (shape.x + rx > maxX) maxX = shape.x + rx;
				if (shape.y + ry > maxY) maxY = shape.y + ry;
				hasPoints = true;
				break;
			}
		}
	}

	return hasPoints ? { minX, minY, maxX, maxY } : null;
}

/**
 * Check whether two axis-aligned bounding boxes overlap.
 * @param {{minX: number, minY: number, maxX: number, maxY: number}} a
 * @param {{minX: number, minY: number, maxX: number, maxY: number}} b
 * @returns {boolean}
 */
export function bboxesOverlap(a, b) {
	return a.maxX > b.minX && a.minX < b.maxX && a.maxY > b.minY && a.minY < b.maxY;
}
