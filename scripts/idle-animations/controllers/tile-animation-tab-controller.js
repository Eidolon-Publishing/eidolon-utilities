import { startAllLoops, stopLoopsForTile, isLooping } from "../loop-runner.js";
import { TILE_ANIMATION_FLAG_KEY } from "../model/tile-animation-config.js";
import { readAllFormValues } from "../ui/tile-animation-form-reader.js";

const MODULE_ID = "eidolon-utilities";

export function bindTileAnimationTabControls({ app, tabPanel, doc }) {
	const parentForm = tabPanel.closest("form");
	if (parentForm) parentForm.noValidate = true;

	bindPreviewButton({ tabPanel, doc });
	bindSubmitPersistence({ parentForm, tabPanel, doc });

	app.setPosition?.({ height: "auto" });
}

function bindPreviewButton({ tabPanel, doc }) {
	const previewBtn = tabPanel.querySelector(".idle-anim__preview");
	previewBtn?.addEventListener("click", () => {
		const tile = doc.object;
		if (!tile) return;

		if (isLooping(doc.id)) {
			stopLoopsForTile(doc.id);
			setPreviewButtonState(previewBtn, false);
			return;
		}

		const configs = readAllFormValues(tabPanel);
		if (configs.length === 0) return;

		startAllLoops(tile, configs);
		setPreviewButtonState(previewBtn, true);
	});
}

function bindSubmitPersistence({ parentForm, tabPanel, doc }) {
	if (!parentForm) return;
	parentForm.addEventListener("submit", () => {
		if (isLooping(doc.id)) {
			stopLoopsForTile(doc.id);
		}

		const configs = readAllFormValues(tabPanel);
		doc.update({ [`flags.${MODULE_ID}.-=${TILE_ANIMATION_FLAG_KEY}`]: null }).then(() => {
			if (configs.length > 0) {
				return doc.update({ [`flags.${MODULE_ID}.${TILE_ANIMATION_FLAG_KEY}`]: configs });
			}
		});
	});
}

function setPreviewButtonState(button, active) {
	button.classList.toggle("is-active", active);
	button.innerHTML = active
		? '<i class="fa-solid fa-stop"></i> Stop'
		: '<i class="fa-solid fa-play"></i> Preview All';
}
