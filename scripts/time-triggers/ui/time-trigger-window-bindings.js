export function bindTimeTriggerWindowInteractions({
  element,
  showControls,
  onDeltaClick,
  onTimeDoubleClick,
  onTimeInputKeydown,
  onTimeInputBlur,
  onRealTimeToggleClick
}) {
  if (!element || !showControls) return { deltaButtonCount: 0 };

  const deltaButtons = Array.from(element.querySelectorAll("[data-delta]"));
  for (const button of deltaButtons) {
    button.addEventListener("click", onDeltaClick);
  }

  const timeValue = element.querySelector('.time-trigger-window__time-value[data-editable="true"]');
  if (timeValue) {
    timeValue.addEventListener("dblclick", onTimeDoubleClick, { once: false });
  }

  const timeInput = element.querySelector(".time-trigger-window__time-input");
  if (timeInput) {
    timeInput.addEventListener("keydown", onTimeInputKeydown);
    timeInput.addEventListener("blur", onTimeInputBlur);
    focusTimeInput(timeInput);
  }

  const realTimeToggle = element.querySelector('[data-action="toggle-real-time"]');
  if (realTimeToggle) {
    realTimeToggle.addEventListener("click", onRealTimeToggleClick);
  }

  return { deltaButtonCount: deltaButtons.length };
}

function focusTimeInput(timeInput) {
  if (typeof timeInput.focus !== "function") return;
  timeInput.focus();
  if (typeof timeInput.select === "function") {
    timeInput.select();
  }
}
