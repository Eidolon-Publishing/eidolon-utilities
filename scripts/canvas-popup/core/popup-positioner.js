import { getCanvasPopupAnchorPoint } from "./anchor-model.js";
import { canvasToScreen, getZoom, resolveUnit } from "./position.js";

const VIEWPORT_MARGIN = 8;
const POSITION_TOLERANCE = 0.5;

export const INITIAL_POPUP_SCREEN_POSITION = Object.freeze({ x: -99999, y: -99999 });

export function repositionCanvasPopup({
	element,
	anchor,
	offset,
	anchorX,
	anchorY,
	sizeUnit,
	clampToViewport,
	lastScreenPos
}) {
	if (!element) return { moved: false, lastScreenPos };

	const anchorPoint = getCanvasPopupAnchorPoint(anchor);
	if (!anchorPoint) return { moved: false, lastScreenPos };

	const zoom = getZoom();
	const useScale = sizeUnit !== "screen";
	const canvasPoint = {
		x: anchorPoint.x + resolveUnit(offset.x, sizeUnit),
		y: anchorPoint.y + resolveUnit(offset.y, sizeUnit),
	};
	const screen = canvasToScreen(canvasPoint);

	if (
		Math.abs(screen.x - lastScreenPos.x) < POSITION_TOLERANCE &&
		Math.abs(screen.y - lastScreenPos.y) < POSITION_TOLERANCE
	) {
		return { moved: false, lastScreenPos };
	}

	applyPopupScale({ element, useScale, zoom, anchorX, anchorY });
	const rect = element.getBoundingClientRect();
	const origin = computePopupOriginOffset({ rect, anchorX, anchorY });
	const position = clampToViewport
		? clampPopupPosition({
				x: screen.x + origin.x,
				y: screen.y + origin.y,
				rect
			})
		: {
				x: screen.x + origin.x,
				y: screen.y + origin.y
			};

	element.style.left = `${position.x}px`;
	element.style.top = `${position.y}px`;

	return {
		moved: true,
		lastScreenPos: { x: screen.x, y: screen.y },
		position
	};
}

function applyPopupScale({ element, useScale, zoom, anchorX, anchorY }) {
	if (useScale) {
		element.style.transformOrigin = `${anchorX} ${anchorY}`;
		element.style.transform = `scale(${zoom})`;
		return;
	}

	element.style.transform = "";
	element.style.transformOrigin = "";
}

function computePopupOriginOffset({ rect, anchorX, anchorY }) {
	let x = 0;
	let y = 0;
	if (anchorX === "center") x = -rect.width / 2;
	else if (anchorX === "right") x = -rect.width;
	if (anchorY === "center") y = -rect.height / 2;
	else if (anchorY === "bottom") y = -rect.height;
	return { x, y };
}

function clampPopupPosition({ x, y, rect }) {
	const maxX = window.innerWidth - rect.width - VIEWPORT_MARGIN;
	const maxY = window.innerHeight - rect.height - VIEWPORT_MARGIN;
	return {
		x: Math.max(VIEWPORT_MARGIN, Math.min(x, maxX)),
		y: Math.max(VIEWPORT_MARGIN, Math.min(y, maxY))
	};
}
