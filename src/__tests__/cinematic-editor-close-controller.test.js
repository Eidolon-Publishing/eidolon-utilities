import { describe, expect, it, vi } from "vitest";
import { resolveCinematicEditorClose } from "../../scripts/cinematic/controllers/cinematic-editor-close-controller.js";

function makeDialogClass(action) {
	return class FakeDialog {
		constructor(options) {
			this.options = options;
		}

		render = vi.fn(() => {
			const button = this.options.buttons[action];
			if (button) button.callback();
			else this.options.close();
		});
	};
}

describe("cinematic editor close controller", () => {
	it("proceeds immediately for clean or forced close while flushing pending edits", async () => {
		const flushPending = vi.fn();
		const save = vi.fn();

		await expect(resolveCinematicEditorClose({
			dirty: false,
			flushPending,
			save
		})).resolves.toEqual({ proceed: true, action: "close" });

		await expect(resolveCinematicEditorClose({
			dirty: true,
			force: true,
			flushPending,
			save
		})).resolves.toEqual({ proceed: true, action: "close" });

		expect(flushPending).toHaveBeenCalledTimes(2);
		expect(save).not.toHaveBeenCalled();
	});

	it("cancels close when the user cancels the unsaved dialog", async () => {
		const save = vi.fn();

		await expect(resolveCinematicEditorClose({
			dirty: true,
			save,
			DialogClass: makeDialogClass("cancel")
		})).resolves.toEqual({ proceed: false, action: "cancel" });

		expect(save).not.toHaveBeenCalled();
	});

	it("proceeds without saving when the user discards changes", async () => {
		const save = vi.fn();

		await expect(resolveCinematicEditorClose({
			dirty: true,
			save,
			DialogClass: makeDialogClass("discard")
		})).resolves.toEqual({ proceed: true, action: "discard" });

		expect(save).not.toHaveBeenCalled();
	});

	it("saves before proceeding when requested", async () => {
		const save = vi.fn();

		await expect(resolveCinematicEditorClose({
			dirty: true,
			save,
			DialogClass: makeDialogClass("save")
		})).resolves.toEqual({ proceed: true, action: "save" });

		expect(save).toHaveBeenCalled();
	});
});
