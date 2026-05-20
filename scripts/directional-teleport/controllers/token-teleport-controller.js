import { getTokenDocumentImplementation } from "../../common/foundry-compat.js";

export async function teleportTokenToRegion(
	originToken,
	destinationRegion,
	user,
	{
		getDestination,
		RegionObjectClass = globalThis.CONFIG?.Region?.objectClass,
		TokenObjectClass = globalThis.CONFIG?.Token?.objectClass,
		TokenDocumentImplementation = getTokenDocumentImplementation(),
		combats = globalThis.game?.combats ?? [],
		socket = globalThis.game?.socket,
		panToToken = false,
		canvas = globalThis.canvas
	} = {}
) {
	const destinationScene = destinationRegion.parent;
	const originScene = originToken.parent;

	const destinationRegionObject =
		destinationRegion.object ?? new RegionObjectClass(destinationRegion);

	let destinationToken;
	if (originScene === destinationScene) {
		destinationToken = originToken;
	} else {
		if (!TokenDocumentImplementation) {
			throw new Error("Token document implementation is unavailable.");
		}
		const data = originToken.toObject();
		delete data._id;
		destinationToken = TokenDocumentImplementation.fromSource(data, { parent: destinationScene });
	}

	const destinationTokenObject =
		destinationToken.object ?? new TokenObjectClass(destinationToken);
	if (destinationTokenObject.animationContexts.size !== 0) destinationToken.reset();

	let destination;
	try {
		destination = getDestination(destinationRegionObject, destinationTokenObject);
	} finally {
		if (!destinationRegion.object) destinationRegionObject.destroy({ children: true });
		if (!destinationToken.id || !destinationToken.object)
			destinationTokenObject.destroy({ children: true });
	}

	if (originToken === destinationToken) {
		await originToken.update(destination, { teleport: true, forced: true });
		if (panToToken && user.isSelf) await panCanvasToToken({ token: originToken, destination, canvas });
		return { destinationToken: originToken, destination, crossScene: false };
	}

	destinationToken.updateSource(destination);
	const destinationTokenData = destinationToken.toObject();
	if (destinationScene.tokens.has(originToken.id)) delete destinationTokenData._id;
	else destinationTokenData._id = originToken.id;

	destinationToken = await TokenDocumentImplementation.create(destinationToken, {
		parent: destinationScene,
		keepId: true
	});

	for (const combat of combats) {
		const toUpdate = [];
		for (const combatant of combat.combatants) {
			if (combatant.sceneId === originScene.id && combatant.tokenId === originToken.id) {
				toUpdate.push({
					_id: combatant.id,
					sceneId: destinationScene.id,
					tokenId: destinationToken.id
				});
			}
		}
		if (toUpdate.length) await combat.updateEmbeddedDocuments("Combatant", toUpdate);
	}

	await originToken.delete();

	if (user.isSelf) {
		if (originScene.isView) await destinationScene.view();
		if (panToToken) await panCanvasToToken({ token: destinationToken, destination, canvas });
	} else if (originScene.id === user.viewedScene) {
		await socket.emit("pullToScene", destinationScene.id, user.id);
	}

	return { destinationToken, destination, crossScene: true };
}

async function panCanvasToToken({ token, destination, canvas }) {
	if (typeof canvas?.animatePan !== "function") return;
	const center = getTokenCenter({ token, destination, canvas });
	if (!center) return;
	await canvas.animatePan(center);
}

function getTokenCenter({ token, destination, canvas }) {
	const objectCenter = token?.object?.center;
	if (Number.isFinite(objectCenter?.x) && Number.isFinite(objectCenter?.y)) return {
		x: objectCenter.x,
		y: objectCenter.y,
	};

	const gridSize = token?.parent?.grid?.size ?? canvas?.scene?.grid?.size ?? canvas?.grid?.size;
	const width = Number(token?.width ?? token?.document?.width ?? 1);
	const height = Number(token?.height ?? token?.document?.height ?? 1);
	if (!Number.isFinite(destination?.x) || !Number.isFinite(destination?.y) || !Number.isFinite(gridSize)) return null;

	return {
		x: destination.x + (width * gridSize) / 2,
		y: destination.y + (height * gridSize) / 2,
	};
}
