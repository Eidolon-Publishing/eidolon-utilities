import { MODULE_ID } from "../../time-triggers/core/constants.js";

export class CinematicPlaybackSession {
	activeHandle = null;
	activeWalkerAbort = null;
	preSnapshot = null;
	preTargets = null;

	cancelRunning(reason) {
		if (this.activeHandle?.status === "running") this.activeHandle.cancel(reason);
		this.activeHandle = null;
		if (this.activeWalkerAbort) {
			this.activeWalkerAbort.abort(reason);
			this.activeWalkerAbort = null;
		}
	}

	cancelActiveHandle(reason) {
		if (this.activeHandle?.status === "running") this.activeHandle.cancel(reason);
		this.activeHandle = null;
	}

	setSnapshot(snapshot, targets) {
		this.preSnapshot = snapshot;
		this.preTargets = targets;
	}

	clearSnapshot() {
		this.preSnapshot = null;
		this.preTargets = null;
	}

	clearActiveRun() {
		this.activeHandle = null;
		this.activeWalkerAbort = null;
	}

	startWalker(AbortControllerClass = globalThis.AbortController) {
		const abortController = new AbortControllerClass();
		this.activeWalkerAbort = abortController;
		return abortController;
	}

	setActiveHandle(handle) {
		this.activeHandle = handle;
	}

	revert({
		applyState,
		canvas = globalThis.canvas,
		logger = globalThis.console,
	} = {}) {
		if (!this.preSnapshot || !this.preTargets) {
			logger?.warn?.(`[${MODULE_ID}] Cinematic: no snapshot available for revert.`);
			return false;
		}

		this.cancelRunning("reverted");

		try {
			applyState(this.preSnapshot, this.preTargets);
			canvas?.perception?.update?.({ refreshLighting: true, refreshVision: true });
			logger?.log?.(`[${MODULE_ID}] Cinematic: reverted to pre-cinematic state.`);
		} catch (err) {
			logger?.error?.(`[${MODULE_ID}] Cinematic: error during revert:`, err);
		}

		this.clearSnapshot();
		return true;
	}
}
