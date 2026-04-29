/**
 * Hook registration for the canvas popup feature.
 */

import { MODULE_ID } from "./core/constants.js";
import { createHookRegistrationGuard } from "../common/foundry/hook-registration.js";
import { createLogger } from "../common/observability/logger.js";
import { CanvasPopup } from "./core/canvas-popup.js";
import { createOptionList } from "./ui/option-list.js";

const logger = createLogger("canvas-popup");
const hookRegistration = createHookRegistrationGuard("canvas-popup", { logger });

export function registerCanvasPopupHooks() {
	return hookRegistration.run(() => {
		Hooks.once("ready", () => {
			const mod = game.modules.get(MODULE_ID);
			if (!mod.api) mod.api = {};

			mod.api.canvasPopup = {
				CanvasPopup,
				content: { createOptionList },
			};

			logger.info("Canvas Popup API registered.");
		});

		// Clean up all popups on scene teardown
		Hooks.on("canvasTearDown", () => CanvasPopup.destroyAll());
	});
}
