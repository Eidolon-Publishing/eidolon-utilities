export function buildTree(entries) {
  const root = {
    folders: new Map(),
    files: []
  };

  for (const entry of entries) {
    const displayPath = entry.path || entry.label;
    const segments = displayPath.split("/").filter(Boolean);
    if (!segments.length) {
      root.files.push({ entry, name: entry.label });
      continue;
    }

    const filename = segments.pop();
    let node = root;

    for (const segment of segments) {
      if (!node.folders.has(segment)) {
        node.folders.set(segment, {
          folders: new Map(),
          files: []
        });
      }
      node = node.folders.get(segment);
    }

    node.files.push({ entry, name: filename || entry.label });
  }

  return root;
}

export function collapseFolderBranch(folderName, folderNode) {
  const segments = [folderName];
  let node = folderNode;

  while (node.files.length === 0 && node.folders.size === 1) {
    const [nextName, nextNode] = node.folders.entries().next().value;
    segments.push(nextName);
    node = nextNode;
  }

  return {
    label: segments.join("/"),
    node
  };
}

export function getRuleSummariesForFile(state, fileIndex) {
  const rules = state.rulesByFile.get(fileIndex) ?? [];
  const summaries = [];

  for (const rule of rules) {
    const entries = Object.entries(rule.criteria ?? {}).filter(([, value]) => typeof value === "string" && value.trim());

    if (!entries.length) {
      summaries.push("*");
      continue;
    }

    const summary = entries
      .map(([key, value]) => `${state.criteriaLabels.get(key) ?? key}: ${value}`)
      .join(" · ");
    summaries.push(summary);
  }

  return summaries;
}
