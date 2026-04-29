/**
 * Directional Teleport — a custom Region Behavior that teleports tokens
 * based on which direction they enter/exit the region.
 */

import { createDirectionalTeleportRegionBehaviorType } from "./controllers/directional-teleport-behavior-type.js";
import { bindDirectionalTeleportConfigInteractions } from "./ui/region-behavior-config-bindings.js";
import { createDirectionalTeleportFieldClasses } from "./ui/region-behavior-fields.js";
import { createHookRegistrationGuard } from "../common/foundry/hook-registration.js";
import { createLogger } from "../common/observability/logger.js";

const MODULE_ID = "eidolon-utilities";
const BEHAVIOR_TYPE = "directionalTeleport";
const FULL_TYPE = `${MODULE_ID}.${BEHAVIOR_TYPE}`;
const LOG_PREFIX = `[${MODULE_ID}] Directional Teleport:`;
const logger = createLogger("directional-teleport");
const hookRegistration = createHookRegistrationGuard("directional-teleport", { logger });

hookRegistration.run(() => {
	Hooks.once("init", () => {
		const { RegionBehaviorType } = foundry.data.regionBehaviors;
		const { BooleanField, StringField } = foundry.data.fields;
		const { RegionPickerField, DirectionPillField } = createDirectionalTeleportFieldClasses({
			StringField
		});

		Hooks.on("renderRegionBehaviorConfig", bindDirectionalTeleportConfigInteractions);

		const DirectionalTeleportRegionBehaviorType = createDirectionalTeleportRegionBehaviorType({
			RegionBehaviorType,
			BooleanField,
			StringField,
			RegionPickerField,
			DirectionPillField,
			logPrefix: LOG_PREFIX
		});

		Object.assign(CONFIG.RegionBehavior.dataModels, {
			[FULL_TYPE]: DirectionalTeleportRegionBehaviorType,
		});
		CONFIG.RegionBehavior.typeLabels[FULL_TYPE] = "EIDUTIL.directionalTeleport.typeLabel";
		CONFIG.RegionBehavior.typeIcons[FULL_TYPE] = "fa-solid fa-compass";

		logger.info("Behavior registered.");
	});
});
