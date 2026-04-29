import { MODULE_ID } from "../../time-triggers/core/constants.js";
import { createLogger } from "../../common/observability/logger.js";

const logger = createLogger("cinematic.dependency-waits");

export function waitForReady({ gameRef = globalThis.game, HooksRef = globalThis.Hooks } = {}) {
	if (gameRef.ready) return Promise.resolve();
	return new Promise((resolve) => HooksRef.once("ready", resolve));
}

export async function waitForTweenAPI(timeoutMs = 10000, {
	gameRef = globalThis.game,
	uiRef = globalThis.ui,
	now = () => Date.now(),
	setIntervalFn = setInterval,
	clearIntervalFn = clearInterval,
	setTimeoutFn = setTimeout,
	clearTimeoutFn = clearTimeout
} = {}) {
	const api = gameRef.modules.get(MODULE_ID)?.api?.tween;
	if (api?.Timeline) return api.Timeline;

	return new Promise((resolve) => {
		const start = now();
		const notifyTimer = setTimeoutFn(() => {
			uiRef.notifications?.info?.(`[${MODULE_ID}] Cinematic: waiting for tween engine...`);
		}, 2000);
		const interval = setIntervalFn(() => {
			const api = gameRef.modules.get(MODULE_ID)?.api?.tween;
			if (api?.Timeline) {
				clearIntervalFn(interval);
				clearTimeoutFn(notifyTimer);
				resolve(api.Timeline);
			} else if (now() - start > timeoutMs) {
				clearIntervalFn(interval);
				clearTimeoutFn(notifyTimer);
				logger.warn("Tween API unavailable before timeout.", { timeoutMs });
				uiRef.notifications?.warn?.(`[${MODULE_ID}] Cinematic: tween engine unavailable — cinematic cannot play.`);
				resolve(null);
			}
		}, 200);
	});
}

export async function waitForTagger(timeoutMs = 5000, {
	gameRef = globalThis.game,
	windowRef = globalThis.window,
	now = () => Date.now(),
	setIntervalFn = setInterval,
	clearIntervalFn = clearInterval
} = {}) {
	if (windowRef.Tagger ?? gameRef.modules.get("tagger")?.api) return true;

	return new Promise((resolve) => {
		const start = now();
		const interval = setIntervalFn(() => {
			if (windowRef.Tagger ?? gameRef.modules.get("tagger")?.api) {
				clearIntervalFn(interval);
				resolve(true);
			} else if (now() - start > timeoutMs) {
				clearIntervalFn(interval);
				logger.warn("Tagger API unavailable before timeout.", { timeoutMs });
				resolve(false);
			}
		}, 200);
	});
}
