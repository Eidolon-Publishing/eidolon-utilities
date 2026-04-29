import { localize } from "../../time-triggers/core/utils.js";
import { setTileCriteria } from "../core/tile-storage.js";
import { createLogger } from "../../common/observability/logger.js";
import {
  ENTRY_FILTER_MODES,
  analyzeRuleConflicts,
  buildEditorState,
  exportTileCriteria,
  getRulesForFile
} from "../model/tile-criteria-editor-state.js";

const UI_STATE_KEY = Symbol.for("eidolon.tileCriteriaUiState");
const logger = createLogger("criteria-engine.tile-editor");

function readUiState(app) {
  const raw = app?.[UI_STATE_KEY];
  if (!raw || typeof raw !== "object") {
    return {
      filterQuery: "",
      filterMode: "all",
      selectedFileIndex: null
    };
  }

  return {
    filterQuery: typeof raw.filterQuery === "string" ? raw.filterQuery : "",
    filterMode: ENTRY_FILTER_MODES.includes(raw.filterMode) ? raw.filterMode : "all",
    selectedFileIndex: Number.isInteger(raw.selectedFileIndex) ? raw.selectedFileIndex : null
  };
}

function applyUiState(state, uiState) {
  if (!state || !uiState) return;

  if (typeof uiState.filterQuery === "string") {
    state.filterQuery = uiState.filterQuery;
  }

  if (ENTRY_FILTER_MODES.includes(uiState.filterMode)) {
    state.filterMode = uiState.filterMode;
  }

  const hasSelected = Number.isInteger(uiState.selectedFileIndex)
    && state.fileEntries.some((entry) => entry.index === uiState.selectedFileIndex);
  if (hasSelected) {
    state.selectedFileIndex = uiState.selectedFileIndex;
  }
}

function preserveUiState(previousState, nextState) {
  if (!previousState || !nextState) return;

  nextState.filterQuery = previousState.filterQuery;
  nextState.filterMode = previousState.filterMode;
  if (
    Number.isInteger(previousState.selectedFileIndex)
    && nextState.fileEntries.some((entry) => entry.index === previousState.selectedFileIndex)
  ) {
    nextState.selectedFileIndex = previousState.selectedFileIndex;
  }
}

export function persistTileCriteriaUiState(controller) {
  const app = controller?.app;
  const state = controller?.state;
  if (!app || !state) return;

  app[UI_STATE_KEY] = {
    filterQuery: typeof state.filterQuery === "string" ? state.filterQuery : "",
    filterMode: ENTRY_FILTER_MODES.includes(state.filterMode) ? state.filterMode : "all",
    selectedFileIndex: Number.isInteger(state.selectedFileIndex) ? state.selectedFileIndex : null
  };
}

export function createTileCriteriaController({ tile, app = null, section }) {
  const state = buildEditorState(tile);
  applyUiState(state, readUiState(app));

  return {
    app,
    tile,
    section,
    state
  };
}

export function selectTileCriteriaFile(controller, fileIndex) {
  const state = controller?.state;
  if (!state) return;
  const exists = state.fileEntries.some((entry) => entry.index === fileIndex);
  if (exists) {
    state.selectedFileIndex = fileIndex;
  }
}

export function setTileCriteriaDefaultFile(controller, fileIndex) {
  const state = controller?.state;
  if (!state) return;
  const exists = state.fileEntries.some((entry) => entry.index === fileIndex);
  if (exists) {
    state.defaultIndex = fileIndex;
  }
}

export function clearTileCriteriaFileRules(controller, fileIndex) {
  const state = controller?.state;
  if (!state) return;
  if (state.rulesByFile.has(fileIndex)) {
    state.rulesByFile.set(fileIndex, []);
  }
}

export function addTileCriteriaRule(controller, fileIndex) {
  const state = controller?.state;
  if (!state?.criteriaDefinitions?.length) return null;
  const exists = state.fileEntries.some((entry) => entry.index === fileIndex);
  if (!exists) return null;

  const rule = {
    id: state.nextRuleId,
    criteria: {}
  };
  state.nextRuleId += 1;
  getRulesForFile(state, fileIndex).push(rule);
  return rule;
}

