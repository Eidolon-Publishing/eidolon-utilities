import { installRegionMovementGeometryCompatibility } from "../common/foundry/region-movement-compat.js";
import { createHookRegistrationGuard } from "../common/foundry/hook-registration.js";
import { createLogger } from "../common/observability/logger.js";

const logger = createLogger("runtime-compat");
const hookRegistration = createHookRegistrationGuard("runtime-compat", { logger });
hookRegistration.run(() => {
	Hooks.once("init", () => installRegionMovementGeometryCompatibility());
});
