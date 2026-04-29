import { MODULE_ID } from "../../time-triggers/core/constants.js";
import { createLogger } from "../../common/observability/logger.js";
import { CURRENT_CINEMATIC_VERSION } from "./cinematic-state-migrations.js";
import {
	migrateCinematicV3ToV4,
	migrateCinematicV4ToV5
} from "./cinematic-state-migrations.js";
import {
	emptyCinematic,
	emptyCinematicSegment,
	emptyCinematicState,
	getInitialSegmentName,
	isCinematicFlagStale,
	migrateCinematicFlagData
} from "./cinematic-state-structure.js";
import {
	addSegmentToCinematic,
	removeSegmentFromCinematic,
	renameSegmentInCinematic,
	switchActiveSegment
} from "./cinematic-segment-mutations.js";
import {
	addCinematicToList,
	removeCinematicFromList,
	renameCinematicInList,
	switchActiveCinematic
} from "./cinematic-list-mutations.js";
import {
	patchActiveCinematic,
	patchActiveSegment
} from "./cinematic-state-patching.js";
import {
	addActiveParallelBranch,
	addActiveParallelBranchEntry,
	addDelayEntry,
	addEmitEntry,
	addParallelEntry,
	addSoundEntry,
	addStepEntry,
	addStopSoundEntry,
	addTweenToActiveEntry,
	moveActiveParallelBranchEntry,
	moveActiveTimelineEntry,
	removeActiveEntryTween,
	removeActiveParallelBranch,
	removeActiveParallelBranchEntry,
	removeActiveTimelineEntry,
	updateActiveEntryTween,
	updateActiveParallelBranchEntry,
	updateActiveStepDuration,
	updateActiveTimelineEntry
} from "./cinematic-state-timeline-actions.js";

const logger = createLogger("cinematic.state");
const CURRENT_VERSION = CURRENT_CINEMATIC_VERSION;

/**
 * Immutable state wrapper for cinematic flag data.
 * Every mutation returns a new CinematicState, making undo trivial later.
 *
 * v5 flag shape:
 * {
 *   version: 4,
 *   cinematics: {
 *     "intro": {
 *       trigger, tracking, synchronized,
 *       entry: "main",
 *       segments: {
 *         "main": { gate?, setup?, landing?, timeline, next? }
 *       }
 *     }
 *   }
 * }
 */
export class CinematicState {
	#data;
	#activeCinematicName;
	#activeSegmentName;
	#loadedHash;

	constructor(data = null, { loadedHash = null, cinematicName = "default", segmentName = null } = {}) {
		this.#data = data ?? CinematicState.empty();
		this.#activeCinematicName = cinematicName;
		this.#loadedHash = loadedHash;
		this.#activeSegmentName = getInitialSegmentName(this.#data, this.#activeCinematicName, segmentName);
	}

	static empty() {
		return emptyCinematicState();
	}

	static emptyCinematic() {
		return emptyCinematic();
	}

	static emptySegment() {
		return emptyCinematicSegment();
	}

	static migrateV3toV4(v3Data) {
		return migrateCinematicV3ToV4(v3Data);
	}

	static migrateV4toV5(v4Data) {
		return migrateCinematicV4ToV5(v4Data);
	}

	static fromScene(scene, cinematicName = "default") {
		const flag = scene?.getFlag(MODULE_ID, "cinematic");
		const { data, loadedHash } = migrateCinematicFlagData(flag, { clone: foundry.utils.deepClone });
		return new CinematicState(data, { loadedHash, cinematicName });
	}

	/**
	 * Check if the scene's cinematic flag has been modified since this state was loaded.
	 * @param {object} scene  The Foundry scene document
	 * @returns {boolean} true if scene data differs from what was loaded
	 */
	isStale(scene) {
		const currentFlag = scene?.getFlag(MODULE_ID, "cinematic");
		return isCinematicFlagStale({
			loadedHash: this.#loadedHash,
			currentFlag,
			objectsEqual: foundry.utils.objectsEqual,
		});
	}

	// ── Active cinematic accessor ─────────────────────────────────────────

