import { SOCKET_TYPE_SEQUENCE_CANCEL, TimelineStatus } from "./constants.js";

export function notifyTimelineRunOutcome(outcome, {
	broadcast,
	name,
	onComplete,
	onCancel,
	onError,
	emitSocket
}) {
	if (outcome.status === TimelineStatus.COMPLETED) {
		onComplete?.();
		return;
	}

	if (outcome.status === TimelineStatus.CANCELLED) {
		onCancel?.();
		if (broadcast && name) {
			emitSocket(SOCKET_TYPE_SEQUENCE_CANCEL, {
				name,
				reason: outcome.reason,
			});
		}
		return;
	}

	onError?.(outcome);
	if (broadcast && name) {
		emitSocket(SOCKET_TYPE_SEQUENCE_CANCEL, {
			name,
			reason: "failed",
		});
	}
}
