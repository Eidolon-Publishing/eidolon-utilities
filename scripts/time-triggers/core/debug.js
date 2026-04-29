import { createLogger, MODULE_ID } from "../../common/observability/logger.js";
import { getDebugSetting, onDebugSettingChange, refreshDebugSettingCache } from "./settings.js";

let debugEnabled = false;
let initialized = false;
let unsubscribe = null;
const logger = createLogger("time-triggers", { debugEnabled: () => debugEnabled });

function updateDebugState(value) {
  debugEnabled = Boolean(value);
}

function ensureInitialized() {
  if (initialized) return;
  initialized = true;
  updateDebugState(getDebugSetting());
  unsubscribe = onDebugSettingChange((value) => {
    updateDebugState(value);
    logger.info(`Debug ${debugEnabled ? "enabled" : "disabled"}.`);
  });
}

function shouldLog() {
  if (!initialized) {
    ensureInitialized();
  }
  return debugEnabled;
}

export function initializeDebug() {
  ensureInitialized();
}

export function disposeDebug() {
  if (typeof unsubscribe === "function") {
    unsubscribe();
  }
  unsubscribe = null;
  initialized = false;
  debugEnabled = false;
}

export function syncDebugState() {
  updateDebugState(refreshDebugSettingCache());
  return debugEnabled;
}

export function debugLog(...args) {
  if (!shouldLog()) return;
  const [message = "", context = null] = args;
  logger.debug(message, context);
}

export function debugGroup(...args) {
  if (!shouldLog()) return;
  const [message = "", context = null] = args;
  logger.debug(message, context);
}

export function debugGroupEnd() {
  if (!shouldLog()) return;
}
