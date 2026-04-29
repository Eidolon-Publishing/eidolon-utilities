import { asHTMLElement } from "./foundry-compat.js";
import { createLogger } from "../observability/logger.js";

const logger = createLogger("common.manager-dialog");

export function ensureManagerHeaderButton({
  app,
  homeContainer,
  registry,
  fieldset,
  action,
  tooltip,
  iconClass,
  title,
  closeLabel,
  fallbackWarning,
  hostClass = "eidolon-light-criteria-manager-host",
  onBeforeAttach = null
}) {
  const appRoot = resolveApplicationRoot(app, homeContainer);
  if (!(appRoot instanceof HTMLElement)) return;

  const header = appRoot.querySelector(".window-header");
  if (!(header instanceof HTMLElement)) return;

  let button = header.querySelector(`[data-eidolon-action="${action}"]`);
  if (!(button instanceof HTMLElement)) {
    button = createHeaderActionControl(header, { action, tooltip, iconClass });
    const insertBefore = findHeaderInsertAnchor(header);
    if (insertBefore) {
      insertBefore.before(button);
    } else {
      header.append(button);
    }
  }

  button.onclick = (event) => {
    event.preventDefault();
    event.stopPropagation();
    openManagerDialog({
      app,
      registry,
      fieldset,
      title,
      closeLabel,
      fallbackWarning,
      hostClass,
      onBeforeAttach
    });
  };
}

export function openManagerDialog({
  app,
  registry,
  fieldset,
  title,
  closeLabel,
  fallbackWarning,
  hostClass = "eidolon-light-criteria-manager-host",
  onBeforeAttach = null
}) {
  const existing = registry?.get?.(app);
  if (existing?.rendered) {
    existing.bringToTop?.();
    return;
  }

  const onRender = (...args) => {
    const root = findDialogRoot(args);
    const host = root?.querySelector?.(`.${hostClass}`);
    if (!(host instanceof HTMLElement)) return;
    if (typeof onBeforeAttach === "function") {
      onBeforeAttach(fieldset);
    }
    fieldset.hidden = false;
    host.appendChild(fieldset);
  };

  const onClose = () => {
    fieldset.remove();
    fieldset.hidden = true;
    registry?.delete?.(app);
    requestAnimationFrame(() => {
      app.setPosition?.({ height: "auto" });
    });
  };

  const content = `<div class="${hostClass}"></div>`;
  const DialogV2 = globalThis.foundry?.applications?.api?.DialogV2;
  if (typeof DialogV2?.wait === "function") {
    try {
      let didClose = false;
      const closeOnce = () => {
        if (didClose) return;
        didClose = true;
        onClose();
      };

      registry?.set?.(app, {
        rendered: true,
        bringToTop: () => {}
      });

      void DialogV2.wait({
        window: { title },
        content,
        buttons: [{ action: "close", label: closeLabel, default: true }],
        render: (...args) => onRender(...args),
        close: closeOnce,
        rejectClose: false
      }).catch((error) => {
        logger.warn(fallbackWarning, { error });
        closeOnce();
      });
      return;
    } catch (error) {
      logger.warn(fallbackWarning, { error });
      onClose();
    }
  }

  const DialogClass = globalThis.Dialog;
  if (typeof DialogClass !== "function") return;

  const dialog = new DialogClass(
    {
      title,
      content,
      buttons: {
        close: {
          label: closeLabel
        }
      },
      render: (...args) => onRender(...args),
      close: onClose
    },
    {
      width: 640,
      resizable: true
    }
  );

  registry?.set?.(app, dialog);
  dialog.render(true);
}

function createHeaderActionControl(header, { action, tooltip, iconClass }) {
  const usesLegacyControls = Boolean(header.querySelector(".header-button.control"));

  if (usesLegacyControls) {
    const control = document.createElement("a");
    control.classList.add("header-button", "control");
    control.dataset.eidolonAction = action;
    control.dataset.tooltip = tooltip;
    control.dataset.tooltipDirection = "UP";
    control.setAttribute("aria-label", tooltip);
    control.setAttribute("role", "button");
    control.href = "#";
    control.innerHTML = `<i class="${iconClass}"></i>`;
    return control;
  }

  const control = document.createElement("button");
  control.type = "button";
  control.classList.add("header-control");
  control.dataset.eidolonAction = action;
  control.dataset.tooltip = tooltip;
  control.setAttribute("aria-label", tooltip);
  control.innerHTML = `<i class="${iconClass}" inert=""></i>`;
  return control;
}

function findHeaderInsertAnchor(header) {
  return header.querySelector(".header-button.control.send-to-taskbar")
    ?? header.querySelector(".header-button.control.close")
    ?? header.querySelector('[data-action="toggleControls"]')
    ?? header.querySelector("button.close")
    ?? header.querySelector('[data-action="close"]');
}

function findDialogRoot(args) {
  for (const arg of args) {
    const direct = asHTMLElement(arg);
    if (direct) return direct;
    const nested = asHTMLElement(arg?.element);
    if (nested) return nested;
  }
  return null;
}

function resolveApplicationRoot(app, fallbackRoot) {
  const appElement = asHTMLElement(app?.element);
  if (appElement) return appElement;
  return fallbackRoot?.closest?.(".application") ?? null;
}
