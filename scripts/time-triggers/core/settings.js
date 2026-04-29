import {
  DEFAULT_SECONDS_PER_ROUND,
  MODULE_ID,
  SETTING_DEBUG,
  SETTING_MANAGE_TIME,
  SETTING_SECONDS_PER_ROUND,
  SETTING_TIME_FORMAT,
  TIME_FORMAT_12_HOUR,
  TIME_FORMAT_24_HOUR
} from "./constants.js";
import { createSettingChangeChannel } from "./setting-change-channel.js";
import { localize } from "./utils.js";
import { createLogger } from "../../common/observability/logger.js";

let settingsRegistered = false;
const logger = createLogger("time-triggers.settings");

function normalizeTimeFormatValue(value) {
  return value === TIME_FORMAT_24_HOUR ? TIME_FORMAT_24_HOUR : TIME_FORMAT_12_HOUR;
}

function normalizeSecondsPerRoundValue(value) {
  const numeric = Number(value);
  if (!Number.isFinite(numeric) || numeric <= 0) {
    return DEFAULT_SECONDS_PER_ROUND;
  }
  return numeric;
}

const debugSettingChannel = createSettingChangeChannel({
  defaultValue: false,
  normalize: Boolean,
  errorMessage: `${MODULE_ID} | Debug change handler failed`
});

const manageTimeSettingChannel = createSettingChangeChannel({
  defaultValue: false,
  normalize: Boolean,
  errorMessage: `${MODULE_ID} | Manage time change handler failed`
});

const secondsPerRoundSettingChannel = createSettingChangeChannel({
  defaultValue: DEFAULT_SECONDS_PER_ROUND,
  normalize: normalizeSecondsPerRoundValue,
  errorMessage: `${MODULE_ID} | Seconds-per-round change handler failed`
});

const timeFormatSettingChannel = createSettingChangeChannel({
  defaultValue: TIME_FORMAT_12_HOUR,
  normalize: normalizeTimeFormatValue,
  errorMessage: `${MODULE_ID} | Time format change handler failed`
});

function notifyDebugChange(value) {
  debugSettingChannel.notify(value);
}

function notifyManageTimeChange(value) {
  manageTimeSettingChannel.notify(value);
}

function notifySecondsPerRoundChange(value) {
  secondsPerRoundSettingChannel.notify(value);
}

function notifyTimeFormatChange(value) {
  timeFormatSettingChannel.notify(value);
}

