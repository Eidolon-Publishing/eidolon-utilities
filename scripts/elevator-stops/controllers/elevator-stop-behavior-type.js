import { getRandomDestination, resolveRegionBottomElevation } from "../../directional-teleport/controllers/random-destination-controller.js";
import { getCanvasAnimationClass, getTokenDocumentImplementation } from "../../common/foundry-compat.js";
import { isForcedMovementEvent } from "../../common/movement-event.js";
import { shouldTeleport } from "../../directional-teleport/controllers/teleport-permission-controller.js";
import { teleportTokenToRegion } from "../../directional-teleport/controllers/token-teleport-controller.js";
import { PROMPT_MODES } from "../core/constants.js";
import { chooseElevatorStop } from "./elevator-dialog-controller.js";
import { handleElevatorStopEvent } from "./elevator-event-controller.js";

export function createElevatorStopRegionBehaviorType({
	RegionBehaviorType,
	BooleanField,
	NumberField,
	StringField,
	logPrefix,
}) {
	return class ElevatorStopRegionBehaviorType extends RegionBehaviorType {
		static LOCALIZATION_PREFIXES = ["EIDUTIL.TYPES.elevatorStop"];

		static defineSchema() {
			return {
				elevatorId: new StringField({
					required: true,
					initial: "",
					nullable: false,
				}),
				elevatorName: new StringField({
					required: false,
					initial: "",
					nullable: false,
				}),
				stopLabel: new StringField({
					required: false,
					initial: "",
					nullable: false,
				}),
				stopOrder: new NumberField({
					required: true,
					initial: 0,
					integer: true,
					nullable: false,
				}),
				promptMode: new StringField({
					required: true,
					initial: PROMPT_MODES.AUTO,
					nullable: false,
					choices: {
						[PROMPT_MODES.AUTO]: "Auto",
						[PROMPT_MODES.CONFIRM]: "Confirm",
						[PROMPT_MODES.PICKER]: "Floor Picker",
					},
				}),
				playersOnly: new BooleanField({
					initial: false,
				}),
			};
		}

		static events = {
			[CONST.REGION_EVENTS.TOKEN_MOVE_IN]: this._onTokenMoveIn,
		};

		static async _onTokenMoveIn(event) {
			if (isForcedMovementEvent(event)) return;
			if (getBehaviorSystem(this).playersOnly && event.user?.isGM) return;
			await ElevatorStopRegionBehaviorType._handleElevatorStop.call(this, event);
		}

		static async _handleElevatorStop(event) {
			await handleElevatorStopEvent({
				behavior: this,
				event,
				chooseStop: (context) => ElevatorStopRegionBehaviorType._chooseStop(context),
				teleportToken: (token, destinationRegion, user, options) =>
					ElevatorStopRegionBehaviorType._teleportToken(token, destinationRegion, user, options),
				shouldTeleport: (token, destinationRegion, user) =>
					ElevatorStopRegionBehaviorType._shouldTeleport(token, destinationRegion, user),
				canvasAnimation: getCanvasAnimationClass(),
				fromUuidSyncFn: fromUuidSync,
				scenes: game.scenes,
				logPrefix,
			});
		}

		static _shouldTeleport(token, destinationRegion, user) {
			return shouldTeleport({ token, destination: destinationRegion, user, users: game.users });
		}

		static async _chooseStop(context) {
			return chooseElevatorStop(context);
		}

		static async _teleportToken(originToken, destinationRegion, user, { panToToken = true } = {}) {
			await teleportTokenToRegion(originToken, destinationRegion, user, {
				elevationMode: "bottom",
				getDestination: (region, token) => getRandomDestination(region, token, {
					resolveElevation: resolveRegionBottomElevation,
				}),
				RegionObjectClass: CONFIG.Region.objectClass,
				TokenObjectClass: CONFIG.Token.objectClass,
				TokenDocumentImplementation: getTokenDocumentImplementation(),
				combats: game.combats,
				socket: game.socket,
				panToToken,
				canvas,
			});
		}
	};
}

function getBehaviorSystem(behavior) {
	return behavior?.system ?? behavior ?? {};
}
