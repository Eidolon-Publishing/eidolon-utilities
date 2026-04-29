import { MODULE_ID } from "../../time-triggers/core/constants.js";
import { seenFlagKey } from "../model/cinematic-progress-store.js";

export function getCrossSceneTransition(segment) {
	const nextEdge = segment?.next;
	if (!nextEdge || typeof nextEdge !== "object" || !nextEdge.scene) return null;
	return nextEdge;
}

export async function handleCrossSceneTransition({
	sceneId,
	cinematicName,
	data,
	segment,
	visitedChain,
	game = globalThis.game,
	clearProgress,
	stopSounds,
	logger = globalThis.console,
} = {}) {
	const nextEdge = getCrossSceneTransition(segment);
	if (!nextEdge) return { handled: false, pending: null };

	const targetScene = nextEdge.scene;
	const targetSegment = nextEdge.segment ?? data.entry;
	logger?.log?.(`[${MODULE_ID}] Cinematic "${cinematicName}": cross-scene transition to scene ${targetScene}, segment "${targetSegment}"`);

	clearProgress?.(sceneId, cinematicName);
	stopSounds?.();
	if (data.tracking !== false) {
		await game.user.setFlag(MODULE_ID, seenFlagKey(sceneId, cinematicName), true);
	}

	const scene = game.scenes.get(targetScene);
	if (!scene) {
		logger?.warn?.(`[${MODULE_ID}] Cinematic: cross-scene transition target scene "${targetScene}" not found.`);
		return { handled: true, pending: null };
	}

	scene.view();
	return {
		handled: true,
		pending: { sceneId: targetScene, cinematicName, visitedChain },
	};
}
