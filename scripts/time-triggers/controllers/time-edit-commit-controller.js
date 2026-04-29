import {
  MODULE_ID,
  SECONDS_PER_DAY
} from "../core/constants.js";
import { debugLog } from "../core/debug.js";
import {
  formatCanonicalTime,
  formatTimeParts,
  getConfiguredTimeFormat
} from "../core/time-format.js";
import { localize } from "../core/utils.js";

export async function applyTargetTimeSeconds({
  targetSeconds,
  includeSeconds,
  worldTime,
  sceneId = null,
  advanceTime,
  notifications = globalThis.ui?.notifications,
  timeFormat = null,
  localizeFn = localize,
  logger = console,
  debug = debugLog
} = {}) {
  if (typeof worldTime !== "number" || !Number.isFinite(worldTime)) {
    notifications?.error?.(
      localizeFn(
        "EIDOLON.TimeTrigger.EditTimeUnavailable",
        "The world time is unavailable, so it can't be updated."
      )
    );
    return false;
  }

  if (!Number.isInteger(targetSeconds) || targetSeconds < 0 || targetSeconds >= SECONDS_PER_DAY) {
    notifications?.error?.(
      localizeFn(
        "EIDOLON.TimeTrigger.EditTimeInvalidRange",
        "Enter a time within the current day."
      )
    );
    return false;
  }

  const currentDay = Math.floor(worldTime / SECONDS_PER_DAY);
  const targetWorldTime = currentDay * SECONDS_PER_DAY + targetSeconds;
  const diff = targetWorldTime - worldTime;

  if (!Number.isFinite(diff) || diff === 0) {
    return true;
  }

  const hours = Math.floor(targetSeconds / 3600);
  const minutes = Math.floor((targetSeconds % 3600) / 60);
  const seconds = targetSeconds % 60;
  const canonical = formatCanonicalTime({
    hours,
    minutes,
    seconds: includeSeconds ? seconds : undefined
  });

  try {
    debug("Updating world time directly", {
      sceneId,
      targetCanonical: canonical ?? null,
      diff
    });
    await advanceTime(diff);
    const resolvedTimeFormat = timeFormat ?? getConfiguredTimeFormat();
    const formatted = formatTimeParts(
      {
        hours,
        minutes,
        seconds: includeSeconds ? seconds : null
      },
      resolvedTimeFormat
    );
    notifications?.info?.(
      localizeFn(
        "EIDOLON.TimeTrigger.EditTimeSuccess",
        "World time updated."
      ) + (formatted ? ` ${formatted}` : "")
    );
  } catch (error) {
    logger.error(`${MODULE_ID} | Failed to set world time`, error);
    notifications?.error?.(
      localizeFn(
        "EIDOLON.TimeTrigger.EditTimeError",
        "Failed to update the world time."
      )
    );
    return false;
  }
  return true;
}
