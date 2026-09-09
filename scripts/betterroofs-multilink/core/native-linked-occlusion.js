import { expandLinkedOcclusion } from "../model/linked-occlusion.js";
import { createLogger } from "../../common/observability/logger.js";

const PATCH = Symbol.for("eidolon-utilities.native-linked-occlusion");
const logger = createLogger("native-linked-occlusion");

/** Native v14 provider; the v12/v13 Better Roofs integration stays unchanged. */
export function installNativeLinkedOcclusion({
	generation = Number.parseInt(globalThis.game?.version, 10),
	maskClass = globalThis.foundry?.canvas?.layers?.CanvasOcclusionMask,
	getTiles = () => globalThis.canvas?.tiles?.placeables ?? [],
} = {}) {
	if (generation !== 14) return false;
	const proto = maskClass?.prototype;
	if (!proto || typeof proto._identifyOccludedObjects !== "function") {
		logger.warn("Native roof groups unavailable: occlusion mask contract missing.", { generation });
		return false;
	}
	if (Object.hasOwn(proto, PATCH)) return true;
	const original = proto._identifyOccludedObjects;
	proto._identifyOccludedObjects = function identifyLinkedOccludedObjects(tokens, ...args) {
		const occluded = original.call(this, tokens, ...args);
		return expandLinkedOcclusion({ occluded, tokens, tiles: getTiles() });
	};
	Object.defineProperty(proto, PATCH, { value: { original } });
	logger.debug("Native roof group occlusion installed.", { generation });
	return true;
}