	get #active() {
		return this.#data.cinematics[this.#activeCinematicName];
	}

	// ── Read ──────────────────────────────────────────────────────────────

	get data() { return this.#data; }
	get trigger() { return this.#active.trigger; }
	get tracking() { return this.#active.tracking; }
	get synchronized() { return this.#active.synchronized ?? false; }
	get activeCinematicName() { return this.#activeCinematicName; }

	// ── Segment accessors ────────────────────────────────────────────────

	get segments() { return this.#active.segments; }
	get entry() { return this.#active.entry; }
	get activeSegmentName() { return this.#activeSegmentName; }

	get activeSegment() {
		return this.#active.segments?.[this.#activeSegmentName] ?? null;
	}

	// ── Compatibility bridge: route through active segment ───────────────

	get timeline() { return this.activeSegment?.timeline ?? []; }
	get setup() { return this.activeSegment?.setup ?? {}; }
	get landing() { return this.activeSegment?.landing ?? {}; }
	get isEmpty() { return !this.activeSegment?.timeline?.length; }

	// ── Multi-cinematic management ────────────────────────────────────────

	listCinematicNames() {
		return Object.keys(this.#data.cinematics);
	}

	switchCinematic(name) {
		const result = switchActiveCinematic(this.#data, name, { clone: foundry.utils.deepClone });
		return this.#fromMutationResult(result);
	}

	addCinematic(name) {
		const result = addCinematicToList(this.#data, name, { clone: foundry.utils.deepClone });
		return this.#fromMutationResult(result);
	}

	removeCinematic(name) {
		const result = removeCinematicFromList(this.#data, this.#activeCinematicName, name, { clone: foundry.utils.deepClone });
		return this.#fromMutationResult(result);
	}

	renameCinematic(oldName, newName) {
		const result = renameCinematicInList(this.#data, this.#activeCinematicName, this.#activeSegmentName, oldName, newName, { clone: foundry.utils.deepClone });
		return this.#fromMutationResult(result);
	}

	// ── Cinematic-level mutations ─────────────────────────────────────────

	setTrigger(trigger) { return this.#cloneActive({ trigger }); }
	setTracking(tracking) { return this.#cloneActive({ tracking }); }
	setSynchronized(synchronized) { return this.#cloneActive({ synchronized }); }

	// ── Segment-level mutations (setup/landing now live on segments) ──────

	setSetup(setup) { return this.#cloneActiveSegment({ setup }); }
	setLanding(landing) { return this.#cloneActiveSegment({ landing }); }

	// ── Segment management methods ────────────────────────────────────────

	switchSegment(name) {
		const result = switchActiveSegment(this.#data, this.#activeCinematicName, name, { clone: foundry.utils.deepClone });
		return this.#fromMutationResult(result);
	}

	addSegment(name, afterSegmentName = null) {
		const result = addSegmentToCinematic(this.#data, this.#activeCinematicName, name, afterSegmentName, { clone: foundry.utils.deepClone });
		return this.#fromMutationResult(result);
	}

	removeSegment(name) {
		const result = removeSegmentFromCinematic(this.#data, this.#activeCinematicName, this.#activeSegmentName, name, { clone: foundry.utils.deepClone });
		return this.#fromMutationResult(result);
	}

	renameSegment(oldName, newName) {
		const result = renameSegmentInCinematic(this.#data, this.#activeCinematicName, this.#activeSegmentName, oldName, newName, { clone: foundry.utils.deepClone });
		return this.#fromMutationResult(result);
	}

	setSegmentGate(gate) {
		return this.#cloneActiveSegment({ gate: gate ?? undefined });
	}

	setSegmentNext(next) {
		return this.#cloneActiveSegment({ next: next ?? undefined });
	}

	setSegmentSetup(setup) {
		return this.#cloneActiveSegment({ setup });
	}

	setSegmentLanding(landing) {
		return this.#cloneActiveSegment({ landing });
	}

	listSegmentNames() {
		return Object.keys(this.#active.segments ?? {});
	}

	// ── Timeline entry mutations (scoped to active segment) ──────────────

	addStep(index = -1) {
		return this.#timelineAction(addStepEntry, index);
	}

	addDelay(index = -1, ms = 1000) {
		return this.#timelineAction(addDelayEntry, index, ms);
	}

	addAwait(index = -1, config = null) {
		logger.warn("CinematicState.addAwait() is deprecated; use segment gates instead.");
		return this;
	}

	addEmit(index = -1, signal = "") {
		return this.#timelineAction(addEmitEntry, index, signal);
	}

	addParallel(index = -1) {
		return this.#timelineAction(addParallelEntry, index);
	}

	addTransitionTo(index = -1, config = null) {
		logger.warn("CinematicState.addTransitionTo() is deprecated; use segment next edges instead.");
		return this;
	}

	addSound(index = -1, config = null) {
		return this.#timelineAction(addSoundEntry, index, config);
	}

	addStopSound(index = -1, id = "") {
		return this.#timelineAction(addStopSoundEntry, index, id);
	}

	moveEntry(fromIndex, toIndex) {
		return this.#timelineAction(moveActiveTimelineEntry, fromIndex, toIndex);
	}

	removeEntry(index) {
		return this.#timelineAction(removeActiveTimelineEntry, index);
	}

	updateEntry(index, patch) {
		return this.#timelineAction(updateActiveTimelineEntry, index, patch);
	}

	// ── Tween mutations ──────────────────────────────────────────────────

	addTween(entryIndex, tween = null) {
		return this.#timelineAction(addTweenToActiveEntry, entryIndex, tween);
	}

	updateTween(entryIndex, tweenIndex, patch) {
		return this.#timelineAction(updateActiveEntryTween, entryIndex, tweenIndex, patch);
	}

	removeTween(entryIndex, tweenIndex) {
		return this.#timelineAction(removeActiveEntryTween, entryIndex, tweenIndex);
	}

	updateStepDuration(entryIndex, duration) {
		return this.#timelineAction(updateActiveStepDuration, entryIndex, duration);
	}

	// ── Parallel branch mutations ────────────────────────────────────────

	addBranch(entryIndex) {
		return this.#timelineAction(addActiveParallelBranch, entryIndex);
	}

	removeBranch(entryIndex, branchIndex) {
		return this.#timelineAction(removeActiveParallelBranch, entryIndex, branchIndex);
	}

	addBranchEntry(entryIndex, branchIndex, branchEntry = null) {
		return this.#timelineAction(addActiveParallelBranchEntry, entryIndex, branchIndex, branchEntry);
	}

	removeBranchEntry(entryIndex, branchIndex, branchEntryIndex) {
		return this.#timelineAction(removeActiveParallelBranchEntry, entryIndex, branchIndex, branchEntryIndex);
	}

	updateBranchEntry(entryIndex, branchIndex, branchEntryIndex, patch) {
		return this.#timelineAction(updateActiveParallelBranchEntry, entryIndex, branchIndex, branchEntryIndex, patch);
	}

	moveBranchEntry(entryIndex, branchIndex, fromIndex, toIndex) {
		return this.#timelineAction(moveActiveParallelBranchEntry, entryIndex, branchIndex, fromIndex, toIndex);
	}

	// ── Persistence ──────────────────────────────────────────────────────

	async save(scene) {
		const data = { ...foundry.utils.deepClone(this.#data), version: CURRENT_VERSION };
		await scene.setFlag(MODULE_ID, "cinematic", data);
	}

	/** Returns the active cinematic's data (for validation/export). */
	toJSON() {
		return foundry.utils.deepClone(this.#active);
	}

	/** Returns the entire v4 flag structure. */
	toFullJSON() {
		return foundry.utils.deepClone(this.#data);
	}

	// ── Internal ─────────────────────────────────────────────────────────

	/** Clone the full state with a patch to the active cinematic (cinematic-level props). */
	#cloneActive(patch) {
		const result = patchActiveCinematic(this.#data, this.#activeCinematicName, patch, { clone: foundry.utils.deepClone });
		return this.#fromMutationResult(result);
	}

	/** Clone the full state with a patch to the active segment within the active cinematic. */
	#cloneActiveSegment(patch) {
		const result = patchActiveSegment(this.#data, this.#activeCinematicName, this.#activeSegmentName, patch, { clone: foundry.utils.deepClone });
		return this.#fromMutationResult(result);
	}

	#timelineAction(action, ...args) {
		return this.#fromMutationResult(action(
			this.#data,
			this.#activeCinematicName,
			this.#activeSegmentName,
			...args,
			{ clone: foundry.utils.deepClone },
		));
	}

	#fromMutationResult(result) {
		if (!result) return this;
		return new CinematicState(result.data, {
			loadedHash: this.#loadedHash,
			cinematicName: result.activeCinematicName ?? this.#activeCinematicName,
			segmentName: result.activeSegmentName ?? this.#activeSegmentName,
		});
	}
}
