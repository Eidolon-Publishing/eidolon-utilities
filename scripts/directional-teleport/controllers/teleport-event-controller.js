export async function handleDirectionalTeleportEvent({
	behavior,
	event,
	fromUuidSyncFn,
	RegionDocumentClass,
	canvasAnimation,
	confirmDialog,
	teleportToken,
	shouldTeleport,
	logger = console,
	logPrefix = "[eidolon-utilities] Directional Teleport:"
} = {}) {
	const destination = fromUuidSyncFn?.(behavior?.destination);
	if (!(destination instanceof RegionDocumentClass)) {
		logger.error(`${logPrefix} ${behavior?.destination} does not exist`);
		return { teleported: false, reason: "missing-destination" };
	}

	const token = event?.data?.token;
	const user = event?.user;
	if (!shouldTeleport(token, destination, user)) {
		return { teleported: false, reason: "permission" };
	}

	if (token.object) {
		const animation = canvasAnimation?.getAnimation?.(token.object.animationName);
		if (animation) await animation.promise;
	}

	if (behavior?.choice && user?.isSelf) {
		const confirmed = await confirmDialog(token, destination);
		if (!confirmed) return { teleported: false, reason: "cancelled" };
	}

	await teleportToken(token, destination, user);
	return { teleported: true, reason: "teleported" };
}
