import { getAnimationTarget } from "../model/animation-target.js";
import {
	collectReusableBehaviourNames,
	getBehaviourEntryName,
	getBehaviourEntryOptions,
	mapBehaviourInstancesByName,
	resolveAnimationStateEntries
} from "../model/tile-animation-behaviour-instances.js";
import { getBehaviour } from "../model/behaviour-registry.js";

export function transitionTileAnimationState({
	placeable,
	config,
	currentState,
	nextState,
	activeBehaviours,
	canonicalState,
	captureBlendStart,
	restoreCanonical,
	logger = console,
	getBehaviourFn = getBehaviour
}) {
	const tileId = placeable.document?.id ?? "?";
	const mesh = getAnimationTarget(placeable);
	const oldEntries = resolveAnimationStateEntries(config, currentState);
	const newEntries = resolveAnimationStateEntries(config, nextState);
	const oldByName = mapBehaviourInstancesByName(oldEntries, activeBehaviours);
	const reusable = collectReusableBehaviourNames(newEntries, oldByName);

	logTransitionStart({
		logger,
		tileId,
		currentState,
		nextState,
		oldEntries,
		newEntries,
		mesh,
		canonicalState
	});
	logger.log?.(
		`  reused: [${[...reusable].join(", ")}]  detaching: [${[...oldByName.keys()].filter((name) => !reusable.has(name)).join(", ")}]`
	);

	captureBlendStart();
	detachStaleBehaviours({ oldByName, reusable, mesh, logger });
	restoreCanonical();
	if (mesh) {
		logger.log?.(
			`  mesh AFTER canonical restore: scale=(${mesh.scale.x.toFixed(4)}, ${mesh.scale.y.toFixed(4)}) alpha=${mesh.alpha.toFixed(4)}`
		);
	}

	const active = buildNextActiveBehaviours({
		newEntries,
		oldByName,
		reusable,
		placeable,
		canonicalState,
		mesh,
		logger,
		getBehaviourFn
	});

	return {
		currentState: nextState,
		activeBehaviours: active
	};
}

function detachStaleBehaviours({ oldByName, reusable, mesh, logger }) {
	for (const [name, instance] of oldByName) {
		if (reusable.has(name)) continue;
		instance.detach();
		if (mesh) {
			logger.log?.(
				`  mesh AFTER detach("${name}"): scale=(${mesh.scale.x.toFixed(4)}, ${mesh.scale.y.toFixed(4)}) alpha=${mesh.alpha.toFixed(4)}`
			);
		}
	}
}

function buildNextActiveBehaviours({
	newEntries,
	oldByName,
	reusable,
	placeable,
	canonicalState,
	mesh,
	logger,
	getBehaviourFn
}) {
	const active = [];
	for (const entry of newEntries) {
		const name = getBehaviourEntryName(entry);
		if (oldByName.has(name) && reusable.has(name)) {
			active.push(oldByName.get(name));
			reusable.delete(name);
			logger.log?.(`  → reuse "${name}"`);
			continue;
		}

		const opts = getBehaviourEntryOptions(entry);
		const factory = getBehaviourFn(name);
		if (!factory) {
			logger.warn?.(`TileAnimator: unknown behaviour "${name}"`);
			continue;
		}
		active.push(factory(placeable, opts, canonicalState));
		if (mesh) {
			logger.log?.(
				`  → create "${name}" — mesh after factory: scale=(${mesh.scale.x.toFixed(4)}, ${mesh.scale.y.toFixed(4)}) alpha=${mesh.alpha.toFixed(4)} pos=(${mesh.position.x.toFixed(2)}, ${mesh.position.y.toFixed(2)})`
			);
		}
	}
	return active;
}

function logTransitionStart({
	logger,
	tileId,
	currentState,
	nextState,
	oldEntries,
	newEntries,
	mesh,
	canonicalState
}) {
	const oldNames = oldEntries.map((entry) => getBehaviourEntryName(entry));
	const newNames = newEntries.map((entry) => getBehaviourEntryName(entry));
	logger.log?.(
		`%c[TileAnimator ${tileId}] setState: ${currentState} → ${nextState}`,
		"color: #44DDFF; font-weight: bold"
	);
	logger.log?.(`  old behaviours: [${oldNames.join(", ")}]  →  new: [${newNames.join(", ")}]`);
	if (mesh) {
		logger.log?.(
			`  mesh BEFORE detach: pos=(${mesh.position.x.toFixed(2)}, ${mesh.position.y.toFixed(2)}) scale=(${mesh.scale.x.toFixed(4)}, ${mesh.scale.y.toFixed(4)}) alpha=${mesh.alpha.toFixed(4)} angle=${mesh.angle.toFixed(2)}`
		);
	}
	if (canonicalState) {
		logger.log?.(
			`  canonical: pos=(${canonicalState.x.toFixed(2)}, ${canonicalState.y.toFixed(2)}) scale=(${canonicalState.scaleX.toFixed(4)}, ${canonicalState.scaleY.toFixed(4)}) alpha=${canonicalState.alpha.toFixed(4)} angle=${canonicalState.angle.toFixed(2)}`
		);
	}
}
