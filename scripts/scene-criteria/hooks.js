import { registerSceneCriteriaConfigHook } from "./ui/SceneConfigTab.js";
import { registerSceneCriteriaSettings } from "./core/settings.js";
import { getCriteriaSurfacesEnabled } from "./core/settings.js";
import { createHookRegistrationGuard } from "../common/foundry/hook-registration.js";
import { createLogger } from "../common/observability/logger.js";

let criteriaTabRegistered = false;
const logger = createLogger("scene-criteria");
const hookRegistration = createHookRegistrationGuard("scene-criteria", { logger });

export function registerSceneCriteriaHooks() {
  return hookRegistration.run(() => {
    Hooks.once("init", () => {
      registerSceneCriteriaSettings();
    });

    Hooks.once("ready", () => {
      if (!getCriteriaSurfacesEnabled()) return;
      if (criteriaTabRegistered) return;
      registerSceneCriteriaConfigHook();
      criteriaTabRegistered = true;
    });
  });
}
