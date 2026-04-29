import { ApplicationV2, HandlebarsApplicationMixin } from "../../time-triggers/core/applications.js";
import {
  getSceneCriteria,
  notifyPersistError,
  setSceneCriteria
} from "../core/storage.js";
import { MODULE_ID } from "../core/constants.js";
import { localize } from "../../time-triggers/core/utils.js";
import {
  buildCategoryEditorContext,
  createCategoryEditorState,
  isCustomCriterionKey,
  readCategoryEditorStateFromForm,
  slugifyCriterionKey
} from "../model/category-editor-state.js";
import {
  appendCriterionValueRow,
  bindCategoryEditorForm,
  ensureCriterionValueEmptyState,
  syncAutoKeyButton,
  syncDefaultOptions
} from "./category-editor-form-view.js";

export default class CategoryEditorApplication extends HandlebarsApplicationMixin(ApplicationV2) {
  #state = null;
  #keyIsCustom = false;

  constructor(options = {}) {
    const { scene, criterion, isNew, onSave, ...rest } = options ?? {};
    super(rest);
    this.scene = scene ?? null;
    this.criterion = criterion ?? null;
    this.onSave = typeof onSave === "function" ? onSave : null;
    this.isNew = Boolean(isNew);
    this.#state = this.#initializeState();
    this.#keyIsCustom = isCustomCriterionKey(this.#state);
  }

  static DEFAULT_OPTIONS = foundry.utils.mergeObject(
    super.DEFAULT_OPTIONS,
    {
      id: `${MODULE_ID}-criterion-editor`,
      classes: Array.from(
        new Set([...(super.DEFAULT_OPTIONS?.classes ?? []), "standard-form", "themed"])
      ),
      window: {
        title: localize("EIDOLON.SceneCriteria.EditCategory", "Edit Criterion"),
        resizable: false
      },
      position: {
        width: 460,
        height: "auto"
      }
    },
    { inplace: false }
  );

  static PARTS = {
    content: {
      template: `modules/${MODULE_ID}/templates/scene-criteria-editor.html`
    }
  };

  #initializeState() {
    return createCategoryEditorState(this.criterion);
  }

  async _prepareContext() {
    return buildCategoryEditorContext({
      state: this.#state,
      isNew: this.isNew,
      keyIsCustom: this.#keyIsCustom
    });
  }

  _onRender(context, options) {
    super._onRender(context, options);
    const form = this.element?.querySelector("form");
    if (!form) return;

    bindCategoryEditorForm(form, {
      keyIsCustom: this.#keyIsCustom,
      onSubmit: this.#onSubmit,
      onAddValue: this.#onAddValue,
      onLabelInput: this.#onLabelInput,
      onKeyInput: this.#onKeyInput,
      onResetAutoKey: this.#onResetAutoKey,
      onRemoveValue: this.#onRemoveValue,
      onValuesChanged: this.#onValuesChanged,
      onCancel: this.#onCancel
    });
  }

  #onSubmit = async (event) => {
    event.preventDefault();

    const form = event.currentTarget;
    if (!(form instanceof HTMLFormElement)) return;

    const nextState = readCategoryEditorStateFromForm(form, this.#state);
    if (!nextState) return;
    this.#state = nextState;
    await this.#persist();
    this.close();
  };

  #onLabelInput = (event) => {
    if (this.#keyIsCustom) return;
    const input = event.currentTarget;
    const form = input?.form ?? this.element?.querySelector("form");
    if (!(form instanceof HTMLFormElement)) return;

    const keyInput = form.querySelector('input[name="criterionKey"]');
    if (!(keyInput instanceof HTMLInputElement)) return;
    keyInput.value = slugifyCriterionKey(input.value);
  };

  #onKeyInput = (event) => {
    const keyInput = event.currentTarget;
    const form = keyInput?.form ?? this.element?.querySelector("form");
    if (!(form instanceof HTMLFormElement) || !(keyInput instanceof HTMLInputElement)) return;

    const labelInput = form.querySelector('input[name="criterionLabel"]');
    const expected = slugifyCriterionKey(labelInput instanceof HTMLInputElement ? labelInput.value : "");
    const entered = slugifyCriterionKey(keyInput.value);

    this.#keyIsCustom = entered !== expected;
    keyInput.value = entered;
    syncAutoKeyButton(form, this.#keyIsCustom);
  };

  #onResetAutoKey = (event) => {
    event.preventDefault();
    const form = event.currentTarget?.form ?? this.element?.querySelector("form");
    if (!(form instanceof HTMLFormElement)) return;

    const labelInput = form.querySelector('input[name="criterionLabel"]');
    const keyInput = form.querySelector('input[name="criterionKey"]');
    if (!(keyInput instanceof HTMLInputElement)) return;

    keyInput.value = slugifyCriterionKey(labelInput instanceof HTMLInputElement ? labelInput.value : "");
    this.#keyIsCustom = false;
    syncAutoKeyButton(form, this.#keyIsCustom);
  };

  #onAddValue = (event) => {
    event.preventDefault();
    const form = event.currentTarget?.form ?? this.element?.querySelector("form");
    if (!(form instanceof HTMLFormElement)) return;

    appendCriterionValueRow(form, {
      onRemoveValue: this.#onRemoveValue,
      onValuesChanged: this.#onValuesChanged
    });
  };

  #onRemoveValue = (event) => {
    event.preventDefault();
    event.currentTarget?.closest(".scene-criterion-editor__value")?.remove();

    const form = event.currentTarget?.form ?? this.element?.querySelector("form");
    if (!(form instanceof HTMLFormElement)) return;

    ensureCriterionValueEmptyState(form);
    syncDefaultOptions(form);
  };

  #onCancel = (event) => {
    event.preventDefault();
    this.close();
  };

  #onValuesChanged = (event) => {
    const form = event.currentTarget?.form ?? this.element?.querySelector("form");
    if (!(form instanceof HTMLFormElement)) return;
    syncDefaultOptions(form);
  };

  async #persist() {
    if (!this.scene) return;

    const criteria = getSceneCriteria(this.scene).sort((a, b) => a.order - b.order);
    const existingIndex = criteria.findIndex((entry) => entry.id === this.#state.id);

    if (existingIndex < 0) {
      this.#state.order = criteria.length;
      criteria.push(this.#state);
    } else {
      this.#state.order = criteria[existingIndex].order;
      criteria.splice(existingIndex, 1, this.#state);
    }

    try {
      await setSceneCriteria(this.scene, criteria);
      if (this.onSave) {
        await this.onSave(this.#state);
      }
    } catch (error) {
      notifyPersistError(error);
    }
  }
}
