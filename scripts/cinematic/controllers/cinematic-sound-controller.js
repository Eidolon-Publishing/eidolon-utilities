import { createLogger } from "../../common/observability/logger.js";

/** Active cinematic sounds, keyed by user-assigned id. */
const activeCinematicSounds = new Map();
let soundAutoId = 0;
const logger = createLogger("cinematic.sound");

/**
 * Play a sound locally; never broadcast and never committed to Foundry documents.
 */
export async function playLocalSound(config) {
	const { id, src, volume = 0.8, loop = false, fadeIn } = config;
	if (!src) {
		logger.warn("Missing sound source; skipping.", { id: id ?? null });
		return;
	}

	const soundId = id || `__auto_${++soundAutoId}`;

	const soundConfig = {
		src,
		autoplay: true,
		loop,
		volume,
	};

	let sound = null;
	try {
		if (typeof foundry?.audio?.AudioHelper?.play === "function") {
			sound = await foundry.audio.AudioHelper.play(soundConfig, false);
		} else if (typeof game?.audio?.constructor?.play === "function") {
			sound = await game.audio.constructor.play(soundConfig, false);
		} else if (typeof game?.audio?.play === "function") {
			sound = await game.audio.play(soundConfig, false);
		}
	} catch (err) {
		logger.error("Failed to play local cinematic sound.", err, { src });
		return;
	}

	if (!sound) {
		logger.warn("Audio helper unavailable for local cinematic sound.", { src });
		return;
	}

	if (fadeIn && fadeIn > 0 && sound.fade) {
		sound.fade(volume, { duration: fadeIn, from: 0 });
	}

	activeCinematicSounds.set(soundId, { sound, config });
	logger.debug("Playing local cinematic sound.", { src, soundId, loop, volume });
}

/**
 * Stop a specific cinematic sound by id.
 */
export function stopCinematicSound(id) {
	const entry = activeCinematicSounds.get(id);
	if (!entry) {
		logger.warn("No active cinematic sound for id.", { id });
		return;
	}
	const fadeOut = entry.config.fadeOut;
	try {
		if (fadeOut && fadeOut > 0 && entry.sound.fade) {
			entry.sound.fade(0, { duration: fadeOut }).then(() => entry.sound.stop?.());
		} else {
			entry.sound.stop?.();
		}
	} catch (err) {
		logger.warn("Error stopping cinematic sound.", { id, error: err });
	}
	activeCinematicSounds.delete(id);
}

/**
 * Stop all active cinematic sounds. Called on cancel/error/complete.
 */
export function stopAllCinematicSounds() {
	for (const [id, entry] of activeCinematicSounds) {
		try {
			entry.sound.stop?.();
		} catch (err) {
			logger.warn("Error stopping cinematic sound during cleanup.", { id, error: err });
		}
	}
	activeCinematicSounds.clear();
}

export function getActiveCinematicSoundCount() {
	return activeCinematicSounds.size;
}

export function resetCinematicSoundController() {
	activeCinematicSounds.clear();
	soundAutoId = 0;
}
