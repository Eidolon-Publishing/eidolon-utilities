import { getBehaviour } from "./behaviour-registry.js";

export function resolveAnimationStateEntries(config, state) {
	return config?.[state] ?? config?.idle ?? ["none"];
}

export function getBehaviourEntryName(entry) {
	return typeof entry === "string" ? entry : entry?.name;
}

export function getBehaviourEntryOptions(entry) {
	return typeof entry === "string" ? undefined : entry;
}

export function createBehaviourInstances({
	entries,
	placeable,
	canonicalState = undefined,
	unknownPrefix = "unknown behaviour",
	getBehaviourFn = getBehaviour,
	logger = console
}) {
	const instances = [];
	for (const entry of entries ?? []) {
		const name = getBehaviourEntryName(entry);
		const opts = getBehaviourEntryOptions(entry);
		const factory = getBehaviourFn(name);
		if (!factory) {
			logger.warn?.(`TileAnimator: ${unknownPrefix} "${name}"`);
			continue;
		}
		instances.push(factory(placeable, opts, canonicalState));
	}
	return instances;
}

export function mapBehaviourInstancesByName(entries, instances) {
	const byName = new Map();
	for (let index = 0; index < instances.length; index += 1) {
		const name = getBehaviourEntryName(entries?.[index]);
		if (name) byName.set(name, instances[index]);
	}
	return byName;
}

export function collectReusableBehaviourNames(newEntries, oldByName) {
	const reusable = new Set();
	for (const entry of newEntries ?? []) {
		const name = getBehaviourEntryName(entry);
		if (oldByName.has(name) && !reusable.has(name)) {
			reusable.add(name);
		}
	}
	return reusable;
}
