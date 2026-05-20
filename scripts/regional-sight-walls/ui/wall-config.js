import { asHTMLElement } from "../../common/ui/foundry-compat.js";
import { buildFolderPath } from "../../directional-teleport/model/region-picker-index.js";
import { FLAG_REGIONAL_SIGHT_WALL, MODULE_ID } from "../core/constants.js";
import { getRegionalSightWallConfig } from "../core/flag-utils.js";
import { activateRegionMultiSelect } from "./region-multi-select-controller.js";
import { buildRegionEntries, buildRegionMultiSelectHtml } from "./region-multi-select-view.js";

const CONTAINER_CLASS = "eidolon-regional-sight-wall";

/**
 * Inject the Regional Sight Wall controls into a rendered WallConfig sheet.
 *
 * Persistence relies on Foundry's name-based form submission: the `enabled`
 * checkbox and the hidden `<select multiple>` write straight to
 * `flags.eidolon-utilities.regionalSightWall`. The feature's own `updateWall`
 * hook refreshes vision after the flag changes, so no manual refresh is needed.
 *
 * @param {object} app  The WallConfig application instance.
 * @param {HTMLElement|object} html
 */
export function renderRegionalSightWallConfig(app, html) {
	const root = asHTMLElement(html);
	if (!root) return;
	if (root.querySelector(`.${CONTAINER_CLASS}`)) return;

	const doc = app.document ?? app.object?.document ?? app.object;
	if (!doc) return;

	const config = getRegionalSightWallConfig(doc);
	const flagPrefix = `flags.${MODULE_ID}.${FLAG_REGIONAL_SIGHT_WALL}`;
	const entries = buildRegionEntries(config.regionUuids);
	const disabledClass = config.enabled ? "" : " eidutil-rsw-disabled";

	const fieldset = document.createElement("fieldset");
	fieldset.className = CONTAINER_CLASS;
	// All interpolated values are static module constants or escaped via the
	// region-multi-select builders, so the assembled markup is trusted.
	fieldset.insertAdjacentHTML(
		"afterbegin",
		`
		<legend><i class="fa-solid fa-eye-low-vision"></i> Regional Sight Wall</legend>
		<div class="form-group">
			<label>Block Sight By Region</label>
			<input type="checkbox" name="${flagPrefix}.enabled" ${config.enabled ? "checked" : ""}>
		</div>
		<p class="hint">Make this a real vision blocker only while the viewing token stands inside one of the selected regions. Line of sight, fog, and lighting are all affected — unlike Token Occluder, this is not a token-rendering-only effect.</p>
		<div class="form-group eidutil-rsw-regions${disabledClass}">
			<label>Active In Regions</label>
			<div class="eidutil-rsw-control">${buildRegionMultiSelectHtml({ selectName: `${flagPrefix}.regionUuids`, entries })}</div>
		</div>
		<p class="hint">The wall blocks sight only for tokens standing in these regions; from anywhere else it stays transparent. With no regions selected it never blocks sight, even when enabled above.</p>
	`
	);

	const mount = findMountPoint(root);
	if (!mount) return;
	mount.appendChild(fieldset);

	const currentScene = doc.parent;
	const control = fieldset.querySelector(".eidutil-rsw-control");
	if (control) {
		activateRegionMultiSelect(control, {
			currentSceneId: currentScene?.id,
			currentSceneFolder: buildFolderPath(currentScene?.folder)
		});
	}

	const enabledInput = fieldset.querySelector(`input[name="${flagPrefix}.enabled"]`);
	const regionsGroup = fieldset.querySelector(".eidutil-rsw-regions");
	enabledInput?.addEventListener("change", () => {
		regionsGroup?.classList.toggle("eidutil-rsw-disabled", !enabledInput.checked);
	});

	app.setPosition?.({ height: "auto" });
}

function findMountPoint(root) {
	const v13Body = root.querySelector(".standard-form [data-application-part='body']")
		?? root.querySelector(".standard-form.scrollable");
	if (v13Body) return v13Body;

	const form = root.querySelector("form");
	if (!form) return null;

	const footer = form.querySelector(":scope > footer") ?? form.querySelector(".form-footer");
	if (footer?.parentElement === form) {
		const mount = document.createElement("div");
		form.insertBefore(mount, footer);
		return mount;
	}

	return form;
}
