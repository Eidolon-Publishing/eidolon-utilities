import {
  TIME_FORMAT_12_HOUR,
  TIME_FORMAT_24_HOUR
} from "../core/constants.js";
import { normalizeFormTimeInput } from "../core/time-format.js";
import { resolveRestoredTimeInputs } from "../core/trigger-form-time-state.js";

export function captureTriggerFormState(root) {
  const form = root?.querySelector?.("form");
  if (!(form instanceof HTMLFormElement)) return null;

  const fields = [];
  for (const control of Array.from(form.elements ?? [])) {
    const field = captureControlState(control);
    if (field) fields.push(field);
  }

  return {
    fields,
    time: captureTimeState(form)
  };
}

export function restoreTriggerFormState(form, pendingState, { syncTimeInputValue = null } = {}) {
  if (!pendingState) return;
  if (!(form instanceof HTMLFormElement)) return;

  const { fields = [], time = null } = pendingState ?? {};
  restoreFieldValues(form, fields);
  restoreTimeInputs(form, time, { syncTimeInputValue });
}

export function setupTriggerTimeInput(form, { debug = () => {}, sceneId = null, triggerId = null } = {}) {
  if (!(form instanceof HTMLFormElement)) return { cleanup: null, sync: null };

  const wrapper = form.querySelector("[data-time-format]");
  const format = wrapper?.dataset?.timeFormat ?? null;
  if (format !== TIME_FORMAT_12_HOUR && format !== TIME_FORMAT_24_HOUR) {
    return { cleanup: null, sync: null };
  }

  const hiddenInput = wrapper.querySelector("[data-time-hidden]");
  const hourInput = wrapper.querySelector("[data-time-hour]");
  const minuteInput = wrapper.querySelector("[data-time-minute]");
  const periodSelect =
    format === TIME_FORMAT_12_HOUR ? wrapper.querySelector("[data-time-period]") : null;

  if (!hiddenInput || !hourInput || !minuteInput || (format === TIME_FORMAT_12_HOUR && !periodSelect)) {
    debug("Trigger form time inputs missing elements", {
      format,
      hasHidden: Boolean(hiddenInput),
      hasHour: Boolean(hourInput),
      hasMinute: Boolean(minuteInput),
      hasPeriod: Boolean(periodSelect)
    });
    return { cleanup: null, sync: null };
  }

  const inputs = [hourInput, minuteInput, ...(periodSelect ? [periodSelect] : [])];
  const sync = () => {
    const { canonical, error } = normalizeFormTimeInput(
      {
        hour: hourInput.value,
        minute: minuteInput.value,
        period: periodSelect?.value ?? null,
        time: hiddenInput.value
      },
      format
    );
    hiddenInput.value = canonical ?? "";
    const message = error ?? "";
    hiddenInput.setCustomValidity(message);
    inputs.forEach((input) => {
      input.setCustomValidity(message);
    });
  };

  inputs.forEach((input) => {
    input.addEventListener("input", sync);
    input.addEventListener("change", sync);
  });

  sync();

  debug("Trigger form configured for time input", {
    format,
    sceneId,
    triggerId
  });

  return {
    cleanup: () => {
      inputs.forEach((input) => {
        input.removeEventListener("input", sync);
        input.removeEventListener("change", sync);
      });
    },
    sync
  };
}

function captureControlState(control) {
  if (
    !(
      control instanceof HTMLInputElement ||
      control instanceof HTMLSelectElement ||
      control instanceof HTMLTextAreaElement
    )
  ) {
    return null;
  }
  if (!control.name) return null;
  if (isTimeControl(control)) return null;

  if (control instanceof HTMLInputElement) {
    if (control.type === "checkbox" || control.type === "radio") {
      return {
        kind: control.type,
        name: control.name,
        value: control.value,
        checked: control.checked
      };
    }
    return {
      kind: "value",
      name: control.name,
      value: control.value
    };
  }

  if (control instanceof HTMLSelectElement) {
    if (control.multiple) {
      return {
        kind: "select-multiple",
        name: control.name,
        values: Array.from(control.selectedOptions ?? []).map((option) => option.value)
      };
    }
    return {
      kind: "value",
      name: control.name,
      value: control.value
    };
  }

  return {
    kind: "value",
    name: control.name,
    value: control.value
  };
}

