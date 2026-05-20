import { afterEach, describe, expect, it } from "vitest";

import { isForcedMovementEvent } from "../../scripts/common/movement-event.js";

afterEach(() => {
	delete globalThis.game;
	delete globalThis.CONFIG;
});

describe("elevator stop behavior type", () => {
	it("detects v13 forced waypoint actions without reading deprecated forced getter", () => {
		const data = {
			waypoints: [{ action: "forced" }],
		};
		Object.defineProperty(data, "forced", {
			get() {
				throw new Error("deprecated forced getter was read");
			},
		});

		expect(isForcedMovementEvent({ data })).toBe(true);
	});

	it("detects v13 teleport waypoint actions as forced movement", () => {
		expect(isForcedMovementEvent({
			data: {
				waypoints: [{ action: "teleport" }],
			},
		})).toBe(true);
	});

	it("detects v13 displace waypoint actions as forced movement", () => {
		expect(isForcedMovementEvent({
			data: {
				waypoints: [{ action: "displace" }],
			},
		})).toBe(true);
	});

	it("detects v13 passed displace waypoint actions as forced movement", () => {
		const data = {
			movement: {
				passed: {
					waypoints: [{ action: "displace" }],
				},
			},
		};
		Object.defineProperty(data, "forced", {
			get() {
				throw new Error("deprecated forced getter was read");
			},
		});

		expect(isForcedMovementEvent({ data })).toBe(true);
	});

	it("detects v13 configured teleport actions as forced movement", () => {
		globalThis.CONFIG = {
			Token: {
				movement: {
					actions: {
						blink: { teleport: true },
					},
				},
			},
		};

		expect(isForcedMovementEvent({
			data: {
				waypoints: [{ action: "blink" }],
			},
		})).toBe(true);
	});

	it("falls back to v12 plain forced booleans", () => {
		expect(isForcedMovementEvent({ data: { forced: true } })).toBe(true);
		expect(isForcedMovementEvent({ data: { forced: false } })).toBe(false);
	});

	it("ignores v13 normal movement waypoint actions", () => {
		const data = {
			waypoints: [{ action: "move" }],
		};
		Object.defineProperty(data, "forced", {
			get() {
				throw new Error("deprecated forced getter was read");
			},
		});

		expect(isForcedMovementEvent({ data })).toBe(false);
	});

	it("does not read the legacy forced property on v13 events without waypoint actions", () => {
		globalThis.game = { version: "13.345" };
		const data = {};
		Object.defineProperty(data, "forced", {
			get() {
				throw new Error("deprecated forced getter was read");
			},
		});

		expect(isForcedMovementEvent({ data })).toBe(false);
	});

	it("does not read the legacy teleport property on v13 events without waypoint actions", () => {
		globalThis.game = { version: "13.345" };
		const data = {};
		Object.defineProperty(data, "teleport", {
			get() {
				throw new Error("deprecated teleport getter was read");
			},
		});

		expect(isForcedMovementEvent({ data })).toBe(false);
	});
});
