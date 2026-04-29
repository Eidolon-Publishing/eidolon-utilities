import { describe, expect, it, vi } from "vitest";
import {
	buildCinematicValidationDialogContent,
	collectCinematicValidationIssues,
	validateCinematicFromEditor
} from "../../scripts/cinematic/controllers/cinematic-validation-controller.js";

describe("cinematic validation controller", () => {
	it("combines unresolved targets with deep validation diagnostics", () => {
		const data = { timeline: [] };
		const resolveTargets = vi.fn(() => ({
			targets: new Map([["tag:door", {}]]),
			unresolved: ["tag:missing"]
		}));
		const validate = vi.fn(() => [
			{ path: "timeline.0", level: "error", message: "Missing tween" }
		]);

		expect(collectCinematicValidationIssues(data, { resolveTargets, validate })).toEqual([
			{ path: "targets", level: "warn", message: 'Unresolved target: "tag:missing"' },
			{ path: "timeline.0", level: "error", message: "Missing tween" }
		]);
		expect(validate).toHaveBeenCalledWith(data, new Map([["tag:door", {}]]));
	});

	it("renders escaped validation dialog content", () => {
		const content = buildCinematicValidationDialogContent([
			{ path: "timeline.<0>", level: "error", message: "Bad <value>" },
			{ path: "targets", level: "warn", message: "Missing & unresolved" }
		]);

		expect(content).toContain("2 issue(s) found");
		expect(content).toContain("fa-circle-xmark");
		expect(content).toContain("fa-triangle-exclamation");
		expect(content).toContain("timeline.&lt;0&gt;");
		expect(content).toContain("Bad &lt;value&gt;");
		expect(content).toContain("Missing &amp; unresolved");
	});

	it("reports valid cinematics through notifications", () => {
		const notifications = { info: vi.fn() };

		expect(validateCinematicFromEditor({
			data: {},
			notifications,
			collectIssues: () => []
		})).toEqual({ valid: true, issues: [] });

		expect(notifications.info).toHaveBeenCalledWith("Cinematic validation passed — no issues found.");
	});

	it("opens a dialog when validation finds issues", () => {
		let dialogOptions = null;
		class FakeDialog {
			constructor(options) {
				dialogOptions = options;
			}

			render = vi.fn();
		}
		const issues = [{ path: "timeline.0", level: "error", message: "Missing tween" }];

		expect(validateCinematicFromEditor({
			data: {},
			DialogClass: FakeDialog,
			collectIssues: () => issues
		})).toEqual({ valid: false, issues });

		expect(dialogOptions.title).toBe("Cinematic Validation");
		expect(dialogOptions.content).toContain("Missing tween");
	});
});