function isTimeControl(control) {
  return (
    control.dataset?.timeHidden !== undefined ||
    control.dataset?.timeHour !== undefined ||
    control.dataset?.timeMinute !== undefined ||
    control.dataset?.timePeriod !== undefined
  );
}

function captureTimeState(form) {
  const wrapper = form.querySelector("[data-time-format]");
  if (!(wrapper instanceof HTMLElement)) return null;

  const hidden = wrapper.querySelector("[data-time-hidden]");
  const hour = wrapper.querySelector("[data-time-hour]");
  const minute = wrapper.querySelector("[data-time-minute]");
  const period = wrapper.querySelector("[data-time-period]");
  return {
    format: wrapper.dataset?.timeFormat ?? null,
    canonical: hidden instanceof HTMLInputElement ? hidden.value : "",
    hour: hour instanceof HTMLInputElement ? hour.value : "",
    minute: minute instanceof HTMLInputElement ? minute.value : "",
    period: period instanceof HTMLSelectElement ? period.value : ""
  };
}

function restoreFieldValues(form, fields) {
  if (!Array.isArray(fields) || fields.length === 0) return;
  const cssEscape = typeof CSS?.escape === "function" ? CSS.escape : (value) => value;

  for (const field of fields) {
    if (!field || typeof field.name !== "string") continue;
    const escapedName = cssEscape(field.name);

    if (field.kind === "checkbox" || field.kind === "radio") {
      const selector = `input[type="${field.kind}"][name="${escapedName}"]`;
      const inputs = form.querySelectorAll(selector);
      inputs.forEach((input) => {
        if (!(input instanceof HTMLInputElement)) return;
        if (inputs.length === 1 || input.value === field.value) {
          input.checked = Boolean(field.checked);
        }
      });
      continue;
    }

    if (field.kind === "select-multiple") {
      const select = form.querySelector(`select[name="${escapedName}"]`);
      if (!(select instanceof HTMLSelectElement)) continue;
      const values = new Set(Array.isArray(field.values) ? field.values : []);
      Array.from(select.options ?? []).forEach((option) => {
        option.selected = values.has(option.value);
      });
      continue;
    }

    const element = form.querySelector(`[name="${escapedName}"]`);
    if (
      element instanceof HTMLInputElement ||
      element instanceof HTMLSelectElement ||
      element instanceof HTMLTextAreaElement
    ) {
      element.value = field.value ?? "";
    }
  }
}

function restoreTimeInputs(form, timeState, { syncTimeInputValue = null } = {}) {
  const wrapper = form.querySelector("[data-time-format]");
  if (!(wrapper instanceof HTMLElement)) {
    if (typeof syncTimeInputValue === "function") syncTimeInputValue();
    return;
  }

  const format =
    wrapper.dataset?.timeFormat === TIME_FORMAT_24_HOUR ? TIME_FORMAT_24_HOUR : TIME_FORMAT_12_HOUR;

  const hourInput = wrapper.querySelector("[data-time-hour]");
  const minuteInput = wrapper.querySelector("[data-time-minute]");
  const periodSelect = wrapper.querySelector("[data-time-period]");
  const hiddenInput = wrapper.querySelector("[data-time-hidden]");
  const periodValues = Array.from(periodSelect?.options ?? []).map((option) => option.value);

  const resolved = resolveRestoredTimeInputs({
    timeState,
    format,
    periodValues
  });

  if (hourInput instanceof HTMLInputElement) hourInput.value = resolved.hour;
  if (minuteInput instanceof HTMLInputElement) minuteInput.value = resolved.minute;
  if (periodSelect instanceof HTMLSelectElement) periodSelect.value = resolved.period;
  if (hiddenInput instanceof HTMLInputElement) hiddenInput.value = resolved.canonical;

  if (typeof syncTimeInputValue === "function") syncTimeInputValue();
}
