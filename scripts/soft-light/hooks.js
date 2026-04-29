/**
 * Hook registration for the soft-light feature.
 *
 * Hooks:
 *   - init:  Patch illumination shader fragment sources + defaultUniforms
 *   - setup: Wire _updateCommonUniforms monkey-patch for per-light flag reading
 *   - renderAmbientLightConfig: Inject UI controls
 */

import { patchIlluminationShaders } from "./core/shader-patch.js";
import { patchUniformUpdater } from "./core/uniforms.js";
import { registerLightConfigUI } from "./ui/light-config.js";
import { createHookRegistrationGuard } from "../common/foundry/hook-registration.js";
import { createLogger } from "../common/observability/logger.js";

const logger = createLogger("soft-light");
const hookRegistration = createHookRegistrationGuard("soft-light", { logger });

export function registerSoftLightHooks() {
	return hookRegistration.run(() => {
		Hooks.once("init", () => {
			const count = patchIlluminationShaders();
			logger.info("Patched illumination shaders.", { count });
		});

		Hooks.once("setup", () => {
			const ok = patchUniformUpdater();
			if (ok) {
				logger.info("Uniform updater installed.");
			}
		});

		registerLightConfigUI();
	});
}
