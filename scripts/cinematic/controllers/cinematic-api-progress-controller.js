import { MODULE_ID } from "../../time-triggers/core/constants.js";
import { seenFlagKey } from "../model/cinematic-progress-store.js";
import {
	getCinematicData,
	getNamedCinematic
} from "../model/cinematic-data-store.js";

function resolveSceneId(sceneId, canvas = globalThis.canvas) {
	return sceneId ?? canvas?.scene?.id ?? null;
}

export async function resetCinematicSeen({
	sceneId,
	cinematicName = "default",
	user = globalThis.game?.user,
	canvas = globalThis.canvas,
	logger = globalThis.console
} = {}) {
	const id = resolveSceneId(sceneId, canvas);
	if (!id || !user) return false;
	await user.unsetFlag(MODULE_ID, seenFlagKey(id, cinematicName));
	logger?.log?.(`[${MODULE_ID}] Cinematic: cleared seen flag for "${cinematicName}" on scene ${id}.`);
	return true;
}

export async function resetCinematicSeenForUser({
	sceneId,
	userId,
	cinematicName = "default",
	game = globalThis.game,
	canvas = globalThis.canvas,
	logger = globalThis.console
} = {}) {
	if (!game?.user?.isGM) return false;
	const id = resolveSceneId(sceneId, canvas);
	if (!id || !userId) return false;
	const user = game.users.get(userId);
	if (!user) return false;
	await user.unsetFlag(MODULE_ID, seenFlagKey(id, cinematicName));
	logger?.log?.(`[${MODULE_ID}] Cinematic: cleared seen flag for user ${user.name} on "${cinematicName}" scene ${id}.`);
	return true;
}

export async function resetCinematicSeenForAll({
	sceneId,
	cinematicName = "default",
	game = globalThis.game,
	canvas = globalThis.canvas,
	logger = globalThis.console
} = {}) {
	if (!game?.user?.isGM) return false;
	const id = resolveSceneId(sceneId, canvas);
	if (!id) return false;
	const key = seenFlagKey(id, cinematicName);
	const promises = game.users.map((user) => {
		if (user.getFlag(MODULE_ID, key)) return user.unsetFlag(MODULE_ID, key);
		return Promise.resolve();
	});
	await Promise.all(promises);
	logger?.log?.(`[${MODULE_ID}] Cinematic: cleared seen flag for all users on "${cinematicName}" scene ${id}.`);
	return true;
}

export function getCinematicSeenStatus({
	sceneId,
	cinematicName = "default",
	game = globalThis.game,
	canvas = globalThis.canvas
} = {}) {
	const id = resolveSceneId(sceneId, canvas);
	if (!id || !game?.users) return [];
	const key = seenFlagKey(id, cinematicName);
	return game.users.map((user) => ({
		userId: user.id,
		name: user.name,
		color: user.color ?? "#888888",
		isGM: user.isGM,
		seen: !!user.getFlag(MODULE_ID, key),
	}));
}

export function hasCinematicData({
	sceneId,
	cinematicName,
	canvas = globalThis.canvas,
	getNamed = getNamedCinematic,
	getWrapper = getCinematicData
} = {}) {
	const id = resolveSceneId(sceneId, canvas);
	if (cinematicName) return getNamed(id, cinematicName) != null;
	return getWrapper(id) != null;
}
