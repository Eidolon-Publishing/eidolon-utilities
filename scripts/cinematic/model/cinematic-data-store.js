import { MODULE_ID } from "../../time-triggers/core/constants.js";
import { createLogger } from "../../common/observability/logger.js";
import {
	migrateCinematicV3ToV4,
	migrateCinematicV4ToV5,
} from "./cinematic-state-migrations.js";

export const CINEMATIC_FLAG = "cinematic";
export const CURRENT_CINEMATIC_VERSION = 5;
const logger = createLogger("cinematic.data-store");

/**
 * Validate a single cinematic entry's shape.
 * @param {*} data Raw cinematic data
 * @param {string} label Label for warnings
 * @returns {object|null}
 */
export function validateSingleCinematic(data, label) {
	if (data == null) return null;
	if (typeof data !== "object" || Array.isArray(data)) {
		logger.warn("Invalid cinematic data; expected object.", { label });
		return null;
	}
	if (data.trigger !== undefined && typeof data.trigger !== "string") {
		logger.warn("Invalid cinematic trigger; expected string.", { label });
		return null;
	}
	if (data.tracking !== undefined && typeof data.tracking !== "boolean") {
		logger.warn("Invalid cinematic tracking flag; expected boolean.", { label });
		return null;
	}
	if (data.synchronized !== undefined && typeof data.synchronized !== "boolean") {
		logger.warn("Invalid cinematic synchronized flag; expected boolean.", { label });
		return null;
	}

	if (data.segments) {
		if (typeof data.segments !== "object" || Array.isArray(data.segments)) {
			logger.warn("Invalid cinematic segments; expected object.", { label });
			return null;
		}
		for (const [segName, seg] of Object.entries(data.segments)) {
			if (!seg || typeof seg !== "object" || Array.isArray(seg)) {
				logger.warn("Invalid cinematic segment; removing.", { label, segment: segName });
				delete data.segments[segName];
				continue;
			}
			if (seg.timeline !== undefined && !Array.isArray(seg.timeline)) {
				logger.warn("Invalid cinematic segment timeline; removing segment.", { label, segment: segName });
				delete data.segments[segName];
				continue;
			}
			if (seg.timeline?.length) {
				seg.timeline = seg.timeline.filter((entry, i) => {
					if (!entry || typeof entry !== "object" || Array.isArray(entry)) {
						logger.warn("Invalid cinematic timeline entry; removing.", { label, segment: segName, index: i });
						return false;
					}
					return true;
				});
			}
		}
		if (Object.keys(data.segments).length === 0) {
			logger.warn("No valid cinematic segments; ignoring entry.", { label });
			return null;
		}
	}

	if (data.timeline !== undefined && !Array.isArray(data.timeline)) {
		logger.warn("Invalid cinematic timeline; expected array.", { label });
		return null;
	}
	return data;
}

function getSceneForCinematicData(sceneId) {
	return sceneId ? game.scenes.get(sceneId) : canvas.scene;
}

/**
 * Get the full cinematic wrapper from a scene's flags, with inline migration.
 * @param {string} [sceneId]
 * @returns {object|null}
 */
export function getCinematicData(sceneId) {
	const scene = getSceneForCinematicData(sceneId);
	let raw = scene?.getFlag(MODULE_ID, CINEMATIC_FLAG) ?? null;
	if (raw == null) return null;

	if (typeof raw !== "object" || Array.isArray(raw)) {
		logger.warn("Invalid cinematic flag data; expected object.", { sceneId: scene?.id ?? null });
		return null;
	}

	if ((raw.version ?? 1) < 3) {
		const { version, ...rest } = raw;
		raw = { version: 3, cinematics: { "default": rest } };
	}

	if (raw.version === 3) {
		for (const [name, data] of Object.entries(raw.cinematics ?? {})) {
			raw.cinematics[name] = migrateCinematicV3ToV4(data);
		}
		raw.version = 4;
	}

	if (raw.version === 4) {
		for (const [name, data] of Object.entries(raw.cinematics ?? {})) {
			raw.cinematics[name] = migrateCinematicV4ToV5(data);
		}
		raw.version = CURRENT_CINEMATIC_VERSION;
	}

	if (raw.version > CURRENT_CINEMATIC_VERSION) {
		logger.warn("Cinematic flag data is newer than runtime supports; skipping.", {
			sceneId: scene?.id ?? null,
			version: raw.version,
			supportedVersion: CURRENT_CINEMATIC_VERSION
		});
		return null;
	}

	if (!raw.cinematics || typeof raw.cinematics !== "object") {
		logger.warn("Cinematic flag data has no cinematics map; ignoring.", { sceneId: scene?.id ?? null });
		return null;
	}

	for (const [name, data] of Object.entries(raw.cinematics)) {
		const validated = validateSingleCinematic(data, `scene ${scene?.id} cinematic "${name}"`);
		if (!validated) {
			delete raw.cinematics[name];
		} else {
			raw.cinematics[name] = validated;
		}
	}

	if (Object.keys(raw.cinematics).length === 0) return null;

	return raw;
}

/**
 * Get a specific named cinematic's data from a scene.
 */
export function getNamedCinematic(sceneId, cinematicName = "default") {
	const wrapper = getCinematicData(sceneId);
	return wrapper?.cinematics?.[cinematicName] ?? null;
}

/**
 * List all cinematic names on a scene.
 */
export function listCinematicNames(sceneId) {
	const wrapper = getCinematicData(sceneId);
	return wrapper ? Object.keys(wrapper.cinematics) : [];
}
