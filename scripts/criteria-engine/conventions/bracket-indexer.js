/**
 * Bracket-tag indexer for MATT tiles.
 *
 * Parses `[Tag1, Tag2, Tag3]` filenames, builds fileIndex arrays and
 * criteria definitions. Reads tile type conventions from the hooks registry.
 */
import { setSceneCriteria } from "../../scene-criteria/core/storage.js";
import { CURRENT_SCHEMA_VERSION, getSceneEngineVersion } from "../core/constants.js";
import { markCurrentVersion } from "../core/state.js";
import { getIndexingHooks } from "../core/hooks-registry.js";
import {
	resolveConventions,
	resolvePositionMap,
	resolvePrimaryPositionMap
} from "./bracket-conventions.js";
import {
	buildCriteriaDefinitions,
	buildCriterionOrder,
	seedValuesByKey
} from "./bracket-criteria-definitions.js";
import { buildFileIndex, parseFileTags } from "./bracket-tag-parser.js";
import { indexTile } from "./bracket-tile-indexer.js";
import {
	applyReviewedAxes,
	assertReviewedWrite,
	buildAxisReview,
	createProposalFingerprint
} from "./bracket-index-review.js";
import { createLogger } from "../../common/observability/logger.js";

export { registerDefaultConventions } from "./bracket-conventions.js";
export { buildFileIndex, parseFileTags } from "./bracket-tag-parser.js";

const logger = createLogger("criteria-engine.indexer");

/**
 * Index bracket-tagged MATT tiles into per-tile `tileCriteria` selectors.
 *
 * Reads tile type conventions from the hooks registry by default.
 * Pass `options.conventions` (array) to override with one-off conventions
 * without touching the global registry.
 *
 * Falls back to indexing hooks for tiles that don't match any convention.
 */
export async function indexScene(scene, options = {}) {
	if (scene != null && typeof scene === "object" && !scene.id && !scene.tiles) {
		options = { ...scene, ...options };
		scene = null;
	}

	const { dryRun = true, force = false } = options;
	scene = scene ?? game.scenes?.viewed;
	if (!scene) throw new Error("No scene provided to indexScene.");
	if (!globalThis.Tagger) throw new Error("Tagger is required to index scene criteria.");

	if (!force && getSceneEngineVersion(scene) >= CURRENT_SCHEMA_VERSION) {
		throw new Error(
			`Scene "${scene.name}" is already criteria-indexed. Use force: true to re-index.`
		);
	}

	const callerConventions = Boolean(options.conventions);
	const conventions = resolveConventions(options.conventions);
	const taggerOpts = { sceneId: scene.id };
	let primary = resolvePrimaryConvention({ conventions, taggerOpts });
	const suggestedPrimaryMap = resolvePrimaryPositionMap(primary.convention, primary.tagCount);
	let reviewedAxes = null;
	let labelsByKey = {};
	if (options.reviewedAxes != null) {
		const reviewed = applyReviewedAxes({
			conventions,
			primaryTag: primary.tag,
			primaryConvention: primary.convention,
			tagCount: primary.tagCount,
			reviewedAxes: options.reviewedAxes
		});
		reviewedAxes = reviewed.axes;
		labelsByKey = reviewed.labelsByKey;
		primary = { ...primary, convention: reviewed.convention };
	}
	const primaryMap = resolvePrimaryPositionMap(primary.convention, primary.tagCount);
	const criterionOrder = buildCriterionOrder(primaryMap, conventions);
	const valuesByKey = seedValuesByKey(criterionOrder, conventions, {
		tagCount: primary.tagCount,
		primaryMap,
		resolvePositionMap
	});

	let tileSummary = await indexConventionTiles({
		conventions,
		taggerOpts,
		tagCount: primary.tagCount,
		primaryMap,
		valuesByKey,
		dryRun: true
	});
	await indexUnmatchedTilesWithHooks({
		scene,
		conventions,
		valuesByKey,
		dryRun: true
	});

	const criteria = buildCriteriaDefinitions(criterionOrder, valuesByKey, labelsByKey);
	const axes = buildAxisReview(primary.files, suggestedPrimaryMap, reviewedAxes);
	const inventory = collectConventionInventory({ conventions, taggerOpts });
	const proposalFingerprint = await createProposalFingerprint({
		schemaVersion: CURRENT_SCHEMA_VERSION,
		sceneId: scene.id,
		axes,
		criteria: criteria.map(({ key, label, values, default: defaultValue, order }) => ({
			key,
			label,
			values,
			default: defaultValue,
			order
		})),
		inventory
	});
	assertReviewedWrite({
		dryRun,
		hasExplicitConventions: callerConventions,
		reviewedAxes,
		proposalFingerprint: options.proposalFingerprint,
		currentFingerprint: proposalFingerprint
	});

	if (!dryRun) {
		tileSummary = await indexConventionTiles({
			conventions,
			taggerOpts,
			tagCount: primary.tagCount,
			primaryMap,
			valuesByKey,
			dryRun: false
		});
		await indexUnmatchedTilesWithHooks({
			scene,
			conventions,
			valuesByKey,
			dryRun: false
		});
		await setSceneCriteria(scene, criteria);
		await markCurrentVersion(scene);
	}

	const primarySummaryKey = primary.convention.tag.toLowerCase();
	logger.info(dryRun ? "Dry run complete." : "Indexing complete.", {
		criteria: criteria.length,
		primaryTag: primary.convention.tag.toLowerCase(),
		primaryFiles: tileSummary[primarySummaryKey]?.files ?? 0
	});

	return {
		criteria,
		state: buildDefaultState(criteria),
		tiles: tileSummary,
		overlayMode: hasOverlayTiles({ conventions, primaryConvention: primary.convention, tileSummary }),
		review: {
			status: dryRun ? "preview" : "applied",
			proposalFingerprint,
			axes,
			requiresManualAxes: !reviewedAxes && !callerConventions,
			writeRequirements: {
				reviewedAxes: !callerConventions,
				proposalFingerprint: true,
				dryRun: false
			}
		}
	};
}

