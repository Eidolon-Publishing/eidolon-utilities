import { MODULE_ID } from "./constants.js";
import { debugLog } from "./debug.js";

export class RealTimeAdvanceController {
  #tickerId = null;
  #lastTickTimestamp = null;
  #queuedDelta = 0;
  #advancePromise = null;
  #lastTickIdle = false;
  #deps;

  constructor({
    isEnabled,
    isSceneAllowed,
    canControlTime,
    isCombatRunning,
    getPaused = () => Boolean(globalThis.game?.paused),
    getTimestamp = defaultTimestamp,
    advanceTime = null,
    getAdvanceTime = () => {
      const fn = globalThis.game?.time?.advance;
      return typeof fn === "function" ? fn.bind(globalThis.game.time) : null;
    },
    getWorldTime = () => globalThis.game?.time?.worldTime ?? null,
    setIntervalFn = globalThis.setInterval?.bind(globalThis),
    clearIntervalFn = globalThis.clearInterval?.bind(globalThis),
    debug = debugLog,
    logger = console,
    moduleId = MODULE_ID
  }) {
    this.#deps = {
      isEnabled,
      isSceneAllowed,
      canControlTime,
      isCombatRunning,
      getPaused,
      getTimestamp,
      advanceTime,
      getAdvanceTime,
      getWorldTime,
      setIntervalFn,
      clearIntervalFn,
      debug,
      logger,
      moduleId
    };
  }

  get isRunning() {
    return this.#tickerId !== null;
  }

  start() {
    if (this.#tickerId !== null) return;
    if (typeof this.#deps.setIntervalFn !== "function") return;
    this.#lastTickTimestamp = this.#deps.getTimestamp();
    this.#tickerId = this.#deps.setIntervalFn(() => this.tick(), 1000);
    this.#deps.debug("GameTimeAutomation | Started real-time ticker");
  }

  stop() {
    if (this.#tickerId !== null) {
      this.#deps.clearIntervalFn?.(this.#tickerId);
      this.#tickerId = null;
      this.#deps.debug("GameTimeAutomation | Stopped real-time ticker");
    }
    this.#lastTickTimestamp = null;
    this.#queuedDelta = 0;
    this.#lastTickIdle = false;
  }

  tick() {
    if (!this.#deps.isEnabled() || !this.#deps.isSceneAllowed() || !this.#deps.canControlTime()) {
      this.stop();
      return;
    }

    const now = this.#deps.getTimestamp();
    if (typeof now !== "number" || !Number.isFinite(now)) return;

    const last = this.#lastTickTimestamp ?? now;
    const deltaSeconds = (now - last) / 1000;
    this.#lastTickTimestamp = now;

    if (!Number.isFinite(deltaSeconds) || deltaSeconds <= 0) return;

    const paused = this.#deps.getPaused();
    const combatRunning = this.#deps.isCombatRunning();
    if (paused || combatRunning) {
      if (!this.#lastTickIdle) {
        this.#deps.debug("GameTimeAutomation | Tick skipped", { paused, combatRunning });
      }
      this.#lastTickIdle = true;
      this.#queuedDelta = 0;
      return;
    }

    this.#lastTickIdle = false;
    this.#deps.debug("GameTimeAutomation | Real-time tick", { deltaSeconds });
    this.queue(deltaSeconds);
  }

  queue(deltaSeconds) {
    if (!this.#deps.isEnabled() || !this.#deps.isSceneAllowed()) return;
    const numericDelta = Number(deltaSeconds);
    if (!Number.isFinite(numericDelta) || numericDelta <= 0) return;

    this.#queuedDelta += numericDelta;
    if (this.#advancePromise) return;

    this.#advancePromise = this.#flushQueue();
  }

  async #flushQueue() {
    while (this.#queuedDelta > 0) {
      if (
        !this.#deps.isEnabled() ||
        !this.#deps.isSceneAllowed() ||
        this.#deps.getPaused() ||
        !this.#deps.canControlTime() ||
        this.#deps.isCombatRunning()
      ) {
        this.#queuedDelta = 0;
        break;
      }

      const delta = this.#queuedDelta;
      this.#queuedDelta = 0;

      try {
        const advanceTime = this.#deps.advanceTime ?? this.#deps.getAdvanceTime();
        if (typeof advanceTime === "function") {
          this.#deps.debug("GameTimeAutomation | Advancing world time", { delta });
          await advanceTime(delta);
          this.#deps.debug("GameTimeAutomation | World time advanced", {
            worldTime: this.#deps.getWorldTime()
          });
        } else {
          this.#deps.logger.warn?.(
            `${this.#deps.moduleId} | game.time.advance is unavailable; cannot manage world time.`
          );
          break;
        }
      } catch (error) {
        this.#deps.logger.error?.(`${this.#deps.moduleId} | Failed to advance world time`, error);
        break;
      }
    }

    this.#advancePromise = null;
  }
}

function defaultTimestamp() {
  try {
    if (typeof globalThis.performance?.now === "function") {
      return globalThis.performance.now();
    }
  } catch (error) {
    debugLog("GameTimeAutomation | Failed to read high-resolution timestamp", {
      message: error?.message ?? String(error)
    });
  }
  return Date.now();
}
