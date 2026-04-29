import { registerWallCriteriaControls } from "./ui/WallCriteriaControls.js";
import { createHookRegistrationGuard } from "../common/foundry/hook-registration.js";
import { createLogger } from "../common/observability/logger.js";

const logger = createLogger("wall-criteria");
const hookRegistration = createHookRegistrationGuard("wall-criteria", { logger });

export function registerWallCriteriaHooks() {
	return hookRegistration.run(() => {
		registerWallCriteriaControls();
	});
}
