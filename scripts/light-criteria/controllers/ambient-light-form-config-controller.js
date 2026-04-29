import { readFormData } from "../../common/ui/foundry-compat.js";
import { debugLog } from "../../time-triggers/core/debug.js";
import { sanitizeLightConfigPayload } from "../core/storage.js";

export function captureAmbientLightFormConfig(app, persistedDocument) {
  const document = persistedDocument ?? getAmbientLightDocument(app);
  if (!document) {
    throw new Error("Ambient light document unavailable.");
  }

  const base = sanitizeLightConfigPayload(document.toObject?.() ?? {});
  if (!base) {
    throw new Error("Unable to duplicate ambient light data.");
  }

  const form = app?.form instanceof HTMLFormElement ? app.form
    : app?.element instanceof HTMLFormElement ? app.element
    : null;
  const expanded = form ? readFormData(form) : {};

  const merged = foundry.utils.mergeObject(base, expanded, {
    inplace: false,
    performDeletions: true
  });

  if (form) {
    captureCustomPickerValues(form, merged);
    capturePlainControlValues(form, merged);
  }

  const sanitized = sanitizeLightConfigPayload(merged);
  debugLog("LightCriteria | Captured form config", {
    lightId: document?.id ?? null,
    hasColor: Boolean(sanitized?.config?.color),
    color: sanitized?.config?.color ?? null
  });
  return sanitized;
}

/**
 * Directly update document properties that have no corresponding form element
 * (e.g. `hidden` in Foundry V12 light sheets).
 */
export async function applyFormlessProperties(light, config) {
  if (!light?.update || !config || typeof config !== "object") return;
  const updates = {};
  if ("hidden" in config && light.hidden !== config.hidden) {
    updates.hidden = config.hidden;
  }
  if (Object.keys(updates).length > 0) {
    debugLog("LightCriteria | Applying formless properties directly", updates);
    await light.update(updates);
  }
}

function captureCustomPickerValues(form, merged) {
  form.querySelectorAll("color-picker[name]").forEach((picker) => {
    const path = picker.getAttribute("name");
    if (!path) return;
    const pickerValue = typeof picker.value === "string" ? picker.value : "";
    const colorInput = picker.ui?.input ?? picker.querySelector?.('input[type="color"]');
    const swatchValue = colorInput?.value ?? "";
    const value = pickerValue || swatchValue;
    if (typeof value !== "string" || !value) return;
    foundry.utils.setProperty(merged, path, value);
    debugLog("LightCriteria | Captured color-picker value", {
      path,
      pickerValue,
      swatchValue,
      chosenValue: value
    });
  });

  form.querySelectorAll("range-picker[name]").forEach((picker) => {
    const path = picker.getAttribute("name");
    if (!path) return;
    const elementValue =
      picker.value !== undefined && picker.value !== null ? String(picker.value) : "";
    const rangeInput = picker.querySelector?.('input[type="range"]');
    const numberInput = picker.querySelector?.('input[type="number"]');
    const rangeValue = rangeInput instanceof HTMLInputElement ? rangeInput.value : "";
    const numberValue = numberInput instanceof HTMLInputElement ? numberInput.value : "";
    const chosenRaw = elementValue || numberValue || rangeValue;
    if (typeof chosenRaw !== "string" || !chosenRaw.length) return;
    const numeric = Number(chosenRaw);
    const chosenValue = Number.isFinite(numeric) ? numeric : chosenRaw;
    foundry.utils.setProperty(merged, path, chosenValue);
    debugLog("LightCriteria | Captured range-picker value", {
      path,
      elementValue,
      numberValue,
      rangeValue,
      chosenValue
    });
  });
}

function capturePlainControlValues(form, merged) {
  form.querySelectorAll("input[name], select[name], textarea[name]").forEach((el) => {
    const parent = el.parentElement;
    if (parent?.tagName === "COLOR-PICKER" || parent?.tagName === "RANGE-PICKER") return;
    const path = el.getAttribute("name");
    if (!path) return;
    if (el instanceof HTMLInputElement) {
      if (el.type === "checkbox") {
        foundry.utils.setProperty(merged, path, el.checked);
      } else if (el.type === "number" || el.type === "range") {
        const numeric = Number(el.value);
        if (Number.isFinite(numeric)) {
          foundry.utils.setProperty(merged, path, numeric);
        }
      } else {
        foundry.utils.setProperty(merged, path, el.value);
      }
    } else if (el instanceof HTMLSelectElement || el instanceof HTMLTextAreaElement) {
      foundry.utils.setProperty(merged, path, el.value);
    }
  });
}

function getAmbientLightDocument(app) {
  const document = app?.object ?? app?.document ?? null;
  if (!document?.isEmbedded) return null;
  if (document.documentName !== "AmbientLight") return null;
  return document;
}
