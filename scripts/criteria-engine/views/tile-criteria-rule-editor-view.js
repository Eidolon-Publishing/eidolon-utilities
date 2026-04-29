import { asHTMLElement } from "../../common/ui/foundry-compat.js";
import { localize } from "../../time-triggers/core/utils.js";
import { createLogger } from "../../common/observability/logger.js";
import {
  addTileCriteriaRule,
  clearTileCriteriaFileRules,
  removeTileCriteriaRule,
  setTileCriteriaDefaultFile,
  updateTileCriteriaRuleValue
} from "../controllers/tile-criteria-editor-controller.js";
import { getRulesForFile } from "../model/tile-criteria-editor-state.js";

const WILDCARD_VALUE = "__eidolon_any__";
const ruleEditorDialogs = new WeakMap();
const logger = createLogger("criteria-engine.rule-editor");

function createCriterionSelect(definition, selectedValue) {
  const select = document.createElement("select");
  select.dataset.criteriaKey = definition.key;

  const wildcardOption = document.createElement("option");
  wildcardOption.value = WILDCARD_VALUE;
  wildcardOption.textContent = "*";
  select.appendChild(wildcardOption);

  const values = new Set(definition.values ?? []);
  if (selectedValue && !values.has(selectedValue)) values.add(selectedValue);

  for (const value of values) {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value;
    select.appendChild(option);
  }

  select.value = selectedValue ?? WILDCARD_VALUE;
  return select;
}

function renderRuleEditor(rule, state, fileIndex, controller, onChange) {
  const wrapper = document.createElement("div");
  wrapper.classList.add("eidolon-tile-criteria__rule-editor");

  const grid = document.createElement("div");
  grid.classList.add("eidolon-tile-criteria__rule-grid");

  for (const definition of state.criteriaDefinitions) {
    const field = document.createElement("label");
    field.classList.add("eidolon-tile-criteria__rule-field");

    const caption = document.createElement("span");
    caption.classList.add("eidolon-tile-criteria__criterion-label");
    caption.textContent = definition.label;
    field.appendChild(caption);

    const select = createCriterionSelect(definition, rule.criteria?.[definition.key]);
    select.addEventListener("change", () => {
      const value = select.value === WILDCARD_VALUE ? null : select.value;
      updateTileCriteriaRuleValue(controller, fileIndex, rule.id, definition.key, value);
      onChange();
    });
    field.appendChild(select);

    grid.appendChild(field);
  }

  wrapper.appendChild(grid);

  const remove = document.createElement("button");
  remove.type = "button";
  remove.classList.add("control", "ui-control", "eidolon-tile-criteria__rule-remove");
  remove.textContent = localize("EIDOLON.TileCriteria.RemoveRule", "Remove");
  remove.addEventListener("click", () => {
    removeTileCriteriaRule(controller, fileIndex, rule.id);
    onChange();
  });
  wrapper.appendChild(remove);

  return wrapper;
}

function getDialogOwner(controller) {
  return controller?.app ?? controller?.tile ?? null;
}

function findDialogRoot(args) {
  for (const arg of args) {
    const direct = asHTMLElement(arg);
    if (direct) return direct;
    const nested = asHTMLElement(arg?.element);
    if (nested) return nested;
  }
  return null;
}

