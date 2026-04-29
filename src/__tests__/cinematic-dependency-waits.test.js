import { describe, expect, it, vi } from "vitest";
import {
	waitForReady,
	waitForTagger,
	waitForTweenAPI
} from "../../scripts/cinematic/controllers/cinematic-dependency-waits.js";

describe("cinematic dependency waits", () => {
	it("resolves ready immediately when Foundry is ready", async () => {
		const HooksRef = { once: vi.fn() };

		await waitForReady({ gameRef: { ready: true }, HooksRef });

		expect(HooksRef.once).not.toHaveBeenCalled();
	});

	it("returns the tween Timeline immediately when registered", async () => {
		const Timeline = class {};
		const gameRef = {
			modules: new Map([["eidolon-utilities", { api: { tween: { Timeline } } }]])
		};

		await expect(waitForTweenAPI(100, { gameRef })).resolves.toBe(Timeline);
	});

	it("returns true immediately when Tagger is registered", async () => {
		const gameRef = { modules: new Map() };
		const windowRef = { Tagger: {} };

		await expect(waitForTagger(100, { gameRef, windowRef })).resolves.toBe(true);
	});
});
