import { getTokenDocumentImplementation } from "../../common/foundry-compat.js";
import { getTeleportCombatants } from "../model/teleport-combatants.js";

/** Keep the origin until destination creation and combat-reference updates are confirmed. */
export async function transferTokenNative(originToken, placementRegion, placementOptions, {
	executor = globalThis.game?.user,
	combats = globalThis.game?.combats ?? [],
	TokenDocumentImplementation = getTokenDocumentImplementation(),
	randomID = globalThis.foundry?.utils?.randomID,
} = {}) {
	if (typeof placementRegion.spawnTokens !== "function" || !TokenDocumentImplementation?.create) {
		throw new Error("Native token placement and document creation are unavailable.");
	}
	if (!originToken.isOwner || !executor?.can("TOKEN_CREATE") || !executor?.can("TOKEN_DELETE")) {
		throw new Error("Cross-scene teleport requires token ownership and TOKEN_CREATE/TOKEN_DELETE permissions.");
	}
	const references = getTeleportCombatants(originToken, combats).map(({ combat, ids }) => ({
		combat,
		before: ids.map((id) => {
			const combatant = combat.combatants.get(id);
			return { _id: id, sceneId: combatant.sceneId, tokenId: combatant.tokenId };
		}),
	}));
	if (references.length && !executor.isGM) {
		throw new Error("A GM must execute cross-scene teleport for a token in combat.");
	}
	const scene = placementRegion.parent;
	const [placedToken] = await placementRegion.spawnTokens([originToken], { ...placementOptions, create: false });
	if (!placedToken) throw new Error("No valid native teleport placement was produced.");
	const data = placedToken.toObject();
	let id = originToken.id;
	while (!id || scene.tokens.has(id)) id = randomID();
	data._id = id;

	let destinationToken;
	try {
		destinationToken = await TokenDocumentImplementation.create(data, { parent: scene, keepId: true });
	} catch (error) {
		throw transferError("Destination creation was not confirmed; origin retained. Inspect the destination before retrying.", error,
			originToken, { uuid: `Scene.${scene.id}.Token.${id}` });
	}
	if (!destinationToken) throw new Error("Destination token creation was cancelled; the origin is unchanged.");
	let deleteStarted = false;
	let deleteReturned = false;
	try {
		if (destinationToken.level !== placementOptions.level || !destinationToken.testInsideRegion(placementRegion)) {
			throw new Error("Destination token creation did not preserve the requested placement.");
		}
		for (const { combat, before } of references) {
			const updates = before.map(({ _id }) => ({ _id, sceneId: scene.id, tokenId: destinationToken.id }));
			await updateReferences(combat, updates);
		}
		deleteStarted = true;
		const deleted = await originToken.delete({ replacements: { [originToken.id]: destinationToken.uuid } });
		deleteReturned = true;
		if (!deleted || originToken.parent.tokens.has(originToken.id)) {
			throw new Error("Origin token deletion was cancelled.");
		}
		return destinationToken;
	} catch (error) {
		// A rejected delete promise can have an unknown server outcome. Retain the
		// destination and its references instead of risking deletion of the only token.
		if (deleteStarted && !deleteReturned) {
			throw transferError("Could not confirm origin deletion; the destination and combat references were retained for review.", error, originToken, destinationToken);
		}
		try {
			for (const { combat, before } of [...references].reverse()) {
				const restore = [];
				for (const previous of before) {
					const current = combat.combatants.get(previous._id);
					if (matchesReference(current, previous)) continue;
					if (current?.sceneId !== scene.id || current?.tokenId !== destinationToken.id) {
						throw new Error(`Combatant ${previous._id} changed independently; recovery requires review.`);
					}
					restore.push(previous);
				}
				if (restore.length) await updateReferences(combat, restore);
			}
			if (!originToken.parent.tokens.has(originToken.id)) throw new Error("Origin is unavailable; destination retained.");
			if (getTeleportCombatants(destinationToken, combats).length) throw new Error("Destination gained combat references; destination retained.");
			const removed = await destinationToken.delete();
			if (!removed || scene.tokens.has(destinationToken.id)) throw new Error("Destination cleanup was cancelled.");
		} catch (recoveryError) {
			throw transferError("Teleport interrupted; automatic recovery could not finish. Retained tokens require review.", new AggregateError([error, recoveryError]), originToken, destinationToken);
		}
		throw transferError("Teleport cancelled; origin and combat references restored.", error, originToken, destinationToken);
	}
}

async function updateReferences(combat, updates) {
	await combat.updateEmbeddedDocuments("Combatant", updates);
	if (updates.some((update) => !matchesReference(combat.combatants.get(update._id), update))) {
		throw new Error(`Combat ${combat.id} did not accept all teleport reference updates.`);
	}
}

function matchesReference(current, expected) {
	return current && current.sceneId === expected.sceneId && current.tokenId === expected.tokenId;
}

function transferError(message, cause, origin, destination) {
	const error = new Error(`${message} Origin: ${origin.uuid}; destination: ${destination.uuid}`, { cause });
	error.originToken = origin.uuid;
	error.destinationToken = destination.uuid;
	return error;
}
