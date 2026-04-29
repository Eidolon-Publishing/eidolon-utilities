import { describe, expect, it, vi } from "vitest";
import { createLogger, createOperationId } from "../../scripts/common/observability/logger.js";

function mockConsole() {
	return {
		debug: vi.fn(),
		info: vi.fn(),
		warn: vi.fn(),
		error: vi.fn(),
		log: vi.fn(),
	};
}

describe("observability logger", () => {
	it("gates debug output but always writes warnings and errors", () => {
		const consoleRef = mockConsole();
		const logger = createLogger("test", { consoleRef, debugEnabled: false });

		logger.debug("hidden", { id: 1 });
		logger.warn("visible warning", { id: 2 });
		logger.error("visible error", new Error("boom"), { id: 3 });

		expect(consoleRef.debug).not.toHaveBeenCalled();
		expect(consoleRef.warn).toHaveBeenCalledWith("eidolon-utilities | test |", "visible warning", { id: 2 });
		expect(consoleRef.error.mock.calls[0][0]).toBe("eidolon-utilities | test |");
		expect(consoleRef.error.mock.calls[0][1]).toBe("visible error");
		expect(consoleRef.error.mock.calls[0][2]).toEqual({ id: 3 });
		expect(consoleRef.error.mock.calls[0][3]).toBeInstanceOf(Error);
	});

	it("emits structured debug events when enabled", () => {
		const consoleRef = mockConsole();
		const logger = createLogger("cinematic", { consoleRef, debugEnabled: true });

		logger.event("canvas-ready", { sceneId: "scene-a" });

		expect(consoleRef.debug).toHaveBeenCalledWith(
			"eidolon-utilities | cinematic |",
			"event:canvas-ready",
			{ sceneId: "scene-a" }
		);
	});

	it("carries operation ids into child loggers", () => {
		const consoleRef = mockConsole();
		const operationId = createOperationId("cinematic");
		const logger = createLogger("cinematic", { consoleRef, debugEnabled: true }).withOperation(operationId).child("playback");

		logger.debug("start", { sceneId: "scene-a" });

		expect(consoleRef.debug).toHaveBeenCalledWith(
			`eidolon-utilities | cinematic:playback | ${operationId} |`,
			"start",
			{ sceneId: "scene-a" }
		);
	});
});
