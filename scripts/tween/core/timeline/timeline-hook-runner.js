import { ErrorPolicy } from "./constants.js";
import { failedTimelineOutcome } from "./timeline-outcomes.js";
import { createLogger } from "../../../common/observability/logger.js";

const logger = createLogger("tween.timeline.hooks");

export async function runTimelineHook(hook, phase, stepIndex, { errorPolicy = ErrorPolicy.ABORT } = {}) {
	if (!hook) return null;
	try {
		await hook();
		return null;
	} catch (err) {
		const failure = failedTimelineOutcome(err, phase, stepIndex ?? undefined);
		if (errorPolicy === ErrorPolicy.CONTINUE) {
			logger.warn("Timeline hook failed.", { phase, stepIndex: stepIndex ?? null, error: err });
		}
		return failure;
	}
}
