import { debugLog } from "../core/debug.js";
import {
  getCurrentCanonicalTime,
  getInitialTimeEditValue,
  parseEditableTime
} from "../core/time-edit.js";
import { getConfiguredTimeFormat } from "../core/time-format.js";
import { localize } from "../core/utils.js";
import { applyTargetTimeSeconds } from "./time-edit-commit-controller.js";
import {
  readSceneRealTimeFlag,
  toggleSceneRealTime
} from "./scene-real-time-toggle-controller.js";
import { MODULE_ID } from "../core/constants.js";

export function createTimeTriggerWindowController({
  scene = null,
  showControls = false,
  getIsGM = () => Boolean(globalThis.game?.user?.isGM),
  getWorldTime = () => globalThis.game?.time?.worldTime,
  getTimeComponents = () => globalThis.game?.time?.components,
  advanceWorldTime = (seconds) => globalThis.game?.time?.advance?.(seconds),
  getTimeFormat = getConfiguredTimeFormat,
  render = () => {},
  isRendered = () => false,
  notifications = globalThis.ui?.notifications,
  logger = console,
  debug = debugLog,
  localizeFn = localize,
  readSceneRealTime = readSceneRealTimeFlag,
  toggleRealTime = toggleSceneRealTime,
  applyTargetSeconds = applyTargetTimeSeconds
} = {}) {
  const state = {
    isEditingTime: false,
    editValue: "",
    commitTimeInProgress: false,
    suppressBlurCommit: false,
    manageTimeEnabled: false,
    sceneAllowsRealTime: readSceneRealTime(scene)
  };

  function getSnapshot() {
    return {
      isEditingTime: state.isEditingTime,
      editValue: state.editValue,
      manageTimeEnabled: state.manageTimeEnabled,
      sceneAllowsRealTime: state.sceneAllowsRealTime,
      suppressBlurCommit: state.suppressBlurCommit,
      commitTimeInProgress: state.commitTimeInProgress
    };
  }

  function requestRender() {
    render({ force: true });
  }

  function getInitialEditValue() {
    const canonical = getCurrentCanonicalTime({
      worldTime: getWorldTime(),
      components: getTimeComponents()
    });
    return getInitialTimeEditValue(canonical, {
      timeFormat: getTimeFormat(),
      localizeFn
    });
  }

  return {
    getSnapshot,

    refreshSceneRealTimeFlag() {
      state.sceneAllowsRealTime = readSceneRealTime(scene);
      return state.sceneAllowsRealTime;
    },

    releaseBlurSuppression() {
      state.suppressBlurCommit = false;
    },

    async advanceTime(minutes) {
      const seconds = minutes * 60;
      debug("Advancing world time", { sceneId: scene?.id ?? null, minutes, seconds });
      if (!getIsGM()) {
        notifications?.warn?.(
          localizeFn("EIDOLON.TimeTrigger.GMOnly", "Only the GM can adjust time.")
        );
        return false;
      }

      try {
        await advanceWorldTime(seconds);
        return true;
      } catch (error) {
        logger.error(`${MODULE_ID} | Failed to advance time`, error);
        notifications?.error?.(
          localizeFn("EIDOLON.TimeTrigger.Error", "Failed to update the world time.")
        );
        debug("Failed to advance time from window", {
          sceneId: scene?.id ?? null,
          minutes,
          message: error?.message ?? String(error)
        });
        return false;
      }
    },

    enterTimeEditMode() {
      if (!showControls || !getIsGM()) return false;
      debug("Time value double clicked", { sceneId: scene?.id ?? null });
      state.isEditingTime = true;
      state.suppressBlurCommit = false;
      state.editValue = getInitialEditValue();
      requestRender();
      return true;
    },

    cancelTimeEdit() {
      state.isEditingTime = false;
      state.editValue = "";
      state.suppressBlurCommit = false;
      requestRender();
    },

    async commitTimeInput(rawValue) {
      if (!getIsGM()) return false;
      if (!state.isEditingTime) return false;
      if (state.commitTimeInProgress) return false;

      state.commitTimeInProgress = true;
      const value = typeof rawValue === "string" ? rawValue.trim() : "";
      if (!value) {
        state.isEditingTime = false;
        state.editValue = "";
        state.suppressBlurCommit = false;
        requestRender();
        state.commitTimeInProgress = false;
        return true;
      }

      const parsed = parseEditableTime(value, { localizeFn });
      if (parsed.error) {
        notifications?.error?.(parsed.error);
        state.suppressBlurCommit = true;
        state.editValue = value;
        requestRender();
        state.commitTimeInProgress = false;
        return false;
      }

      try {
        const success = await applyTargetSeconds({
          targetSeconds: parsed.seconds,
          includeSeconds: parsed.includeSeconds,
          worldTime: getWorldTime(),
          sceneId: scene?.id ?? null,
          advanceTime: advanceWorldTime,
          timeFormat: getTimeFormat()
        });
        if (success) {
          state.isEditingTime = false;
          state.editValue = "";
        } else {
          state.editValue = value;
        }
        requestRender();
        return success;
      } finally {
        state.commitTimeInProgress = false;
      }
    },

    handleManageTimeChange(value) {
      const normalized = Boolean(value);
      if (state.manageTimeEnabled === normalized) return false;
      state.manageTimeEnabled = normalized;
      if (isRendered()) requestRender();
      return true;
    },

    async toggleRealTime() {
      if (!showControls || !getIsGM()) return false;
      const result = await toggleRealTime({
        scene,
        currentAllowsRealTime: state.sceneAllowsRealTime,
        manageTimeEnabled: state.manageTimeEnabled
      });
      state.sceneAllowsRealTime = result.sceneAllowsRealTime;
      if (result.shouldRender) requestRender();
      return result.success;
    },

    handleTimeFormatChange() {
      if (!isRendered()) return false;
      if (state.isEditingTime) {
        state.editValue = getInitialEditValue();
      }
      requestRender();
      return true;
    }
  };
}
