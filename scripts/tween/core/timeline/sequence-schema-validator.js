import { validateTweenEntry } from "../registry.js";
import { ErrorPolicy } from "./constants.js";

/**
 * Validate a sequence JSON structure. Throws on structural errors.
 * Does NOT validate individual tween type existence (types may register late).
 *
 * @param {object} data
 * @param {string} [data.name]
 * @param {"abort"|"continue"} [data.errorPolicy]
 * @param {Array} data.timeline
 */
export function validateSequenceJSON(data) {
	if (!data || typeof data !== "object") {
		throw new Error("Sequence JSON: data must be an object.");
	}
	if (!Array.isArray(data.timeline)) {
		throw new Error("Sequence JSON: 'timeline' must be an array.");
	}
	if (data.name != null && typeof data.name !== "string") {
		throw new Error("Sequence JSON: 'name' must be a string.");
	}
	if (data.errorPolicy != null && data.errorPolicy !== ErrorPolicy.ABORT && data.errorPolicy !== ErrorPolicy.CONTINUE) {
		throw new Error(`Sequence JSON: 'errorPolicy' must be "abort" or "continue".`);
	}

	validateSegmentsJSON(data.timeline, "timeline", 0);
}

function validateSegmentsJSON(segments, path, depth = 0) {
	for (let i = 0; i < segments.length; i++) {
		const segment = segments[i];
		const segPath = `${path}[${i}]`;

		if (Array.isArray(segment)) {
			validateStepSegmentJSON(segment, segPath);
			continue;
		}

		if (typeof segment !== "object") {
			throw new Error(`Sequence JSON: ${segPath} must be a step array or an object.`);
		}

		if (segment.delay !== undefined) {
			validateDelaySegmentJSON(segment, segPath);
			continue;
		}

		if (segment.await !== undefined) {
			validateAwaitSegmentJSON(segment, segPath);
			continue;
		}

		if (segment.emit !== undefined) {
			validateEmitSegmentJSON(segment, segPath);
			continue;
		}

		if (segment.parallel !== undefined) {
			validateParallelSegmentJSON(segment.parallel, segPath, depth);
			continue;
		}

		throw new Error(`Sequence JSON: ${segPath} is not a recognized segment (step array, delay, await, emit, or parallel).`);
	}
}

function validateStepSegmentJSON(segment, segPath) {
	if (segment.length === 0) {
		throw new Error(`Sequence JSON: ${segPath} is an empty step.`);
	}
	for (let j = 0; j < segment.length; j++) {
		const entry = segment[j];
		if (!entry || typeof entry !== "object") {
			throw new Error(`Sequence JSON: ${segPath}[${j}] must be an object.`);
		}
		if (typeof entry.type !== "string" || !entry.type) {
			throw new Error(`Sequence JSON: ${segPath}[${j}].type must be a non-empty string.`);
		}
		if (entry.params != null && typeof entry.params !== "object") {
			throw new Error(`Sequence JSON: ${segPath}[${j}].params must be an object.`);
		}
		if (entry.opts != null && typeof entry.opts !== "object") {
			throw new Error(`Sequence JSON: ${segPath}[${j}].opts must be an object.`);
		}
		if (entry.detach != null && typeof entry.detach !== "boolean") {
			throw new Error(`Sequence JSON: ${segPath}[${j}].detach must be a boolean.`);
		}
	}
}

function validateDelaySegmentJSON(segment, segPath) {
	if (typeof segment.delay !== "number" || segment.delay < 0) {
		throw new Error(`Sequence JSON: ${segPath}.delay must be a non-negative number.`);
	}
}

function validateAwaitSegmentJSON(segment, segPath) {
	const awaitConfig = segment.await;
	if (!awaitConfig || typeof awaitConfig !== "object") {
		throw new Error(`Sequence JSON: ${segPath}.await must be an object.`);
	}
	if (typeof awaitConfig.event !== "string" || !awaitConfig.event) {
		throw new Error(`Sequence JSON: ${segPath}.await.event must be a non-empty string.`);
	}
	if (awaitConfig.event === "signal" && (typeof awaitConfig.name !== "string" || !awaitConfig.name)) {
		throw new Error(`Sequence JSON: ${segPath}.await signal requires a non-empty "name".`);
	}
	if (awaitConfig.event === "keypress" && awaitConfig.key != null && typeof awaitConfig.key !== "string") {
		throw new Error(`Sequence JSON: ${segPath}.await keypress "key" must be a string.`);
	}
	if (awaitConfig.timeout != null && (typeof awaitConfig.timeout !== "number" || awaitConfig.timeout <= 0)) {
		throw new Error(`Sequence JSON: ${segPath}.await.timeout must be a positive number.`);
	}
}

function validateEmitSegmentJSON(segment, segPath) {
	if (typeof segment.emit !== "string" || !segment.emit) {
		throw new Error(`Sequence JSON: ${segPath}.emit must be a non-empty string.`);
	}
}

function validateParallelSegmentJSON(parallel, segPath, depth) {
	if (depth >= 8) {
		throw new Error(`Sequence JSON: ${segPath} exceeds maximum parallel nesting depth of 8.`);
	}
	if (!parallel || typeof parallel !== "object") {
		throw new Error(`Sequence JSON: ${segPath}.parallel must be an object.`);
	}
	if (!Array.isArray(parallel.branches) || parallel.branches.length === 0) {
		throw new Error(`Sequence JSON: ${segPath}.parallel.branches must be a non-empty array.`);
	}

	const join = parallel.join ?? "all";
	if (join !== "all" && join !== "any") {
		if (typeof join !== "number" || !Number.isInteger(join) || join < 1 || join > parallel.branches.length) {
			throw new Error(`Sequence JSON: ${segPath}.parallel.join must be "all", "any", or 1..${parallel.branches.length}.`);
		}
	}

	const overflow = parallel.overflow ?? "detach";
	if (overflow !== "detach" && overflow !== "cancel") {
		throw new Error(`Sequence JSON: ${segPath}.parallel.overflow must be "detach" or "cancel".`);
	}

	for (let b = 0; b < parallel.branches.length; b++) {
		const branch = parallel.branches[b];
		if (!Array.isArray(branch)) {
			throw new Error(`Sequence JSON: ${segPath}.parallel.branches[${b}] must be an array.`);
		}
		validateSegmentsJSON(branch, `${segPath}.parallel.branches[${b}]`, depth + 1);
	}
}

export function validateSequenceSemantics(data) {
	validateSequenceJSON(data);
	validateSegmentsSemantics(data.timeline, "timeline");
}

function validateSegmentsSemantics(segments, path) {
	for (let i = 0; i < segments.length; i++) {
		const segment = segments[i];
		const segPath = `${path}[${i}]`;

		if (Array.isArray(segment)) {
			for (let j = 0; j < segment.length; j++) {
				const entry = segment[j];
				try {
					validateTweenEntry(entry.type, entry.params ?? {});
				} catch (err) {
					throw new Error(`Sequence JSON: ${segPath}[${j}] failed semantic validation: ${err.message}`);
				}
			}
		} else if (segment.parallel) {
			for (let b = 0; b < segment.parallel.branches.length; b++) {
				validateSegmentsSemantics(segment.parallel.branches[b], `${segPath}.parallel.branches[${b}]`);
			}
		}
	}
}
