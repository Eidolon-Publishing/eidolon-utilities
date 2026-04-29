import {
  createTileTargetFromIndex,
  detectTileCriteriaConflicts,
  normalizeTileCriteria
} from "../core/tiles.js";

function sanitizeRuleCriteria(criteria) {
  return Object.fromEntries(
    Object.entries(criteria ?? {})
      .filter(([key, value]) => typeof key === "string" && key && typeof value === "string" && value.trim())
      .map(([key, value]) => [key, value.trim()])
  );
}

function buildTileCriteriaDraft(state) {
  const defaultTarget = createTileTargetFromIndex(state.files, state.defaultIndex);
  if (!defaultTarget) return null;

  const variants = [];
  const sources = [];
  for (const [fileIndex, rules] of state.rulesByFile.entries()) {
    const target = createTileTargetFromIndex(state.files, fileIndex);
    if (!target) continue;

    for (const [rulePosition, rule] of rules.entries()) {
      const criteria = sanitizeRuleCriteria(rule.criteria);

      variants.push({
        criteria,
        target: { ...target }
      });

      sources.push({
        fileIndex,
        ruleId: rule.id,
        rulePosition,
        criteria
      });
    }
  }

  if (!variants.length) {
    variants.push({
      criteria: {},
      target: { ...defaultTarget }
    });

    sources.push({
      fileIndex: state.defaultIndex,
      ruleId: null,
      rulePosition: null,
      criteria: {},
      isFallback: true
    });
  }

  const normalized = normalizeTileCriteria(
    {
      strategy: "select-one",
      defaultTarget,
      variants
    },
    { files: state.files }
  );

  return {
    normalized,
    sources
  };
}

export function exportTileCriteria(state) {
  return buildTileCriteriaDraft(state)?.normalized ?? null;
}

export function analyzeRuleConflicts(state) {
  const draft = buildTileCriteriaDraft(state);
  if (!draft?.normalized) {
    return {
      errors: [],
      warnings: [],
      errorFileIndexes: [],
      warningFileIndexes: []
    };
  }

  const report = detectTileCriteriaConflicts(draft.normalized, { files: state.files });

  const mapConflict = (conflict) => {
    const left = draft.sources[conflict.leftIndex] ?? null;
    const right = draft.sources[conflict.rightIndex] ?? null;

    return {
      ...conflict,
      leftFileIndex: left?.fileIndex,
      rightFileIndex: right?.fileIndex
    };
  };

  const errors = report.errors.map((conflict) => mapConflict(conflict));
  const warnings = report.warnings.map((conflict) => mapConflict(conflict));

  const toFileIndexes = (conflicts) => {
    const fileIndexes = new Set();

    for (const conflict of conflicts) {
      if (Number.isInteger(conflict.leftFileIndex)) fileIndexes.add(conflict.leftFileIndex);
      if (Number.isInteger(conflict.rightFileIndex)) fileIndexes.add(conflict.rightFileIndex);
    }

    return [...fileIndexes];
  };

  return {
    errors,
    warnings,
    errorFileIndexes: toFileIndexes(errors),
    warningFileIndexes: toFileIndexes(warnings)
  };
}
