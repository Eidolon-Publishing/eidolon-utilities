import { asHTMLElement } from "../../common/ui/foundry-compat.js";
import { ensureTileConfigTab } from "../../common/ui/tile-config-tab.js";
import { bindTileAnimationTabControls } from "../controllers/tile-animation-tab-controller.js";
import {
	TILE_ANIMATION_TAB_ICON,
	TILE_ANIMATION_TAB_ID,
	getTileDocument
} from "../model/tile-animation-config.js";
import { buildTabContent } from "./tile-animation-tab-view.js";

/**
 * Render the Animations tab into a TileConfig dialog.
 */
export function renderAnimationTab(app, html) {
	const root = asHTMLElement(html);
	if (!root) return;

	const doc = getTileDocument(app);
	if (!doc) return;

	const tabPanel = ensureTileConfigTab(app, root, TILE_ANIMATION_TAB_ID, "Animations", TILE_ANIMATION_TAB_ICON);
	if (!tabPanel) return;

	if (tabPanel.querySelector(".eidolon-idle-animation")) return;

	tabPanel.appendChild(buildTabContent(doc));
	bindTileAnimationTabControls({ app, tabPanel, doc });
}
