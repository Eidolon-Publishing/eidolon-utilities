import { localize } from "../../time-triggers/core/utils.js";
import {
  createTileCriteriaController,
  clearTileCriteriaController,
  persistTileCriteriaUiState,
  saveTileCriteriaController
} from "../controllers/tile-criteria-editor-controller.js";
import { analyzeRuleConflicts } from "../model/tile-criteria-editor-state.js";
import {
  buildConflictSummaryViewModel,
  buildStatusViewModel
} from "../model/tile-criteria-editor-view-model.js";
import { refreshOpenTileCriteriaRuleEditor } from "./tile-criteria-rule-editor-view.js";
import { renderTileCriteriaTreePanel } from "./tile-criteria-tree-panel-view.js";

export function renderTileCriteriaEditor(controller) {
  const { section, state } = controller;
  const conflictReport = analyzeRuleConflicts(state);
  persistTileCriteriaUiState(controller);
  section.replaceChildren();

  const handleSave = async () => {
    const didPersist = await saveTileCriteriaController(controller);
    renderTileCriteriaEditor(controller);
    if (didPersist) {
      refreshOpenTileCriteriaRuleEditor(controller);
    }
  };

  const handleClear = async () => {
    const didPersist = await clearTileCriteriaController(controller);
    renderTileCriteriaEditor(controller);
    if (didPersist) {
      refreshOpenTileCriteriaRuleEditor(controller);
    }
  };

  section.appendChild(
    renderTileCriteriaTreePanel(state, controller, conflictReport, {
      actionHandlers: {
        onSave: handleSave,
        onClear: handleClear
      },
      renderEditor: () => renderTileCriteriaEditor(controller)
    })
  );

  const conflictSummary = buildConflictSummaryViewModel(conflictReport);
  if (conflictSummary) {
    const conflictPanel = document.createElement("section");
    conflictPanel.classList.add("eidolon-tile-criteria__conflicts");

    const summary = document.createElement("p");
    summary.classList.add("eidolon-tile-criteria__conflict-summary", "notes");
    summary.dataset.mode = conflictSummary.mode;
    summary.textContent = conflictSummary.text;
    conflictPanel.appendChild(summary);

    const hint = document.createElement("p");
    hint.classList.add("eidolon-tile-criteria__conflict-hint", "notes");
    hint.textContent = conflictSummary.hint;
    conflictPanel.appendChild(hint);

    section.appendChild(conflictPanel);
  }

  const statusModel = buildStatusViewModel(state);
  if (statusModel) {
    const status = document.createElement("p");
    status.classList.add("eidolon-tile-criteria__status", "notes");
    status.dataset.mode = statusModel.mode;
    status.textContent = statusModel.message;
    section.appendChild(status);
  }
}

export function createTileCriteriaEditor(tile, app = null) {
  const section = document.createElement("section");
  section.classList.add("eidolon-tile-criteria");

  const controller = createTileCriteriaController({
    app,
    tile,
    section
  });

  renderTileCriteriaEditor(controller);
  return controller;
}
