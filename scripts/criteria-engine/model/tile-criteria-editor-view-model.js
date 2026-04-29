import { localize } from "../../time-triggers/core/utils.js";
import {
  ENTRY_FILTER_MODES,
  getRuleSummariesForFile
} from "./tile-criteria-editor-state.js";

export function middleEllipsis(text, options = {}) {
  const source = typeof text === "string" ? text : "";
  const {
    maxLength = 42,
    headLength = 20,
    tailLength = 16
  } = options;

  if (!source || source.length <= maxLength) return source;

  const head = source.slice(0, headLength).trimEnd();
  const tail = source.slice(-tailLength).trimStart();
  return `${head}...${tail}`;
}

function createRegexFilter(query) {
  const raw = typeof query === "string" ? query.trim() : "";
  if (!raw) {
    return {
      error: "",
      matches: () => true
    };
  }

  let pattern = raw;
  let flags = "i";

  if (raw.startsWith("/") && raw.length > 1) {
    const lastSlash = raw.lastIndexOf("/");
    if (lastSlash > 0) {
      pattern = raw.slice(1, lastSlash);
      flags = raw.slice(lastSlash + 1) || "i";
    }
  }

  flags = flags.replace(/g/g, "");

  try {
    const regex = new RegExp(pattern, flags);
    return {
      error: "",
      matches: (value) => regex.test(String(value ?? ""))
    };
  } catch (error) {
    return {
      error: error?.message ?? localize("EIDOLON.TileCriteria.InvalidRegex", "Invalid regex."),
      matches: () => true
    };
  }
}

function hasRulesForFile(state, fileIndex) {
  return (state.rulesByFile.get(fileIndex) ?? []).length > 0;
}

function hasConflictForFile(conflictReport, fileIndex) {
  return conflictReport?.errorFileIndexes?.includes(fileIndex)
    || conflictReport?.warningFileIndexes?.includes(fileIndex);
}

function matchesFilterMode(state, entry, conflictReport) {
  switch (state.filterMode) {
    case "unmapped":
      return !hasRulesForFile(state, entry.index);
    case "mapped":
      return hasRulesForFile(state, entry.index);
    case "conflicts":
      return hasConflictForFile(conflictReport, entry.index);
    case "all":
    default:
      return true;
  }
}

export function getFilterModeCounts(state, conflictReport) {
  let mapped = 0;
  let unmapped = 0;
  let conflicts = 0;

  for (const entry of state.fileEntries) {
    if (hasRulesForFile(state, entry.index)) mapped += 1;
    else unmapped += 1;

    if (hasConflictForFile(conflictReport, entry.index)) {
      conflicts += 1;
    }
  }

  return {
    all: state.fileEntries.length,
    mapped,
    unmapped,
    conflicts
  };
}

function getFilterModeLabel(mode) {
  switch (mode) {
    case "unmapped":
      return localize("EIDOLON.TileCriteria.FilterModeUnmapped", "Unmapped");
    case "mapped":
      return localize("EIDOLON.TileCriteria.FilterModeMapped", "Mapped");
    case "conflicts":
      return localize("EIDOLON.TileCriteria.FilterModeConflicts", "Clashes");
    case "all":
    default:
      return localize("EIDOLON.TileCriteria.FilterModeAll", "All");
  }
}

export function buildFilterModeViewModels(state, modeCounts) {
  return ENTRY_FILTER_MODES.map((mode) => {
    const isApplicable = mode === "all" || modeCounts[mode] > 0;
    const unavailableLabel = localize(
      "EIDOLON.TileCriteria.FilterModeUnavailable",
      "No entries currently match this filter."
    );

    return {
      mode,
      label: getFilterModeLabel(mode),
      isActive: state.filterMode === mode,
      isApplicable,
      tooltip: isApplicable ? "" : unavailableLabel
    };
  });
}

export function buildFilteredFileEntries(state, conflictReport) {
  const filter = createRegexFilter(state.filterQuery);
  const entries = state.fileEntries.filter((entry) => {
    const path = state.relativePaths.get(entry.index) || entry.path || entry.label;
    return matchesFilterMode(state, entry, conflictReport) && filter.matches(path);
  });

  return {
    entries,
    filterError: filter.error
  };
}

export function buildFileRowViewModel(state, entry, fileName, conflictReport) {
  const summaries = getRuleSummariesForFile(state, entry.index);
  const hasErrorConflict = conflictReport?.errorFileIndexes?.includes(entry.index);
  const hasWarningConflict = conflictReport?.warningFileIndexes?.includes(entry.index);
  const fullLabel = state.relativePaths.get(entry.index) || entry.path || fileName;
  const titleSegments = [fullLabel];

  if (hasErrorConflict) {
    titleSegments.push(
      localize(
        "EIDOLON.TileCriteria.ConflictFileHint",
        "This file participates in one or more conflicting rules."
      )
    );
  } else if (hasWarningConflict) {
    titleSegments.push(
      localize(
        "EIDOLON.TileCriteria.WarningFileHint",
        "This file has potentially redundant rules."
      )
    );
  }

  if (!summaries.length) {
    titleSegments.push(
      localize(
        "EIDOLON.TileCriteria.UnmappedHint",
        "No criteria rules map to this file."
      )
    );
  }

  const isDefault = entry.index === state.defaultIndex;
  const visibleSummaries = summaries.slice(0, 2);
  const badges = [];

  if (isDefault) {
    badges.push({
      kind: "default",
      text: localize("EIDOLON.TileCriteria.DefaultBadge", "Default")
    });
  }

  for (const summary of visibleSummaries) {
    badges.push({
      kind: "rule",
      text: summary
    });
  }

  if (summaries.length > visibleSummaries.length) {
    badges.push({
      kind: "meta",
      text: `+${summaries.length - visibleSummaries.length}`
    });
  }

  return {
    index: entry.index,
    isSelected: entry.index === state.selectedFileIndex,
    isDefault,
    summaries,
    fullLabel,
    tooltip: titleSegments.join("\n"),
    title: middleEllipsis(fileName || entry.label),
    indexBadge: `#${entry.index + 1}`,
    indicatorKind: isDefault ? "default" : summaries.length ? "mapped" : "unmapped",
    conflictMode: hasErrorConflict ? "error" : hasWarningConflict ? "warning" : "",
    badges
  };
}

export function buildConflictSummaryViewModel(conflictReport) {
  if (!conflictReport?.errors?.length && !conflictReport?.warnings?.length) return null;

  if (conflictReport.errors.length) {
    return {
      mode: "error",
      text: localize(
        "EIDOLON.TileCriteria.ConflictSummary",
        `${conflictReport.errors.length} conflict(s) must be resolved before saving${conflictReport.warnings.length ? ` (${conflictReport.warnings.length} warning(s))` : ""}.`
      ),
      hint: localize(
        "EIDOLON.TileCriteria.ConflictHint",
        "Files involved in clashes are marked in red with a warning icon."
      )
    };
  }

  return {
    mode: "warning",
    text: localize(
      "EIDOLON.TileCriteria.WarningSummary",
      `${conflictReport.warnings.length} potential issue(s) detected.`
    ),
    hint: localize(
      "EIDOLON.TileCriteria.ConflictHint",
      "Files involved in clashes are marked in red with a warning icon."
    )
  };
}

export function buildStatusViewModel(state) {
  if (state?.status?.mode !== "error" && state?.status?.mode !== "warning") return null;

  return {
    mode: state.status.mode,
    message: state.status.message
  };
}
