import {
  ensureManagerHeaderButton as ensureCommonManagerHeaderButton,
  openManagerDialog as openCommonManagerDialog
} from "../../common/ui/manager-dialog.js";
import { localize } from "../../time-triggers/core/utils.js";

const FALLBACK_WARNING = "eidolon-utilities | DialogV2 wall manager failed, falling back to Dialog";

export function ensureWallCriteriaManagerHeaderButton({ app, fieldset, homeContainer, registry }) {
  ensureCommonManagerHeaderButton({
    app,
    homeContainer,
    registry,
    fieldset,
    action: "open-wall-criteria-manager",
    tooltip: localize("EIDOLON.WallCriteria.OpenManager", "Open Scene Criteria Walls"),
    iconClass: "fa-solid fa-sliders",
    title: localize("EIDOLON.WallCriteria.ManagerTitle", "Scene Criteria Walls"),
    closeLabel: localize("EIDOLON.WallCriteria.Close", "Close"),
    fallbackWarning: FALLBACK_WARNING
  });
}

export function openWallCriteriaManagerDialog({ app, fieldset, registry }) {
  openCommonManagerDialog({
    app,
    registry,
    fieldset,
    title: localize("EIDOLON.WallCriteria.ManagerTitle", "Scene Criteria Walls"),
    closeLabel: localize("EIDOLON.WallCriteria.Close", "Close"),
    fallbackWarning: FALLBACK_WARNING
  });
}
