import { parseFileTags } from "./bracket-tag-parser.js";

const AXIS_KEY_PATTERN = /^[a-z][a-z0-9_-]*$/;

export function normalizeReviewedAxes(reviewedAxes, tagCount) {
	if (!Array.isArray(reviewedAxes) || reviewedAxes.length !== tagCount) {
		throw new Error(`Reviewed axes must name all ${tagCount} bracket positions.`);
	}

	const positions = new Set();
	const keys = new Set();
	const normalized = reviewedAxes.map((axis) => {
		const position = Number(axis?.position);
		const key = typeof axis?.key === "string" ? axis.key.trim() : "";
		const label = typeof axis?.label === "string" ? axis.label.trim() : "";

		if (!Number.isInteger(position) || position < 0 || position >= tagCount) {
			throw new Error(`Reviewed axis position must be an integer from 0 to ${tagCount - 1}.`);
		}
		if (positions.has(position)) throw new Error(`Reviewed axis position ${position} is duplicated.`);
		if (!AXIS_KEY_PATTERN.test(key)) {
			throw new Error(`Reviewed axis key "${key}" must match ${AXIS_KEY_PATTERN}.`);
		}
		if (keys.has(key)) throw new Error(`Reviewed axis key "${key}" is duplicated.`);
		if (!label) throw new Error(`Reviewed axis ${position} requires a non-empty label.`);

		positions.add(position);
		keys.add(key);
		return { position, key, label };
	});

	return normalized.sort((left, right) => left.position - right.position);
}

export function applyReviewedAxes({ conventions, primaryTag, primaryConvention, tagCount, reviewedAxes }) {
	const axes = normalizeReviewedAxes(reviewedAxes, tagCount);
	const positionMap = Object.fromEntries(axes.map((axis) => [axis.position, axis.key]));
	const mappingField = tagCount >= 4 && primaryConvention.positionMap4
		? "positionMap4"
		: "positionMap";
	const convention = {
		...primaryConvention,
		[mappingField]: positionMap
	};
	conventions.set(primaryTag, convention);

	return {
		axes,
		convention,
		labelsByKey: Object.fromEntries(axes.map((axis) => [axis.key, axis.label]))
	};
}

export function buildAxisReview(files, primaryMap, reviewedAxes = null) {
	const reviewedByPosition = new Map((reviewedAxes ?? []).map((axis) => [axis.position, axis]));
	return Object.keys(primaryMap)
		.map(Number)
		.sort((left, right) => left - right)
		.map((position) => {
			const values = new Set();
			for (const file of files ?? []) {
				const tags = parseFileTags(file?.name);
				if (tags?.[position] != null) values.add(tags[position]);
			}
			const reviewed = reviewedByPosition.get(position);
			return {
				position,
				values: [...values].sort(),
				suggestedKey: primaryMap[position] ?? null,
				reviewedKey: reviewed?.key ?? null,
				reviewedLabel: reviewed?.label ?? null
			};
		});
}

export async function createProposalFingerprint(payload) {
	if (!globalThis.crypto?.subtle || typeof TextEncoder !== "function") {
		throw new Error("Web Crypto is required to fingerprint an indexing proposal.");
	}
	const bytes = new TextEncoder().encode(stableStringify(payload));
	const digest = await globalThis.crypto.subtle.digest("SHA-256", bytes);
	return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

export function assertReviewedWrite({
	dryRun,
	hasExplicitConventions,
	reviewedAxes,
	proposalFingerprint,
	currentFingerprint
}) {
	if (dryRun) return;
	if (!hasExplicitConventions && !reviewedAxes?.length) {
		throw new Error(
			"Indexing writes require manually reviewed axes. Run a dry preview, supply reviewedAxes, and preview again."
		);
	}
	if (!proposalFingerprint) {
		throw new Error(
			"Indexing writes require the proposalFingerprint returned by the reviewed dry preview."
		);
	}
	if (proposalFingerprint !== currentFingerprint) {
		throw new Error(
			"The indexing proposal changed after review. Run another dry preview and review the current axes before writing."
		);
	}
}

function stableStringify(value) {
	if (Array.isArray(value)) return `[${value.map((entry) => stableStringify(entry)).join(",")}]`;
	if (value && typeof value === "object") {
		return `{${Object.keys(value).sort().map((key) => `${JSON.stringify(key)}:${stableStringify(value[key])}`).join(",")}}`;
	}
	return JSON.stringify(value);
}
