import { describe, expect, it, vi } from "vitest";
import { EditorKeyboardShortcutController } from "../../scripts/cinematic/controllers/editor-keyboard-shortcut-controller.js";

function makeTarget() {
	let listener = null;
	return {
		addEventListener: vi.fn((type, fn) => {
			if (type === "keydown") listener = fn;
		}),
		removeEventListener: vi.fn((type, fn) => {
			if (type === "keydown" && listener === fn) listener = null;
		}),
		dispatch(event) {
			listener?.(event);
		},
		get listener() {
			return listener;
		}
	};
}

function keyEvent(overrides = {}) {
	return {
		ctrlKey: false,
		metaKey: false,
		shiftKey: false,
		key: "",
		preventDefault: vi.fn(),
		...overrides
	};
}

describe("editor keyboard shortcut controller", () => {
	it("binds once and dispatches undo and redo shortcuts", () => {
		const target = makeTarget();
		const onUndo = vi.fn();
		const onRedo = vi.fn();
		const controller = new EditorKeyboardShortcutController({ target, onUndo, onRedo });

		controller.bind();
		controller.bind();

		expect(target.addEventListener).toHaveBeenCalledTimes(1);

		const undoEvent = keyEvent({ ctrlKey: true, key: "z" });
		target.dispatch(undoEvent);
		expect(undoEvent.preventDefault).toHaveBeenCalled();
		expect(onUndo).toHaveBeenCalledTimes(1);

		const redoShiftEvent = keyEvent({ metaKey: true, key: "z", shiftKey: true });
		target.dispatch(redoShiftEvent);
		expect(redoShiftEvent.preventDefault).toHaveBeenCalled();
		expect(onRedo).toHaveBeenCalledTimes(1);

		const redoYEvent = keyEvent({ ctrlKey: true, key: "y" });
		target.dispatch(redoYEvent);
		expect(redoYEvent.preventDefault).toHaveBeenCalled();
		expect(onRedo).toHaveBeenCalledTimes(2);
	});

	it("ignores non-shortcut key presses and disposes the listener", () => {
		const target = makeTarget();
		const onUndo = vi.fn();
		const onRedo = vi.fn();
		const controller = new EditorKeyboardShortcutController({ target, onUndo, onRedo });

		controller.bind();
		target.dispatch(keyEvent({ key: "z" }));

		expect(onUndo).not.toHaveBeenCalled();
		expect(onRedo).not.toHaveBeenCalled();

		const boundListener = target.listener;
		controller.dispose();

		expect(target.removeEventListener).toHaveBeenCalledWith("keydown", boundListener);
		expect(target.listener).toBe(null);
	});
});
