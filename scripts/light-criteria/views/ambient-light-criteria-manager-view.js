import {
  ensureManagerHeaderButton as ensureCommonManagerHeaderButton,
  openManagerDialog as openCommonManagerDialog
} from "../../common/ui/manager-dialog.js";
import { localize } from "../../time-triggers/core/utils.js";

const FALLBACK_WARNING = "eidolon-utilities | DialogV2 manager failed, falling back to Dialog";

export function ensureAmbientLightCriteriaManagerHeaderButton({
  app,
  fieldset,
  homeContainer,
  registry
}) {
  ensureCommonManagerHeaderButton({
    app,
    homeContainer,
    registry,
    fieldset,
    action: "open-light-criteria-manager",
    tooltip: localize("EIDOLON.LightCriteria.OpenManager", "Open Scene Criteria Lighting"),
    iconClass: "fa-solid fa-sliders",
    title: localize("EIDOLON.LightCriteria.ManagerTitle", "Scene Criteria Lighting"),
    closeLabel: localize("EIDOLON.LightCriteria.Close", "Close"),
    fallbackWarning: FALLBACK_WARNING,
    onBeforeAttach: applyAmbientLightCriteriaManagerLayout
  });
}

export function openAmbientLightCriteriaManagerDialog({ app, fieldset, registry }) {
  openCommonManagerDialog({
    app,
    registry,
    fieldset,
    title: localize("EIDOLON.LightCriteria.ManagerTitle", "Scene Criteria Lighting"),
    closeLabel: localize("EIDOLON.LightCriteria.Close", "Close"),
    fallbackWarning: FALLBACK_WARNING,
    onBeforeAttach: applyAmbientLightCriteriaManagerLayout
  });
}

export function applyAmbientLightCriteriaManagerLayout(fieldset) {
  if (!(fieldset instanceof HTMLElement)) return;
  if (fieldset.dataset.managerLayout === "true") return;

  fieldset.dataset.managerLayout = "true";
  fieldset.classList.add("is-manager");

  const legend = fieldset.querySelector("legend");
  const description = fieldset.querySelector("p.notes:not(.eidolon-light-criteria__status)");
  const controls = fieldset.querySelector(".eidolon-light-criteria__controls");
  const status = fieldset.querySelector(".eidolon-light-criteria__status");
  const creation = fieldset.querySelector(".eidolon-light-criteria__creation");
  const warnings = Array.from(fieldset.querySelectorAll(".eidolon-light-criteria__warning"));

  const shell = document.createElement("div");
  shell.classList.add("eidolon-light-criteria-manager");

  const top = document.createElement("section");
  top.classList.add("eidolon-light-criteria-manager__section", "is-top");
  shell.appendChild(top);

  const bottom = document.createElement("section");
  bottom.classList.add("eidolon-light-criteria-manager__section", "is-bottom");
  shell.appendChild(bottom);

  const topHeader = document.createElement("div");
  topHeader.classList.add("eidolon-light-criteria-manager__header");
  topHeader.textContent = localize("EIDOLON.LightCriteria.ManagerHeader", "Base State");
  top.appendChild(topHeader);

  if (status) top.appendChild(status);
  if (controls) top.appendChild(controls);

  if (warnings.length) {
    const warningWrap = document.createElement("div");
    warningWrap.classList.add("eidolon-light-criteria-manager__warnings");
    for (const warning of warnings) warningWrap.appendChild(warning);
    top.appendChild(warningWrap);
  }

  const bottomHeader = document.createElement("div");
  bottomHeader.classList.add("eidolon-light-criteria-manager__header");
  bottomHeader.textContent = localize("EIDOLON.LightCriteria.ManagerAuthoring", "Create or Update Mapping");
  bottom.appendChild(bottomHeader);
  if (creation) bottom.appendChild(creation);

  fieldset.innerHTML = "";
  if (legend) fieldset.appendChild(legend);
  if (description) fieldset.appendChild(description);
  fieldset.appendChild(shell);
  syncAmbientLightCriteriaManagerSectionVisibility(fieldset, creation);
}

export function syncAmbientLightCriteriaManagerSectionVisibility(fieldset, creationSection) {
  if (!(fieldset instanceof HTMLElement)) return;
  const bottomSection = fieldset.querySelector(".eidolon-light-criteria-manager__section.is-bottom");
  if (!(bottomSection instanceof HTMLElement)) return;
  bottomSection.hidden = Boolean(creationSection?.hidden);
}
