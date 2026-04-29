export function buildParallelSegment(branchFns, opts = {}, { createTimeline }) {
	const join = opts.join ?? "all";
	const overflow = opts.overflow ?? "detach";
	validateParallelOptions({ join, overflow, branchCount: branchFns.length });

	const branches = branchFns.map((fn) => {
		const sub = createTimeline();
		fn(sub);
		sub._finalizeCurrentStepForBranch();
		return sub._segmentsForBranch;
	});

	return { kind: "parallel", branches, join, overflow };
}

function validateParallelOptions({ join, overflow, branchCount }) {
	if (join !== "all" && join !== "any" && (typeof join !== "number" || join < 1 || join > branchCount)) {
		throw new Error(`parallel: join must be "all", "any", or 1..${branchCount}, got ${JSON.stringify(join)}`);
	}
	if (overflow !== "detach" && overflow !== "cancel") {
		throw new Error(`parallel: overflow must be "detach" or "cancel", got ${JSON.stringify(overflow)}`);
	}
}
