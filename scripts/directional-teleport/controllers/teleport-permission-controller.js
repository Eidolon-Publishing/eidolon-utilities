export function shouldTeleport({ token, destination, user, users = [] } = {}) {
	if (!token || !destination || !user) return false;
	const userCanTeleport =
		token.parent === destination.parent || (user.can("TOKEN_CREATE") && user.can("TOKEN_DELETE"));
	if (userCanTeleport) return Boolean(user.isSelf);

	const eligibleGMs = Array.from(users ?? []).filter(
		(candidate) =>
			candidate.active &&
			candidate.isGM &&
			candidate.can("TOKEN_CREATE") &&
			candidate.can("TOKEN_DELETE")
	);
	if (eligibleGMs.length === 0) return false;
	eligibleGMs.sort(compareTeleportExecutors);
	return Boolean(eligibleGMs[0].isSelf);
}

function compareTeleportExecutors(a, b) {
	const roleDiff = (b.role ?? 0) - (a.role ?? 0);
	if (roleDiff) return roleDiff;
	return compareUserIds(a.id, b.id);
}

function compareUserIds(a, b) {
	if (a && typeof a.compare === "function") return a.compare(b);
	return String(a ?? "").localeCompare(String(b ?? ""));
}
