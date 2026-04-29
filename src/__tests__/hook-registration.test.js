import { describe, expect, it, vi } from "vitest";
import { createHookRegistrationGuard } from "../../scripts/common/foundry/hook-registration.js";

describe("hook registration guard", () => {
	it("runs registration exactly once", () => {
		const register = vi.fn();
		const guard = createHookRegistrationGuard("feature");

		expect(guard.run(register)).toBe(true);
		expect(guard.run(register)).toBe(false);

		expect(register).toHaveBeenCalledTimes(1);
		expect(guard.registered).toBe(true);
	});

	it("logs skipped duplicate registration when a logger is provided", () => {
		const logger = { debug: vi.fn() };
		const guard = createHookRegistrationGuard("feature", { logger });

		guard.run(() => {});
		guard.run(() => {});

		expect(logger.debug).toHaveBeenLastCalledWith(
			"Hook registration skipped; already registered.",
			{ name: "feature" }
		);
	});
});
