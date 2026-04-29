import { resolveUnit } from "./position.js";

export function resolveCanvasPopupAnchor(anchor) {
	if (!anchor) throw new Error("CanvasPopup: anchor is required");
	if (anchor.placeable) return { placeable: anchor.placeable };
	if (anchor.document) {
		const obj = anchor.document.object;
		if (obj) return { placeable: obj };
		throw new Error("CanvasPopup: anchor.document has no rendered object on the canvas");
	}
	if (anchor.x != null && anchor.y != null) return { x: anchor.x, y: anchor.y };
	throw new Error("CanvasPopup: anchor must be { x, y }, { placeable }, or { document }");
}

export function resolveCanvasPopupWidth({ width, anchor, sizeUnit }) {
	if (width == null) return null;
	if (width === "anchor") return getCanvasPopupAnchorSize(anchor).width;
	return resolveUnit(width, sizeUnit);
}

export function getCanvasPopupAnchorSize(anchor) {
	const placeable = anchor.placeable;
	if (!placeable) return { width: 0, height: 0 };
	const doc = placeable.document;
	if (doc?.shape?.width != null) return { width: doc.shape.width, height: doc.shape.height };
	if (doc?.width != null) return { width: doc.width, height: doc.height };
	if (doc?.width != null) {
		return {
			width: doc.width * (globalThis.canvas?.grid?.size ?? 100),
			height: doc.height * (globalThis.canvas?.grid?.size ?? 100)
		};
	}
	return { width: 0, height: 0 };
}

export function getCanvasPopupAnchorPoint(anchor) {
	if (anchor.placeable) {
		const placeable = anchor.placeable;
		const doc = placeable.document;
		if (doc) return { x: doc.x ?? placeable.x ?? 0, y: doc.y ?? placeable.y ?? 0 };
		return { x: placeable.x ?? 0, y: placeable.y ?? 0 };
	}
	return { x: anchor.x, y: anchor.y };
}
