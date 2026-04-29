import { SECONDS_PER_DAY } from "./constants.js";
import { parseTriggerTimeToSeconds } from "./utils.js";

export function createTimeTriggerEvaluationPlan({
  triggers = [],
  history = {},
  previousWorldTime,
  currentWorldTime,
  parseTriggerTime = parseTriggerTimeToSeconds
} = {}) {
  const nextHistory = { ...(history && typeof history === "object" ? history : {}) };
  const validTriggerIds = collectValidTriggerIds(triggers);
  const diagnostics = [];
  const invalidTriggers = [];

  let historyChanged = pruneDeletedTriggerHistory(nextHistory, validTriggerIds, diagnostics);

  if (currentWorldTime <= previousWorldTime) {
    historyChanged = handleWorldTimeRewind({
      triggers,
      history: nextHistory,
      currentWorldTime,
      historyChanged,
      diagnostics
    });

    return {
      mode: "rewind",
      history: nextHistory,
      historyChanged,
      triggersToFire: [],
      invalidTriggers,
      diagnostics
    };
  }

  const triggersToFire = collectTriggersToFire({
    triggers,
    history: nextHistory,
    start: previousWorldTime,
    end: currentWorldTime,
    parseTriggerTime,
    invalidTriggers,
    diagnostics
  });

  return {
    mode: "forward",
    history: nextHistory,
    historyChanged,
    triggersToFire,
    invalidTriggers,
    diagnostics
  };
}

function collectValidTriggerIds(triggers) {
  const validTriggerIds = new Set();
  for (const trigger of triggers) {
    if (trigger?.id) validTriggerIds.add(trigger.id);
  }
  return validTriggerIds;
}

function pruneDeletedTriggerHistory(history, validTriggerIds, diagnostics) {
  let historyChanged = false;
  for (const key of Object.keys(history)) {
    if (validTriggerIds.has(key)) continue;
    delete history[key];
    historyChanged = true;
    diagnostics.push({ type: "history-pruned", triggerId: key });
  }
  return historyChanged;
}

function handleWorldTimeRewind({
  triggers,
  history,
  currentWorldTime,
  historyChanged,
  diagnostics
}) {
  let changed = Boolean(historyChanged);
  for (const trigger of triggers) {
    if (!trigger?.id) continue;
    if (!trigger.allowReplayOnRewind) continue;

    const lastFired = history[trigger.id];
    if (typeof lastFired !== "number") {
      diagnostics.push({ type: "rewind-history-missing", triggerId: trigger.id });
      continue;
    }

    if (currentWorldTime < lastFired) {
      delete history[trigger.id];
      changed = true;
      diagnostics.push({
        type: "rewind-history-cleared",
        triggerId: trigger.id,
        lastFired,
        currentWorldTime
      });
    } else {
      diagnostics.push({
        type: "rewind-history-preserved",
        triggerId: trigger.id,
        lastFired,
        currentWorldTime
      });
    }
  }
  return changed;
}

function collectTriggersToFire({
  triggers,
  history,
  start,
  end,
  parseTriggerTime,
  invalidTriggers,
  diagnostics
}) {
  const triggersToFire = [];
  const startDay = Math.floor(start / SECONDS_PER_DAY);
  const endDay = Math.floor(end / SECONDS_PER_DAY);

  for (const trigger of triggers) {
    if (!trigger?.id) continue;

    const triggerSeconds = parseTriggerTime(trigger.time);
    if (triggerSeconds === null) {
      invalidTriggers.push(trigger);
      diagnostics.push({
        type: "invalid-trigger-time",
        triggerId: trigger.id,
        time: trigger.time
      });
      continue;
    }

    for (let day = startDay; day <= endDay; day++) {
      const absoluteTime = day * SECONDS_PER_DAY + triggerSeconds;
      if (absoluteTime < start || absoluteTime > end) continue;

      const lastFired = history[trigger.id];
      if (typeof lastFired === "number" && lastFired >= absoluteTime) {
        diagnostics.push({
          type: "already-fired",
          triggerId: trigger.id,
          lastFired,
          absoluteTime
        });
        continue;
      }

      triggersToFire.push({ trigger, absoluteTime });
    }
  }

  triggersToFire.sort((a, b) => a.absoluteTime - b.absoluteTime);
  return triggersToFire;
}
