import { CSS_PREFIX, Z_INDEX } from "./constants.js";
import { resolveCanvasPopupWidth } from "./anchor-model.js";

export function createCanvasPopupDom({ cssClass = "" } = {}) {
	const root = document.createElement("div");
	root.className = CSS_PREFIX;
	if (cssClass) root.classList.add(...cssClass.split(/\s+/));
	root.style.position = "fixed";
	root.style.zIndex = Z_INDEX;

	const contentWrap = document.createElement("div");
	contentWrap.className = `${CSS_PREFIX}__content`;
	root.appendChild(contentWrap);

	return { root, contentWrap };
}

export function applyCanvasPopupContentWidth({ contentWrap, width, anchor, sizeUnit }) {
	const resolvedWidth = resolveCanvasPopupWidth({ width, anchor, sizeUnit });
	if (resolvedWidth == null) return;

	contentWrap.style.width = `${resolvedWidth}px`;
	contentWrap.style.minWidth = "0";
	contentWrap.style.boxSizing = "border-box";
}

export function setCanvasPopupContent(contentWrap, content) {
	contentWrap.innerHTML = "";
	if (typeof content === "string") {
		contentWrap.innerHTML = content;
	} else if (content instanceof HTMLElement) {
		contentWrap.appendChild(content);
	}
}

export function revealCanvasPopupElement(root, animate) {
	if (animate) {
		requestAnimationFrame(() => {
			root.classList.add(`${CSS_PREFIX}--visible`);
		});
		return;
	}
	root.classList.add(`${CSS_PREFIX}--visible`);
}

export function removeCanvasPopupElement(element, animate) {
	if (!animate) {
		element.remove();
		return;
	}

	element.classList.remove(`${CSS_PREFIX}--visible`);
	const onEnd = () => {
		element.removeEventListener("transitionend", onEnd);
		element.remove();
	};
	element.addEventListener("transitionend", onEnd);
	setTimeout(() => element.remove(), 200);
}