export function updateTileCriteriaRuleValue(controller, fileIndex, ruleId, criteriaKey, value) {
  const state = controller?.state;
  if (!state) return false;
  const key = typeof criteriaKey === "string" ? criteriaKey.trim() : "";
  if (!key) return false;

  const rule = getRulesForFile(state, fileIndex).find((candidate) => candidate.id === ruleId);
  if (!rule) return false;

  const normalized = typeof value === "string" ? value.trim() : "";
  if (normalized) {
    rule.criteria[key] = normalized;
  } else {
    delete rule.criteria[key];
  }

  return true;
}

export function removeTileCriteriaRule(controller, fileIndex, ruleId) {
  const state = controller?.state;
  if (!state) return false;

  const rules = getRulesForFile(state, fileIndex);
  const next = rules.filter((candidate) => candidate.id !== ruleId);
  state.rulesByFile.set(fileIndex, next);
  return next.length !== rules.length;
}

export function setTileCriteriaFilterMode(controller, mode) {
  const state = controller?.state;
  if (!state || !ENTRY_FILTER_MODES.includes(mode)) return false;
  if (state.filterMode === mode) return false;
  state.filterMode = mode;
  return true;
}

export function ensureTileCriteriaFilterMode(controller, modeCounts) {
  const state = controller?.state;
  if (!state) return false;

  if (state.filterMode !== "all" && modeCounts?.[state.filterMode] === 0) {
    state.filterMode = "all";
    return true;
  }

  return false;
}

export function setTileCriteriaFilterQuery(controller, query) {
  const state = controller?.state;
  if (!state) return false;

  const nextQuery = typeof query === "string" ? query : "";
  if (state.filterQuery === nextQuery) return false;
  state.filterQuery = nextQuery;
  return true;
}

export async function saveTileCriteriaController(controller) {
  const state = controller?.state;
  if (!state) return false;

  try {
    const conflicts = analyzeRuleConflicts(state);
    if (conflicts.errors.length) {
      state.status = {
        mode: "error",
        message: localize(
          "EIDOLON.TileCriteria.ConflictSaveBlocked",
          `Resolve ${conflicts.errors.length} conflict(s) before saving tile criteria rules.`
        )
      };
      return false;
    }

    const normalized = exportTileCriteria(state);
    if (!normalized) {
      state.status = {
        mode: "error",
        message: localize("EIDOLON.TileCriteria.Invalid", "Invalid rules. Select valid target variants.")
      };
      return false;
    }

    await setTileCriteria(controller.tile, normalized);
    const nextState = buildEditorState(controller.tile);
    preserveUiState(state, nextState);
    nextState.status = {
      mode: "ready",
      message: localize("EIDOLON.TileCriteria.Saved", "Tile criteria rules saved.")
    };
    controller.state = nextState;
    return true;
  } catch (error) {
    logger.error("Failed to save tile criteria.", error, {
      tileId: controller?.tile?.id ?? controller?.tile?._id ?? null
    });
    state.status = {
      mode: "error",
      message: error?.message ?? "Failed to save tile criteria rules."
    };
    return false;
  }
}

export async function clearTileCriteriaController(controller) {
  const state = controller?.state;
  if (!state) return false;

  try {
    await setTileCriteria(controller.tile, null);
    const nextState = buildEditorState(controller.tile);
    preserveUiState(state, nextState);
    nextState.status = {
      mode: "ready",
      message: localize("EIDOLON.TileCriteria.Cleared", "Tile criteria rules cleared.")
    };
    controller.state = nextState;
    return true;
  } catch (error) {
    logger.error("Failed to clear tile criteria.", error, {
      tileId: controller?.tile?.id ?? controller?.tile?._id ?? null
    });
    state.status = {
      mode: "error",
      message: error?.message ?? "Failed to clear tile criteria rules."
    };
    return false;
  }
}
