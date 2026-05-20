import { describe, expect, it, vi } from "vitest";

import { handleElevatorStopEvent } from "../../scripts/elevator-stops/controllers/elevator-event-controller.js";

function makeScene({ id, name, links = [] }) {
	return {
		id,
		uuid: `Scene.${id}`,
		name,
		flags: {
			"eidolon-utilities": {
				sceneLinks: links,
			},
		},
		regions: new Map(),
	};
}

function addStop(scene, { id, order }) {
	const region = {
		id,
		uuid: `${scene.uuid}.Region.${id}`,
		name: id,
		parent: scene,
		behaviors: new Map(),
	};
	region.behaviors.set(`${id}-behavior`, {
		type: "eidolon-utilities.elevatorStop",
		parent: region,
		system: {
			elevatorId: "main-lift",
			elevatorName: "Main Lift",
			stopLabel: scene.name,
			stopOrder: order,
		},
	});
	scene.regions.set(id, region);
	return region;
}

describe("elevator stop event controller", () => {
	it("cancels when no linked destination stops exist", async () => {
		const scene = makeScene({ id: "ground", name: "Ground" });
		const originRegion = addStop(scene, { id: "ground-lift", order: 0 });
		const logger = { warn: vi.fn() };

		await expect(handleElevatorStopEvent({
			behavior: { elevatorId: "main-lift", parent: { parent: originRegion } },
			event: { data: { token: {} }, user: { isSelf: true } },
			scenes: [scene],
			chooseStop: vi.fn(),
			teleportToken: vi.fn(),
			shouldTeleport: vi.fn(),
			logger,
		})).resolves.toEqual({ teleported: false, reason: "missing-destination" });
	});

	it("chooses a stop and teleports to the selected region", async () => {
		const ground = makeScene({ id: "ground", name: "Ground", links: [{ label: "Second", target: "second" }] });
		const second = makeScene({ id: "second", name: "Second" });
		const originRegion = addStop(ground, { id: "ground-lift", order: 0 });
		const secondRegion = addStop(second, { id: "second-lift", order: 20 });
		const token = { object: null };
		const user = { isSelf: true };
		const chooseStop = vi.fn(({ stops }) => Promise.resolve(stops[0]));
		const teleportToken = vi.fn(() => Promise.resolve());

		const result = await handleElevatorStopEvent({
			behavior: {
				elevatorId: "main-lift",
				promptMode: "picker",
				parent: { parent: originRegion },
			},
			event: { data: { token }, user },
			scenes: [ground, second],
			chooseStop,
			teleportToken,
			shouldTeleport: vi.fn(() => true),
		});

		expect(result.teleported).toBe(true);
		expect(result.destination.region).toBe(secondRegion);
		expect(chooseStop).toHaveBeenCalledWith(expect.objectContaining({
			token,
			promptMode: "picker",
			stops: [expect.objectContaining({ region: secondRegion })],
		}));
		expect(teleportToken).toHaveBeenCalledWith(token, secondRegion, user, {
			panToToken: true,
		});
	});

	it("reads v13 behavior values from the system object", async () => {
		const ground = makeScene({ id: "ground", name: "Ground", links: [{ label: "Second", target: "second" }] });
		const second = makeScene({ id: "second", name: "Second" });
		const originRegion = addStop(ground, { id: "ground-lift", order: 0 });
		const secondRegion = addStop(second, { id: "second-lift", order: 20 });
		const token = { object: null };
		const user = { isSelf: true };
		const chooseStop = vi.fn(({ stops }) => Promise.resolve(stops[0]));
		const teleportToken = vi.fn(() => Promise.resolve());

		const result = await handleElevatorStopEvent({
			behavior: {
				system: {
					elevatorId: "main-lift",
					promptMode: "picker",
				},
				parent: { parent: originRegion },
			},
			event: { data: { token }, user },
			scenes: [ground, second],
			chooseStop,
			teleportToken,
			shouldTeleport: vi.fn(() => true),
		});

		expect(result.teleported).toBe(true);
		expect(result.destination.region).toBe(secondRegion);
		expect(chooseStop).toHaveBeenCalledWith(expect.objectContaining({
			promptMode: "picker",
			stops: [expect.objectContaining({ region: secondRegion })],
		}));
		expect(teleportToken).toHaveBeenCalledWith(token, secondRegion, user, {
			panToToken: true,
		});
	});

	it("honors v13 playersOnly from the system object", async () => {
		globalThis.CONST ??= {
			REGION_EVENTS: {
				TOKEN_MOVE_IN: "tokenMoveIn",
			},
		};
		const Behavior = (await import("../../scripts/elevator-stops/controllers/elevator-stop-behavior-type.js"))
			.createElevatorStopRegionBehaviorType({
				RegionBehaviorType: class {},
				BooleanField: class {},
				NumberField: class {},
				StringField: class {},
				logPrefix: "[test]",
			});
		const handle = vi.spyOn(Behavior, "_handleElevatorStop").mockResolvedValue();

		await Behavior._onTokenMoveIn.call({
			system: { playersOnly: true },
		}, {
			data: {},
			user: { isGM: true },
		});

		expect(handle).not.toHaveBeenCalled();
	});

	it("does not prompt when this client cannot execute the teleport", async () => {
		const ground = makeScene({ id: "ground", name: "Ground", links: [{ label: "Second", target: "second" }] });
		const second = makeScene({ id: "second", name: "Second" });
		const originRegion = addStop(ground, { id: "ground-lift", order: 0 });
		addStop(second, { id: "second-lift", order: 20 });
		const chooseStop = vi.fn();

		await expect(handleElevatorStopEvent({
			behavior: { elevatorId: "main-lift", parent: { parent: originRegion } },
			event: { data: { token: {} }, user: { isSelf: true } },
			scenes: [ground, second],
			chooseStop,
			teleportToken: vi.fn(),
			shouldTeleport: vi.fn(() => false),
		})).resolves.toEqual({ teleported: false, reason: "permission" });

		expect(chooseStop).not.toHaveBeenCalled();
	});

	it("only offers destinations this client is allowed to execute", async () => {
		const ground = makeScene({ id: "ground", name: "Ground", links: [{ label: "Second", target: "second" }, { label: "Roof", target: "roof" }] });
		const second = makeScene({ id: "second", name: "Second" });
		const roof = makeScene({ id: "roof", name: "Roof" });
		const originRegion = addStop(ground, { id: "ground-lift", order: 0 });
		const secondRegion = addStop(second, { id: "second-lift", order: 20 });
		const roofRegion = addStop(roof, { id: "roof-lift", order: 100 });
		const chooseStop = vi.fn(({ stops }) => Promise.resolve(stops[0]));

		await handleElevatorStopEvent({
			behavior: { elevatorId: "main-lift", parent: { parent: originRegion } },
			event: { data: { token: {} }, user: { isSelf: true } },
			scenes: [ground, second, roof],
			chooseStop,
			teleportToken: vi.fn(),
			shouldTeleport: vi.fn((token, region) => region === roofRegion),
		});

		expect(chooseStop).toHaveBeenCalledWith(expect.objectContaining({
			stops: [expect.objectContaining({ region: roofRegion })],
		}));
		expect(chooseStop.mock.calls[0][0].stops).not.toContainEqual(expect.objectContaining({ region: secondRegion }));
	});

	it("passes explicit pan preference from the elevator choice to teleport", async () => {
		const ground = makeScene({ id: "ground", name: "Ground", links: [{ label: "Second", target: "second" }] });
		const second = makeScene({ id: "second", name: "Second" });
		const originRegion = addStop(ground, { id: "ground-lift", order: 0 });
		const secondRegion = addStop(second, { id: "second-lift", order: 20 });
		const token = { object: null };
		const user = { isSelf: true };
		const teleportToken = vi.fn(() => Promise.resolve());

		await handleElevatorStopEvent({
			behavior: {
				elevatorId: "main-lift",
				parent: { parent: originRegion },
			},
			event: { data: { token }, user },
			scenes: [ground, second],
			chooseStop: vi.fn(() => Promise.resolve({
				stop: { region: secondRegion },
				panToToken: false,
			})),
			teleportToken,
			shouldTeleport: vi.fn(() => true),
		});

		expect(teleportToken).toHaveBeenCalledWith(token, secondRegion, user, {
			panToToken: false,
		});
	});
});
