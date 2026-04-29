import { ApplicationV2, HandlebarsApplicationMixin } from "../core/applications.js";
import { MODULE_ID } from "../core/constants.js";
import { applyActionFormData, buildActionFormSection, listActions } from "../core/actions.js";
import { debugGroup, debugGroupEnd, debugLog } from "../core/debug.js";
import { localize } from "../core/utils.js";
import { buildTriggerFormContext } from "../core/trigger-form-context.js";
import { persistTriggerFormData } from "../controllers/trigger-form-persistence-controller.js";
import { onTimeFormatSettingChange } from "../core/settings.js";
import {
  captureTriggerFormState,
  restoreTriggerFormState,
  setupTriggerTimeInput
} from "./trigger-form-state-controller.js";
import { bindTriggerActionControls } from "./trigger-form-action-controller.js";
import { createLogger } from "../../common/observability/logger.js";

const logger = createLogger("time-triggers.trigger-form");

export default class TriggerFormApplication extends HandlebarsApplicationMixin(ApplicationV2) {
  #timeInputCleanup = null;
  #syncTimeInputValue = null;
  #timeFormatCleanup = null;
  #pendingFormState = null;

  constructor(options = {}) {
    const { scene, trigger, triggerIndex, onSave, ...appOptions } = options ?? {};
    super(appOptions);
    this.scene = scene ?? null;
    this.trigger = trigger ?? null;
    this.triggerIndex = Number.isInteger(triggerIndex) ? Number(triggerIndex) : null;
    this.onSave = typeof onSave === "function" ? onSave : null;
    this.#timeFormatCleanup = onTimeFormatSettingChange(this.#handleTimeFormatChange);
  }

  static DEFAULT_OPTIONS = foundry.utils.mergeObject(
    super.DEFAULT_OPTIONS,
    {
      id: `${MODULE_ID}-trigger-form`,
      classes: Array.from(
        new Set([...(super.DEFAULT_OPTIONS?.classes ?? []), "standard-form", "themed"])
      ),
      window: {
        title: localize("EIDOLON.TimeTrigger.TriggerFormTitle", "Configure Time Trigger"),
        resizable: false
      },
      position: {
        width: 400,
        height: "auto"
      }
    },
    { inplace: false }
  );

  static PARTS = {
    content: {
      template: `modules/${MODULE_ID}/templates/time-trigger-form.html`
    }
  };

  async _prepareContext() {
    debugGroup("TriggerFormApplication#_prepareContext", {
      sceneId: this.scene?.id ?? null,
      triggerId: this.trigger?.id ?? null,
      triggerIndex: this.triggerIndex
    });
    try {
      return buildTriggerFormContext({
        trigger: this.trigger,
        actions: listActions(),
        buildActionSection: buildActionFormSection
      });
    } finally {
      debugGroupEnd();
    }
  }

  _onRender(context, options) {
    super._onRender(context, options);
    const element = this.element;
    if (!element) return;

    debugLog("Trigger form rendered", {
      sceneId: this.scene?.id ?? null,
      triggerId: this.trigger?.id ?? null
    });

    const themeClass = Array.from(document?.body?.classList ?? []).find((cls) =>
      cls.startsWith("theme-")
    );
    if (themeClass) {
      element.classList.add(themeClass);
    }

    const form = element.querySelector("form");
    if (!form) return;

    this.#setupTimeInput(form);
    this.#restorePendingFormState(form);

    form.addEventListener("submit", this.#onSubmit);
    bindTriggerActionControls({
      form,
      sceneId: this.scene?.id ?? null,
      triggerId: this.trigger?.id ?? null,
      debug: debugLog
    });
  }

  #handleTimeFormatChange = () => {
    const isRendered = this.rendered ?? this.isRendered ?? false;
    if (!isRendered) return;
    this.#pendingFormState = captureTriggerFormState(this.element);
    this.render({ force: true });
  };

  #restorePendingFormState(form) {
    if (!this.#pendingFormState) return;
    if (!(form instanceof HTMLFormElement)) {
      this.#pendingFormState = null;
      return;
    }

    const pendingState = this.#pendingFormState;
    this.#pendingFormState = null;
    restoreTriggerFormState(form, pendingState, {
      syncTimeInputValue: this.#syncTimeInputValue
    });
  }

  #setupTimeInput(form) {
    this.#timeInputCleanup?.();
    this.#timeInputCleanup = null;
    this.#syncTimeInputValue = null;

    const controller = setupTriggerTimeInput(form, {
      debug: debugLog,
      sceneId: this.scene?.id ?? null,
      triggerId: this.trigger?.id ?? null
    });
    this.#timeInputCleanup = controller.cleanup;
    this.#syncTimeInputValue = controller.sync;
  }

  #onSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!(form instanceof HTMLFormElement)) return;

    debugLog("Trigger form submitted", {
      sceneId: this.scene?.id ?? null,
      triggerId: this.trigger?.id ?? null
    });
    await this.#handleSubmit(form);
  };

  async #handleSubmit(form) {
    if (typeof this.#syncTimeInputValue === "function") {
      this.#syncTimeInputValue();
    }

    if (typeof form.checkValidity === "function" && !form.checkValidity()) {
      if (typeof form.reportValidity === "function") {
        form.reportValidity();
      }
      debugLog("Trigger form submission blocked by validity check", {
        sceneId: this.scene?.id ?? null,
        triggerId: this.trigger?.id ?? null
      });
      return;
    }

    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());
    delete data.timeHour;
    delete data.timeMinute;
    delete data.timePeriod;
    data.allowReplayOnRewind =
      form.querySelector('input[name="allowReplayOnRewind"]')?.checked ?? false;

    debugLog("Processing trigger form submission", {
      sceneId: this.scene?.id ?? null,
      triggerId: this.trigger?.id ?? null,
      allowReplayOnRewind: data.allowReplayOnRewind
    });
    await this.#persistTrigger(data);
    await this.close();
  }

  async #persistTrigger(formData) {
    await persistTriggerFormData({
      scene: this.scene,
      existingTrigger: this.trigger,
      triggerIndex: this.triggerIndex,
      formData,
      onSave: this.onSave,
      applyActionData: applyActionFormData
    });
  }

  async close(options = {}) {
    this.#timeInputCleanup?.();
    this.#timeInputCleanup = null;
    this.#syncTimeInputValue = null;
    this.#pendingFormState = null;
    if (typeof this.#timeFormatCleanup === "function") {
      try {
        this.#timeFormatCleanup();
      } catch (error) {
        logger.error("Failed to dispose trigger form time format subscription.", error);
      }
    }
    this.#timeFormatCleanup = null;
    return super.close(options);
  }
}