function buildRuleEditorContent(controller, fileIndex, { renderEditor, onRefresh }) {
  const state = controller.state;
  const entry = state.fileEntries.find((file) => file.index === fileIndex);
  if (!entry) return document.createElement("div");

  const refreshAll = () => {
    renderEditor?.();
    onRefresh?.();
  };

  const content = document.createElement("section");
  content.classList.add("eidolon-tile-criteria__dialog-content");

  const header = document.createElement("header");
  header.classList.add("eidolon-tile-criteria__editor-header");

  const title = document.createElement("h4");
  title.textContent = state.relativePaths.get(entry.index) || entry.label;
  header.appendChild(title);

  const subtitle = document.createElement("p");
  subtitle.classList.add("notes");
  subtitle.textContent = `#${entry.index + 1} · ${entry.path || localize("EIDOLON.TileCriteria.UnknownPath", "Unknown path")}`;
  header.appendChild(subtitle);

  content.appendChild(header);

  const controls = document.createElement("div");
  controls.classList.add("eidolon-tile-criteria__editor-controls");

  const defaultButton = document.createElement("button");
  defaultButton.type = "button";
  defaultButton.classList.add("control", "ui-control", "eidolon-tile-criteria__editor-action");
  if (state.defaultIndex === entry.index) {
    defaultButton.textContent = localize("EIDOLON.TileCriteria.IsDefault", "Default Target");
    defaultButton.disabled = true;
  } else {
    defaultButton.textContent = localize("EIDOLON.TileCriteria.SetDefault", "Set As Default");
    defaultButton.addEventListener("click", () => {
      setTileCriteriaDefaultFile(controller, entry.index);
      refreshAll();
    });
  }
  controls.appendChild(defaultButton);

  const clearRules = document.createElement("button");
  clearRules.type = "button";
  clearRules.classList.add("control", "ui-control", "eidolon-tile-criteria__editor-action", "secondary");
  clearRules.textContent = localize("EIDOLON.TileCriteria.ClearFileRules", "Clear File Rules");
  clearRules.addEventListener("click", () => {
    clearTileCriteriaFileRules(controller, entry.index);
    refreshAll();
  });
  controls.appendChild(clearRules);

  content.appendChild(controls);

  const rulesWrap = document.createElement("div");
  rulesWrap.classList.add("eidolon-tile-criteria__rule-editors");

  const rules = getRulesForFile(state, entry.index);
  if (!rules.length) {
    const hint = document.createElement("p");
    hint.classList.add("notes");
    hint.textContent = localize(
      "EIDOLON.TileCriteria.NoRulesForFile",
      "No rules map to this file yet. Add one to define when this variant should be active."
    );
    rulesWrap.appendChild(hint);
  } else {
    for (const rule of rules) {
      rulesWrap.appendChild(renderRuleEditor(rule, state, entry.index, controller, refreshAll));
    }
  }
  content.appendChild(rulesWrap);

  const addRule = document.createElement("button");
  addRule.type = "button";
  addRule.classList.add("control", "ui-control", "eidolon-tile-criteria__editor-action");
  addRule.textContent = localize("EIDOLON.TileCriteria.AddRule", "Add Rule");
  addRule.disabled = !state.criteriaDefinitions.length;
  addRule.addEventListener("click", () => {
    addTileCriteriaRule(controller, entry.index);
    refreshAll();
  });
  content.appendChild(addRule);

  return content;
}

export function openTileCriteriaRuleEditorDialog(controller, fileIndex, { renderEditor } = {}) {
  const owner = getDialogOwner(controller);
  if (!owner) return;

  const existing = ruleEditorDialogs.get(owner);
  if (existing) {
    existing.controller = controller;
    existing.fileIndex = fileIndex;
    existing.renderEditor = renderEditor;
    existing.refresh?.();
    return;
  }

  const dialogState = {
    controller,
    fileIndex,
    renderEditor,
    host: null,
    refresh: null
  };
  ruleEditorDialogs.set(owner, dialogState);

  const closeDialog = () => {
    ruleEditorDialogs.delete(owner);
  };

  const refreshDialog = () => {
    if (!(dialogState.host instanceof HTMLElement)) return;
    dialogState.host.replaceChildren(
      buildRuleEditorContent(dialogState.controller, dialogState.fileIndex, {
        renderEditor: dialogState.renderEditor,
        onRefresh: refreshDialog
      })
    );
  };
  dialogState.refresh = refreshDialog;

  const title = localize("EIDOLON.TileCriteria.EditorTitle", "Edit Tile Criteria Rules");
  const content = '<div class="eidolon-tile-criteria-editor-host"></div>';
  const closeLabel = localize("EIDOLON.TileCriteria.CloseEditor", "Close");

  const DialogV2 = globalThis.foundry?.applications?.api?.DialogV2;
  if (typeof DialogV2?.wait === "function") {
    void DialogV2.wait({
      window: { title },
      content,
      buttons: [{ action: "close", label: closeLabel, default: true }],
      render: (...args) => {
        const root = findDialogRoot(args);
        const host = root?.querySelector?.(".eidolon-tile-criteria-editor-host");
        if (!(host instanceof HTMLElement)) return;
        dialogState.host = host;
        refreshDialog();
      },
      close: closeDialog,
      rejectClose: false
    }).catch((error) => {
      logger.warn("Rule editor dialog failed.", { error });
      closeDialog();
    });
    return;
  }

  closeDialog();
}

export function refreshOpenTileCriteriaRuleEditor(controller) {
  const owner = getDialogOwner(controller);
  if (!owner) return;
  const dialog = ruleEditorDialogs.get(owner);
  dialog?.refresh?.();
}
