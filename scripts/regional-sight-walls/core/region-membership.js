/**
 * Determine whether a token placeable is currently inside any listed region.
 *
 * @param {object} token
 * @param {string[]} regionUuids
 * @param {object} [options]
 * @param {Function} [options.fromUuidSyncFn]
 * @param {WeakMap<object, Map<string, { signature: string, inside: boolean }>>} [options.cache]
 * @returns {boolean}
 */
export function isTokenInsideAnyRegion(
	token,
	regionUuids,
	{
		fromUuidSyncFn = globalThis.fromUuidSync,
		cache = null,
	} = {}
) {
	if (!token || !Array.isArray(regionUuids) || regionUuids.length === 0) return false;

	let tokenCache = null;
	if (cache) {
		tokenCache = cache.get(token);
		if (!tokenCache) {
			tokenCache = new Map();
			cache.set(token, tokenCache);
		}
	}

	for (const uuid of regionUuids) {
		const signature = getTokenMembershipSignature(token);
		const cached = tokenCache?.get(uuid);
		if (cached?.signature === signature) {
			if (cached.inside) return true;
			continue;
		}

		const regionDocument = resolveRegionDocument(uuid, fromUuidSyncFn);
		const inside = isTokenInsideRegion(token, regionDocument);
		tokenCache?.set(uuid, { signature, inside });
		if (inside) return true;
	}

	return false;
}

export function resolveRegionDocument(uuid, fromUuidSyncFn = globalThis.fromUuidSync) {
	if (!uuid || typeof fromUuidSyncFn !== "function") return null;
	try {
		return fromUuidSyncFn(uuid) ?? null;
	} catch {
		return null;
	}
}

export function isTokenInsideRegion(token, regionDocument) {
	if (!token || !regionDocument) return false;
	const regionObject = regionDocument.object ?? regionDocument;
	if (token.document?.parent && regionDocument.parent && token.document.parent !== regionDocument.parent) return false;

	const position = getTokenPosition(token);
	if (typeof token.testInsideRegion === "function") {
		try {
			if (token.testInsideRegion(regionObject, position)) return true;
		} catch (_error) {
			// Fall back to center-point checks for lightweight test doubles and API drift.
		}
	}

	const center = getTokenCenterPoint(token, position);
	if (!center) return false;

	try {
		if (regionObject?.polygonTree?.testPoint?.(center)) return elevationMatches(regionObject, token);
		if (Array.isArray(regionObject?.polygons) && regionObject.polygons.some((polygon) => polygon?.contains?.(center.x, center.y))) {
			return elevationMatches(regionObject, token);
		}
	} catch {
		return false;
	}

	return false;
}

export function getTokenPosition(token) {
	return {
		x: Number(token.x ?? token.document?.x ?? 0),
		y: Number(token.y ?? token.document?.y ?? 0),
		elevation: Number(token.document?.elevation ?? token.elevation ?? 0),
	};
}

export function getTokenMembershipSignature(token) {
	const position = getTokenPosition(token);
	const sceneId = token?.document?.parent?.id ?? "";
	return `${sceneId}:${position.x}:${position.y}:${position.elevation}`;
}

function getTokenCenterPoint(token, position) {
	if (typeof token.getCenterPoint === "function") {
		try {
			return token.getCenterPoint(position);
		} catch (_error) {
			// Fall through to geometric center.
		}
	}

	if (token.center) return token.center;
	const width = Number(token.w ?? token.width ?? 0);
	const height = Number(token.h ?? token.height ?? 0);
	return {
		x: position.x + (width / 2),
		y: position.y + (height / 2),
		elevation: position.elevation,
	};
}

function elevationMatches(regionObject, token) {
	const elevation = Number(token.document?.elevation ?? token.elevation ?? 0);
	const bottom = toFiniteNumber(regionObject.bottom ?? regionObject.document?.elevation?.bottom);
	const top = toFiniteNumber(regionObject.top ?? regionObject.document?.elevation?.top);
	if (bottom != null && elevation < bottom) return false;
	if (top != null && elevation > top) return false;
	return true;
}

function toFiniteNumber(value) {
	if (value == null || value === "") return null;
	const number = Number(value);
	return Number.isFinite(number) ? number : null;
}
