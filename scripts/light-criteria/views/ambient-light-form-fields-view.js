import { debugLog } from "../../time-triggers/core/debug.js";
import { createLogger } from "../../common/observability/logger.js";

const logger = createLogger("light-criteria.form-fields");

export function applyConfigToForm(app, form, config) {
  if (!config || typeof config !== "object") return;
  const flattened = foundry.utils.flattenObject(config, { safe: true });
  for (const [path, value] of Object.entries(flattened)) {
    const elements = form.querySelectorAll(`[name="${path}"]`);
    if (!elements.length) continue;
    debugLog("LightCriteria | Applying field", {
      path,
      value,
      elementCount: elements.length
    });

    for (const element of elements) {
      if (element instanceof HTMLElement && element.tagName === "COLOR-PICKER") {
        applyValueToColorPicker(element, value);
      } else if (element instanceof HTMLElement && element.tagName === "RANGE-PICKER") {
        applyValueToRangePicker(element, value);
      } else if (element instanceof HTMLInputElement) {
        applyValueToInput(element, value);
      } else if (element instanceof HTMLSelectElement) {
        applyValueToSelect(element, value);
      } else if (element instanceof HTMLTextAreaElement) {
        applyValueToTextarea(element, value);
      }
    }
  }

  // Ensure AppV2 canvas preview updates after all fields are set.
  requestAnimationFrame(() => app._previewChanges?.());
}

export function logAppliedColorState(form, context = {}) {
  if (!(form instanceof HTMLFormElement)) return;
  const colorPicker = form.querySelector('color-picker[name="config.color"]');
  const pickerValue = colorPicker?.value ?? null;
  const textInput = colorPicker?.ui?.text ?? colorPicker?.querySelector?.('input[type="text"]');
  const swatchInput = colorPicker?.ui?.input ?? colorPicker?.querySelector?.('input[type="color"]');
  debugLog("LightCriteria | Color state after apply", {
    ...context,
    pickerValue,
    textValue: textInput?.value ?? null,
    swatchValue: swatchInput?.value ?? null
  });
}

function applyValueToInput(input, value) {
  const type = input.type;
  if (type === "checkbox") {
    const nextChecked = Boolean(value);
    if (input.checked !== nextChecked) {
      input.checked = nextChecked;
      triggerInputChange(input);
    }
    return;
  }

  if (type === "radio") {
    const stringValue = value === undefined || value === null ? "" : String(value);
    const nextChecked = input.value === stringValue;
    if (input.checked !== nextChecked) {
      input.checked = nextChecked;
      if (nextChecked) {
        triggerInputChange(input);
      }
    }
    return;
  }

  const stringValue = value === undefined || value === null ? "" : String(value);
  let didChange = false;
  if (input.value !== stringValue) {
    input.value = stringValue;
    didChange = true;
  }

  if (didChange) {
    triggerInputChange(input);
  }
}

function applyValueToColorPicker(pickerEl, value) {
  const stringValue = value === undefined || value === null ? "" : String(value);
  let didChange = false;

  if (pickerEl.value !== stringValue) {
    pickerEl.value = stringValue;
    pickerEl.setAttribute("value", stringValue);
    if (pickerEl.ui?.setValue) {
      pickerEl.ui.setValue(stringValue);
    }
    didChange = true;
  }

  const colorInput = pickerEl.ui?.input ?? pickerEl.querySelector?.('input[type="color"]');
  if (colorInput instanceof HTMLInputElement && colorInput.value !== stringValue) {
    colorInput.value = stringValue;
    triggerInputChange(colorInput);
  }

  const textInput = pickerEl.ui?.text ?? pickerEl.querySelector?.('input[type="text"]');
  if (textInput instanceof HTMLInputElement && textInput.value !== stringValue) {
    textInput.value = stringValue;
    triggerInputChange(textInput);
  }

  if (pickerEl.ui?.commit) {
    pickerEl.ui.commit();
  } else {
    pickerEl.dispatchEvent(new Event("input", { bubbles: true, cancelable: true }));
    pickerEl.dispatchEvent(new Event("change", { bubbles: true, cancelable: true }));
  }

  debugLog("LightCriteria | Color picker applied", {
    value: stringValue,
    pickerValue: pickerEl.value ?? null,
    swatchValue: colorInput?.value ?? null,
    textValue: textInput?.value ?? null
  });

  if (didChange) {
    triggerInputChange(pickerEl);
  }
}

function applyValueToRangePicker(rangePickerEl, value) {
  const stringValue = value === undefined || value === null ? "" : String(value);
  const numericValue = Number(stringValue);
  const resolvedValue = Number.isFinite(numericValue) ? numericValue : stringValue;
  let didChange = false;

  if (rangePickerEl.value !== undefined && rangePickerEl.value !== resolvedValue) {
    rangePickerEl.value = resolvedValue;
    didChange = true;
  }

  if (rangePickerEl.getAttribute("value") !== stringValue) {
    rangePickerEl.setAttribute("value", stringValue);
    didChange = true;
  }

  const rangeInput = rangePickerEl.querySelector?.('input[type="range"]');
  if (rangeInput instanceof HTMLInputElement && rangeInput.value !== stringValue) {
    rangeInput.value = stringValue;
    triggerInputChange(rangeInput);
  }

  const numberInput = rangePickerEl.querySelector?.('input[type="number"]');
  if (numberInput instanceof HTMLInputElement && numberInput.value !== stringValue) {
    numberInput.value = stringValue;
    triggerInputChange(numberInput);
  }

  if (typeof rangePickerEl.commit === "function") {
    try {
      rangePickerEl.commit();
    } catch (error) {
      logger.error("Range picker commit failed.", error);
    }
  }

  debugLog("LightCriteria | Range picker applied", {
    value: stringValue,
    resolvedValue,
    rangeValue: rangeInput?.value ?? null,
    numberValue: numberInput?.value ?? null
  });

  if (didChange) {
    triggerInputChange(rangePickerEl);
  }
}

function applyValueToSelect(select, value) {
  const stringValue = value === undefined || value === null ? "" : String(value);
  if (select.value !== stringValue) {
    select.value = stringValue;
    triggerInputChange(select);
  }
}

function applyValueToTextarea(textarea, value) {
  const stringValue = value === undefined || value === null ? "" : String(value);
  if (textarea.value !== stringValue) {
    textarea.value = stringValue;
    triggerInputChange(textarea);
  }
}

function triggerInputChange(element) {
  element.dispatchEvent(new Event("input", { bubbles: true, cancelable: true }));
  element.dispatchEvent(new Event("change", { bubbles: true, cancelable: true }));
}
