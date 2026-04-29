import {
  DEFAULT_SECONDS_PER_ROUND
} from "./constants.js";
import { debugLog } from "./debug.js";
import {
  onManageTimeSettingChange,
  onSecondsPerRoundSettingChange
} from "./settings.js";
import {
  canControlTime,
  hydrateRoundTracking,
  isCombatDocumentActive,
  isCombatRunning,
  resolveCombatRoundChange
} from "./time-automation-combat.js";
import {
  getActiveSceneDocument,
  resolveSceneAutomationState
} from "./time-automation-scene.js";
import { RealTimeAdvanceController } from "./time-automation-realtime.js";

export class GameTimeAutomation {
  #enabled = false;
  #secondsPerRound = DEFAULT_SECONDS_PER_ROUND;
  #processedRounds = new Map();
  #manageTimeUnsubscribe = null;
  #secondsPerRoundUnsubscribe = null;
  #hooksRegistered = false;
  #initialized = false;
  #sceneAllowsRealTime = false;
  #realTime = null;

  constructor() {
    this.#realTime = new RealTimeAdvanceController({
      isEnabled: () => this.#enabled,
      isSceneAllowed: () => this.#sceneAllowsRealTime,
      canControlTime,
      isCombatRunning
    });
  }

  registerHooks() {
    if (this.#hooksRegistered) return;
    this.#hooksRegistered = true;

    Hooks.on("pauseGame", this.#handlePause);
    Hooks.on("combatStart", this.#handleCombatStart);
    Hooks.on("combatRound", this.#handleCombatRound);
    Hooks.on("combatEnd", this.#handleCombatEnd);
    Hooks.on("deleteCombat", this.#handleCombatDelete);
    Hooks.on("updateCombat", this.#handleCombatUpdate);
    Hooks.on("canvasReady", this.#handleCanvasReady);
    Hooks.on("updateScene", this.#handleSceneUpdate);
  }

  initialize() {
    if (this.#initialized) return;
    this.#initialized = true;

    this.#manageTimeUnsubscribe = onManageTimeSettingChange((value) => {
      const enabled = Boolean(value);
      const changed = enabled !== this.#enabled;
      this.#enabled = enabled;
      debugLog("GameTimeAutomation | Manage time toggled", { enabled });
      if (changed && enabled) {
        this.#hydrateRoundTracking();
      }
      this.#syncRunningState();
    });

    this.#secondsPerRoundUnsubscribe = onSecondsPerRoundSettingChange((value) => {
      this.#secondsPerRound = value;
      debugLog("GameTimeAutomation | Seconds per round updated", { value });
    });

    this.#hydrateRoundTracking();
    this.#refreshSceneAutomationState();
    this.#syncRunningState();
  }

  #hydrateRoundTracking() {
    hydrateRoundTracking(this.#processedRounds);
  }

  #syncRunningState({ pausedOverride } = {}) {
    const paused = typeof pausedOverride === "boolean" ? pausedOverride : Boolean(game?.paused);
    const manageTimeEnabled = this.#enabled;
    const sceneAllows = this.#sceneAllowsRealTime;
    const effectiveEnabled = manageTimeEnabled && sceneAllows;
    const state = {
      manageTimeEnabled,
      sceneAllowsRealTime: sceneAllows,
      effectiveEnabled,
      paused,
      canControl: canControlTime(),
      combatRunning: isCombatRunning(),
      overrideApplied: typeof pausedOverride === "boolean"
    };
    debugLog("GameTimeAutomation | Sync running state", state);
    if (!effectiveEnabled || !canControlTime()) {
      this.#realTime.stop();
      return;
    }
    this.#realTime.start();
  }

  #handlePause = (paused, options = {}) => {
    debugLog("GameTimeAutomation | Pause state changed", {
      paused,
      userId: options?.userId ?? null,
      broadcast: options?.broadcast ?? null
    });
    this.#syncRunningState({ pausedOverride: paused });
  };

  #handleCombatStart = (combat) => {
    if (!combat?.id) return;
    this.#processedRounds.set(combat.id, Math.max(combat.round ?? 0, 1));
    debugLog("GameTimeAutomation | Combat started", { combatId: combat.id, round: combat.round ?? 0 });
    this.#syncRunningState();
  };

  #handleCombatRound = (combat, round) => {
    if (!combat?.id) return;

    const { effectiveRound, completedRounds, delta } = resolveCombatRoundChange({
      combat,
      round,
      processedRounds: this.#processedRounds,
      secondsPerRound: this.#secondsPerRound
    });

    debugLog("GameTimeAutomation | Combat round change detected", {
      combatId: combat.id,
      effectiveRound,
      completedRounds,
      enabled: this.#enabled,
      paused: game?.paused ?? null
    });

    if (
      completedRounds > 0 &&
      this.#enabled &&
      this.#sceneAllowsRealTime &&
      !game?.paused &&
      canControlTime() &&
      isCombatDocumentActive(combat)
    ) {
      if (delta > 0) {
        debugLog("GameTimeAutomation | Advancing time for completed combat rounds", {
          combatId: combat.id,
          completedRounds,
          delta
        });
        this.#realTime.queue(delta);
      }
    }

    this.#processedRounds.set(combat.id, Math.max(effectiveRound, 1));
  };

  #handleCombatEnd = (combat) => {
    if (!combat?.id) return;
    this.#processedRounds.delete(combat.id);
    debugLog("GameTimeAutomation | Combat ended", { combatId: combat.id });
    this.#syncRunningState();
  };

  #handleCombatDelete = (combat) => {
    if (!combat?.id) return;
    this.#processedRounds.delete(combat.id);
    debugLog("GameTimeAutomation | Combat deleted", { combatId: combat.id });
    this.#syncRunningState();
  };

  #handleCombatUpdate = (combat, updateData) => {
    if (!combat?.id) return;

    if (typeof updateData?.round === "number" && Number.isFinite(updateData.round)) {
      const normalized = Math.max(updateData.round, 1);
      this.#processedRounds.set(combat.id, normalized);
      debugLog("GameTimeAutomation | Combat round manually updated", {
        combatId: combat.id,
        round: normalized
      });
    }

    if (Object.prototype.hasOwnProperty.call(updateData ?? {}, "active") || updateData?.round !== undefined) {
      this.#syncRunningState();
    }
  };

  #refreshSceneAutomationState(scene) {
    const { scene: targetScene, allows } = resolveSceneAutomationState(scene);
    const previous = this.#sceneAllowsRealTime;
    this.#sceneAllowsRealTime = allows;
    if (previous !== allows) {
      debugLog("GameTimeAutomation | Scene real-time allowance changed", {
        sceneId: targetScene?.id ?? null,
        allows
      });
      return true;
    }
    return false;
  }

  #handleCanvasReady = (canvas) => {
    this.#refreshSceneAutomationState(canvas?.scene);
    this.#syncRunningState();
  };

  #handleSceneUpdate = (scene) => {
    if (!scene?.id || !scene?.getFlag) return;
    const activeScene = getActiveSceneDocument();
    if (!activeScene || activeScene.id !== scene.id) return;
    const changed = this.#refreshSceneAutomationState(scene);
    if (changed) {
      this.#syncRunningState();
    }
  };
}
