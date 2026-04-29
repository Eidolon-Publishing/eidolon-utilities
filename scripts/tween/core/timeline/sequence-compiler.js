import { TweenTimeline } from "./TweenTimeline.js";
import { validateSequenceJSON, validateSequenceSemantics } from "./sequence-schema-validator.js";

/**
 * Compile a validated sequence JSON into a TweenTimeline instance.
 *
 * @param {object} data  Validated sequence JSON
 * @param {object} [opts]
 * @param {boolean} [opts.validateSemantics]
 * @returns {TweenTimeline}
 */
export function compileSequence(data, opts = {}) {
	validateSequenceJSON(data);
	if (opts.validateSemantics) {
		validateSequenceSemantics(data);
	}

	const tl = new TweenTimeline();

	if (data.name) tl.name(data.name);
	if (data.errorPolicy) tl.errorPolicy(data.errorPolicy);

	compileSegments(data.timeline, tl);

	return tl;
}

function compileSegments(segments, tl) {
	for (const segment of segments) {
		if (Array.isArray(segment)) {
			const step = tl.step();
			for (const entry of segment) {
				step.add(entry.type, entry.params ?? {}, entry.opts);
				if (entry.detach) step.detach();
			}
			continue;
		}

		if (segment.delay !== undefined) {
			tl.delay(segment.delay);
			continue;
		}

		if (segment.await !== undefined) {
			tl.await(segment.await);
			continue;
		}

		if (segment.emit !== undefined) {
			tl.emit(segment.emit);
			continue;
		}

		if (segment.parallel !== undefined) {
			const par = segment.parallel;
			const branchFns = par.branches.map((branchSegments) => {
				return (sub) => compileSegments(branchSegments, sub);
			});
			tl.parallel(branchFns, {
				join: par.join ?? "all",
				overflow: par.overflow ?? "detach",
			});
		}
	}
}
