export function getCanvasAnimationClass() {
	return globalThis.foundry?.canvas?.animation?.CanvasAnimation
		?? (isFoundryV13OrLater() ? undefined : globalThis.CanvasAnimation);
}

export function getTokenDocumentImplementation() {
	return globalThis.TokenDocument?.implementation
		?? globalThis.foundry?.documents?.TokenDocument?.implementation
		?? globalThis.CONFIG?.Token?.documentClass?.implementation;
}

export function isFoundryV13OrLater() {
	const version = globalThis.game?.version ?? globalThis.game?.release?.version;
	const major = Number(String(version ?? "").split(".")[0]);
	return Number.isFinite(major) && major >= 13;
}

export function isFoundryV14OrLater() {
	const version = globalThis.game?.version ?? globalThis.game?.release?.version;
	const generation = globalThis.game?.release?.generation ?? Number(String(version ?? "").split(".")[0]);
	return Number.isFinite(generation) && generation >= 14;
}
