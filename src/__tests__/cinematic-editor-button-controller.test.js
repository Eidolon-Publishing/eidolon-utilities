import { describe, expect, it, vi } from "vitest";
import {
	CINEMATIC_EDITOR_TOOL_NAME,
	getPreferredEditorControl,
	getSceneControlList,
	registerCinematicEditorButton
} from "../../scripts/cinematic/controllers/cinematic-editor-button-controller.js";

describe("cinematic editor button controller", () => {
	it("normalizes scene controls and prefers tiles controls", () => {
		const tiles = { name: "tiles", tools: [] };
		const tokens = { name: "tokens", tools: [] };

		expect(getSceneControlList(new Map([["tokens", tokens], ["tiles", tiles]]))).toEqual([tokens, tiles]);
		expect(getSceneControlList({ tokens, tiles })).toEqual([tokens, tiles]);
		expect(getPreferredEditorControl([tokens, tiles])).toBe(tiles);
		expect(getPreferredEditorControl([tokens])).toBe(tokens);
	});

	it("adds the editor tool to array tools for GMs", () => {
		const openEditor = vi.fn();
		const controls = [{ name: "tiles", tools: [] }];

		expect(registerCinematicEditorButton({ controls, isGM: true, openEditor })).toBe(true);

		expect(controls[0].tools).toHaveLength(1);
		expect(controls[0].tools[0]).toMatchObject({
			name: CINEMATIC_EDITOR_TOOL_NAME,
			title: "Cinematic Editor",
			icon: "fa-solid fa-film",
			button: true,
			toggle: false,
			visible: true
		});

		controls[0].tools[0].onClick();
		expect(openEditor).toHaveBeenCalled();
	});

	it("adds the editor tool to map and object tool containers", () => {
		const mapControl = { name: "tiles", tools: new Map() };
		const objectControl = { name: "tokens", tools: {} };

		expect(registerCinematicEditorButton({
			controls: [mapControl],
			isGM: true,
			openEditor: vi.fn()
		})).toBe(true);
		expect(mapControl.tools.has(CINEMATIC_EDITOR_TOOL_NAME)).toBe(true);

		expect(registerCinematicEditorButton({
			controls: [objectControl],
			isGM: true,
			openEditor: vi.fn()
		})).toBe(true);
		expect(objectControl.tools[CINEMATIC_EDITOR_TOOL_NAME]).toMatchObject({ name: CINEMATIC_EDITOR_TOOL_NAME });
	});

	it("does not add controls for non-GMs or duplicate tools", () => {
		const controls = [{ name: "tiles", tools: [{ name: CINEMATIC_EDITOR_TOOL_NAME }] }];

		expect(registerCinematicEditorButton({
			controls,
			isGM: false,
			openEditor: vi.fn()
		})).toBe(false);
		expect(registerCinematicEditorButton({
			controls,
			isGM: true,
			openEditor: vi.fn()
		})).toBe(false);
		expect(controls[0].tools).toHaveLength(1);
	});

	it("creates a tools array when the target has no tool container", () => {
		const controls = [{ name: "tiles" }];

		expect(registerCinematicEditorButton({
			controls,
			isGM: true,
			openEditor: vi.fn()
		})).toBe(true);

		expect(Array.isArray(controls[0].tools)).toBe(true);
		expect(controls[0].tools[0].name).toBe(CINEMATIC_EDITOR_TOOL_NAME);
	});
});
