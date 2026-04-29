import { describe, expect, it, vi } from "vitest";
import { MODULE_ID } from "../../scripts/time-triggers/core/constants.js";
import { seenFlagKey } from "../../scripts/cinematic/model/cinematic-progress-store.js";
import {
	getCinematicSeenStatus,
	hasCinematicData,
	resetCinematicSeen,
	resetCinematicSeenForAll,
	resetCinematicSeenForUser
} from "../../scripts/cinematic/controllers/cinematic-api-progress-controller.js";

function makeUser(id, flags = {}) {
	return {
		id,
		name: `User ${id}`,
		color: null,
		isGM: false,
		getFlag: vi.fn((moduleId, key) => flags[`${moduleId}.${key}`]),
		unsetFlag: vi.fn()
	};
}

describe("cinematic api progress controller", () => {
	it("resets the current user's seen flag using the current canvas scene by default", async () => {
		const user = makeUser("u1");
		const logger = { log: vi.fn() };

		await expect(resetCinematicSeen({
			cinematicName: "intro",
			user,
			canvas: { scene: { id: "scene-a" } },
			logger
		})).resolves.toBe(true);

		expect(user.unsetFlag).toHaveBeenCalledWith(MODULE_ID, seenFlagKey("scene-a", "intro"));
		expect(logger.log).toHaveBeenCalledWith(`[${MODULE_ID}] Cinematic: cleared seen flag for "intro" on scene scene-a.`);
	});

	it("resets a specific user's seen flag only for GMs", async () => {
		const targetUser = makeUser("target");
		const users = new Map([["target", targetUser]]);
		const nonGmGame = { user: { isGM: false }, users };
		const gmGame = { user: { isGM: true }, users };

		await expect(resetCinematicSeenForUser({
			sceneId: "scene-a",
			userId: "target",
			cinematicName: "intro",
			game: nonGmGame
		})).resolves.toBe(false);
		await expect(resetCinematicSeenForUser({
			sceneId: "scene-a",
			userId: "target",
			cinematicName: "intro",
			game: gmGame,
			logger: { log: vi.fn() }
		})).resolves.toBe(true);

		expect(targetUser.unsetFlag).toHaveBeenCalledTimes(1);
		expect(targetUser.unsetFlag).toHaveBeenCalledWith(MODULE_ID, seenFlagKey("scene-a", "intro"));
	});

	it("resets seen flags for all users that have the flag", async () => {
		const key = seenFlagKey("scene-a", "intro");
		const seenUser = makeUser("seen", { [`${MODULE_ID}.${key}`]: true });
		const unseenUser = makeUser("unseen", { [`${MODULE_ID}.${key}`]: false });
		const users = [seenUser, unseenUser];
		users.map = Array.prototype.map.bind(users);

		await expect(resetCinematicSeenForAll({
			sceneId: "scene-a",
			cinematicName: "intro",
			game: { user: { isGM: true }, users },
			logger: { log: vi.fn() }
		})).resolves.toBe(true);

		expect(seenUser.unsetFlag).toHaveBeenCalledWith(MODULE_ID, key);
		expect(unseenUser.unsetFlag).not.toHaveBeenCalled();
	});

	it("builds seen status rows for all users", () => {
		const key = seenFlagKey("scene-a", "intro");
		const users = [
			{ ...makeUser("gm", { [`${MODULE_ID}.${key}`]: true }), name: "GM", color: "#ff0000", isGM: true },
			{ ...makeUser("player", { [`${MODULE_ID}.${key}`]: false }), name: "Player" }
		];
		users.map = Array.prototype.map.bind(users);

		expect(getCinematicSeenStatus({
			sceneId: "scene-a",
			cinematicName: "intro",
			game: { users }
		})).toEqual([
			{ userId: "gm", name: "GM", color: "#ff0000", isGM: true, seen: true },
			{ userId: "player", name: "Player", color: "#888888", isGM: false, seen: false }
		]);
	});

	it("checks wrapper or named cinematic existence", () => {
		expect(hasCinematicData({
			sceneId: "scene-a",
			getWrapper: vi.fn(() => ({ cinematics: {} }))
		})).toBe(true);
		expect(hasCinematicData({
			sceneId: "scene-a",
			cinematicName: "intro",
			getNamed: vi.fn(() => null)
		})).toBe(false);
		expect(hasCinematicData({
			sceneId: "scene-a",
			cinematicName: "intro",
			getNamed: vi.fn(() => ({ timeline: [] }))
		})).toBe(true);
	});
});
