import { isFoundryV14OrLater } from "../../common/foundry-compat.js";
import { teleportTokenLegacy } from "./legacy-token-teleport-controller.js";
import { teleportTokenNative } from "./native-token-teleport-controller.js";

/** Keep the v12/v13 transport separate from core's native Level-aware operations. */
export async function teleportTokenToRegion(originToken, destinationRegion, user, options = {}) {
	if (isFoundryV14OrLater()) return teleportTokenNative(originToken, destinationRegion, user, options);
	return teleportTokenLegacy(originToken, destinationRegion, user, options);
}
