import { MODULE_ID } from "../time-triggers/core/constants.js";
import { createHookRegistrationGuard } from "../common/foundry/hook-registration.js";
import { createLogger } from "../common/observability/logger.js";
import { registerSocketHandler, initializeSocket } from "../common/socket.js";
import { SOCKET_TYPE_TWEEN } from "./core/constants.js";
import { SOCKET_TYPE_SEQUENCE, SOCKET_TYPE_SEQUENCE_CANCEL, ErrorPolicy } from "./core/timeline/constants.js";
import { registerLightColorTween } from "./core/executors/light-color.js";
import { registerLightStateTween } from "./core/executors/light-state.js";
import { registerTilePropTween } from "./core/executors/tile-prop.js";
import { registerParticlesPropTween } from "./core/executors/particles-prop.js";
import { registerSequenceTween } from "./core/executors/sequence.js";
import { registerCameraPanTween } from "./core/executors/camera-pan.js";
import { registerTileTintTween } from "./core/executors/tile-tint.js";
import { registerTileScaleTween } from "./core/executors/tile-scale.js";
import { dispatchTween, handleTweenSocketMessage } from "./core/dispatcher.js";
import { listTweenTypes, registerTweenType } from "./core/registry.js";
import { TweenTimeline, cancelTimeline, getTimeline } from "./core/timeline/TweenTimeline.js";
import { compileSequence } from "./core/timeline/schema.js";
import { execute as tilePropExecute, validate as tilePropValidate } from "./core/executors/tile-prop.js";

const logger = createLogger("tween");
const hookRegistration = createHookRegistrationGuard("tween", { logger });

// Register tween types synchronously at module load time
registerLightColorTween();
registerLightStateTween();
registerTilePropTween();
registerParticlesPropTween();
registerSequenceTween();
registerCameraPanTween();
registerTileTintTween();
registerTileScaleTween();

// Register aliases that reuse tile-prop executor for other placeable types
registerTweenType({ type: "token-prop", execute: tilePropExecute, validate: tilePropValidate });
registerTweenType({ type: "drawing-prop", execute: tilePropExecute, validate: tilePropValidate });
registerTweenType({ type: "sound-prop", execute: tilePropExecute, validate: tilePropValidate });

// Register socket handlers
registerSocketHandler(SOCKET_TYPE_TWEEN, handleTweenSocketMessage);
registerSocketHandler(SOCKET_TYPE_SEQUENCE, handleSequenceSocketMessage);
registerSocketHandler(SOCKET_TYPE_SEQUENCE_CANCEL, handleSequenceCancelMessage);

/**
 * Handle an incoming sequence socket message (from GM to non-GM clients).
 * Compiles the JSON and runs locally without commit or re-broadcast.
 * @param {object} msg
 */
function handleSequenceSocketMessage(msg) {
	const { data, startEpochMS } = msg ?? {};
	if (!data) {
		logger.warn("Received empty tween-sequence socket message.");
		return;
	}

	try {
		const tl = compileSequence(data, { validateSemantics: true });
		tl.run({ commit: false, startEpochMS, broadcast: false });
	} catch (err) {
		logger.error("Failed to run received tween sequence.", err);
	}
}

/**
 * Handle a sequence cancellation message.
 * @param {object} msg
 */
function handleSequenceCancelMessage(msg) {
	const { name } = msg ?? {};
	if (name) {
		cancelTimeline(name);
	}
}

export function registerTweenHooks() {
	return hookRegistration.run(() => {
		Hooks.once("ready", () => {
			// Initialize the shared socket infrastructure
			initializeSocket();

			// Expose the public API on the module
			const mod = game.modules.get(MODULE_ID);
			if (!mod.api) mod.api = {};

			mod.api.tween = {
				dispatch: dispatchTween,
				types: listTweenTypes,
				Timeline: TweenTimeline,
				ErrorPolicy,
				compileSequence,
				cancelTimeline,
				getTimeline,
			};

			logger.info("Tween API registered.", { types: listTweenTypes() });
		});
	});
}
