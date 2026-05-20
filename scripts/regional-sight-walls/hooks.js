import { createHookRegistrationGuard } from "../common/foundry/hook-registration.js";
import { createLogger } from "../common/observability/logger.js";
import { touchesRegionalSightWallState } from "./core/flag-utils.js";
import {
	clearRegionalSightWallCache,
	patchRegionalSightWalls,
	refreshRegionalSightWalls,
	registerRegionalSightWallsApi
} from "./core/runtime.js";
import { renderRegionalSightWallConfig } from "./ui/wall-config.js";

const logger = createLogger("regional-sight-walls");
const hookRegistration = createHookRegistrationGuard("regional-sight-walls", { logger });

function onCanvasReady() {
	patchRegionalSightWalls();
	refreshRegionalSightWalls();
}

function onWallMutation(wallDoc, changes = null) {
	if (!canvas?.ready) return;
	if (wallDoc?.parent?.id !== canvas.scene?.id) return;
	if (changes && !touchesRegionalSightWallState(changes)) return;
	refreshRegionalSightWalls();
}

export function registerRegionalSightWallHooks() {
	return hookRegistration.run(() => {
		Hooks.on("canvasReady", onCanvasReady);
		Hooks.on("renderWallConfig", renderRegionalSightWallConfig);
		Hooks.on("createWall", (wallDoc) => onWallMutation(wallDoc));
		Hooks.on("deleteWall", (wallDoc) => onWallMutation(wallDoc));
		Hooks.on("updateWall", onWallMutation);
		Hooks.on("updateToken", () => {
			clearRegionalSightWallCache();
		});
		Hooks.on("updateRegion", () => {
			clearRegionalSightWallCache();
			refreshRegionalSightWalls();
		});
		Hooks.on("deleteRegion", () => {
			clearRegionalSightWallCache();
			refreshRegionalSightWalls();
		});
		Hooks.once("ready", () => {
			patchRegionalSightWalls();
			registerRegionalSightWallsApi();
		});

		if (game.ready) {
			patchRegionalSightWalls();
			registerRegionalSightWallsApi();
		}
	});
}