function resolvePrimaryConvention({ conventions, taggerOpts }) {
	for (const [tag, convention] of conventions) {
		if (!convention.required) continue;

		const tiles = Tagger.getByTag(tag, taggerOpts) ?? [];
		if (!tiles.length) throw new Error(`No ${tag} tile found.`);
		if (convention.maxCount && tiles.length > convention.maxCount) {
			throw new Error(`Expected ${convention.maxCount} ${tag} tile(s), found ${tiles.length}.`);
		}

		const primaryTile = tiles[0];
		const files = primaryTile.getFlag("monks-active-tiles", "files");
		if (!files?.length) throw new Error(`${tag} tile has no MATT files.`);

		const sampleTags = parseFileTags(files[0]?.name);
		if (!sampleTags?.length) {
			throw new Error(`Cannot parse bracket tags from: ${files[0]?.name ?? "<unknown>"}`);
		}
		if (sampleTags.length < 3) {
			throw new Error(`Expected 3+ bracket tags, found ${sampleTags.length}.`);
		}

		return {
			tag,
			convention,
			primaryTile,
			files,
			tagCount: sampleTags.length
		};
	}

	throw new Error("No required tile convention registered. Register conventions before indexing.");
}

function collectConventionInventory({ conventions, taggerOpts }) {
	return Array.from(conventions.keys()).map((tag) => {
		const tiles = Tagger.getByTag(tag, taggerOpts) ?? [];
		return {
			tag,
			tiles: tiles.map((tile) => ({
				id: tile.id ?? tile._id ?? null,
				files: (tile.getFlag("monks-active-tiles", "files") ?? []).map((file) => file?.name ?? null)
			}))
		};
	});
}

async function indexConventionTiles({
	conventions,
	taggerOpts,
	tagCount,
	primaryMap,
	valuesByKey,
	dryRun
}) {
	const tileSummary = {};
	for (const [tag, convention] of conventions) {
		const tiles = Tagger.getByTag(tag, taggerOpts) ?? [];
		const posMap = resolvePositionMap(convention, tagCount, primaryMap);
		const summaryKey = tag.toLowerCase();
		const results = [];

		for (const tile of tiles) {
			const result = await indexTile(tile, posMap, valuesByKey, {
				dryRun,
				valueOverrides: convention.valueOverrides
			});
			if (result) results.push(result);
		}

		tileSummary[summaryKey] = convention.maxCount === 1 ? (results[0] ?? null) : results;
	}
	return tileSummary;
}

async function indexUnmatchedTilesWithHooks({ scene, conventions, valuesByKey, dryRun }) {
	const indexingHooks = getIndexingHooks();
	if (indexingHooks.length === 0) return;

	const allTiles = scene.getEmbeddedCollection("Tile") ?? [];
	const conventionTags = new Set(conventions.keys());

	for (const tile of allTiles) {
		const tileTags = globalThis.Tagger?.getTags?.(tile) ?? [];
		if (tileTags.some((tag) => conventionTags.has(tag))) continue;

		const files = tile.getFlag("monks-active-tiles", "files");
		if (!files?.length) continue;

		await indexTileWithHooks({ scene, tile, files, indexingHooks, valuesByKey, dryRun });
	}
}

async function indexTileWithHooks({ scene, tile, files, indexingHooks, valuesByKey, dryRun }) {
	for (const hook of indexingHooks) {
		try {
			const hookResult = hook(scene, tile, files);
			if (hookResult?.positionMap) {
				await indexTile(tile, hookResult.positionMap, valuesByKey, { dryRun });
				break;
			}
		} catch (error) {
			logger.warn("Indexing hook failed.", {
				sceneId: scene?.id ?? null,
				tileId: tile?.id ?? tile?._id ?? null,
				error
			});
		}
	}
}

function buildDefaultState(criteria) {
	return criteria.reduce((acc, criterion) => {
		acc[criterion.key] = criterion.default;
		return acc;
	}, {});
}

function hasOverlayTiles({ conventions, primaryConvention, tileSummary }) {
	return Array.from(conventions.keys())
		.filter((tag) => tag !== primaryConvention.tag)
		.some((tag) => {
			const summary = tileSummary[tag.toLowerCase()];
			return Array.isArray(summary) ? summary.length > 0 : Boolean(summary);
		});
}
