export function getRandomDestination(
	region,
	token,
	{
		random = Math.random,
		RectangleClass = globalThis.PIXI?.Rectangle,
		resolveElevation = resolveClampedTokenElevation
	} = {}
) {
	const scene = region.document.parent;
	const grid = scene.grid;

	if (region.polygons.length === 0) throw new Error(`${region.document.uuid} is empty`);

	const elevation = resolveElevation(region, token);
	const pivot = token.getCenterPoint({ x: 0, y: 0 });
	let position;

	if (!grid.isGridless) {
		const positions = [];
		const [i0, j0, i1, j1] = grid.getOffsetRange(
			new RectangleClass(0, 0, scene.dimensions.width, scene.dimensions.height)
				.fit(region.bounds)
				.pad(1)
		);

		for (let i = i0; i < i1; i++) {
			for (let j = j0; j < j1; j++) {
				const center = grid.getCenterPoint({ i, j });
				if (!region.polygonTree.testPoint(center)) continue;

				const pos = token.getSnappedPosition({ x: center.x - pivot.x, y: center.y - pivot.y });
				pos.x = Math.round(pos.x);
				pos.y = Math.round(pos.y);
				pos.elevation = elevation;

				if (!region.polygonTree.testPoint(token.getCenterPoint(pos))) continue;
				if (!token.testInsideRegion(region, pos)) continue;

				positions.push(pos);
			}
		}

		if (positions.length !== 0) position = positions[Math.floor(random() * positions.length)];
	}

	if (position) return position;

	const { vertices, indices } = region.triangulation;
	const areas = [];
	let totalArea = 0;
	for (let k = 0; k < indices.length; k += 3) {
		const i0 = indices[k] * 2;
		const i1 = indices[k + 1] * 2;
		const i2 = indices[k + 2] * 2;
		const area =
			Math.abs(
				(vertices[i1] - vertices[i0]) * (vertices[i2 + 1] - vertices[i0 + 1]) -
					(vertices[i2] - vertices[i0]) * (vertices[i1 + 1] - vertices[i0 + 1])
			) / 2;
		totalArea += area;
		areas.push(area);
	}

	for (let n = 0; n < 10; n++) {
		let j;
		let a = totalArea * random();
		for (j = 0; j < areas.length - 1; j++) {
			a -= areas[j];
			if (a < 0) break;
		}
		const k = 3 * j;
		const i0 = indices[k] * 2;
		const i1 = indices[k + 1] * 2;
		const i2 = indices[k + 2] * 2;

		const r1 = Math.sqrt(random());
		const r2 = random();
		const s = r1 * (1 - r2);
		const t = r1 * r2;
		const x = Math.round(
			vertices[i0] +
				(vertices[i1] - vertices[i0]) * s +
				(vertices[i2] - vertices[i0]) * t -
				pivot.x
		);
		const y = Math.round(
			vertices[i0 + 1] +
				(vertices[i1 + 1] - vertices[i0 + 1]) * s +
				(vertices[i2 + 1] - vertices[i0 + 1]) * t -
				pivot.y
		);
		const candidate = { x, y, elevation };

		if (!region.polygonTree.testPoint(token.getCenterPoint(candidate))) continue;
		if (!token.testInsideRegion(region, candidate)) continue;
		position = candidate;
		break;
	}

	if (!position) throw new Error(`${region.document.uuid} cannot accommodate ${token.document.uuid}`);
	return position;
}

export function resolveClampedTokenElevation(region, token) {
	const elevation = token.document.elevation;
	const bottom = toFiniteNumber(region.bottom);
	const top = toFiniteNumber(region.top);
	const hasBottom = bottom != null;
	const hasTop = top != null;
	if (hasBottom && hasTop) return clamp(elevation, bottom, top);
	if (hasBottom) return Math.max(elevation, bottom);
	if (hasTop) return Math.min(elevation, top);
	return elevation;
}

export function resolveRegionBottomElevation(region, token) {
	const bottom = toFiniteNumber(region.bottom);
	return bottom != null ? bottom : resolveClampedTokenElevation(region, token);
}

function toFiniteNumber(value) {
	if (value == null || value === "") return null;
	const number = Number(value);
	return Number.isFinite(number) ? number : null;
}

function clamp(value, min, max) {
	return Math.min(Math.max(value, min), max);
}
