import { resolveEasing } from "../../tween/core/easing.js";
import { getAnimationTarget } from "../model/animation-target.js";
import { registerBehaviour } from "../model/behaviour-registry.js";
import { createLogger } from "../../common/observability/logger.js";

const logger = createLogger("cinematic.sprite-visual-behaviours");

/**
 * Convert HSL (h in [0,1], s in [0,1], l in [0,1]) to a 0xRRGGBB integer.
 */
function hslToInt(h, s, l) {
	let r, g, b;
	if (s === 0) {
		r = g = b = l;
	} else {
		const hue2rgb = (p, q, t) => {
			if (t < 0) t += 1;
			if (t > 1) t -= 1;
			if (t < 1 / 6) return p + (q - p) * 6 * t;
			if (t < 1 / 2) return q;
			if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
			return p;
		};
		const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
		const p = 2 * l - q;
		r = hue2rgb(p, q, h + 1 / 3);
		g = hue2rgb(p, q, h);
		b = hue2rgb(p, q, h - 1 / 3);
	}
	return ((Math.round(r * 255) << 16) | (Math.round(g * 255) << 8) | Math.round(b * 255));
}

/**
 * glow — blurred sprite behind the tile with gentle alpha pulse.
 * Creates a PIXI.Sprite from the tile's mesh texture, applies blur filter,
 * tinted, inserted behind the mesh in the placeable's child list.
 * Params: color (0x44DDFF), alpha (0.5), blur (8), pulseSpeed (0.03)
 */
registerBehaviour("glow", (placeable, opts = {}) => {
	const mesh = getAnimationTarget(placeable);
	if (!mesh?.texture?.baseTexture) return { update() {}, detach() {} };

	const doc = placeable.document;
	const color = opts.color ?? 0x44DDFF;
	const alpha = opts.alpha ?? 0.5;
	const blurStrength = opts.blur ?? 8;
	const pulseSpeed = opts.pulseSpeed ?? 0.03;

	// The mesh lives on canvas.primary (special render pipeline), not on the
	// placeable container. We add the glow to the placeable (canvas.tiles layer,
	// rendered above primary) as a highlight overlay. Position in placeable-local
	// coords: the placeable origin is the tile's (x, y), so (0,0) is tile top-left.
	const w = Math.abs(doc.width);
	const h = Math.abs(doc.height);

	const glow = PIXI.Sprite.from(mesh.texture);
	glow.anchor.set(0.5, 0.5);
	// Match mesh scale directly — the texture is smaller than doc dimensions
	// and mesh.scale bridges the gap. Using width/height would set an initial
	// scale that the update() ratio logic then overrides to 1.0.
	glow.scale.set(mesh.scale.x, mesh.scale.y);
	glow.position.set(w / 2, h / 2);
	glow.angle = doc.rotation ?? 0;
	glow.alpha = alpha;
	glow.tint = color;

	// Apply blur filter
	const BlurFilter = PIXI.BlurFilter ?? PIXI.filters?.BlurFilter;
	const blurFilter = new BlurFilter(blurStrength);
	glow.filters = [blurFilter];

	placeable.addChildAt(glow, 0);

	const originalAngle = mesh.angle;
	let elapsed = 0;

	return {
		update(dt) {
			elapsed += dt;
			const t = (Math.sin(elapsed * pulseSpeed) + 1) / 2;
			glow.visible = mesh.visible !== false;
			glow.alpha = alpha * (0.5 + 0.5 * t) * (mesh.alpha ?? 1);
			glow.scale.set(mesh.scale.x, mesh.scale.y);
			glow.angle = (doc.rotation ?? 0) + (mesh.angle - originalAngle);
		},
		detach() {
			if (glow.parent) glow.parent.removeChild(glow);
			glow.destroy({ children: true });
		},
	};
});

/**
 * wobble — rapid rotation oscillation.
 * Params: speed (0.15), angle (2.5°)
 */

/**
 * colorCycle — continuous hue rotation on the mesh tint.
 * Params: speed (0.005), saturation (0.6), lightness (0.6)
 */
registerBehaviour("colorCycle", (placeable, opts = {}) => {
	const mesh = getAnimationTarget(placeable);
	if (!mesh) return { update() {}, detach() {} };

	const speed = opts.speed ?? 0.005;
	const saturation = opts.saturation ?? 0.6;
	const lightness = opts.lightness ?? 0.6;
	const originalTint = mesh.tint;
	let hue = 0;

	return {
		update(dt) {
			hue = (hue + dt * speed) % 1;
			mesh.tint = hslToInt(hue, saturation, lightness);
		},
		detach() {
			mesh.tint = originalTint;
		},
	};
});

/**
 * spin — continuous rotation at constant angular velocity.
 * Params: speed (0.5 deg/frame-tick)
 */

/**
 * shadowLift — drop shadow via DropShadowFilter on the mesh (button lifts off the page).
 * Uses a PIXI filter on canvas.primary so the shadow renders BELOW the tile content.
 * Params: offsetY (6), blur (6), alpha (0.35), color (0x000000), durationFrames (12), easing ("easeOutCubic")
 */
registerBehaviour("shadowLift", (placeable, opts = {}) => {
	const mesh = getAnimationTarget(placeable);
	if (!mesh) return { update() {}, detach() {} };

	const DropShadowFilter = PIXI.DropShadowFilter ?? PIXI.filters?.DropShadowFilter ?? globalThis.PIXI?.filters?.DropShadowFilter;
	if (!DropShadowFilter) {
		logger.warn("shadowLift unavailable; DropShadowFilter not available in this PIXI build.");
		return { update() {}, detach() {} };
	}

	const targetOffsetY = opts.offsetY ?? 6;
	const blurStrength = opts.blur ?? 6;
	const targetAlpha = opts.alpha ?? 0.35;
	const color = opts.color ?? 0x000000;
	const durationFrames = opts.durationFrames ?? 12;
	const easingFn = resolveEasing(opts.easing ?? "easeOutCubic");

	const filter = new DropShadowFilter();
	filter.blur = blurStrength;
	filter.alpha = 0;
	filter.color = color;
	filter.quality = 3;
	filter.distance = 0;
	filter.rotation = 90; // straight down

	// Append to existing filters (preserve any Foundry-applied filters)
	const existingFilters = mesh.filters ? [...mesh.filters] : [];
	mesh.filters = [...existingFilters, filter];

	let frame = 0;

	return {
		update(dt) {
			if (frame < durationFrames) {
				frame += dt;
				const progress = Math.min(frame / durationFrames, 1);
				const eased = easingFn(progress);
				filter.distance = targetOffsetY * eased;
				filter.alpha = targetAlpha * eased;
			}
		},
		detach() {
			// Remove just our filter, preserve others
			if (mesh.filters) {
				mesh.filters = mesh.filters.filter(f => f !== filter);
				if (mesh.filters.length === 0) mesh.filters = null;
			}
			filter.destroy();
		},
	};
});

/**
 * none — no-op behaviour (explicit opt-out for a state).
 */
