import { ApplicationV2, HandlebarsApplicationMixin } from "../core/applications.js";
import { MODULE_ID } from "../core/constants.js";
import { debugLog } from "../core/debug.js";
import { localize } from "../core/utils.js";
import { getConfiguredTimeFormat } from "../core/time-format.js";
import { buildTimeTriggerWindowContext } from "../core/time-trigger-window-context.js";
import { createTimeTriggerWindowController } from "../controllers/time-trigger-window-controller.js";
import { onManageTimeSettingChange, onTimeFormatSettingChange } from "../core/settings.js";
import { bindTimeTriggerWindowInteractions } from "./time-trigger-window-bindings.js";
import { createLogger } from "../../common/observability/logger.js";

const logger = createLogger("time-triggers.window");

export default class TimeTriggerWindow extends HandlebarsApplicationMixin(ApplicationV2) {
  #timeFormatCleanup = null;
  #manageTimeCleanup = null;

  constructor(options = {}) {
    const { scene, showControls, ...appOptions } = options ?? {};
    super(appOptions);
    this.scene = scene ?? null;
    this.showControls =
      typeof showControls === "boolean" ? showControls : Boolean(game.user?.isGM);
    this.controller = createTimeTriggerWindowController({
      scene: this.scene,
      showControls: this.showControls,
      render: (renderOptions) => this.render(renderOptions),
      isRendered: () => this.rendered ?? this.isRendered ?? false
    });
    this.#timeFormatCleanup = onTimeFormatSettingChange(this.#handleTimeFormatChange);
    this.#manageTimeCleanup = onManageTimeSettingChange(this.#handleManageTimeChange);
  }

  static DEFAULT_OPTIONS = foundry.utils.mergeObject(
    super.DEFAULT_OPTIONS,
    {
      id: `${MODULE_ID}-time-trigger`,
      window: {
        title: localize("EIDOLON.TimeTrigger.Title", "Time Trigger"),
        resizable: false
      },
      position: {
        width: "auto",
        height: "auto"
      }
    },
    { inplace: false }
  );

  static PARTS = {
    content: {
      template: `modules/${MODULE_ID}/templates/time-trigger.html`
    }
  };

  async _prepareContext() {
    const timeFormat = getConfiguredTimeFormat();
    this.controller.refreshSceneRealTimeFlag();
    const state = this.controller.getSnapshot();
    return buildTimeTriggerWindowContext({
      components: game.time?.components ?? {},
      worldTime: game.time?.worldTime,
      timeFormat,
      showControls: this.showControls,
      manageTimeEnabled: state.manageTimeEnabled,
      sceneAllowsRealTime: state.sceneAllowsRealTime,
      isGM: game.user?.isGM ?? false,
      isEditingTime: state.isEditingTime,
      editValue: state.editValue
    });
  }

  async close(options = {}) {
    if (!options.force) {
      const isRendered = this.rendered ?? this.isRendered ?? false;
      if (!isRendered) {
        debugLog("TimeTriggerWindow close request rerendering", {
          sceneId: this.scene?.id ?? null
        });
        this.render({ force: true });
      }
      return this;
    }

    debugLog("Closing time trigger window", { sceneId: this.scene?.id ?? null, force: true });
    const result = await super.close(options);
    this.#disposeTimeFormatSubscription();
    this.#disposeManageTimeSubscription();
    return result;
  }

  async _advanceTime(minutes) {
    return this.controller.advanceTime(minutes);
  }

  _onRender(context, options) {
    super._onRender(context, options);
    const element = this.element;
    if (!element) return;
    const { deltaButtonCount } = bindTimeTriggerWindowInteractions({
      element,
      showControls: this.showControls,
      onDeltaClick: this.#onDeltaClick,
      onTimeDoubleClick: this.#onTimeDoubleClick,
      onTimeInputKeydown: this.#onTimeInputKeydown,
      onTimeInputBlur: this.#onTimeInputBlur,
      onRealTimeToggleClick: this.#onRealTimeToggleClick
    });
    if (this.showControls) {
      debugLog("Binding time trigger interactions", {
        sceneId: this.scene?.id ?? null,
        buttonCount: deltaButtonCount
      });
    }
    this.controller.releaseBlurSuppression();
  }

  #onDeltaClick = (event) => {
    event.preventDefault();
    const delta = Number(event.currentTarget?.dataset?.delta);
    if (!Number.isFinite(delta)) return;
    debugLog("Time delta button clicked", { delta });
    this._advanceTime(delta);
  };

  #onTimeDoubleClick = (event) => {
    event.preventDefault();
    this.controller.enterTimeEditMode();
  };

  #enterTimeEditMode() {
    return this.controller.enterTimeEditMode();
  }

  #cancelTimeEdit() {
    this.controller.cancelTimeEdit();
  }

  async #commitTimeInput(rawValue) {
    return this.controller.commitTimeInput(rawValue);
  }

  #onTimeInputKeydown = (event) => {
    const state = this.controller.getSnapshot();
    if (!state.isEditingTime) return;
    if (state.commitTimeInProgress) return;
    if (event.key === "Enter") {
      event.preventDefault();
      const input = event.currentTarget;
      const value = typeof input?.value === "string" ? input.value : "";
      void this.#commitTimeInput(value);
    } else if (event.key === "Escape") {
      event.preventDefault();
      this.#cancelTimeEdit();
    }
  };

  #onTimeInputBlur = (event) => {
    const state = this.controller.getSnapshot();
    if (!state.isEditingTime) return;
    if (state.commitTimeInProgress) return;
    if (state.suppressBlurCommit) return;
    const input = event.currentTarget;
    const value = typeof input?.value === "string" ? input.value : "";
    void this.#commitTimeInput(value);
  };

  #handleManageTimeChange = (value) => {
    this.controller.handleManageTimeChange(value);
  };

  #onRealTimeToggleClick = async (event) => {
    event.preventDefault();
    await this.controller.toggleRealTime();
  };

  #handleTimeFormatChange = () => {
    this.controller.handleTimeFormatChange();
  };

  #disposeTimeFormatSubscription() {
    if (typeof this.#timeFormatCleanup === "function") {
      try {
        this.#timeFormatCleanup();
      } catch (error) {
        logger.error("Failed to dispose time format subscription.", error);
      }
    }
    this.#timeFormatCleanup = null;
  }

  #disposeManageTimeSubscription() {
    if (typeof this.#manageTimeCleanup === "function") {
      try {
        this.#manageTimeCleanup();
      } catch (error) {
        logger.error("Failed to dispose manage time subscription.", error);
      }
    }
    this.#manageTimeCleanup = null;
  }
}
