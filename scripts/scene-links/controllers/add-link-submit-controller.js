import { addSceneLink } from "../core/flag-utils.js";
import { resolveScene } from "../core/navigation.js";
import { addBidirectionalLink } from "../core/sync.js";

export async function submitSceneLink({
	sourceScene,
	targetId,
	label,
	addReverse = false,
	reverseLabel = "",
	resolveTargetScene = resolveScene,
	addLink = addSceneLink,
	addBidirectional = addBidirectionalLink,
	notifications = globalThis.ui?.notifications
} = {}) {
	const normalizedTargetId = String(targetId ?? "").trim();
	const normalizedLabel = String(label ?? "").trim();
	const normalizedReverseLabel = String(reverseLabel ?? "").trim();

	if (!normalizedTargetId || !normalizedLabel) {
		notifications?.warn?.("Target and label are required.");
		return { success: false, reason: "missing-required" };
	}

	const targetScene = resolveTargetScene(normalizedTargetId);
	if (!targetScene) {
		notifications?.warn?.(`Scene not found: ${normalizedTargetId}`);
		return { success: false, reason: "target-not-found" };
	}

	if (addReverse && normalizedReverseLabel) {
		await addBidirectional(sourceScene, targetScene, normalizedLabel, normalizedReverseLabel);
		return { success: true, mode: "bidirectional", targetScene };
	}

	await addLink(sourceScene, { label: normalizedLabel, target: targetScene.id });
	return { success: true, mode: "single", targetScene };
}
