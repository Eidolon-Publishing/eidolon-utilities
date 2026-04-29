/** @type {Map<string, (placeable: PlaceableObject, opts?: object) => { update(dt: number): void, detach(): void }>} */
const behaviourRegistry = new Map();

/**
 * Register a named animation behaviour factory.
 * @param {string} name
 * @param {(placeable: PlaceableObject, opts?: object) => { update(dt: number): void, detach(): void }} factory
 */
export function registerBehaviour(name, factory) {
	behaviourRegistry.set(name, factory);
}

/**
 * Get a registered behaviour factory by name.
 * @param {string} name
 * @returns {((placeable: PlaceableObject, opts?: object) => { update(dt: number): void, detach(): void }) | undefined}
 */
export function getBehaviour(name) {
	return behaviourRegistry.get(name);
}

/**
 * List all registered behaviour names.
 * @returns {string[]}
 */
export function listBehaviourNames() {
	return [...behaviourRegistry.keys()];
}
