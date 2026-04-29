import { selectTileCriteriaFile } from "../controllers/tile-criteria-editor-controller.js";
import { collapseFolderBranch } from "../model/tile-criteria-editor-state.js";
import { buildFileRowViewModel } from "../model/tile-criteria-editor-view-model.js";
import { openTileCriteriaRuleEditorDialog } from "./tile-criteria-rule-editor-view.js";

export function renderTileCriteriaTreeNode(node, state, controller, conflictReport, parentList, renderEditor) {
  const folderNames = [...node.folders.keys()].sort((left, right) => left.localeCompare(right));
  for (const folderName of folderNames) {
    const collapsed = collapseFolderBranch(folderName, node.folders.get(folderName));
    parentList.appendChild(renderFolderNode(collapsed, state, controller, conflictReport, renderEditor));
  }

  const files = [...node.files].sort((left, right) => left.name.localeCompare(right.name));
  if (files.length) parentList.appendChild(renderFileList(files, state, controller, conflictReport, renderEditor));
}

function renderFolderNode(collapsed, state, controller, conflictReport, renderEditor) {
  const folderItem = document.createElement("li");
  folderItem.classList.add("eidolon-tile-criteria__tree-branch");

  const row = document.createElement("div");
  row.classList.add("document", "folder", "update", "eidolon-tile-criteria__folder-row");

  const icon = document.createElement("i");
  icon.classList.add("fa-solid", "fa-folder-open");
  row.appendChild(icon);

  const label = document.createElement("span");
  label.classList.add("eidolon-tile-criteria__tree-folder-label");
  label.textContent = collapsed.label;
  label.title = collapsed.label;
  row.appendChild(label);

  folderItem.appendChild(row);

  const nested = document.createElement("ul");
  nested.classList.add("eidolon-tile-criteria__tree");
  nested.dataset.folder = collapsed.label;
  renderTileCriteriaTreeNode(collapsed.node, state, controller, conflictReport, nested, renderEditor);
  if (nested.childElementCount > 0) {
    folderItem.appendChild(nested);
  }

  return folderItem;
}

function renderFileList(files, state, controller, conflictReport, renderEditor) {
  const fileHost = document.createElement("li");
  const fileList = document.createElement("ul");
  fileList.classList.add("document-list", "eidolon-tile-criteria__document-list");

  for (const file of files) {
    fileList.appendChild(renderFileItem(file, state, controller, conflictReport, renderEditor));
  }

  fileHost.appendChild(fileList);
  return fileHost;
}

function renderFileItem(file, state, controller, conflictReport, renderEditor) {
  const entry = file.entry;
  const rowModel = buildFileRowViewModel(state, entry, file.name, conflictReport);

  const item = document.createElement("li");
  item.classList.add("document", "update", "eidolon-tile-criteria__tree-file");

  const row = document.createElement("button");
  row.type = "button";
  row.classList.add("eidolon-tile-criteria__file-row");
  if (rowModel.conflictMode === "error") {
    row.classList.add("has-conflict");
  } else if (rowModel.conflictMode === "warning") {
    row.classList.add("has-warning");
  }
  row.title = rowModel.tooltip;
  if (rowModel.isSelected) row.classList.add("is-selected");
  row.addEventListener("click", () => {
    selectTileCriteriaFile(controller, entry.index);
    renderEditor();
    openTileCriteriaRuleEditorDialog(controller, entry.index, { renderEditor });
  });

  appendFileRowContent(row, rowModel);
  item.appendChild(row);
  return item;
}

function appendFileRowContent(row, rowModel) {
  const indicator = document.createElement("span");
  indicator.classList.add("eidolon-tile-criteria__indicator");
  indicator.dataset.kind = rowModel.indicatorKind;
  row.appendChild(indicator);

  const content = document.createElement("span");
  content.classList.add("eidolon-tile-criteria__file-content");

  const titleRow = document.createElement("span");
  titleRow.classList.add("eidolon-tile-criteria__file-heading");

  const title = document.createElement("span");
  title.classList.add("eidolon-tile-criteria__file-title");
  title.textContent = rowModel.title;
  title.title = rowModel.fullLabel;
  titleRow.appendChild(title);

  const indexBadge = createTileCriteriaBadge(rowModel.indexBadge, "meta");
  indexBadge.classList.add("eidolon-tile-criteria__index-badge");
  titleRow.appendChild(indexBadge);

  content.appendChild(titleRow);

  const badges = document.createElement("span");
  badges.classList.add("eidolon-tile-criteria__badges");
  for (const badge of rowModel.badges) {
    badges.appendChild(createTileCriteriaBadge(badge.text, badge.kind));
  }

  content.appendChild(badges);
  row.appendChild(content);

  if (rowModel.conflictMode) {
    const conflictIcon = document.createElement("span");
    conflictIcon.classList.add("eidolon-tile-criteria__row-warning");
    conflictIcon.dataset.mode = rowModel.conflictMode;
    conflictIcon.innerHTML = '<i class="fa-solid fa-triangle-exclamation" inert=""></i>';
    row.appendChild(conflictIcon);
  }
}

function createTileCriteriaBadge(text, kind = "neutral") {
  const badge = document.createElement("span");
  badge.classList.add("eidolon-tile-criteria__badge");
  badge.dataset.kind = kind;
  badge.textContent = text;
  return badge;
}
