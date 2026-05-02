import { getSceneLinks } from "../../scene-links/core/flag-utils.js";
import { FULL_BEHAVIOR_TYPE } from "../core/constants.js";

export function getLinkedSceneGroup(originScene, {
	scenes = globalThis.game?.scenes ?? [],
	fromUuidSyncFn = globalThis.fromUuidSync,
} = {}) {
	if (!originScene) return [];

	const allScenes = Array.from(scenes ?? []);
	const byId = new Map(allScenes.map((scene) => [scene.id, scene]));
	const byUuid = new Map(allScenes.map((scene) => [scene.uuid, scene]));
	const seen = new Set();
	const group = [];
	const queue = [originScene];

	while (queue.length > 0) {
		const scene = queue.shift();
		if (!scene || seen.has(scene.id)) continue;
		seen.add(scene.id);
		group.push(scene);

		for (const linkedScene of getAdjacentScenes(scene, allScenes, byId, byUuid, fromUuidSyncFn)) {
			if (!seen.has(linkedScene.id)) queue.push(linkedScene);
		}
	}

	return group;
}

export function getElevatorStops({
	originRegion,
	elevatorId,
	scenes = globalThis.game?.scenes ?? [],
	fromUuidSyncFn = globalThis.fromUuidSync,
} = {}) {
	const normalizedElevatorId = normalizeString(elevatorId);
	if (!originRegion || !normalizedElevatorId) return [];

	const linkedScenes = getLinkedSceneGroup(originRegion.parent, { scenes, fromUuidSyncFn });
	const stops = [];

	for (const scene of linkedScenes) {
		for (const region of getSceneRegions(scene)) {
			for (const behaviorDoc of getRegionBehaviors(region)) {
				const system = getElevatorStopSystem(behaviorDoc);
				if (!system || normalizeString(system.elevatorId) !== normalizedElevatorId) continue;

				stops.push({
					region,
					behavior: behaviorDoc,
					elevatorId: normalizedElevatorId,
					elevatorName: normalizeString(system.elevatorName),
					stopLabel: getStopLabel(system, scene),
					stopOrder: normalizeOrder(system.stopOrder),
					scene,
					isOrigin: sameRegion(region, originRegion),
				});
			}
		}
	}

	return stops.sort(compareStops);
}

export function getDestinationStops(options = {}) {
	return getElevatorStops(options).filter((stop) => !stop.isOrigin);
}

function getAdjacentScenes(scene, allScenes, byId, byUuid, fromUuidSyncFn) {
	const adjacent = new Map();
	for (const link of getSceneLinks(scene)) {
		const linkedScene = resolveScene(link.target, byId, byUuid, fromUuidSyncFn);
		if (linkedScene) adjacent.set(linkedScene.id, linkedScene);
	}

	for (const candidate of allScenes) {
		if (!candidate || candidate.id === scene.id) continue;
		const linksToScene = getSceneLinks(candidate).some((link) => {
			const linkedScene = resolveScene(link.target, byId, byUuid, fromUuidSyncFn);
			return linkedScene?.id === scene.id;
		});
		if (linksToScene) adjacent.set(candidate.id, candidate);
	}

	return Array.from(adjacent.values());
}

function resolveScene(reference, byId, byUuid, fromUuidSyncFn) {
	if (!reference) return null;
	if (byId.has(reference)) return byId.get(reference);
	if (byUuid.has(reference)) return byUuid.get(reference);

	try {
		const document = fromUuidSyncFn?.(reference);
		if (document?.documentName === "Scene" || document?.constructor?.name === "Scene") return document;
		if (document?.id && byId.has(document.id)) return byId.get(document.id);
	} catch {
		return null;
	}

	return null;
}

function getSceneRegions(scene) {
	const regions = scene?.regions;
	if (!regions) return [];
	if (typeof regions.values === "function") return Array.from(regions.values());
	if (typeof regions[Symbol.iterator] === "function") return Array.from(regions);
	return [];
}

function getRegionBehaviors(region) {
	const behaviors = region?.behaviors;
	if (!behaviors) return [];
	if (typeof behaviors.values === "function") return Array.from(behaviors.values());
	if (typeof behaviors[Symbol.iterator] === "function") return Array.from(behaviors);
	return [];
}

function getElevatorStopSystem(behaviorDoc) {
	if (!behaviorDoc) return null;
	if (behaviorDoc.type && behaviorDoc.type !== FULL_BEHAVIOR_TYPE) return null;
	const system = behaviorDoc.system ?? behaviorDoc;
	if (!normalizeString(system.elevatorId)) return null;
	return system;
}

function getStopLabel(system, scene) {
	return normalizeString(system.stopLabel) || scene?.name || "Unknown Floor";
}

function normalizeString(value) {
	return typeof value === "string" ? value.trim() : "";
}

function normalizeOrder(value) {
	const order = Number(value);
	return Number.isFinite(order) ? order : 0;
}

function sameRegion(a, b) {
	if (!a || !b) return false;
	if (a.uuid && b.uuid) return a.uuid === b.uuid;
	return a.id === b.id && a.parent?.id === b.parent?.id;
}

function compareStops(a, b) {
	const orderDiff = a.stopOrder - b.stopOrder;
	if (orderDiff) return orderDiff;
	const sceneDiff = String(a.scene?.name ?? "").localeCompare(String(b.scene?.name ?? ""));
	if (sceneDiff) return sceneDiff;
	return a.stopLabel.localeCompare(b.stopLabel);
}
