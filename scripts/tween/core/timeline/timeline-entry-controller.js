import { getTweenType } from "../registry.js";
import { TimelineErrorPhase } from "./constants.js";

export function createTimelineEntryPromise({
	entry,
	ctx,
	stepIndex,
	cumulativeOffsetMS,
	failedOutcome
}) {
	const tweenDef = getTweenType(entry.type);
	if (!tweenDef) {
		return {
			failure: failedOutcome(
				new Error(`TweenTimeline: unknown tween type "${entry.type}"`),
				TimelineErrorPhase.ENTRY,
				stepIndex,
				entry.type
			),
		};
	}

	const entryOpts = {
		...entry.opts,
		commit: ctx.commit,
		startEpochMS: ctx.startEpochMS + cumulativeOffsetMS,
		signal: ctx.signal,
	};
	const durationMS = entryOpts.durationMS ?? 2000;
	const promise = Promise.resolve()
		.then(() => tweenDef.execute(entry.params, entryOpts))
		.then((result) => {
			if (result === false) {
				return {
					ok: false,
					failure: failedOutcome(
						new Error("Tween entry returned false."),
						TimelineErrorPhase.ENTRY,
						stepIndex,
						entry.type
					),
				};
			}
			return { ok: true };
		})
		.catch((err) => ({
			ok: false,
			failure: failedOutcome(err, TimelineErrorPhase.ENTRY, stepIndex, entry.type),
		}));

	return { promise, durationMS };
}
