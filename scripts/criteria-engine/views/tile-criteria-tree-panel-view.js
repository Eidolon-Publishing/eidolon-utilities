import { localize } from "../../time-triggers/core/utils.js";
import {
  ensureTileCriteriaFilterMode,
  setTileCriteriaFilterMode,
  setTileCriteriaFilterQuery
} from "../controllers/tile-criteria-editor-controller.js";
import { buildTree } from "../model/tile-criteria-editor-state.js";
import {
  buildFilteredFileEntries,
  buildFilterModeViewModels,
  getFilterModeCounts
} from "../model/tile-criteria-editor-view-model.js";
import { renderTileCriteriaTreeNode } from "./tile-criteria-tree-node-view.js";

export function renderTileCriteriaTreePanel(
  state,
  controller,
  conflictReport,
  { actionHandlers = {}, renderEditor } = {}
) {
  const panel = document.createElement("section");
  panel.classList.add("eidolon-tile-criteria__tree-panel");

  const modeCounts = getFilterModeCounts(state, conflictReport);
  ensureTileCriteriaFilterMode(controller, modeCounts);
  const modeViewModels = buildFilterModeViewModels(state, modeCounts);
  const filtered = buildFilteredFileEntries(state, conflictReport);

  const toolbar = document.createElement("div");
  toolbar.classList.add("eidolon-tile-criteria__toolbar");

  const modeBar = document.createElement("div");
  modeBar.classList.add("eidolon-tile-criteria__mode-bar");

  for (const modeModel of modeViewModels) {
    const modeButton = document.createElement("button");
    modeButton.type = "button";
    modeButton.classList.add("control", "ui-control", "eidolon-tile-criteria__mode-button");
    modeButton.dataset.mode = modeModel.mode;
    modeButton.textContent = modeModel.label;
    modeButton.disabled = !modeModel.isApplicable;

    if (!modeModel.isApplicable) {
      modeButton.dataset.tooltip = modeModel.tooltip;
      modeButton.title = modeModel.tooltip;
    }

    if (modeModel.isActive) {
      modeButton.classList.add("is-active");
      modeButton.setAttribute("aria-pressed", "true");
    } else {
      modeButton.setAttribute("aria-pressed", "false");
    }

    modeButton.addEventListener("click", () => {
      if (!setTileCriteriaFilterMode(controller, modeModel.mode)) return;
      renderEditor?.();
    });
    modeBar.appendChild(modeButton);
  }
  toolbar.appendChild(modeBar);

  const filterRow = document.createElement("div");
  filterRow.classList.add("eidolon-tile-criteria__filter-row");

  const filterInput = document.createElement("input");
  filterInput.type = "text";
  filterInput.classList.add("eidolon-tile-criteria__filter-input");
  filterInput.placeholder = localize("EIDOLON.TileCriteria.FilterPlaceholder", "Regex filter (path)");
  filterInput.value = state.filterQuery;
  filterInput.autocomplete = "off";

  filterInput.addEventListener("keydown", (event) => {
    event.stopPropagation();
    if (event.key === "Enter") {
      event.preventDefault();
    }
  });

  filterInput.addEventListener("keyup", (event) => {
    event.stopPropagation();
  });

  filterInput.addEventListener("change", (event) => {
    event.stopPropagation();
  });

  filterInput.addEventListener("input", (event) => {
    event.stopPropagation();
    const caretStart = filterInput.selectionStart ?? filterInput.value.length;
    const caretEnd = filterInput.selectionEnd ?? caretStart;
    setTileCriteriaFilterQuery(controller, filterInput.value);
    renderEditor?.();

    requestAnimationFrame(() => {
      const nextInput = controller.section.querySelector(".eidolon-tile-criteria__filter-input");
      if (!(nextInput instanceof HTMLInputElement)) return;

      nextInput.focus();
      try {
        nextInput.setSelectionRange(caretStart, caretEnd);
      } catch (_error) {
        // Some browsers/input modes may reject selection restore; ignore.
      }
    });
  });
  filterRow.appendChild(filterInput);

  const actionBar = document.createElement("div");
  actionBar.classList.add("eidolon-tile-criteria__toolbar-actions");

  const saveButton = document.createElement("button");
  saveButton.type = "button";
  const saveLabel = localize("EIDOLON.TileCriteria.Save", "Save Rules");
  saveButton.classList.add("control", "ui-control", "eidolon-tile-criteria__toolbar-action", "icon-only");
  saveButton.dataset.tooltip = saveLabel;
  saveButton.setAttribute("aria-label", saveLabel);
  saveButton.title = saveLabel;
  saveButton.innerHTML = '<i class="fa-solid fa-floppy-disk" inert=""></i>';
  saveButton.disabled = conflictReport.errors.length > 0;
  saveButton.addEventListener("click", () => {
    void actionHandlers.onSave?.();
  });
  actionBar.appendChild(saveButton);

  const clearButton = document.createElement("button");
  clearButton.type = "button";
  const clearLabel = localize("EIDOLON.TileCriteria.Clear", "Clear Rules");
  clearButton.classList.add("control", "ui-control", "secondary", "eidolon-tile-criteria__toolbar-action", "icon-only");
  clearButton.dataset.tooltip = clearLabel;
  clearButton.setAttribute("aria-label", clearLabel);
  clearButton.title = clearLabel;
  clearButton.innerHTML = '<i class="fa-solid fa-trash" inert=""></i>';
  clearButton.addEventListener("click", () => {
    void actionHandlers.onClear?.();
  });
  actionBar.appendChild(clearButton);

  filterRow.appendChild(actionBar);
  toolbar.appendChild(filterRow);
  panel.appendChild(toolbar);

  if (filtered.filterError) {
    const error = document.createElement("p");
    error.classList.add("notes", "eidolon-tile-criteria__filter-error");
    error.textContent = `${localize("EIDOLON.TileCriteria.InvalidRegex", "Invalid regex")}: ${filtered.filterError}`;
    panel.appendChild(error);
  }

  const treeWrap = document.createElement("div");
  treeWrap.classList.add("eidolon-tile-criteria__library-tree");

  if (!state.fileEntries.length) {
    const empty = document.createElement("p");
    empty.classList.add("notes");
    empty.textContent = localize("EIDOLON.TileCriteria.NoVariants", "No MATT variants found");
    treeWrap.appendChild(empty);
  } else if (!filtered.entries.length) {
    const empty = document.createElement("p");
    empty.classList.add("notes");
    empty.textContent = localize("EIDOLON.TileCriteria.NoMatches", "No variants match this filter.");
    treeWrap.appendChild(empty);
  } else {
    const tree = document.createElement("ul");
    tree.classList.add("eidolon-tile-criteria__tree");
    renderTileCriteriaTreeNode(buildTree(filtered.entries), state, controller, conflictReport, tree, renderEditor);
    treeWrap.appendChild(tree);
  }

  panel.appendChild(treeWrap);
  return panel;
}
