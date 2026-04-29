import { TileAnimator } from "../../cinematic/tile-animator.js";
import { EFFECT_PARAM_DEFS } from "../model/animation-config-schema.js";
import { readTileAnimationFormConfig } from "./tile-animation-form-reader.js";

const MODULE_ID = "eidolon-utilities";
const NEW_FLAG_KEY = "tile-animations";
const OLD_INTERACTION_FLAG = "tile-interactions";
const OLD_IDLE_FLAG = "idle-animation";

let previewAnimator = null;

export function bindTileAnimationSectionActions({ doc, section, parentForm }) {
	const previewBtn = section.querySelector(".idle-anim__preview");
	previewBtn?.addEventListener("click", () => {
		const placeable = doc.object;
		if (!placeable) return;

		if (previewAnimator) {
			stopPreview(previewBtn);
			return;
		}

		const formConfig = readTileAnimationFormConfig(section, EFFECT_PARAM_DEFS);
		const hasEffects = formConfig.always.length > 0 || formConfig.idle.length > 0 || formConfig.hover.length > 0;
		if (!hasEffects) return;

		previewAnimator = new TileAnimator(placeable, formConfig);
		previewAnimator.start("idle");
		previewBtn.classList.add("is-active");
		previewBtn.innerHTML = '<i class="fa-solid fa-stop"></i> Stop';
	});

	if (parentForm) {
		parentForm.addEventListener("submit", () => {
			stopPreview();
			const formConfig = readTileAnimationFormConfig(section, EFFECT_PARAM_DEFS);
			const hasData = hasTileAnimationFormData(formConfig);

			const clearOps = {
				[`flags.${MODULE_ID}.-=${NEW_FLAG_KEY}`]: null,
				[`flags.${MODULE_ID}.-=${OLD_INTERACTION_FLAG}`]: null,
				[`flags.${MODULE_ID}.-=${OLD_IDLE_FLAG}`]: null,
			};

			doc.update(clearOps).then(() => {
				if (hasData) {
					return doc.update({ [`flags.${MODULE_ID}.${NEW_FLAG_KEY}`]: formConfig });
				}
			});
		});
	}
}

export function hasTileAnimationFormData(config) {
	return config.always.length > 0
		|| config.idle.length > 0
		|| config.hover.length > 0
		|| config.click.length > 0
		|| Boolean(config.macro)
		|| Boolean(config.cursor);
}

function stopPreview(previewBtn = null) {
	if (!previewAnimator) return;

	previewAnimator.detach();
	previewAnimator = null;
	previewBtn?.classList.remove("is-active");
	if (previewBtn) previewBtn.innerHTML = '<i class="fa-solid fa-play"></i> Preview';
}
