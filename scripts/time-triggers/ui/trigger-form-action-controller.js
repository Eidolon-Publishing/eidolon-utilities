export function bindTriggerActionControls({
  form,
  sceneId = null,
  triggerId = null,
  debug = () => {},
  FilePickerClass = globalThis.FilePicker
} = {}) {
  if (!(form instanceof HTMLFormElement)) return;

  const actionSelect = form.querySelector("[data-action-select]");
  if (actionSelect) {
    actionSelect.addEventListener("change", (event) => {
      const select = event.currentTarget;
      const parentForm = select?.closest("form");
      if (!parentForm) return;
      debug("Trigger action selection changed", {
        sceneId,
        triggerId,
        actionId: select?.value ?? null
      });
      updateTriggerActionSections(select.value, parentForm);
    });
    updateTriggerActionSections(actionSelect.value, form);
  }

  form.querySelectorAll("[data-action-file-picker]").forEach((button) => {
    button.addEventListener("click", (event) => {
      onTriggerFilePickerClick(event, {
        sceneId,
        triggerId,
        debug,
        FilePickerClass
      });
    });
  });
}

export function updateTriggerActionSections(actionId, form) {
  if (!form) return;
  form.querySelectorAll("[data-action-config]").forEach((section) => {
    const shouldShow = section.dataset.actionConfig === actionId;
    section.style.display = shouldShow ? "" : "none";
  });
}

function onTriggerFilePickerClick(event, {
  sceneId = null,
  triggerId = null,
  debug = () => {},
  FilePickerClass = globalThis.FilePicker
} = {}) {
  event.preventDefault();
  const button = event.currentTarget;
  const form = button?.closest("form");
  if (!form) return;

  const targetName = button.dataset?.target;
  if (!targetName) return;

  const cssEscape =
    typeof globalThis.CSS?.escape === "function" ? globalThis.CSS.escape : (value) => value;
  const input = form.querySelector(`[name="${cssEscape(targetName)}"]`);
  if (!input) return;

  debug("Opening file picker for trigger", {
    sceneId,
    triggerId,
    target: targetName
  });
  const picker = new FilePickerClass({
    type: button.dataset?.type || "audio",
    current: input.value,
    callback: (path) => {
      input.value = path;
      input.dispatchEvent(new Event("change"));
      debug("Trigger form file selected", {
        sceneId,
        triggerId,
        target: targetName,
        path
      });
    }
  });

  picker.render({ force: true });
}
