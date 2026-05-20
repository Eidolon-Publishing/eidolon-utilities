import { afterEach, describe, expect, it, vi } from "vitest";

import { chooseElevatorStop } from "../../scripts/elevator-stops/controllers/elevator-dialog-controller.js";

const originalDialog = globalThis.Dialog;
const originalFoundry = globalThis.foundry;

afterEach(() => {
	globalThis.Dialog = originalDialog;
	globalThis.foundry = originalFoundry;
	vi.restoreAllMocks();
});

function makeStop(label, sceneName = label) {
	return {
		stopLabel: label,
		elevatorName: "Lift",
		scene: { name: sceneName },
	};
}

function makeI18n() {
	return {
		localize: (key) => ({
			"EIDUTIL.TYPES.elevatorStop.FloorLabel": "Floor",
			"EIDUTIL.TYPES.elevatorStop.PanToToken": "Center view on token",
			"EIDUTIL.TYPES.elevatorStop.Go": "Go",
			Cancel: "Cancel",
		})[key] ?? key,
		format: (key, data) => `Choose a destination for ${data.token}.`,
	};
}

describe("elevator dialog controller", () => {
	it("uses the v13 DialogV2 instance to read the multi-stop picker form", async () => {
		const second = makeStop("2nd Floor");
		const third = makeStop("3rd Floor");
		const wait = vi.fn(async (config) => {
			const choose = config.buttons.find((button) => button.action === "choose");
			return choose.callback({}, null, { element: {
				querySelector: (selector) => {
					if (selector === '[name="choiceIndex"]') return { value: "1" };
					if (selector === '[name="panToToken"]') return { checked: true };
					return null;
				},
			} });
		});

		globalThis.Dialog = undefined;
		globalThis.foundry = {
			applications: {
				api: {
					DialogV2: { wait },
				},
			},
		};

		const result = await chooseElevatorStop({
			token: { name: "Test" },
			originStop: makeStop("Ground Floor"),
			stops: [second, third],
			promptMode: "picker",
			i18n: makeI18n(),
		});

		expect(result).toEqual({
			stop: third,
			panToToken: true,
		});
		expect(wait).toHaveBeenCalledWith(expect.objectContaining({
			window: { title: "Lift" },
			rejectClose: false,
		}));
	});

	it("uses the v13 DialogV2 button form when the dialog element is unavailable", async () => {
		const second = makeStop("2nd Floor");
		const third = makeStop("3rd Floor");
		const form = {
			nodeType: 1,
			0: { value: "0" },
			querySelector: (selector) => {
				if (selector === '[name="choiceIndex"]') return { value: "1" };
				if (selector === '[name="panToToken"]') return { checked: false };
				return null;
			},
		};
		const wait = vi.fn(async (config) => {
			const choose = config.buttons.find((button) => button.action === "choose");
			return choose.callback({}, { form }, {});
		});

		globalThis.Dialog = undefined;
		globalThis.foundry = {
			applications: {
				api: {
					DialogV2: { wait },
				},
			},
		};

		const result = await chooseElevatorStop({
			token: { name: "Test" },
			originStop: makeStop("Ground Floor"),
			stops: [second, third],
			promptMode: "picker",
			i18n: makeI18n(),
		});

		expect(result).toEqual({
			stop: third,
			panToToken: false,
		});
	});

	it("returns null when the DialogV2 picker is closed", async () => {
		const wait = vi.fn(async () => null);
		globalThis.Dialog = undefined;
		globalThis.foundry = {
			applications: {
				api: {
					DialogV2: { wait },
				},
			},
		};

		await expect(chooseElevatorStop({
			token: { name: "Test" },
			originStop: makeStop("Ground Floor"),
			stops: [makeStop("2nd Floor"), makeStop("3rd Floor")],
			promptMode: "picker",
			i18n: makeI18n(),
		})).resolves.toBeNull();
	});

	it("keeps the injectable picker hook for controller tests", async () => {
		const third = makeStop("3rd Floor");
		const chooseOptionDialog = vi.fn(async ({ options }) => ({
			value: options[1].value,
			options: { panToToken: false },
		}));

		const result = await chooseElevatorStop({
			token: { name: "Test" },
			originStop: makeStop("Ground Floor"),
			stops: [makeStop("2nd Floor"), third],
			promptMode: "picker",
			chooseOptionDialog,
			i18n: makeI18n(),
		});

		expect(result).toEqual({
			stop: third,
			panToToken: false,
		});
		expect(chooseOptionDialog).toHaveBeenCalledWith(expect.objectContaining({
			title: "Lift",
			fieldLabel: "Floor",
			checkboxes: [expect.objectContaining({
				name: "panToToken",
				checked: true,
			})],
			chooseLabel: "Go",
			cancelLabel: "Cancel",
			returnDetails: true,
		}));
	});
});
