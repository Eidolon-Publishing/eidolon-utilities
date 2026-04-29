/**
 * Configurable tile animation system for cinematic await providers.
 *
 * Provides a behaviour registry (Map-based, matching existing tween/await patterns)
 * and a TileAnimator class that manages per-tile animation lifecycles with
 * state transitions (idle/hover/dim).
 *
 * Animation config lives in the cinematic await entry:
 *   { await: { event: "tile-click", target: "tag:door-icon", animation: { idle: ["float", "glow"], hover: ["scale"] } } }
 *
 * Each behaviour is a factory: (placeable, opts) => { update(dt), detach() }
 */

import "./behaviours/built-in-behaviours.js";
import { normalizeConfig } from "./model/animation-config.js";
import { getAnimationTarget } from "./model/animation-target.js";
import {
	captureAnimationTargetState,
	restoreAnimationTargetState
} from "./model/animation-target-state.js";
import {
	getBehaviour,
	listBehaviourNames,
	registerBehaviour
} from "./model/behaviour-registry.js";
import {
	applyTileAnimationBlendFrame,
	captureTileAnimationBlendStart
} from "./model/tile-animation-blend.js";
import {
	createBehaviourInstances,
	resolveAnimationStateEntries
} from "./model/tile-animation-behaviour-instances.js";
import { transitionTileAnimationState } from "./controllers/tile-animation-transition-controller.js";
import { createLogger } from "../common/observability/logger.js";

const logger = createLogger("cinematic.tile-animator");

export { normalizeConfig } from "./model/animation-config.js";
export { getAnimationTarget } from "./model/animation-target.js";
export {
	getBehaviour,
	listBehaviourNames,
	registerBehaviour
} from "./model/behaviour-registry.js";

// ── TileAnimator ─────────────────────────────────────────────────────────

/**
 * Manages one tile's animation lifecycle across states.
 *
 * Holds current state (idle/hover/dim), active behaviour instances,
 * and a single PIXI ticker callback.
 */
export class TileAnimator {
	#placeable;
	#config;
	#currentState = null;
	#activeBehaviours = [];
	#alwaysBehaviours = [];
	#tickerFn = null;
	#canonicalState = null;
	#blendFrom = null;
	#blendElapsed = 0;

	/** Frames over which state transitions are blended (easeOutCubic). */
	static BLEND_FRAMES = 8;

	/**
	 * @param {PlaceableObject} placeable
	 * @param {object|undefined} animationConfig  Raw animation config from the await entry
	 */
	constructor(placeable, animationConfig) {
		this.#placeable = placeable;
		this.#config = normalizeConfig(animationConfig);
	}

	/** Current animation state name. */
	get state() {
		return this.#currentState;
	}

