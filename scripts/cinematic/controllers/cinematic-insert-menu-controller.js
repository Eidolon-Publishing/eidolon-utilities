export class CinematicInsertMenuController {
	#state = null;
	#getRoot;
	#getBody;
	#getViewportHeight;

	constructor({
		getRoot,
		getBody = () => globalThis.document?.body ?? null,
		getViewportHeight = () => globalThis.window?.innerHeight ?? 0,
	} = {}) {
		this.#getRoot = getRoot;
		this.#getBody = getBody;
		this.#getViewportHeight = getViewportHeight;
	}

	get state() {
		return this.#state;
	}

	show(anchor, insertIndex, lane) {
		const root = this.#getRoot();
		const body = this.#getBody();
		const menu = root?.querySelector?.(".cinematic-editor__insert-menu");
		if (!menu || !body) return;

		const anchorRect = anchor.getBoundingClientRect();
		body.appendChild(menu);
		menu.style.display = "";
		menu.style.position = "fixed";
		menu.style.left = `${anchorRect.left}px`;

		const menuHeight = menu.offsetHeight || 200;
		if (anchorRect.bottom + 4 + menuHeight > this.#getViewportHeight()) {
			menu.style.top = `${anchorRect.top - menuHeight - 4}px`;
		} else {
			menu.style.top = `${anchorRect.bottom + 4}px`;
		}

		this.#state = { insertIndex, lane };
	}

	hide() {
		const root = this.#getRoot();
		const body = this.#getBody();
		const menu = body?.querySelector?.(".cinematic-editor__insert-menu")
			?? root?.querySelector?.(".cinematic-editor__insert-menu");
		if (menu) {
			menu.style.display = "none";
			const container = root?.querySelector?.(".cinematic-editor");
			if (container && menu.parentNode !== container) container.appendChild(menu);
		}
		this.#state = null;
	}
}
