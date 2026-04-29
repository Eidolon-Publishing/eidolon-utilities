import { MODULE_ID } from "../time-triggers/core/constants.js";
import { createLogger } from "./observability/logger.js";

const handlers = new Map();
let initialized = false;
const logger = createLogger("socket");

/**
 * Register a handler for a socket message type.
 * @param {string} type  Message type key (e.g. "tween")
 * @param {(payload: object) => void} handler
 */
export function registerSocketHandler(type, handler) {
	if (handlers.has(type)) {
		logger.warn("Socket handler already registered; overwriting.", { type });
	}
	handlers.set(type, handler);
}

/**
 * Emit a message to all other connected clients.
 * @param {string} type  Message type key
 * @param {object} payload
 */
export function emitSocket(type, payload) {
	if (!initialized) {
		logger.error("Socket not initialized. Call initializeSocket() first.", { type });
		return;
	}
	game.socket.emit(`module.${MODULE_ID}`, { type, payload });
}

/**
 * Bind the socket listener. Call once on `ready`.
 */
export function initializeSocket() {
	if (initialized) return;

	game.socket.on(`module.${MODULE_ID}`, (message) => {
		const { type, payload } = message ?? {};
		const handler = handlers.get(type);
		if (handler) {
			handler(payload);
		} else {
			logger.warn("No socket handler for message type.", { type });
		}
	});

	initialized = true;
	logger.info("Socket initialized.", { channel: `module.${MODULE_ID}` });
}
