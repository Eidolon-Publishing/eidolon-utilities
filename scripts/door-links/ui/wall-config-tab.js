/**
 * WallConfig "Door Links" section — injected into the WallConfig dialog for doors.
 *
 * Displays linked walls grouped by behavior type, with controls to
 * add/remove/highlight walls and re-capture default states.
 *
 * Supports both AppV1 (v12, tabbed) and AppV2 (v13, flat fieldset) layouts:
 *   - V12: Injects a tab via ensureTileConfigTab
 *   - V13: Injects a <fieldset> into the scrollable body
 */

import { asHTMLElement, setActiveTab } from "../../common/ui/foundry-compat.js";
import { ensureTileConfigTab } from "../../common/ui/tile-config-tab.js";
import { clearWallHighlights } from "./wall-highlight.js";
import { cancelWallPickMode } from "./wall-picker.js";
import {
	buildDoorLinksContent,
	CONTAINER_CLASS
} from "./wall-link-content-view.js";

const MODULE_ID = "eidolon-utilities";
const TAB_ID = "eidolon-door-links";
const TAB_LABEL = "Links";
const TAB_ICON = "fa-solid fa-link";

// ── Injection strategies ──────────────────────────────────────────────────

/**
 * Find the mount point for V13 AppV2 WallConfig (flat fieldset layout).
 * Returns the scrollable body div if present, null otherwise.
 * @param {HTMLElement} root
 * @returns {HTMLElement|null}
 */
function findV2Body(root) {
	return root.querySelector(".standard-form [data-application-part='body']")
		?? root.querySelector(".standard-form.scrollable")
		?? null;
}

/**
 * Inject as a <fieldset> inside the V13 AppV2 scrollable body.
 * Inserted before the Tagger fieldset or the footer.
 */
function injectAsFieldset(app, root, doc, scene) {
	const body = findV2Body(root);
	if (!body) return false;

	// Don't rebuild
	if (body.querySelector(`.${CONTAINER_CLASS}`)) return true;

	const fieldset = document.createElement("fieldset");
	fieldset.classList.add("dl-fieldset");

	const legend = document.createElement("legend");
	legend.textContent = "Door Links";
	fieldset.appendChild(legend);

	const refresh = () => {
		fieldset.querySelector(`.${CONTAINER_CLASS}`)?.remove();
		fieldset.appendChild(buildDoorLinksContent(doc, scene, refresh));
	};

	fieldset.appendChild(buildDoorLinksContent(doc, scene, refresh));

	// Append at the end of the scrollable body so it scrolls with everything else
	body.appendChild(fieldset);

	return true;
}

/**
 * Inject as a tab in V12 AppV1 WallConfig (tabbed layout).
 */
function injectAsTab(app, root, doc, scene) {
	const tabPanel = ensureTileConfigTab(app, root, TAB_ID, TAB_LABEL, TAB_ICON);
	if (!tabPanel) return false;

	// Restore active tab if we previously marked it
	if (app._eidolonActiveTab === TAB_ID) {
		setActiveTab(app, TAB_ID);
	}

	// Don't rebuild
	if (tabPanel.querySelector(`.${CONTAINER_CLASS}`)) return true;

	const parentForm = tabPanel.closest("form");
	if (parentForm) parentForm.noValidate = true;

	const refresh = () => {
		app._eidolonActiveTab = TAB_ID;
		tabPanel.querySelector(`.${CONTAINER_CLASS}`)?.remove();
		tabPanel.appendChild(buildDoorLinksContent(doc, scene, refresh));
	};

	tabPanel.appendChild(buildDoorLinksContent(doc, scene, refresh));

	app.setPosition?.({ height: "auto" });
	return true;
}

/**
 * Fallback injection for V12 when no tab navigation exists (e.g. MATT not active).
 * Appends a <fieldset> to the form, similar to the V13 fieldset strategy.
 */
function injectAsFormSection(app, root, doc, scene) {
	const form = root.querySelector("form");
	if (!form) return false;

	// Don't rebuild
	if (form.querySelector(`.${CONTAINER_CLASS}`)) return true;

	const fieldset = document.createElement("fieldset");
	fieldset.classList.add("dl-fieldset");

	const legend = document.createElement("legend");
	legend.textContent = "Door Links";
	fieldset.appendChild(legend);

	const refresh = () => {
		fieldset.querySelector(`.${CONTAINER_CLASS}`)?.remove();
		fieldset.appendChild(buildDoorLinksContent(doc, scene, refresh));
	};

	fieldset.appendChild(buildDoorLinksContent(doc, scene, refresh));

	const footer = form.querySelector(":scope > footer") ?? form.querySelector(".form-footer");
	form.insertBefore(fieldset, footer ?? null);

	form.noValidate = true;
	app.setPosition?.({ height: "auto" });
	return true;
}

/**
 * Render the door-links section into a WallConfig dialog.
 * Tries V13 flat layout → V12 tabbed layout → V12 form fieldset fallback.
 *
 * @param {object} app  Foundry Application instance (WallConfig)
 * @param {HTMLElement|object} html
 */
export function renderDoorLinksTab(app, html) {
	const root = asHTMLElement(html);
	if (!root) return;

	const doc = app.document ?? app.object?.document ?? app.object;
	if (!doc || doc.door === 0) return;

	const scene = doc.parent;
	if (!scene) return;

	const injected = injectAsFieldset(app, root, doc, scene)
		|| injectAsTab(app, root, doc, scene)
		|| injectAsFormSection(app, root, doc, scene);
	if (!injected) return;

	// Clean up highlights when the config dialog closes
	const closeHook = `close${app.constructor.name}`;
	const closeHookId = Hooks.on(closeHook, (closedApp) => {
		if (closedApp === app) {
			clearWallHighlights();
			cancelWallPickMode();
			// Clean up selection sync hook
			const container = root.querySelector(`.${CONTAINER_CLASS}`);
			if (container?._dlSelectionHookId != null) {
				Hooks.off("controlWall", container._dlSelectionHookId);
			}
			Hooks.off(closeHook, closeHookId);
		}
	});
}