	/**
	 * Start animating in the given state.
	 * @param {string} [state="idle"]
	 */
	start(state = "idle") {
		// Record desired state immediately so setState() can update it
		// before the deferred init runs.
		this.#currentState = state;

		this.#tickerFn = (dt) => {
			// Guard: if the PIXI object has been destroyed (scene teardown),
			// bail out and self-remove to prevent accessing null transform.
			if (this.#placeable.destroyed || !this.#placeable.transform) {
				this.detach();
				return;
			}

			// Deferred init: capture canonical and attach behaviours on the
			// first tick, after Foundry's render pipeline has positioned the
			// mesh. Capturing at canvasReady time is too early — mesh.position
			// is still (0,0) before the first render pass.
			if (!this.#canonicalState) {
				this.#captureCanonical();
				if (!this.#canonicalState) return; // target not available yet
				this.#attachAlwaysBehaviours();
				this.#attachBehaviours(this.#currentState);
				return;
			}

			// During blend: restore canonical before updates so behaviours
			// compute on a clean slate (prevents blend feedback loop)
			if (this.#blendFrom) this.#restoreCanonical();
			// Always behaviours run first, then state behaviours layer on top
			for (const b of this.#alwaysBehaviours) b.update(dt);
			for (const b of this.#activeBehaviours) b.update(dt);
			this.#applyBlend(dt);
		};
		canvas.app.ticker.add(this.#tickerFn);
	}

	/**
	 * Transition to a new state. Behaviours shared between old and new state
	 * (matched by name) are kept alive — only the diff is detached/attached.
	 * Mesh is restored to canonical before constructing new behaviours so they
	 * always capture clean "original" values (no drift). A short blend smooths
	 * the visual transition so the canonical restore isn't visible.
	 * No-op if already in the requested state.
	 * @param {string} state
	 */
	setState(state) {
		if (state === this.#currentState) return;

		// If deferred init hasn't run yet, just update the target state
		// so the first-tick init uses the latest desired state.
		if (!this.#canonicalState) {
			this.#currentState = state;
			return;
		}

		const next = transitionTileAnimationState({
			placeable: this.#placeable,
			config: this.#config,
			currentState: this.#currentState,
			nextState: state,
			activeBehaviours: this.#activeBehaviours,
			canonicalState: this.#canonicalState,
			captureBlendStart: () => this.#captureBlendStart(),
			restoreCanonical: () => this.#restoreCanonical()
		});
		if (this.#blendFrom) {
			const f = this.#blendFrom;
			logger.debug("Captured tile animation blend start.", {
				x: f.x,
				y: f.y,
				scaleX: f.scaleX,
				scaleY: f.scaleY,
				alpha: f.alpha
			});
		}

		this.#currentState = next.currentState;
		this.#activeBehaviours = next.activeBehaviours;
	}

	/**
	 * Full cleanup — detach all behaviours, restore canonical, and remove ticker.
	 */
	detach() {
		const isDestroyed = this.#placeable.destroyed || !this.#placeable.transform;
		if (!isDestroyed) {
			this.#detachBehaviours();
			this.#detachAlwaysBehaviours();
			this.#restoreCanonical();
		} else {
			// Placeable is destroyed — PIXI children are already gone.
			// Just clear references without touching any PIXI objects.
			this.#activeBehaviours = [];
			this.#alwaysBehaviours = [];
		}
		this.#blendFrom = null;
		this.#currentState = null;
		if (this.#tickerFn) {
			canvas.app?.ticker?.remove(this.#tickerFn);
			this.#tickerFn = null;
		}
	}

	// ── Private ──────────────────────────────────────────────────────────

	#captureCanonical() {
		const mesh = getAnimationTarget(this.#placeable);
		this.#canonicalState = captureAnimationTargetState(mesh);
	}

	#restoreCanonical() {
		const mesh = getAnimationTarget(this.#placeable);
		restoreAnimationTargetState(mesh, this.#canonicalState);
	}

	/**
	 * Snapshot the current (animated) mesh values so the transition blend
	 * can lerp FROM here toward the new state's computed values.
	 */
	#captureBlendStart() {
		const { blendFrom, blendElapsed } = captureTileAnimationBlendStart(this.#placeable);
		this.#blendFrom = blendFrom;
		this.#blendElapsed = blendElapsed;
	}

	/**
	 * After behaviours compute the new state's mesh values, blend from the
	 * pre-transition snapshot toward those values over BLEND_FRAMES using
	 * easeOutCubic. This hides the canonical-restore snap entirely.
	 */
	#applyBlend(dt) {
		const next = applyTileAnimationBlendFrame({
			placeable: this.#placeable,
			blendFrom: this.#blendFrom,
			blendElapsed: this.#blendElapsed,
			dt,
			blendFrames: TileAnimator.BLEND_FRAMES
		});
		this.#blendFrom = next.blendFrom;
		this.#blendElapsed = next.blendElapsed;
	}

	#attachBehaviours(state) {
		this.#currentState = state;
		this.#activeBehaviours.push(
			...createBehaviourInstances({
				entries: resolveAnimationStateEntries(this.#config, state),
				placeable: this.#placeable
			})
		);
	}

	#detachBehaviours() {
		for (const b of this.#activeBehaviours) b.detach();
		this.#activeBehaviours = [];
	}

	#attachAlwaysBehaviours() {
		this.#alwaysBehaviours.push(
			...createBehaviourInstances({
				entries: this.#config.always ?? [],
				placeable: this.#placeable,
				unknownPrefix: "unknown always behaviour"
			})
		);
	}

	#detachAlwaysBehaviours() {
		for (const b of this.#alwaysBehaviours) b.detach();
		this.#alwaysBehaviours = [];
	}
}
