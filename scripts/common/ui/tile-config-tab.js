import { setActiveTab } from "./foundry-compat.js";
import {
	findTabBody,
	findTabNav,
	getTabGroup
} from "./tile-config-tab-discovery.js";
import {
	createTabButton,
	createTabPanel,
	setTabButtonContent,
	syncTabVisibility
} from "./tile-config-tab-elements.js";

export {
	findTabBody,
	findTabNav,
	getTabGroup
} from "./tile-config-tab-discovery.js";
export {
	createTabButton,
	createTabPanel,
	setTabButtonContent,
	syncTabVisibility
} from "./tile-config-tab-elements.js";

/**
 * Ensure a custom tab exists in a TileConfig dialog.
 * Creates the tab button and panel if they don't already exist, wires click
 * handling, and syncs visibility.
 *
 * @param {object} app  Foundry Application instance
 * @param {HTMLElement} root  The dialog root element
 * @param {string} tabId  Unique tab identifier
 * @param {string} label  Display label for the tab button
 * @param {string} iconClass  CSS class for the tab icon
 * @returns {HTMLElement|null}  The tab panel element, or null if injection failed
 */
export function ensureTileConfigTab(app, root, tabId, label, iconClass) {
	const nav = findTabNav(root, app);
	const body = findTabBody(root, nav);
	if (!(nav instanceof HTMLElement) || !(body instanceof HTMLElement)) return null;

	const group = getTabGroup(nav, body);

	let tabButton = nav.querySelector(`[data-tab="${tabId}"]`);
	if (!(tabButton instanceof HTMLElement)) {
		tabButton = createTabButton(nav, group, tabId);
		nav.appendChild(tabButton);
	}

	setTabButtonContent(tabButton, label, iconClass);

	let tabPanel = body.querySelector(`.tab[data-tab="${tabId}"]`);
	if (!(tabPanel instanceof HTMLElement)) {
		tabPanel = createTabPanel(body, group, tabId);
	}

	bindTileConfigTabActivation({ app, group, tabId, tabButton, tabPanel });
	syncTileConfigTabVisibility({ app, group, tabId, tabButton, tabPanel });
	fitNavWidth(app, nav);

	return tabPanel;
}

function bindTileConfigTabActivation({ app, group, tabId, tabButton, tabPanel }) {
	const boundAttr = `data-eidolon-bound-${tabId}`;
	if (tabButton.hasAttribute(boundAttr)) return;
	tabButton.addEventListener("click", () => {
		setActiveTab(app, tabId, group);
		requestAnimationFrame(() => {
			syncTabVisibility(app, group, tabId, tabButton, tabPanel);
		});
	});
	tabButton.setAttribute(boundAttr, "true");
}

function syncTileConfigTabVisibility({ app, group, tabId, tabButton, tabPanel }) {
	syncTabVisibility(app, group, tabId, tabButton, tabPanel);
	requestAnimationFrame(() => {
		syncTabVisibility(app, group, tabId, tabButton, tabPanel);
	});
}

/**
 * If the tab nav bar overflows (tabs clipped), widen the application window
 * so all tabs are visible.
 * @param {object} app
 * @param {HTMLElement} nav
 */
function fitNavWidth(app, nav) {
	if (!app?.setPosition || !(nav instanceof HTMLElement)) return;

	requestAnimationFrame(() => {
		if (nav.scrollWidth <= nav.clientWidth) return;

		const overflow = nav.scrollWidth - nav.clientWidth;
		const appEl = app.element instanceof HTMLElement
			? app.element
			: app.element?.[0];
		if (!appEl) return;

		const currentWidth = appEl.offsetWidth || 480;
		app.setPosition({ width: currentWidth + overflow + 16 });
	});
}
