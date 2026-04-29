import { getTweenType } from "../../tween/core/registry.js";
import { createLogger } from "../../common/observability/logger.js";

const logger = createLogger("tile-interactions.click-animation");

export function buildClickParams(uuid, config, forward, refGeometry) {
	if (config.type === "tile-tint") {
		return {
			uuid,
			toColor: forward ? config.toColor : config.fromColor,
			mode: config.mode
		};
	}
	if (config.type === "tile-scale") {
		return {
			uuid,
			toScale: forward ? config.toScale : config.fromScale,
			...refGeometry,
		};
	}
	return {
		uuid,
		attribute: config.attribute,
		value: forward ? config.to : config.from
	};
}

export function captureRefGeometry(doc) {
	const origW = doc._source.width;
	const origH = doc._source.height;
	const origX = doc._source.x;
	const origY = doc._source.y;
	return {
		baseWidth: origW,
		baseHeight: origH,
		centerX: origX + origW / 2,
		centerY: origY + origH / 2,
	};
}

export async function playClickAnimation(doc, config, {
	toggleStates,
	getTweenTypeFn = getTweenType
} = {}) {
	const uuid = doc.uuid;
	const type = config.type ?? "tile-prop";
	const tweenDef = getTweenTypeFn(type);
	if (!tweenDef) {
		logger.warn("Unknown tween type.", { type, tileId: doc?.id ?? doc?._id ?? null });
		return;
	}

	const period = config.period ?? 300;
	const easing = config.easing ?? "easeOutCubic";
	const mode = config.mode ?? "bounce";
	const refGeometry = type === "tile-scale" ? captureRefGeometry(doc) : null;

	if (mode === "toggle") {
		const isToggled = toggleStates?.get(doc) ?? false;
		const forward = !isToggled;

		await tweenDef.execute(
			buildClickParams(uuid, config, forward, refGeometry),
			{ durationMS: period, easing, commit: true }
		);

		toggleStates?.set(doc, forward);
		return;
	}

	const halfPeriod = period / 2;

	await tweenDef.execute(
		buildClickParams(uuid, config, true, refGeometry),
		{ durationMS: halfPeriod, easing, commit: false }
	);

	await tweenDef.execute(
		buildClickParams(uuid, config, false, refGeometry),
		{ durationMS: halfPeriod, easing, commit: false }
	);
}
