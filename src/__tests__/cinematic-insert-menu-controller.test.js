import { describe, expect, it, vi } from "vitest";
import { CinematicInsertMenuController } from "../../scripts/cinematic/controllers/cinematic-insert-menu-controller.js";

function makeNode() {
	return {
		parentNode: null,
		style: {},
		appendChild: vi.fn(function appendChild(child) {
			child.parentNode = this;
		})
	};
}

function makeHarness({ menuHeight = 100, viewportHeight = 500 } = {}) {
	const menu = makeNode();
	menu.offsetHeight = menuHeight;
	const container = makeNode();
	const body = makeNode();
	body.querySelector = vi.fn((selector) => selector === ".cinematic-editor__insert-menu" && menu.parentNode === body ? menu : null);
	const root = {
		querySelector: vi.fn((selector) => {
			if (selector === ".cinematic-editor__insert-menu" && menu.parentNode !== body) return menu;
			if (selector === ".cinematic-editor") return container;
			return null;
		})
	};
	const anchor = {
		getBoundingClientRect: vi.fn(() => ({
			left: 25,
			top: 100,
			bottom: 130
		}))
	};
	const controller = new CinematicInsertMenuController({
		getRoot: () => root,
		getBody: () => body,
		getViewportHeight: () => viewportHeight
	});

	return { anchor, body, container, controller, menu, root };
}

describe("cinematic insert menu controller", () => {
	it("reparents the menu to the body and places it below the anchor", () => {
		const { anchor, body, controller, menu } = makeHarness();

		controller.show(anchor, 2, "main");

		expect(body.appendChild).toHaveBeenCalledWith(menu);
		expect(menu.style).toMatchObject({
			display: "",
			position: "fixed",
			left: "25px",
			top: "134px"
		});
		expect(controller.state).toEqual({ insertIndex: 2, lane: "main" });
	});

	it("flips upward when the menu would overflow the viewport", () => {
		const { anchor, controller, menu } = makeHarness({ menuHeight: 120, viewportHeight: 180 });

		controller.show(anchor, 3, "branch");

		expect(menu.style.top).toBe("-24px");
		expect(controller.state).toEqual({ insertIndex: 3, lane: "branch" });
	});

	it("hides and reparents the menu back into the editor container", () => {
		const { anchor, body, container, controller, menu } = makeHarness();

		controller.show(anchor, 1, "main");
		expect(menu.parentNode).toBe(body);

		controller.hide();

		expect(menu.style.display).toBe("none");
		expect(container.appendChild).toHaveBeenCalledWith(menu);
		expect(menu.parentNode).toBe(container);
		expect(controller.state).toBe(null);
	});
});
