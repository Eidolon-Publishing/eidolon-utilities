import { getSceneCriteria, getSceneCriteriaCategories } from "../../scene-criteria/core/storage.js";
import { getCriteriaSurfacesEnabled } from "../../scene-criteria/core/settings.js";
import {
  getLightCriteriaState,
  setLightCriteriaState,
  migrateLightCriteriaCategoriesToKeys
} from "../core/storage.js";
import { debugGroup, debugGroupEnd, debugLog } from "../../time-triggers/core/debug.js";
import { asHTMLElement } from "../../common/ui/foundry-compat.js";
import { getPersistedEmbeddedDocument } from "../../common/foundry/embedded-documents.js";
import { bindAmbientLightCriteriaPanelActions } from "../controllers/ambient-light-criteria-panel-bindings.js";
import {
  ensureAmbientLightCriteriaManagerHeaderButton
} from "../views/ambient-light-criteria-manager-view.js";
import {
  buildAmbientLightCriteriaCategoryNameLookup as buildCategoryNameLookup,
  createAmbientLightCriteriaPanelElements
} from "../views/ambient-light-criteria-panel-view.js";
import {
  AMBIENT_LIGHT_BASE_SELECT_VALUE,
  createAmbientLightCriteriaPanelController
} from "../controllers/ambient-light-criteria-panel-controller.js";
import { createLogger } from "../../common/observability/logger.js";

const managerDialogs = new WeakMap();
const BASE_SELECT_VALUE = AMBIENT_LIGHT_BASE_SELECT_VALUE;
const logger = createLogger("light-criteria.controls");

export function registerAmbientLightCriteriaControls() {
  Hooks.on("renderAmbientLightConfig", handleAmbientLightConfigRender);
  debugLog("LightCriteria | AmbientLightConfig controls registered");
}

function handleAmbientLightConfigRender(app, html) {
  debugGroup("LightCriteria | renderAmbientLightConfig", {
    appId: app?.id ?? null,
    constructor: app?.constructor?.name ?? null,
    isRendered: app?.rendered ?? false
  });
  try {
    const root = asHTMLElement(html);
    if (!root) return;

    if (!getCriteriaSurfacesEnabled()) {
      root.querySelectorAll(".eidolon-light-criteria, .eidolon-light-criteria-main-switcher").forEach((node) => node.remove());
      return;
    }

    enhanceAmbientLightConfig(app, root);
  } catch (error) {
    logger.error("Failed to enhance AmbientLightConfig UI.", error);
  } finally {
    debugGroupEnd();
  }
}

function enhanceAmbientLightConfig(app, root) {
  const form =
    app?.form instanceof HTMLFormElement
      ? app.form
      : root instanceof HTMLFormElement
      ? root
      : root?.closest?.("form");
  if (!(form instanceof HTMLFormElement)) return;

  const windowContent = form.querySelector(".window-content");
  if (!(windowContent instanceof HTMLElement)) return;

  const ambientLight = getAmbientLightDocument(app);
  if (!ambientLight) return;
  const persistedLight = getPersistedAmbientLightDocument(ambientLight);
  debugLog("LightCriteria | Resolved ambient light", {
    sheetId: ambientLight?.id ?? null,
    persistedId: persistedLight?.id ?? null,
    sameRef: ambientLight === persistedLight
  });

  const scene = persistedLight?.parent ?? ambientLight.parent ?? null;
  const categoriesRaw = scene ? getSceneCriteriaCategories(scene) : [];
  const categoriesWithValues = categoriesRaw.filter(
    (category) => Array.isArray(category?.values) && category.values.length > 0
  );
  const categoryNameLookup = buildCategoryNameLookup(categoriesRaw);
  const categoryOrder = categoriesRaw
    .map((category) => (typeof category?.id === "string" ? category.id : null))
    .filter((id) => Boolean(id));

  const activeLight = persistedLight ?? ambientLight;
  const sceneCriteria = scene ? getSceneCriteria(scene) : [];

  let state = getLightCriteriaState(activeLight);
  const migratedState = migrateLightCriteriaCategoriesToKeys(state, sceneCriteria);
  if (JSON.stringify(migratedState) !== JSON.stringify(state)) {
    state = migratedState;
    void setLightCriteriaState(activeLight, migratedState).catch((error) => {
      logger.warn("Failed to persist migrated light criteria keys.", { error });
    });
  }

  debugLog("LightCriteria | Loaded mapping state", {
    hasBase: Boolean(state?.base),
    mappingCount: Array.isArray(state?.mappings) ? state.mappings.length : 0,
    mappings: Array.isArray(state?.mappings)
      ? state.mappings.map((mapping) => ({
          id: mapping.id,
          key: mapping.key,
          hasColor: Boolean(mapping.config?.config?.color)
        }))
      : []
  });

  const existingFieldset = windowContent.querySelector(".eidolon-light-criteria");
  if (existingFieldset) {
    existingFieldset.remove();
  }
  windowContent
    .querySelectorAll(".eidolon-light-criteria-main-switcher")
    .forEach((element) => element.remove());

  const {
    fieldset,
    switcherRegion,
    switcher,
    switcherEmptyState,
    makeDefaultButton,
    createButton,
    statusLine,
    filterDetails,
    filterGrid,
    filterMeta,
    clearFiltersButton,
    mappingSelect,
    applyMappingButton,
    actionsMenu,
    actionsSummary,
    updateMappingButton,
    editCriteriaButton,
    removeMappingButton,
    creationSection,
    categoryList,
    saveMappingButton,
    cancelMappingButton
  } = createAmbientLightCriteriaPanelElements({
    app,
    ambientLight,
    categoriesRaw,
    categoriesWithValues
  });

  windowContent.prepend(switcherRegion);

  // Don't append fieldset to DOM — v12 CSS overrides `hidden` attribute.
  // Store it detached; the manager dialog will insert it on demand.
  fieldset.hidden = true;
  ensureAmbientLightCriteriaManagerHeaderButton({
    app,
    fieldset,
    homeContainer: windowContent,
    registry: managerDialogs
  });
  requestAnimationFrame(() => {
    app.setPosition?.({ height: "auto" });
  });

  const lightDocument = persistedLight ?? ambientLight;
  const controller = createAmbientLightCriteriaPanelController({
    lightDocument,
    initialState: state,
    baseSelectValue: BASE_SELECT_VALUE
  });
  bindAmbientLightCriteriaPanelActions({
    app,
    form,
    persistedLight,
    lightDocument,
    ambientLight,
    scene,
    controller,
    elements: {
      fieldset,
      switcher,
      switcherEmptyState,
      makeDefaultButton,
      createButton,
      statusLine,
      filterDetails,
      filterGrid,
      filterMeta,
      clearFiltersButton,
      mappingSelect,
      applyMappingButton,
      actionsMenu,
      actionsSummary,
      updateMappingButton,
      editCriteriaButton,
      removeMappingButton,
      creationSection,
      categoryList,
      saveMappingButton,
      cancelMappingButton
    },
    categoriesWithValues,
    categoryNameLookup,
    categoryOrder,
    managerDialogs
  });

}

function getAmbientLightDocument(app) {
  const document = app?.object ?? app?.document ?? null;
  if (!document?.isEmbedded) return null;
  if (document.documentName !== "AmbientLight") return null;
  return document;
}

function getPersistedAmbientLightDocument(document) {
  return getPersistedEmbeddedDocument(document, "lights");
}
