import { describe, expect, it } from "vitest";
import { EditorHistoryStack } from "../../scripts/cinematic/model/editor-history.js";

describe("editor history stack", () => {
	it("walks undo and redo through immutable state snapshots", () => {
		const history = new EditorHistoryStack();

		history.record("a");
		history.record("b");

		expect(history.canUndo).toBe(true);
		expect(history.canRedo).toBe(false);
		expect(history.undo("c")).toBe("b");
		expect(history.canRedo).toBe(true);
		expect(history.undo("b")).toBe("a");
		expect(history.canUndo).toBe(false);
		expect(history.redo()).toBe("b");
		expect(history.redo()).toBe("c");
		expect(history.canRedo).toBe(false);
	});

	it("drops redo states when recording after an undo", () => {
		const history = new EditorHistoryStack();

		history.record("a");
		history.record("b");
		expect(history.undo("c")).toBe("b");

		history.record("b");

		expect(history.canRedo).toBe(false);
		expect(history.undo("d")).toBe("b");
		expect(history.undo("b")).toBe("a");
	});

	it("trims old snapshots when the maximum history size is reached", () => {
		const history = new EditorHistoryStack(2);

		history.record("a");
		history.record("b");
		history.record("c");

		expect(history.undo("d")).toBe("c");
		expect(history.undo("c")).toBe("b");
		expect(history.undo("b")).toBe(null);
	});

	it("can be reset", () => {
		const history = new EditorHistoryStack();

		history.record("a");
		history.reset();

		expect(history.canUndo).toBe(false);
		expect(history.canRedo).toBe(false);
		expect(history.undo("b")).toBe(null);
		expect(history.redo()).toBe(null);
	});
});
