import { readFormData } from "../../common/ui/foundry-compat.js";
import { sanitizeWallConfigPayload } from "../core/storage.js";

export function captureWallFormConfig(form, persistedWall) {
	const formData = readFormData(form);
	const fallback = persistedWall?._source ?? persistedWall?.toObject?.() ?? {};
	return sanitizeWallConfigPayload({
		door: formData.door ?? fallback.door,
		ds: formData.ds ?? fallback.ds,
		dir: formData.dir ?? fallback.dir,
		light: formData.light ?? fallback.light,
		move: formData.move ?? fallback.move,
		sight: formData.sight ?? fallback.sight,
		sound: formData.sound ?? fallback.sound,
		threshold: formData.threshold ?? fallback.threshold,
		flags: captureWallCriteriaFlags(formData, fallback)
	});
}

function captureWallCriteriaFlags(formData, fallback) {
	const formEidolonFlags = formData?.flags?.["eidolon-utilities"] ?? {};
	const fallbackEidolonFlags = fallback?.flags?.["eidolon-utilities"] ?? {};

	return {
		"eidolon-utilities": {
			tokenOccluder: {
				enabled: formEidolonFlags.tokenOccluder?.enabled
					?? fallbackEidolonFlags.tokenOccluder?.enabled
					?? false
			},
			regionalSightWall: {
				enabled: formEidolonFlags.regionalSightWall?.enabled
					?? fallbackEidolonFlags.regionalSightWall?.enabled
					?? false
			}
		}
	};
}

export function applyWallConfigToForm(form, config) {
	const flattened = flattenObject(config);
	for (const [name, value] of Object.entries(flattened)) {
		const element = form.querySelector(`[name="${CSS.escape(name)}"]`);
		if (!(element instanceof HTMLElement)) continue;
		applyValueToControl(element, value);
	}
}

function applyValueToControl(element, value) {
	if (element instanceof HTMLInputElement) {
		if (element.type === "checkbox") {
			element.checked = Boolean(value);
		} else {
			element.value = value === undefined || value === null ? "" : String(value);
		}
	} else if (element instanceof HTMLSelectElement || element instanceof HTMLTextAreaElement) {
		element.value = value === undefined || value === null ? "" : String(value);
	}

	element.dispatchEvent(new Event("input", { bubbles: true, cancelable: true }));
	element.dispatchEvent(new Event("change", { bubbles: true, cancelable: true }));
}

function flattenObject(source, prefix = "", output = {}) {
	if (!source || typeof source !== "object") return output;
	for (const [key, value] of Object.entries(source)) {
		const path = prefix ? `${prefix}.${key}` : key;
		if (value && typeof value === "object" && !Array.isArray(value)) {
			flattenObject(value, path, output);
		} else {
			output[path] = value;
		}
	}
	return output;
}
