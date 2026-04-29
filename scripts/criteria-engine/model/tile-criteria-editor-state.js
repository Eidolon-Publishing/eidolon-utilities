import { localize } from "../../time-triggers/core/utils.js";
import { getSceneCriteria } from "../../scene-criteria/core/storage.js";
import {
  createDefaultTileCriteria,
  getTileCriteria
} from "../core/tile-storage.js";
import {
  buildTileFileEntries,
  resolveTileTargetIndex
} from "../core/tiles.js";
export {
  buildTree,
  collapseFolderBranch,
  getRuleSummariesForFile
} from "./tile-criteria-tree-state.js";
export {
  analyzeRuleConflicts,
  exportTileCriteria
} from "./tile-criteria-draft-state.js";

export const ENTRY_FILTER_MODES = ["all", "unmapped", "mapped", "conflicts"];

function getTileFiles(tile) {
  return tile?.getFlag?.("monks-active-tiles", "files") ?? [];
}

function getCriteriaDefinitions(tile, stored) {
  const scene = tile?.parent ?? game.scenes?.viewed ?? null;
  const criteria = getSceneCriteria(scene).sort((left, right) => left.order - right.order);

  const definitions = criteria.map((criterion) => ({
    key: criterion.key,
    label: criterion.label || criterion.key,
    values: [...(criterion.values ?? [])]
  }));

  const knownKeys = new Set(definitions.map((criterion) => criterion.key));
  const extraValues = new Map();

  for (const variant of stored?.variants ?? []) {
    for (const [key, value] of Object.entries(variant?.criteria ?? {})) {
      if (knownKeys.has(key)) continue;

      if (!extraValues.has(key)) extraValues.set(key, new Set());
      if (typeof value === "string" && value.trim()) {
        extraValues.get(key).add(value.trim());
      }
    }
  }

  for (const [key, values] of extraValues.entries()) {
    definitions.push({
      key,
      label: key,
      values: [...values]
    });
  }

  return definitions;
}

export function buildEditorState(tile) {
  const files = getTileFiles(tile);
  const fileEntries = buildTileFileEntries(files);
  const stored = getTileCriteria(tile, { allowLegacy: true }) ?? createDefaultTileCriteria(files);

  const criteriaDefinitions = getCriteriaDefinitions(tile, stored);
  const criteriaLabels = new Map(criteriaDefinitions.map((definition) => [definition.key, definition.label]));
  const relativePaths = new Map(
    fileEntries.map((entry) => [
      entry.index,
      entry.path || entry.label
    ])
  );

  const defaultIndexRaw = resolveTileTargetIndex(stored.defaultTarget, files);
  const fallbackIndex = fileEntries[0]?.index ?? 0;
  const defaultIndex = defaultIndexRaw >= 0 ? defaultIndexRaw : fallbackIndex;

  const rulesByFile = new Map(fileEntries.map((entry) => [entry.index, []]));
  let nextRuleId = 1;

  for (const variant of stored.variants ?? []) {
    const resolvedIndex = resolveTileTargetIndex(variant.target, files);
    if (resolvedIndex < 0) continue;

    if (!rulesByFile.has(resolvedIndex)) {
      rulesByFile.set(resolvedIndex, []);
    }

    rulesByFile.get(resolvedIndex).push({
      id: nextRuleId,
      criteria: { ...(variant.criteria ?? {}) }
    });
    nextRuleId += 1;
  }

  const selectedFileIndex = fileEntries.some((entry) => entry.index === defaultIndex)
    ? defaultIndex
    : fileEntries[0]?.index ?? null;

  return {
    files,
    fileEntries,
    criteriaDefinitions,
    criteriaLabels,
    relativePaths,
    defaultIndex,
    selectedFileIndex,
    filterQuery: "",
    filterMode: "all",
    nextRuleId,
    rulesByFile,
    status: {
      mode: "ready",
      message: localize("EIDOLON.TileCriteria.Ready", "Ready")
    }
  };
}

export function getRulesForFile(state, fileIndex) {
  if (!state.rulesByFile.has(fileIndex)) {
    state.rulesByFile.set(fileIndex, []);
  }
  return state.rulesByFile.get(fileIndex);
}
