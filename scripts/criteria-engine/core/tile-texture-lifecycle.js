import { normalizeFilePath } from "./tile-targets.js";

const PRELOAD_CONCURRENCY = 2;
const TEXTURE_CLEANUP_DELAY_MS = 60000;
const TEXTURE_PRELOAD_TIMEOUT_MS = 5000;
const MAX_EAGER_GPU_UPLOAD_PIXELS = 4096 * 4096;

export function collectTileTextureTransitionSources(scene, collection, tileUpdates) {
	const previousTextureSources = new Map();
	const newTextureSources = [];

	for (const update of tileUpdates) {
		if (!update.texture?.src) continue;

		newTextureSources.push(update.texture.src);
		const tile = getTileDocumentById(scene, collection, update._id);
		const rawSrc = tile?.texture?.src ?? tile?._source?.texture?.src;
		if (rawSrc) {
			previousTextureSources.set(normalizeFilePath(rawSrc), rawSrc);
		}
	}

	return { previousTextureSources, newTextureSources };
}

export async function preloadTexturesThrottled(sources) {
	const queue = [...sources];
	let loaded = 0;
	const renderer = canvas?.app?.renderer;

	async function worker() {
		while (queue.length > 0) {
			const src = queue.shift();
			try {
				const texture = await loadTextureWithTimeout(src);
				if (!texture) continue;
				const width = Number(texture?.width ?? texture?.baseTexture?.width ?? 0);
				const height = Number(texture?.height ?? texture?.baseTexture?.height ?? 0);
				const pixelCount = width * height;
				const shouldEagerlyUpload = pixelCount > 0 && pixelCount <= MAX_EAGER_GPU_UPLOAD_PIXELS;
				if (renderer && texture?.baseTexture?.valid && shouldEagerlyUpload) {
					renderer.texture.bind(texture.baseTexture);
				}
				loaded++;
				await new Promise((resolve) => requestAnimationFrame(resolve));
			} catch (_error) {
				// Missing or broken file; Tile.draw() will handle the fallback.
			}
		}
	}

	const workers = Math.min(PRELOAD_CONCURRENCY, queue.length);
	await Promise.all(Array.from({ length: workers }, worker));
	return loaded;
}

function loadTextureWithTimeout(src) {
	let timeoutId;
	const timeout = new Promise((resolve) => {
		timeoutId = setTimeout(() => resolve(null), TEXTURE_PRELOAD_TIMEOUT_MS);
	});

	return Promise.race([loadTexture(src), timeout]).finally(() => clearTimeout(timeoutId));
}

export function scheduleTextureCleanup(scene, previousSources, { log = () => {} } = {}) {
	const sceneId = scene.id;
	setTimeout(async () => {
		const currentScene = game.scenes?.get(sceneId);
		if (!currentScene) return;

		const activeSources = collectActiveTextureSources(currentScene);
		let released = 0;
		for (const [normalized, raw] of previousSources) {
			if (!activeSources.has(normalized)) {
				try {
					await PIXI.Assets.unload(raw);
					released++;
				} catch (_error) {
					// Already unloaded or never cached.
				}
			}
		}

		if (released > 0) {
			log(`Released ${released} unused texture(s) from GPU/CPU memory`);
		}
	}, TEXTURE_CLEANUP_DELAY_MS);
}

function collectActiveTextureSources(scene) {
	const activeSources = new Set();
	const collection = scene.getEmbeddedCollection("Tile") ?? [];
	for (const tile of collection) {
		const src = tile.texture?.src ?? tile._source?.texture?.src;
		if (src) activeSources.add(normalizeFilePath(src));
	}
	return activeSources;
}

function getTileDocumentById(scene, collection, id) {
	if (!id) return null;

	const fromTiles = scene?.tiles?.get?.(id);
	if (fromTiles) return fromTiles;

	const fromEmbedded = scene?.getEmbeddedDocument?.("Tile", id);
	if (fromEmbedded) return fromEmbedded;

	if (collection && typeof collection.get === "function") {
		const fromCollection = collection.get(id);
		if (fromCollection) return fromCollection;
	}

	if (collection && typeof collection[Symbol.iterator] === "function") {
		for (const tile of collection) {
			if (tile?._id === id || tile?.id === id) return tile;
		}
	}

	return null;
}
