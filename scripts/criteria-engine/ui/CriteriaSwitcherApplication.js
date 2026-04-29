import { ApplicationV2, HandlebarsApplicationMixin } from "../../time-triggers/core/applications.js";
import { localize } from "../../time-triggers/core/utils.js";
import { getSceneCriteria, getSceneCriteriaState } from "../../scene-criteria/core/storage.js";
import { applyState } from "../core/state.js";
import { MODULE_ID } from "../core/constants.js";
import { bindCriteriaSwitcherEvents } from "./criteria-switcher-event-binder.js";
import {
  buildCriteriaSwitcherContext,
  formatCriteriaSwitcherStateSummary
} from "./criteria-switcher-view-model.js";
import { updateCriteriaSwitcherStatus } from "./criteria-switcher-status-view.js";
import { createLogger } from "../../common/observability/logger.js";

const logger = createLogger("criteria-engine.switcher");

export default class CriteriaSwitcherApplication extends HandlebarsApplicationMixin(ApplicationV2) {
  static APP_ID = `${MODULE_ID}-criteria-switcher`;

  static DEFAULT_OPTIONS = foundry.utils.mergeObject(
    super.DEFAULT_OPTIONS,
    {
      id: CriteriaSwitcherApplication.APP_ID,
      classes: Array.from(
        new Set([...(super.DEFAULT_OPTIONS?.classes ?? []), "eidolon-criteria-switcher-window", "themed"])
      ),
      tag: "section",
      window: {
        title: localize("EIDOLON.CriteriaSwitcher.Title", "Criteria Switcher"),
        icon: "fa-solid fa-sliders",
        resizable: false
      },
      position: {
        width: 420,
        height: "auto"
      }
    },
    { inplace: false }
  );

  static PARTS = {
    content: {
      template: `modules/${MODULE_ID}/templates/criteria-switcher.html`
    }
  };

  #scene = null;
  #criteria = [];
  #state = {};
  #applying = false;
  #applyTimer = null;
  #pendingState = null;
  #hookId = null;
  #applyDebounceMs = 120;

  constructor(options = {}) {
    super(options);
    this.setScene(options.scene ?? game.scenes?.viewed ?? null);
  }

  setScene(scene) {
    this.#scene = scene ?? game.scenes?.viewed ?? null;
    this.#hydrateFromScene();
  }

  get scene() {
    return this.#scene;
  }

  #hydrateFromScene() {
    if (!this.#scene) {
      this.#criteria = [];
      this.#state = {};
      return;
    }

    this.#criteria = getSceneCriteria(this.#scene).sort((a, b) => a.order - b.order);
    this.#state = getSceneCriteriaState(this.#scene, this.#criteria);
  }

  async _prepareContext() {
    return buildCriteriaSwitcherContext({
      scene: this.#scene,
      criteria: this.#criteria,
      state: this.#state
    });
  }

  _onRender(context, options) {
    super._onRender(context, options);

    this.#bindEvents();
    this.#ensureSyncHook();
  }

  async _onClose(options) {
    if (this.#applyTimer !== null) {
      clearTimeout(this.#applyTimer);
      this.#applyTimer = null;
    }

    if (this.#hookId !== null) {
      Hooks.off("eidolon-utilities.criteriaStateApplied", this.#hookId);
      this.#hookId = null;
    }
    return super._onClose(options);
  }

  #bindEvents() {
    bindCriteriaSwitcherEvents(this.element, {
      onCriteriaChange: (key, value) => {
        this.#state = {
          ...this.#state,
          [key]: value
        };
        this.#queuePartialState({ [key]: value });
      },
      onResetDefaults: () => {
        void this.#resetToDefaults();
      },
      onClose: () => {
        void this.close();
      }
    });
  }

  #ensureSyncHook() {
    if (this.#hookId !== null) return;

    this.#hookId = Hooks.on("eidolon-utilities.criteriaStateApplied", (scene, state) => {
      if (!this.#scene || scene?.id !== this.#scene.id || this.#applying) return;

      this.#state = { ...(state ?? {}) };
      this.render({ force: true });
    });
  }

  async #applyPartialState(partialState) {
    if (!this.#scene) return;

    this.#setStatus("applying");
    this.#applying = true;

    try {
      const persisted = await applyState(partialState, this.#scene);
      if (persisted) {
        this.#state = persisted;
      }
      this.#setStatus("ready");
      this.render({ force: true });
    } catch (error) {
      logger.error("Failed to apply criteria state.", error, {
        sceneId: this.#scene?.id ?? null
      });
      ui.notifications?.error?.(
        localize(
          "EIDOLON.CriteriaSwitcher.ApplyError",
          "Failed to apply the selected criteria state."
        )
      );
      this.#setStatus("error", error?.message ?? "Unknown error");
    } finally {
      this.#applying = false;

      if (this.#pendingState) {
        void this.#flushPendingState();
      }
    }
  }

  #queuePartialState(partialState) {
    this.#pendingState = {
      ...(this.#pendingState ?? {}),
      ...(partialState ?? {})
    };

    if (this.#applyTimer !== null) {
      clearTimeout(this.#applyTimer);
    }

    this.#setStatus("applying");
    this.#applyTimer = setTimeout(() => {
      this.#applyTimer = null;
      void this.#flushPendingState();
    }, this.#applyDebounceMs);
  }

  async #flushPendingState() {
    if (this.#applying || !this.#pendingState) return;

    const queued = this.#pendingState;
    this.#pendingState = null;
    await this.#applyPartialState(queued);
  }

  async #resetToDefaults() {
    if (!this.#criteria.length) return;

    const defaults = this.#criteria.reduce((accumulator, criterion) => {
      accumulator[criterion.key] = criterion.default;
      return accumulator;
    }, {});

    this.#state = defaults;

    if (this.#applyTimer !== null) {
      clearTimeout(this.#applyTimer);
      this.#applyTimer = null;
    }
    this.#pendingState = null;

    await this.#applyPartialState(defaults);
  }

  #setStatus(mode, detail = "") {
    updateCriteriaSwitcherStatus(this.element, {
      mode,
      detail,
      summary: this.#formatStateSummary()
    });
  }

  #formatStateSummary() {
    return formatCriteriaSwitcherStateSummary(this.#criteria, this.#state);
  }
}
