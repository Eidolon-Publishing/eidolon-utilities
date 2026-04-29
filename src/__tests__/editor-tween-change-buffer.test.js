import { describe, expect, it, vi } from "vitest";
import { applyTweenChangeToState } from "../../scripts/cinematic/controllers/editor-tween-change-controller.js";
import { EditorTweenChangeBuffer } from "../../scripts/cinematic/model/editor-tween-change-buffer.js";

describe("editor tween change buffer", () => {
	it("coalesces queued patches and flushes after the debounce timer", () => {
		const flushed = [];
		const timers = [];
		const setTimeoutFn = vi.fn((fn) => {
			timers.push(fn);
			return timers.length;
		});
		const clearTimeoutFn = vi.fn();
		const buffer = new EditorTweenChangeBuffer({
			setTimeoutFn,
			clearTimeoutFn,
			onFlush: (change) => flushed.push(change)
		});

		buffer.queue({ entryPath: "timeline.0", tweenIndex: 1, patch: { alpha: 0.5 } });
		buffer.queue({ entryPath: "timeline.0", tweenIndex: 1, patch: { x: 20 } });

		expect(buffer.hasPending).toBe(true);
		expect(clearTimeoutFn).toHaveBeenCalledWith(1);

		timers.at(-1)();

		expect(buffer.hasPending).toBe(false);
		expect(flushed).toEqual([{
			entryPath: "timeline.0",
			tweenIndex: 1,
			patch: { alpha: 0.5, x: 20 }
		}]);
	});

	it("can flush immediately and dispose pending work", () => {
		const flushed = [];
		const clearTimeoutFn = vi.fn();
		const buffer = new EditorTweenChangeBuffer({
			setTimeoutFn: () => "timer",
			clearTimeoutFn,
			onFlush: (change) => flushed.push(change)
		});

		buffer.queue({ entryPath: "timeline.0", tweenIndex: 0, patch: { alpha: 1 } });
		expect(buffer.flush()).toEqual({ entryPath: "timeline.0", tweenIndex: 0, patch: { alpha: 1 } });
		expect(flushed).toHaveLength(1);

		buffer.queue({ entryPath: "timeline.0", tweenIndex: 0, patch: { alpha: 0 } });
		buffer.dispose();

		expect(clearTimeoutFn).toHaveBeenCalled();
		expect(buffer.hasPending).toBe(false);
		expect(buffer.flush()).toBe(null);
	});
});

describe("editor tween change controller", () => {
	it("applies a buffered change to a timeline tween", () => {
		const state = {
			updateTween: vi.fn((entryIndex, tweenIndex, patch) => ({ entryIndex, tweenIndex, patch }))
		};

		expect(applyTweenChangeToState(state, {
			entryPath: "timeline.2",
			tweenIndex: 0,
			patch: { alpha: 0.25 }
		})).toEqual({
			state: { entryIndex: 2, tweenIndex: 0, patch: { alpha: 0.25 } },
			applied: true
		});
	});

	it("applies a buffered change to a branch entry tween", () => {
		const state = {
			timeline: [{
				parallel: {
					branches: [[{
						tweens: [
							{ alpha: 0 },
							{ x: 10 }
						]
					}]]
				}
			}],
			updateBranchEntry: vi.fn((entryIndex, branchIndex, branchEntryIndex, patch) => ({
				entryIndex,
				branchIndex,
				branchEntryIndex,
				patch
			}))
		};

		expect(applyTweenChangeToState(state, {
			entryPath: "timeline.0.parallel.branches.0.0",
			tweenIndex: 1,
			patch: { x: 20 }
		})).toEqual({
			state: {
				entryIndex: 0,
				branchIndex: 0,
				branchEntryIndex: 0,
				patch: {
					tweens: [
						{ alpha: 0 },
						{ x: 20 }
					]
				}
			},
			applied: true
		});
	});

	it("ignores invalid paths", () => {
		const state = {};

		expect(applyTweenChangeToState(state, {
			entryPath: "setup",
			tweenIndex: 0,
			patch: { alpha: 1 }
		})).toEqual({ state, applied: false });
	});
});