export function registerTimeTriggerSettings() {
  if (settingsRegistered) return;
  settingsRegistered = true;

  if (!game?.settings?.register) {
    logger.warn("game.settings.register is unavailable. Module settings could not be registered.");
    return;
  }

  const supportsRegisterChange = typeof game.settings.registerChange === "function";

  game.settings.register(MODULE_ID, SETTING_DEBUG, {
    name: localize("EIDOLON.TimeTrigger.DebugSettingName", "Enable debug logging"),
    hint: localize(
      "EIDOLON.TimeTrigger.DebugSettingHint",
      "Write detailed time-trigger diagnostics to the browser console."
    ),
    scope: "world",
    config: true,
    type: Boolean,
    default: false,
    onChange: supportsRegisterChange ? undefined : notifyDebugChange
  });

  if (supportsRegisterChange) {
    game.settings.registerChange(MODULE_ID, SETTING_DEBUG, notifyDebugChange);
  }

  notifyDebugChange(getDebugSetting());

  game.settings.register(MODULE_ID, SETTING_MANAGE_TIME, {
    name: localize("EIDOLON.TimeTrigger.ManageTimeSettingName", "Manage Game Time"),
    hint: localize(
      "EIDOLON.TimeTrigger.ManageTimeSettingHint",
      "Allow Eidolon Utilities to advance world time automatically while the game is unpaused. Warning: This may conflict with other time-management modules."
    ),
    scope: "world",
    config: true,
    type: Boolean,
    default: false,
    onChange: supportsRegisterChange ? undefined : notifyManageTimeChange
  });

  if (supportsRegisterChange) {
    game.settings.registerChange(MODULE_ID, SETTING_MANAGE_TIME, notifyManageTimeChange);
  }

  notifyManageTimeChange(getManageTimeSetting());

  game.settings.register(MODULE_ID, SETTING_SECONDS_PER_ROUND, {
    name: localize(
      "EIDOLON.TimeTrigger.SecondsPerRoundSettingName",
      "Seconds Per Combat Round"
    ),
    hint: localize(
      "EIDOLON.TimeTrigger.SecondsPerRoundSettingHint",
      "Amount of world seconds to add whenever a combat round ends while time management is active."
    ),
    scope: "world",
    config: true,
    type: Number,
    default: DEFAULT_SECONDS_PER_ROUND,
    range: { min: 1, max: 3600, step: 1 },
    onChange: supportsRegisterChange ? undefined : notifySecondsPerRoundChange
  });

  if (supportsRegisterChange) {
    game.settings.registerChange(
      MODULE_ID,
      SETTING_SECONDS_PER_ROUND,
      notifySecondsPerRoundChange
    );
  }

  notifySecondsPerRoundChange(getSecondsPerRoundSetting());

  game.settings.register(MODULE_ID, SETTING_TIME_FORMAT, {
    name: localize("EIDOLON.TimeTrigger.TimeFormatSettingName", "Trigger Time Format"),
    hint: localize(
      "EIDOLON.TimeTrigger.TimeFormatSettingHint",
      "Control whether trigger times use a 12-hour or 24-hour clock."
    ),
    scope: "world",
    config: true,
    type: String,
    choices: {
      [TIME_FORMAT_12_HOUR]: localize(
        "EIDOLON.TimeTrigger.TimeFormatSettingChoice12Hour",
        "12-hour (e.g. 2:30 PM)"
      ),
      [TIME_FORMAT_24_HOUR]: localize(
        "EIDOLON.TimeTrigger.TimeFormatSettingChoice24Hour",
        "24-hour (e.g. 14:30)"
      )
    },
    default: TIME_FORMAT_12_HOUR,
    onChange: supportsRegisterChange ? undefined : notifyTimeFormatChange
  });

  if (supportsRegisterChange) {
    game.settings.registerChange(MODULE_ID, SETTING_TIME_FORMAT, notifyTimeFormatChange);
  }

  notifyTimeFormatChange(getTimeFormatSetting());
}

export function getDebugSetting() {
  try {
    if (game?.settings?.get) {
      return Boolean(game.settings.get(MODULE_ID, SETTING_DEBUG));
    }
  } catch (error) {
    logger.error("Failed to read debug setting.", error);
  }
  return false;
}

export function refreshDebugSettingCache() {
  notifyDebugChange(getDebugSetting());
  return debugSettingChannel.value;
}

export function getManageTimeSetting() {
  try {
    if (game?.settings?.get) {
      return Boolean(game.settings.get(MODULE_ID, SETTING_MANAGE_TIME));
    }
  } catch (error) {
    logger.error("Failed to read manage time setting.", error);
  }
  return false;
}

export function getTimeFormatSetting() {
  try {
    if (game?.settings?.get) {
      const value = game.settings.get(MODULE_ID, SETTING_TIME_FORMAT);
      return value === TIME_FORMAT_24_HOUR ? TIME_FORMAT_24_HOUR : TIME_FORMAT_12_HOUR;
    }
  } catch (error) {
    logger.error("Failed to read time format setting.", error);
  }
  return TIME_FORMAT_12_HOUR;
}

export function getSecondsPerRoundSetting() {
  try {
    if (game?.settings?.get) {
      const value = game.settings.get(MODULE_ID, SETTING_SECONDS_PER_ROUND);
      return normalizeSecondsPerRoundValue(value);
    }
  } catch (error) {
    logger.error("Failed to read seconds-per-round setting.", error);
  }
  return DEFAULT_SECONDS_PER_ROUND;
}

export function onDebugSettingChange(handler) {
  return debugSettingChannel.subscribe(handler);
}

export function onManageTimeSettingChange(handler) {
  return manageTimeSettingChannel.subscribe(handler);
}

export function onTimeFormatSettingChange(handler) {
  return timeFormatSettingChannel.subscribe(handler);
}

export function onSecondsPerRoundSettingChange(handler) {
  return secondsPerRoundSettingChannel.subscribe(handler);
}
