import { createAwaitPromise } from "../../tween/core/timeline/await-providers.js";
import { TileAnimator } from "../tile-animator.js";
import { createLogger } from "../../common/observability/logger.js";

const logger = createLogger("cinematic.gates");

/**
 * Process a segment gate, optionally animating its tile target while waiting.
 */
export async function processGate(gate, targets, abortController, {
	AnimatorClass = TileAnimator,
	createAwaitPromiseFn = createAwaitPromise,
	setTimeoutFn = setTimeout
} = {}) {
	if (!gate || !gate.event) return;

	const config = { ...gate };
	logger.debug("Waiting for gate.", { event: gate.event, target: gate.target ?? null });

	let animator = null;
	if (gate.event === "tile-click" && gate.target && gate.animation) {
		const resolved = targets.get(gate.target);
		if (resolved?.kind === "placeable" && resolved.placeable) {
			animator = new AnimatorClass(resolved.placeable, gate.animation);
			animator.start();
		}
	}

	try {
		if (gate.timeout && gate.timeout > 0) {
			const timeoutPromise = new Promise((resolve) => setTimeoutFn(resolve, gate.timeout));
			const gatePromise = createAwaitPromiseFn(config, { signal: abortController.signal, eventBus: null });
			await Promise.race([gatePromise, timeoutPromise]);
		} else {
			await createAwaitPromiseFn(config, { signal: abortController.signal, eventBus: null });
		}
	} finally {
		if (animator) animator.detach();
	}
}
