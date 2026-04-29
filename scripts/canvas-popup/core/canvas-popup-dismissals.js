import { attachClickOutside, attachRightClickOutside, attachEscape } from "./dismissal.js";

export function attachCanvasPopupDismissals({ root, dismiss, onDismiss }) {
	const cleanups = [];

	if (dismiss.clickOutside) {
		cleanups.push(attachClickOutside(root, () => onDismiss("clickOutside")));
	}
	if (dismiss.rightClickOutside) {
		cleanups.push(attachRightClickOutside(root, () => onDismiss("rightClickOutside")));
	}
	if (dismiss.escape) {
		cleanups.push(attachEscape(root, () => onDismiss("escape")));
	}

	return cleanups;
}
