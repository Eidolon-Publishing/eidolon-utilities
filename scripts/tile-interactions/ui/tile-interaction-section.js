/**
 * Unified UI for tile animations (Always / Idle / Hover / Click).
 * Single section replacing both idle-animations and tile-interactions UIs.
 */

import { asHTMLElement } from "../../common/ui/foundry-compat.js";
import { ensureTileConfigTab } from "../../common/ui/tile-config-tab.js";
import {
	bindTileAnimationSectionActions
} from "../controllers/tile-animation-section-actions.js";
import { readUnifiedConfig } from "../model/unified-animation-config.js";
import {
	appendInteractionOptions,
	appendMacroField,
	appendPreviewActions
} from "./tile-interaction-options-view.js";
import { appendClickSection } from "./tile-click-section-view.js";
import { buildEffectCategory } from "./tile-effect-category-view.js";

const TAB_ID = "eidolon-idle-animation";
const TAB_ICON = "fa-solid fa-wave-pulse";

// ── Helpers ────────────────────────────────────────────────────────────

function getPlaceableDocument(app) {
	return app?.document ?? app?.object?.document ?? app?.object ?? null;
}

// ── Section builder ────────────────────────────────────────────────────

function buildSectionContent(doc) {
	const config = readUnifiedConfig(doc) ?? { always: [], idle: [], hover: [], click: [] };

	const section = document.createElement("section");
	section.classList.add("eidolon-tile-interactions");

	// ── Always ─────────────────────────────────────────────────────
	buildEffectCategory(section, {
		heading: "Always",
		hint: "Runs continuously, ignores pointer state.",
		configs: config.always ?? [],
		slotClass: "ti-always-slot",
		titlePrefix: "Effect",
		dropGroup: "effect",
		defaultEffect: { name: "embers" },
	});

	// ── Idle ───────────────────────────────────────────────────────
	buildEffectCategory(section, {
		heading: "Idle",
		hint: "Plays by default. Stops when pointer enters the tile.",
		configs: config.idle ?? [],
		slotClass: "ti-idle-slot",
		titlePrefix: "Effect",
		dropGroup: "effect",
		defaultEffect: { name: "float" },
	});

	// ── Hover ──────────────────────────────────────────────────────
	buildEffectCategory(section, {
		heading: "Hover",
		hint: "Plays while pointer is over the tile.",
		configs: config.hover ?? [],
		slotClass: "ti-hover-slot",
		titlePrefix: "Effect",
		dropGroup: "effect",
		defaultEffect: { name: "scale" },
	});

	appendClickSection(section, config.click ?? []);
	appendInteractionOptions(section, config);
	appendMacroField(section, config);
	appendPreviewActions(section);

	return section;
}

// ── Public API ─────────────────────────────────────────────────────────

/**
 * Render the unified animation section into the Animations tab of a TileConfig dialog.
 */
export function renderAnimationSection(app, html) {
	const root = asHTMLElement(html);
	if (!root) return;

	const doc = getPlaceableDocument(app);
	if (!doc) return;

	const tabPanel = ensureTileConfigTab(app, root, TAB_ID, "Animations", TAB_ICON);
	if (!tabPanel) return;

	// Don't rebuild if already present
	if (tabPanel.querySelector(".eidolon-tile-interactions")) return;

	// Prevent "An invalid form control is not focusable" errors
	const parentForm = tabPanel.closest("form");
	if (parentForm) parentForm.noValidate = true;

	const section = buildSectionContent(doc);
	tabPanel.appendChild(section);

	app.setPosition?.({ height: "auto" });
	bindTileAnimationSectionActions({ doc, section, parentForm });
}
