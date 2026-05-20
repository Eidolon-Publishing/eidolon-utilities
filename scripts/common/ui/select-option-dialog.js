import { escapeHTML } from "./foundry-compat.js";

const CANCEL = "__eidolon_dialog_cancel__";

export async function chooseSelectOptionDialog({
  title,
  prompt,
  fieldLabel,
  options,
  checkboxes = [],
  chooseLabel,
  cancelLabel,
  chooseIconClass = "fa-solid fa-check",
  cancelIconClass = "fa-solid fa-xmark",
  returnDetails = false,
  dialogV2 = globalThis.foundry?.applications?.api?.DialogV2,
  legacyDialog = globalThis.Dialog
} = {}) {
  const choices = normalizeOptions(options);
  if (choices.length === 0) return null;

  const normalizedCheckboxes = normalizeCheckboxes(checkboxes);
  const content = buildSelectContent({ prompt, fieldLabel, choices, checkboxes: normalizedCheckboxes });

  if (typeof dialogV2?.wait === "function") {
    return chooseWithDialogV2({
      DialogV2: dialogV2,
      title,
      content,
      choices,
      checkboxes: normalizedCheckboxes,
      chooseLabel,
      cancelLabel,
      chooseIconClass,
      cancelIconClass,
      returnDetails
    });
  }

  if (typeof legacyDialog === "function") {
    return chooseWithLegacyDialog({
      DialogClass: legacyDialog,
      title,
      content,
      choices,
      checkboxes: normalizedCheckboxes,
      chooseLabel,
      cancelLabel,
      chooseIconClass,
      cancelIconClass,
      returnDetails
    });
  }

  return null;
}

async function chooseWithDialogV2({
  DialogV2,
  title,
  content,
  choices,
  checkboxes,
  chooseLabel,
  cancelLabel,
  chooseIconClass,
  cancelIconClass,
  returnDetails
}) {
  const result = await DialogV2.wait({
    window: { title },
    content,
    buttons: [
      {
        action: "choose",
        label: chooseLabel,
        icon: chooseIconClass,
        default: true,
        callback: (event, button, dialog) => readDialogResult(resolveDialogRoot({ event, button, dialog }), checkboxes)
      },
      {
        action: "cancel",
        label: cancelLabel,
        icon: cancelIconClass,
        callback: () => CANCEL
      }
    ],
    rejectClose: false
  });

  return resolveChoice(choices, result, returnDetails);
}

function chooseWithLegacyDialog({
  DialogClass,
  title,
  content,
  choices,
  checkboxes,
  chooseLabel,
  cancelLabel,
  chooseIconClass,
  cancelIconClass,
  returnDetails
}) {
  return new Promise((resolve) => {
    let settled = false;
    const complete = (result) => {
      if (settled) return;
      settled = true;
      resolve(resolveChoice(choices, result, returnDetails));
    };

    new DialogClass({
      title,
      content,
      buttons: {
        choose: {
          icon: `<i class="${escapeHTML(chooseIconClass)}"></i>`,
          label: chooseLabel,
          callback: (html) => complete(readDialogResult(html, checkboxes))
        },
        cancel: {
          icon: `<i class="${escapeHTML(cancelIconClass)}"></i>`,
          label: cancelLabel,
          callback: () => complete(CANCEL)
        }
      },
      default: "choose",
      close: () => complete(CANCEL)
    }).render(true);
  });
}

function buildSelectContent({ prompt, fieldLabel, choices, checkboxes }) {
  const options = choices
    .map((choice, index) => `<option value="${index}">${escapeHTML(choice.label)}</option>`)
    .join("");
  const checkboxContent = checkboxes
    .map((checkbox) => `<label class="checkbox"><input type="checkbox" name="${escapeHTML(checkbox.name)}" ${checkbox.checked ? "checked" : ""}> ${escapeHTML(checkbox.label)}</label>`)
    .join("");
  const checkboxGroup = checkboxContent ? `<div class="form-group">${checkboxContent}</div>` : "";

  return `<form><p>${escapeHTML(prompt)}</p><div class="form-group"><label>${escapeHTML(fieldLabel)}</label><select name="choiceIndex">${options}</select></div>${checkboxGroup}</form>`;
}

function normalizeOptions(options) {
  if (!Array.isArray(options)) return [];
  return options.map((option) => ({
    label: String(option?.label ?? ""),
    value: option?.value
  }));
}

function normalizeCheckboxes(checkboxes) {
  if (!Array.isArray(checkboxes)) return [];
  return checkboxes
    .filter((checkbox) => typeof checkbox?.name === "string" && checkbox.name)
    .map((checkbox) => ({
      name: checkbox.name,
      label: String(checkbox.label ?? checkbox.name),
      checked: checkbox.checked !== false
    }));
}

function readDialogResult(html, checkboxes) {
  const root = isDomElement(html) ? html : html?.[0] ?? html;
  const rawIndex = root?.querySelector?.('[name="choiceIndex"]')?.value;
  const index = Number(rawIndex);
  if (!Number.isInteger(index)) return CANCEL;
  const options = Object.fromEntries(
    checkboxes.map((checkbox) => [
      checkbox.name,
      Boolean(root?.querySelector?.(`[name="${checkbox.name}"]`)?.checked)
    ])
  );
  return { index, options };
}

function isDomElement(value) {
  return value?.nodeType === 1;
}

function resolveDialogRoot({ event, button, dialog } = {}) {
  return dialog?.element
    ?? button?.form
    ?? event?.currentTarget?.form
    ?? event?.target?.form
    ?? null;
}

function resolveChoice(choices, result, returnDetails) {
  if (!result || result === CANCEL || !Number.isInteger(result.index)) return null;
  const value = choices[result.index]?.value ?? null;
  if (!returnDetails) return value;
  return { value, options: result.options ?? {} };
}
