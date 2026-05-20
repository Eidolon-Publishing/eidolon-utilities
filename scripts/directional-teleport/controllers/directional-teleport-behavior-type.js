import {
	detectDirection,
	findEnterSegment,
	findExitSegment,
	matchesDirection
} from "../model/direction-matching.js";
import { getCanvasAnimationClass, getTokenDocumentImplementation } from "../../common/foundry-compat.js";
import { isForcedMovementEvent } from "../../common/movement-event.js";
import { shouldTeleport } from "./teleport-permission-controller.js";
import { handleDirectionalTeleportEvent } from "./teleport-event-controller.js";
import { getRandomDestination } from "./random-destination-controller.js";
import { teleportTokenToRegion } from "./token-teleport-controller.js";

export function createDirectionalTeleportRegionBehaviorType({
	RegionBehaviorType,
	BooleanField,
	StringField,
	RegionPickerField,
	DirectionPillField,
	logPrefix
}) {
	return class DirectionalTeleportRegionBehaviorType extends RegionBehaviorType {
		static LOCALIZATION_PREFIXES = ["EIDUTIL.TYPES.directionalTeleport"];

		static defineSchema() {
			return {
				destination: new RegionPickerField({
					required: false,
					initial: "",
					nullable: false,
				}),
				choice: new BooleanField(),
				directions: new DirectionPillField({
					required: true,
					initial: "",
					nullable: false,
				}),
				event: new StringField({
					required: true,
					initial: "enter",
					choices: {
						enter: "On Enter (from)",
						exit: "On Exit (toward)",
					},
				}),
			};
		}

		static _detectDirection(from, to) {
			return detectDirection(from, to);
		}

		static _findEnterSegment(segments) {
			return findEnterSegment(segments, Region.MOVEMENT_SEGMENT_TYPES);
		}

		static _findExitSegment(segments) {
			return findExitSegment(segments, Region.MOVEMENT_SEGMENT_TYPES);
		}

		static _matchesDirection(segments, directionsStr, eventType) {
			return matchesDirection(segments, directionsStr, eventType, Region.MOVEMENT_SEGMENT_TYPES);
		}

		static events = {
			[CONST.REGION_EVENTS.TOKEN_MOVE_IN]: this._onTokenMoveIn,
			[CONST.REGION_EVENTS.TOKEN_PRE_MOVE]: this._onTokenPreMove,
			[CONST.REGION_EVENTS.TOKEN_MOVE_OUT]: this._onTokenMoveOut,
		};

		static async _onTokenMoveIn(event) {
			if (this.event !== "enter" || !this.destination || isForcedMovementEvent(event)) return;
			if (
				!DirectionalTeleportRegionBehaviorType._matchesDirection(
					event.data.segments,
					this.directions,
					"enter",
				)
			)
				return;
			await DirectionalTeleportRegionBehaviorType._handleTeleport.call(this, event);
		}

		static async _onTokenMoveOut(event) {
			if (this.event !== "exit" || !this.destination || isForcedMovementEvent(event)) return;
			if (
				!DirectionalTeleportRegionBehaviorType._matchesDirection(
					event.data.segments,
					this.directions,
					"exit",
				)
			)
				return;
			await DirectionalTeleportRegionBehaviorType._handleTeleport.call(this, event);
		}

		static async _onTokenPreMove(event) {
			if (this.event !== "enter" || !this.destination) return;
			if (
				!DirectionalTeleportRegionBehaviorType._matchesDirection(
					event.data.segments,
					this.directions,
					"enter",
				)
			)
				return;
			for (const segment of event.data.segments) {
				if (segment.type === Region.MOVEMENT_SEGMENT_TYPES.ENTER) {
					event.data.destination = segment.to;
					break;
				}
			}
		}

		static async _handleTeleport(event) {
			await handleDirectionalTeleportEvent({
				behavior: this,
				event,
				fromUuidSyncFn: fromUuidSync,
				RegionDocumentClass: RegionDocument,
				canvasAnimation: getCanvasAnimationClass(),
				confirmDialog: (token, destination) =>
					DirectionalTeleportRegionBehaviorType._confirmDialog(token, destination),
				teleportToken: (token, destination, user) =>
					DirectionalTeleportRegionBehaviorType._teleportToken(token, destination, user),
				shouldTeleport: (token, destination, user) =>
					DirectionalTeleportRegionBehaviorType._shouldTeleport(token, destination, user),
				logPrefix
			});
		}

		static _shouldTeleport(token, destination, user) {
			return shouldTeleport({ token, destination, user, users: game.users });
		}

		static async _confirmDialog(token, destination) {
			const DialogClass = foundry.applications?.api?.DialogV2 ?? Dialog;
			const i18nKey = game.user.isGM
				? "EIDUTIL.TYPES.directionalTeleport.ConfirmGM"
				: "EIDUTIL.TYPES.directionalTeleport.Confirm";
			const content = game.i18n.format(i18nKey, {
				token: token.name,
				region: destination.name,
				scene: destination.parent.name,
			});
			return DialogClass.confirm({
				window: { title: game.i18n.localize("EIDUTIL.directionalTeleport.typeLabel") },
				content: `<p>${content}</p>`,
				rejectClose: false,
			});
		}

		static _getRandomDestination(region, token) {
			return getRandomDestination(region, token);
		}

		static async _teleportToken(originToken, destinationRegion, user) {
			await teleportTokenToRegion(originToken, destinationRegion, user, {
				getDestination: (region, token) =>
					DirectionalTeleportRegionBehaviorType._getRandomDestination(region, token),
				RegionObjectClass: CONFIG.Region.objectClass,
				TokenObjectClass: CONFIG.Token.objectClass,
				TokenDocumentImplementation: getTokenDocumentImplementation(),
				combats: game.combats,
				socket: game.socket
			});
		}
	};
}
