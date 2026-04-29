import { FLAG_TIME_TRIGGER_ACTIVE, MODULE_ID } from "../core/constants.js";
import { debugGroup, debugGroupEnd, debugLog } from "../core/debug.js";
import { executeTriggerAction } from "../core/actions.js";
import {
  getTimeTriggerHistory,
  getTimeTriggers,
  updateTimeTriggerHistory
} from "../core/storage.js";
import { createTimeTriggerEvaluationPlan } from "../core/time-trigger-evaluation-plan.js";
import { localize } from "../core/utils.js";
import { createLogger } from "../../common/observability/logger.js";

const invalidTriggerWarnings = new Set();
const logger = createLogger("time-triggers.evaluator");

export async function evaluateSceneTimeTriggers(scene, previousWorldTime, currentWorldTime) {
  if (!globalThis.game?.user?.isGM) {
    debugLog("Skipping trigger evaluation because user is not a GM");
    return;
  }
  if (!scene?.id) {
    debugLog("Skipping trigger evaluation because the scene is missing an id");
    return;
  }

  const isActive = Boolean(scene.getFlag(MODULE_ID, FLAG_TIME_TRIGGER_ACTIVE));
  if (!isActive) {
    debugLog("Skipping trigger evaluation because scene is inactive", { sceneId: scene.id });
    return;
  }

  if (typeof currentWorldTime !== "number" || !Number.isFinite(currentWorldTime)) return;
  const previous =
    typeof previousWorldTime === "number" && Number.isFinite(previousWorldTime)
      ? previousWorldTime
      : currentWorldTime;

  const triggers = getTimeTriggers(scene);
  if (!triggers.length) {
    debugLog("No time triggers configured for scene", { sceneId: scene.id });
    return;
  }

  const history = getTimeTriggerHistory(scene);

  debugGroup("Evaluating scene time triggers", {
    sceneId: scene.id,
    previousWorldTime: previous,
    currentWorldTime,
    triggerCount: triggers.length
  });

  try {
    const plan = createTimeTriggerEvaluationPlan({
      triggers,
      history,
      previousWorldTime: previous,
      currentWorldTime
    });
    logEvaluationPlanDiagnostics(plan.diagnostics);
    warnInvalidTriggerTimes(scene, plan.invalidTriggers);

    if (plan.mode === "rewind") {
      debugLog("Detected world time rewind", {
        previousWorldTime: previous,
        currentWorldTime
      });
      if (plan.historyChanged) {
        debugLog("Persisting history cleanup after rewind", {
          sceneId: scene.id
        });
        await updateTimeTriggerHistory(scene, plan.history);
      }
      return;
    }

    debugLog("Queued triggers for execution", {
      entries: plan.triggersToFire.map((entry) => ({
        triggerId: entry.trigger.id,
        absoluteTime: entry.absoluteTime
      }))
    });

    if (!plan.triggersToFire.length) {
      if (plan.historyChanged) {
        await updateTimeTriggerHistory(scene, plan.history);
      }
      debugLog("No triggers scheduled to fire within evaluation window", {
        sceneId: scene.id
      });
      return;
    }

    await executeQueuedTimeTriggers({ scene, triggersToFire: plan.triggersToFire, history: plan.history });
    debugLog("Persisting trigger history updates", { sceneId: scene.id });
    await updateTimeTriggerHistory(scene, plan.history);
  } finally {
    debugGroupEnd();
  }
}

async function executeQueuedTimeTriggers({ scene, triggersToFire, history }) {
  for (const entry of triggersToFire) {
    try {
      debugLog("Executing time trigger action", {
        triggerId: entry.trigger.id,
        absoluteTime: entry.absoluteTime
      });
      await executeTriggerAction(scene, entry.trigger);
    } catch (error) {
      logger.error("Failed to execute time trigger action.", error, {
        sceneId: scene?.id ?? null,
        triggerId: entry.trigger?.id ?? null
      });
      globalThis.ui?.notifications?.error?.(
        localize(
          "EIDOLON.TimeTrigger.TriggerActionError",
          "Failed to execute a scene time trigger action. Check the console for details."
        )
      );
      debugLog("Trigger execution failed", {
        triggerId: entry.trigger.id,
        message: error?.message ?? String(error)
      });
    } finally {
      history[entry.trigger.id] = entry.absoluteTime;
      debugLog("Recorded trigger execution", {
        triggerId: entry.trigger.id,
        absoluteTime: entry.absoluteTime
      });
    }
  }
}

function logEvaluationPlanDiagnostics(diagnostics) {
  for (const event of diagnostics ?? []) {
    if (event.type === "history-pruned") {
      debugLog("Pruned deleted trigger history", { triggerId: event.triggerId });
    } else if (event.type === "rewind-history-cleared") {
      debugLog("Clearing trigger history due to rewind", {
        triggerId: event.triggerId,
        lastFired: event.lastFired,
        currentWorldTime: event.currentWorldTime
      });
    } else if (event.type === "rewind-history-preserved") {
      debugLog("Preserving trigger history after rewind", {
        triggerId: event.triggerId,
        lastFired: event.lastFired,
        currentWorldTime: event.currentWorldTime
      });
    } else if (event.type === "rewind-history-missing") {
      debugLog("No history stored for rewind-enabled trigger", {
        triggerId: event.triggerId
      });
    } else if (event.type === "invalid-trigger-time") {
      debugLog("Skipping trigger with invalid time", {
        triggerId: event.triggerId,
        time: event.time
      });
    } else if (event.type === "already-fired") {
      debugLog("Skipping trigger because it already fired within window", {
        triggerId: event.triggerId,
        lastFired: event.lastFired,
        absoluteTime: event.absoluteTime
      });
    }
  }
}

function warnInvalidTriggerTimes(scene, triggers) {
  for (const trigger of triggers ?? []) {
    warnInvalidTriggerTime(scene, trigger);
  }
}

function warnInvalidTriggerTime(scene, trigger) {
  const key = `${scene?.id ?? "unknown"}:${trigger?.id ?? trigger?.time ?? "unknown"}`;
  if (invalidTriggerWarnings.has(key)) return;
  invalidTriggerWarnings.add(key);

  const message = localize(
    "EIDOLON.TimeTrigger.InvalidTimeWarning",
    "A scene time trigger has an invalid time value and was skipped."
  );
  globalThis.ui?.notifications?.warn?.(message);
  logger.warn("Invalid time for trigger.", { sceneId: scene?.id ?? null, trigger });
}
