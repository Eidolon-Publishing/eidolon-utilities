/**
 * Elevator Stop — a custom Region Behavior for floor-picker teleportation
 * across linked scenes.
 */

import { createHookRegistrationGuard } from "../common/foundry/hook-registration.js";
import { createLogger } from "../common/observability/logger.js";
import { BEHAVIOR_TYPE, FULL_BEHAVIOR_TYPE, MODULE_ID } from "./core/constants.js";
import { createElevatorStopRegionBehaviorType } from "./controllers/elevator-stop-behavior-type.js";

const LOG_PREFIX = `[${MODULE_ID}] Elevator Stop:`;
const logger = createLogger("elevator-stops");
const hookRegistration = createHookRegistrationGuard("elevator-stops", { logger });

hookRegistration.run(() => {
	Hooks.once("init", () => {
		const { RegionBehaviorType } = foundry.data.regionBehaviors;
		const { BooleanField, NumberField, StringField } = foundry.data.fields;

		const ElevatorStopRegionBehaviorType = createElevatorStopRegionBehaviorType({
			RegionBehaviorType,
			BooleanField,
			NumberField,
			StringField,
			logPrefix: LOG_PREFIX,
		});

		Object.assign(CONFIG.RegionBehavior.dataModels, {
			[FULL_BEHAVIOR_TYPE]: ElevatorStopRegionBehaviorType,
		});
		CONFIG.RegionBehavior.typeLabels[FULL_BEHAVIOR_TYPE] = "EIDUTIL.elevatorStop.typeLabel";
		CONFIG.RegionBehavior.typeIcons[FULL_BEHAVIOR_TYPE] = "fa-solid fa-elevator";

		logger.info("Behavior registered.", { type: BEHAVIOR_TYPE });
	});
});
