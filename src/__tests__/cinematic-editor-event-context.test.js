import { describe, expect, it, vi } from "vitest";
import { createCinematicEditorEventContext } from "../../scripts/cinematic/controllers/cinematic-editor-event-context.js";

function makeContext(overrides = {}) {
	const values = {
		state: {
			activeSegmentName: "main",
			timeline: [{ id: "entry" }],
			addSegment: vi.fn(() => "add-result"),
			removeSegment: vi.fn(() => "remove-result"),
			renameSegment: vi.fn(() => "rename-result"),
			setSegmentGate: vi.fn(() => "gate-result"),
			setSegmentNext: vi.fn(() => "next-result")
		},
		selectedPath: "timeline.0",
		scene: { id: "scene-a" },
		expandedTweens: new Set(["timeline.0.tweens.0"]),
		insertMenuState: { insertIndex: 1, lane: "main" },
		...overrides.values
	};
	const calls = {
		mutate: vi.fn((fn) => fn(values.state)),
		setSelectedPath: vi.fn(),
		render: vi.fn(),
		switchCinematic: vi.fn(),
		selectSegment: vi.fn(),
		queueTweenChange: vi.fn(),
		flushTweenChanges: vi.fn(),
		flushTweenChangesImmediate: vi.fn(),
		showInsertMenu: vi.fn(),
		hideInsertMenu: vi.fn(),
		save: vi.fn(),
		play: vi.fn(),
		resetTracking: vi.fn(),
		exportJSON: vi.fn(),
		validate: vi.fn(),
		undo: vi.fn(),
		redo: vi.fn(),
		importJSON: vi.fn(),
		...overrides.calls
	};
	const context = createCinematicEditorEventContext({
		getState: () => values.state,
		getSelectedPath: () => values.selectedPath,
		getScene: () => values.scene,
		getExpandedTweens: () => values.expandedTweens,
		getInsertMenuState: () => values.insertMenuState,
		...calls
	});
	return { calls, context, values };
}

describe("cinematic editor event context", () => {
	it("exposes dynamic read-only editor state to event binders", () => {
		const { context, values } = makeContext();

		expect(context.state).toBe(values.state);
		expect(context.selectedPath).toBe("timeline.0");
		expect(context.scene).toBe(values.scene);
		expect(context.expandedTweens).toBe(values.expandedTweens);
		expect(context.insertMenuState).toEqual({ insertIndex: 1, lane: "main" });

		values.selectedPath = "landing";
		expect(context.selectedPath).toBe("landing");
	});

	it("delegates segment mutation helpers through the mutate callback", () => {
		const { calls, context, values } = makeContext();

		expect(context.addSegment("outro")).toBe("add-result");
		expect(context.removeSegment("intro")).toBe("remove-result");
		expect(context.renameSegment("intro", "main")).toBe("rename-result");
		expect(context.setSegmentGate({ event: "tile-click" })).toBe("gate-result");
		expect(context.setSegmentNext("outro")).toBe("next-result");

		expect(calls.mutate).toHaveBeenCalledTimes(5);
		expect(values.state.addSegment).toHaveBeenCalledWith("outro", "main");
		expect(values.state.removeSegment).toHaveBeenCalledWith("intro");
		expect(values.state.renameSegment).toHaveBeenCalledWith("intro", "main");
		expect(values.state.setSegmentGate).toHaveBeenCalledWith({ event: "tile-click" });
		expect(values.state.setSegmentNext).toHaveBeenCalledWith("outro");
	});

	it("exposes path utilities and delegates action callbacks", () => {
		const { calls, context, values } = makeContext();

		expect(context.parseEntryPath("timeline.0")).toEqual({ type: "timeline", index: 0 });
		expect(context.getEntryAtPath("timeline.0")).toBe(values.state.timeline[0]);

		context.setSelectedPath("setup");
		context.queueTweenChange(0, { alpha: 1 });
		context.flushTweenChanges();
		context.flushTweenChangesImmediate();
		context.showInsertMenu("el", 1, "main");
		context.hideInsertMenu();
		context.save();
		context.play();
		context.resetTracking();
		context.exportJSON();
		context.validate();
		context.importJSON();
		context.undo();
		context.redo();

		expect(calls.setSelectedPath).toHaveBeenCalledWith("setup");
		expect(calls.queueTweenChange).toHaveBeenCalledWith(0, { alpha: 1 });
		expect(calls.flushTweenChanges).toHaveBeenCalled();
		expect(calls.flushTweenChangesImmediate).toHaveBeenCalled();
		expect(calls.showInsertMenu).toHaveBeenCalledWith("el", 1, "main");
		expect(calls.hideInsertMenu).toHaveBeenCalled();
		expect(calls.save).toHaveBeenCalled();
		expect(calls.play).toHaveBeenCalled();
		expect(calls.resetTracking).toHaveBeenCalled();
		expect(calls.exportJSON).toHaveBeenCalled();
		expect(calls.validate).toHaveBeenCalled();
		expect(calls.importJSON).toHaveBeenCalled();
		expect(calls.undo).toHaveBeenCalled();
		expect(calls.redo).toHaveBeenCalled();
	});
});
