import { beforeEach, describe, expect, it, vi } from "vitest";
import {
	ALLOWED_PARTICLES_PROPS,
	filterOverrides,
	getAllowedStateProps
} from "../../scripts/cinematic/model/cinematic-state-allowlist.js";

describe("cinematic state allowlist", () => {
	beforeEach(() => {
		vi.spyOn(console, "warn").mockImplementation(() => {});
	});

	it("returns allowlists for supported Foundry document types", () => {
		expect(getAllowedStateProps("Tile")).toContain("texture.src");
		expect(getAllowedStateProps("AmbientLight")).toContain("config.alpha");
		expect(getAllowedStateProps("Token")).toContain("texture.scaleX");
		expect(getAllowedStateProps("Drawing")).toContain("shape.width");
		expect(getAllowedStateProps("AmbientSound")).toContain("volume");
		expect(getAllowedStateProps("JournalEntry")).toBeNull();
	});

	it("defines the direct particle property surface", () => {
		expect(ALLOWED_PARTICLES_PROPS).toEqual(new Set([
			"alpha",
			"visible",
			"x",
			"y",
			"scale",
			"rotation"
		]));
	});

	it("filters blocked overrides with an audit warning", () => {
		const filtered = filterOverrides(
			{ alpha: 0.5, "texture.src": "maps/night.webp", flags: { unsafe: true } },
			getAllowedStateProps("Tile"),
			"Tile \"tag:map\""
		);

		expect(filtered).toEqual({ alpha: 0.5, "texture.src": "maps/night.webp" });
		expect(console.warn).toHaveBeenCalledWith(
			"eidolon-utilities | cinematic.state-allowlist |",
			"Blocked cinematic state property.",
			{ property: "flags", label: "Tile \"tag:map\"" }
		);
	});
});
