import { describe, expect, it, vi } from "vitest";
import { CinematicPlaybackSubscriptionController } from "../../scripts/cinematic/controllers/cinematic-playback-subscription-controller.js";

describe("cinematic playback subscription controller", () => {
	it("subscribes once and forwards playback progress events", () => {
		let listener = null;
		const unsubscribe = vi.fn();
		const api = {
			onPlaybackProgress: vi.fn((fn) => {
				listener = fn;
				return unsubscribe;
			})
		};
		const onEvent = vi.fn();
		const logger = { log: vi.fn(), warn: vi.fn() };
		const controller = new CinematicPlaybackSubscriptionController({
			getApi: () => api,
			onEvent,
			logger
		});

		controller.bind();
		controller.bind();
		listener({ type: "timeline-start" });

		expect(api.onPlaybackProgress).toHaveBeenCalledTimes(1);
		expect(onEvent).toHaveBeenCalledWith({ type: "timeline-start" });
		expect(logger.log).toHaveBeenCalledWith("[cinematic-editor] Subscribed to playback progress events");
		expect(logger.warn).not.toHaveBeenCalled();

		controller.dispose();

		expect(unsubscribe).toHaveBeenCalledTimes(1);
	});

	it("warns when playback progress API is unavailable", () => {
		const logger = { log: vi.fn(), warn: vi.fn() };
		const controller = new CinematicPlaybackSubscriptionController({
			getApi: () => null,
			onEvent: vi.fn(),
			logger
		});

		controller.bind();
		controller.dispose();

		expect(logger.warn).toHaveBeenCalledWith("[cinematic-editor] onPlaybackProgress not available on API", null);
		expect(logger.log).not.toHaveBeenCalled();
	});

	it("allows resubscription after dispose", () => {
		const api = {
			onPlaybackProgress: vi.fn(() => vi.fn())
		};
		const controller = new CinematicPlaybackSubscriptionController({
			getApi: () => api,
			onEvent: vi.fn(),
			logger: { log: vi.fn(), warn: vi.fn() }
		});

		controller.bind();
		controller.dispose();
		controller.bind();

		expect(api.onPlaybackProgress).toHaveBeenCalledTimes(2);
	});
});
