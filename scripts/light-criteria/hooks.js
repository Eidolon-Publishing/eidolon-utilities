import { registerAmbientLightCriteriaControls } from "./ui/AmbientLightCriteriaControls.js";
import { createHookRegistrationGuard } from "../common/foundry/hook-registration.js";
import { createLogger } from "../common/observability/logger.js";

const logger = createLogger("light-criteria");
const hookRegistration = createHookRegistrationGuard("light-criteria", { logger });

export function registerLightCriteriaHooks() {
  return hookRegistration.run(() => {
    registerAmbientLightCriteriaControls();
  });
}
