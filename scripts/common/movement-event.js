import { isFoundryV13OrLater } from "./foundry-compat.js";

export function isForcedMovementEvent(event) {
	const data = event?.data;
	if (!data || typeof data !== "object") return false;

	const waypoints = getMovementWaypoints(data);
	if (waypoints.length && waypoints.some((waypoint) => waypoint && typeof waypoint === "object" && "action" in waypoint)) {
		return waypoints.some((waypoint) => isForcedMovementAction(waypoint?.action));
	}

	if (isFoundryV13OrLater()) return false;

	if (data.teleport === true) return true;

	const descriptor = Object.getOwnPropertyDescriptor(data, "forced");
	if (descriptor && typeof descriptor.get !== "function") return data.forced === true;

	return false;
}

function getMovementWaypoints(data) {
	if (Array.isArray(data.waypoints)) return data.waypoints;
	if (Array.isArray(data.movement?.waypoints)) return data.movement.waypoints;
	if (Array.isArray(data.movement?.passed?.waypoints)) return data.movement.passed.waypoints;
	return [];
}

function isForcedMovementAction(action) {
	const actionName = typeof action === "string" ? action.toLowerCase() : action;
	if (actionName === "forced" || actionName === "teleport" || actionName === "displace") return true;

	const movementActions = globalThis.CONST?.TOKEN_MOVEMENT_ACTIONS ?? {};
	if (action === movementActions.FORCED || action === movementActions.TELEPORT || action === movementActions.DISPLACE) return true;

	return globalThis.CONFIG?.Token?.movement?.actions?.[action]?.teleport === true;
}
