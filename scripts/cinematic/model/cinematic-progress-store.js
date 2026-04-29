import { MODULE_ID } from "../../time-triggers/core/constants.js";
import { createLogger } from "../../common/observability/logger.js";

const logger = createLogger("cinematic.progress");

/** Progress flag key prefix for mid-refresh recovery. */
export function progressFlagKey(sceneId, cinematicName = "default") {
	return `cinematic-progress-${sceneId}-${cinematicName}`;
}

/**
 * Save segment-based cinematic progress to user flag.
 * @param {string} sceneId
 * @param {string} cinematicName
 * @param {string} currentSegment
 * @param {string[]} completedSegments
 */
export function saveSegmentProgress(sceneId, cinematicName, currentSegment, completedSegments) {
	game.user.setFlag(MODULE_ID, progressFlagKey(sceneId, cinematicName), {
		currentSegment,
		completedSegments: [...completedSegments],
		timestamp: Date.now(),
	}).catch(() => {});
}

/**
 * Clear cinematic progress flag.
 * @param {string} sceneId
 * @param {string} cinematicName
 */
export function clearProgress(sceneId, cinematicName = "default") {
	game.user.unsetFlag(MODULE_ID, progressFlagKey(sceneId, cinematicName)).catch(() => {});
}

/**
 * Get saved progress for a scene cinematic if recent enough.
 */
export function getSavedProgress(sceneId, cinematicName = "default", maxAgeMs = 300000) {
	const progress = game.user.getFlag(MODULE_ID, progressFlagKey(sceneId, cinematicName));
	if (!progress || typeof progress.timestamp !== "number") return null;
	if (Date.now() - progress.timestamp > maxAgeMs) return null;
	if (progress.currentSegment) return progress;
	return null;
}

/**
 * Get the per-user "seen" flag key for a scene cinematic.
 */
export function seenFlagKey(sceneId, cinematicName = "default") {
	return `cinematic-seen-${sceneId}-${cinematicName}`;
}

/**
 * Check if the current user has already seen this scene's cinematic.
 */
export function hasSeenCinematic(sceneId, cinematicName = "default") {
	return !!game.user.getFlag(MODULE_ID, seenFlagKey(sceneId, cinematicName));
}

export function cleanupStaleProgressFlags(maxAgeMs = 300000) {
	const flags = game.user.flags?.[MODULE_ID];
	if (!flags) return;
	const now = Date.now();
	for (const key of Object.keys(flags)) {
		if (!key.startsWith("cinematic-progress-")) continue;
		const progress = flags[key];
		if (!progress || typeof progress.timestamp !== "number") {
			game.user.unsetFlag(MODULE_ID, key).catch(() => {});
			continue;
		}
		if (now - progress.timestamp > maxAgeMs) {
			logger.debug("Cleaning stale progress flag.", { key, ageMs: now - progress.timestamp });
			game.user.unsetFlag(MODULE_ID, key).catch(() => {});
		}
	}
}
