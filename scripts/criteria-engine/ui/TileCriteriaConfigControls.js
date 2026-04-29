import { asHTMLElement } from "../../common/ui/foundry-compat.js";
import { ensureTileConfigTab } from "../../common/ui/tile-config-tab.js";
import { localize } from "../../time-triggers/core/utils.js";
import { getCriteriaSurfacesEnabled } from "../../scene-criteria/core/settings.js";
import { createTileCriteriaEditor } from "../views/tile-criteria-editor-view.js";
import { createLogger } from "../../common/observability/logger.js";

const TILE_TAB_ID = "eidolon-tile-criteria";
const TILE_TAB_ICON = "fa-solid fa-sliders";
const MATT_MODULE_ID = "monks-active-tiles";
const logger = createLogger("criteria-engine.tile-config-controls");

function getTileDocument(app) {
  const document = app?.object ?? app?.document ?? null;
  if (!document?.isEmbedded) return null;
  if (document.documentName !== "Tile") return null;
  return document;
}

function ensureTileCriteriaTab(app, root) {
  return ensureTileConfigTab(
    app,
    root,
    TILE_TAB_ID,
    localize("EIDOLON.TileCriteria.TabLabel", "Criteria"),
    TILE_TAB_ICON
  );
}

function resolveTileConfigRoot(app, html) {
  const candidates = [
    asHTMLElement(app?.element),
    app?.element?.[0] instanceof HTMLElement ? app.element[0] : null,
    app?.form instanceof HTMLFormElement ? app.form : null,
    asHTMLElement(html)
  ];

  return candidates.find((candidate) => candidate instanceof HTMLElement) ?? null;
}

function isMattActive() {
  return game.modules.get(MATT_MODULE_ID)?.active === true;
}

function removeInjectedTileCriteria(root) {
  root.querySelectorAll(".eidolon-tile-criteria").forEach((node) => node.remove());
  root.querySelectorAll(`[data-tab='${TILE_TAB_ID}']`).forEach((node) => node.remove());
}

export function registerTileCriteriaConfigControls() {
  Hooks.on("renderTileConfig", (app, html) => {
    const root = resolveTileConfigRoot(app, html);
    if (!root) return;

    const tile = getTileDocument(app);
    if (!tile) return;

    removeInjectedTileCriteria(root);

    if (!isMattActive()) {
      return;
    }

    if (!getCriteriaSurfacesEnabled()) {
      root.querySelector(`.item[data-tab='${TILE_TAB_ID}']`)?.remove();
      root.querySelector(`.tab[data-tab='${TILE_TAB_ID}']`)?.remove();
      return;
    }

    const controller = createTileCriteriaEditor(tile, app);
    const tabPanel = ensureTileCriteriaTab(app, root);

    if (tabPanel instanceof HTMLElement) {
      tabPanel.replaceChildren(controller.section);
      app.setPosition?.({ height: "auto" });
      return;
    }

    logger.warn("TileCriteria skipped unsafe fallback mount.", {
      tileId: tile.id ?? null
    });
  });
}
