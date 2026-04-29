import { escapeHTML as esc } from "../../common/ui/foundry-compat.js";
import {
	buildDirectionPillsInputHtml,
	buildRegionPickerInputHtml,
	getRegionPickerDisplayLabel
} from "./config-field-view.js";

export function createDirectionalTeleportFieldClasses({ StringField, escape = esc }) {
	class RegionPickerField extends StringField {
		/** @override */
		_toInput(config) {
			const uuid = config.value || "";
			const displayLabel = getRegionPickerDisplayLabel(uuid);

			const el = document.createElement("div");
			el.classList.add("eidutil-region-picker");
			el.dataset.uuid = uuid;
			el.innerHTML = buildRegionPickerInputHtml({
				name: config.name,
				uuid,
				displayLabel,
				escape
			});
			return el;
		}
	}

	class DirectionPillField extends StringField {
		/** @override — returns static HTML, no event listeners */
		_toInput(config) {
			const currentValue = config.value || "";

			const el = document.createElement("div");
			el.classList.add("eidutil-direction-pills");
			el.innerHTML = buildDirectionPillsInputHtml({
				name: config.name,
				currentValue,
				escape
			});
			return el;
		}
	}

	return { RegionPickerField, DirectionPillField };
}
