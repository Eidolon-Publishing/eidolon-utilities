import { ErrorPolicy, TimelineErrorPhase, TimelineStatus } from "./constants.js";
import {
	cancelledTimelineOutcome,
	failedTimelineOutcome,
} from "./timeline-outcomes.js";

export function executeParallelTimelineSegment({
	segment,
	ctx,
	parentOffsetMS = 0,
	errorPolicy = ErrorPolicy.ABORT,
	executeSegments,
}) {
	const { branches, join, overflow } = segment;
	const branchCount = branches.length;
	const joinTarget = join === "all" ? branchCount : join === "any" ? 1 : join;

	const branchControllers = branches.map(() => createBranchAbortController(ctx.signal));
	let completedCount = 0;
	let failedCount = 0;
	const branchResults = new Array(branchCount).fill(null);
	let branchPromises;

	return new Promise((resolveParallel) => {
		let joinResolved = false;

		const checkJoin = () => {
			if (joinResolved) return;

			if (completedCount >= joinTarget) {
				joinResolved = true;
				applyOverflow();
				resolveParallel(null);
				return;
			}

			const remaining = branchCount - completedCount - failedCount;
			if (completedCount + remaining >= joinTarget) return;

			joinResolved = true;
			applyOverflow();
			const failure = buildImpossibleJoinFailure(joinTarget, completedCount, failedCount);
			if (errorPolicy === ErrorPolicy.ABORT) {
				resolveParallel(failure);
			} else {
				ctx.errors.push(failure);
				ctx.errors.push(...getFailedBranchResults(branchResults));
				resolveParallel(null);
			}
		};

		const applyOverflow = () => {
			if (overflow === "cancel") {
				abortUnfinishedBranches(branchControllers, branchResults);
			}
			detachUnfinishedBranches(ctx.detachedPromises, branchPromises, branchResults);
		};

		branchPromises = branches.map((branchSegments, index) => {
			const branchCtx = createBranchContext(ctx, branchControllers[index].signal, parentOffsetMS);
			return executeSegments(branchSegments, branchCtx).then((result) => {
				if (result) {
					branchResults[index] = result;
					if (result.status !== TimelineStatus.CANCELLED || !branchControllers[index].signal.aborted) {
						failedCount++;
					}
				} else {
					branchResults[index] = { status: TimelineStatus.COMPLETED };
					completedCount++;
				}
				checkJoin();
			});
		});

		if (ctx.signal.aborted) {
			joinResolved = true;
			resolveParallel(cancelledTimelineOutcome(ctx.signal.reason));
			return;
		}

		ctx.signal.addEventListener("abort", () => {
			if (!joinResolved) {
				joinResolved = true;
				resolveParallel(cancelledTimelineOutcome(ctx.signal.reason));
			}
		}, { once: true });
	});
}

function createBranchAbortController(parentSignal) {
	const branchController = new AbortController();
	if (parentSignal.aborted) {
		branchController.abort(parentSignal.reason ?? "parent-aborted");
	} else {
		parentSignal.addEventListener("abort", () => {
			if (!branchController.signal.aborted) {
				branchController.abort(parentSignal.reason ?? "parent-aborted");
			}
		}, { once: true });
	}
	return branchController;
}

function createBranchContext(ctx, branchSignal, parentOffsetMS) {
	return {
		signal: branchSignal,
		commit: ctx.commit,
		startEpochMS: ctx.startEpochMS + parentOffsetMS,
		eventBus: ctx.eventBus,
		errors: ctx.errors,
		detachedPromises: ctx.detachedPromises,
	};
}

function buildImpossibleJoinFailure(joinTarget, completedCount, failedCount) {
	return failedTimelineOutcome(
		new Error(
			`parallel: join target ${joinTarget} impossible (${completedCount} completed, ${failedCount} failed)`
		),
		TimelineErrorPhase.PARALLEL
	);
}

function getFailedBranchResults(branchResults) {
	return branchResults.filter((result) => result && result.status === TimelineStatus.FAILED);
}

function abortUnfinishedBranches(branchControllers, branchResults) {
	for (let index = 0; index < branchControllers.length; index++) {
		if (!branchResults[index] && !branchControllers[index].signal.aborted) {
			branchControllers[index].abort("overflow-cancel");
		}
	}
}

function detachUnfinishedBranches(detachedPromises, branchPromises, branchResults) {
	for (let index = 0; index < branchResults.length; index++) {
		if (!branchResults[index]) {
			detachedPromises.push(branchPromises[index]);
		}
	}
}
