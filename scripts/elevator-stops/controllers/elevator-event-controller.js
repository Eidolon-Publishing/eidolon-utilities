import { PROMPT_MODES } from "../core/constants.js";
import { getDestinationStops, getElevatorStops } from "../model/elevator-stop-index.js";

export async function handleElevatorStopEvent({
	behavior,
	event,
	scenes = globalThis.game?.scenes,
	fromUuidSyncFn = globalThis.fromUuidSync,
	canvasAnimation = globalThis.CanvasAnimation,
	chooseStop,
	teleportToken,
	shouldTeleport,
	logger = console,
	logPrefix = "[eidolon-utilities] Elevator Stop:",
} = {}) {
	const originRegion = getOriginRegion(behavior, event);
	const elevatorId = normalizeString(behavior?.elevatorId);
	if (!originRegion || !elevatorId) return { teleported: false, reason: "invalid-origin" };

	const token = event?.data?.token;
	const user = event?.user;
	const originStop = getElevatorStops({ originRegion, elevatorId, scenes, fromUuidSyncFn })
		.find((stop) => stop.isOrigin) ?? {
		region: originRegion,
		elevatorId,
		elevatorName: normalizeString(behavior?.elevatorName),
		stopLabel: normalizeString(behavior?.stopLabel) || originRegion.parent?.name || "Current Floor",
		stopOrder: Number(behavior?.stopOrder) || 0,
		scene: originRegion.parent,
		isOrigin: true,
	};
	const destinations = getDestinationStops({ originRegion, elevatorId, scenes, fromUuidSyncFn });

	if (destinations.length === 0) {
		logger.warn?.(`${logPrefix} No destination stops found for ${elevatorId}.`);
		return { teleported: false, reason: "missing-destination" };
	}

	const executableDestinations = destinations.filter((destination) =>
		shouldTeleport(token, destination.region, user)
	);
	if (executableDestinations.length === 0) {
		return { teleported: false, reason: "permission" };
	}

	if (token?.object) {
		const animation = canvasAnimation?.getAnimation?.(token.object.animationName);
		if (animation) await animation.promise;
	}

	const promptMode = normalizePromptMode(behavior?.promptMode);
	const choice = normalizeChoice(await chooseStop({
		token,
		originStop,
		stops: executableDestinations,
		promptMode,
	}));
	const destination = choice?.stop;
	if (!destination) return { teleported: false, reason: "cancelled" };

	await teleportToken(token, destination.region, user, {
		panToToken: choice.panToToken,
	});
	return {
		teleported: true,
		reason: "teleported",
		destination,
	};
}

function normalizeChoice(choice) {
	if (!choice) return null;
	if (choice.stop) return choice;
	return {
		stop: choice,
		panToToken: true,
	};
}

function getOriginRegion(behavior, event) {
	return behavior?.parent?.parent
		?? event?.region
		?? event?.data?.region
		?? null;
}

function normalizePromptMode(value) {
	return Object.values(PROMPT_MODES).includes(value) ? value : PROMPT_MODES.AUTO;
}

function normalizeString(value) {
	return typeof value === "string" ? value.trim() : "";
}
