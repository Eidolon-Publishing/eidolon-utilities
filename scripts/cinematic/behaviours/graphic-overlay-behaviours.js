import { getAnimationTarget } from "../model/animation-target.js";
import { registerBehaviour } from "../model/behaviour-registry.js";

/**
 * borderTrace — glowing dot tracing the tile perimeter.
 * Params: speed (1.5 px/frame), length (60px), color (0x44DDFF), alpha (0.8), lineWidth (2)
 */
registerBehaviour("borderTrace", (placeable, opts = {}) => {
	const mesh = getAnimationTarget(placeable);
	if (!mesh) return { update() {}, detach() {} };

	const doc = placeable.document;
	const w = Math.abs(doc.width);
	const h = Math.abs(doc.height);
	const perimeter = 2 * (w + h);

	const speed = opts.speed ?? 1.5;
	const length = opts.length ?? 60;
	const color = opts.color ?? 0x44DDFF;
	const alpha = opts.alpha ?? 0.8;
	const lineWidth = opts.lineWidth ?? 2;

	const gfx = new PIXI.Graphics();
	gfx.alpha = alpha;
	gfx.pivot.set(w / 2, h / 2);
	gfx.position.set(w / 2, h / 2);
	placeable.addChildAt(gfx, 0);

	const originalScaleX = mesh.scale.x;
	const originalScaleY = mesh.scale.y;
	const originalAngle = mesh.angle;
	let offset = 0;

	function perimeterPoint(d) {
		d = ((d % perimeter) + perimeter) % perimeter;
		if (d < w) return { x: d, y: 0 };
		d -= w;
		if (d < h) return { x: w, y: d };
		d -= h;
		if (d < w) return { x: w - d, y: h };
		d -= w;
		return { x: 0, y: h - d };
	}

	return {
		update(dt) {
			offset = (offset + dt * speed) % perimeter;
			gfx.visible = mesh.visible !== false;
			gfx.alpha = alpha * (mesh.alpha ?? 1);
			gfx.scale.set(mesh.scale.x / originalScaleX, mesh.scale.y / originalScaleY);
			gfx.angle = mesh.angle - originalAngle;
			gfx.clear();
			gfx.lineStyle(lineWidth, color, 1);

			const segments = 16;
			const segLen = length / segments;
			const start = perimeterPoint(offset);
			gfx.moveTo(start.x, start.y);
			for (let i = 1; i <= segments; i++) {
				const pt = perimeterPoint(offset + i * segLen);
				gfx.lineTo(pt.x, pt.y);
			}
		},
		detach() {
			if (gfx.parent) gfx.parent.removeChild(gfx);
			gfx.destroy({ children: true });
		},
	};
});

/**
 * shimmer — diagonal shine sweep across the tile.
 * Params: speed (1.0), bandWidth (40px), alpha (0.15), pause (120 frame-ticks)
 */
registerBehaviour("shimmer", (placeable, opts = {}) => {
	const mesh = getAnimationTarget(placeable);
	if (!mesh) return { update() {}, detach() {} };

	const doc = placeable.document;
	const w = Math.abs(doc.width);
	const h = Math.abs(doc.height);

	const speed = opts.speed ?? 1.0;
	const bandWidth = opts.bandWidth ?? 40;
	const alpha = opts.alpha ?? 0.15;
	const pause = opts.pause ?? 120;

	const diagonal = w + h + bandWidth;
	const cycleLength = diagonal + pause * speed;

	const wrapper = new PIXI.Container();
	wrapper.pivot.set(w / 2, h / 2);
	wrapper.position.set(w / 2, h / 2);

	const gfx = new PIXI.Graphics();
	gfx.alpha = alpha;

	const mask = new PIXI.Graphics();
	mask.beginFill(0xffffff);
	mask.drawRect(0, 0, w, h);
	mask.endFill();
	wrapper.addChild(mask);
	gfx.mask = mask;
	wrapper.addChild(gfx);
	placeable.addChild(wrapper);

	const originalScaleX = mesh.scale.x;
	const originalScaleY = mesh.scale.y;
	const originalAngle = mesh.angle;
	let offset = 0;

	return {
		update(dt) {
			offset = (offset + dt * speed) % cycleLength;
			wrapper.visible = mesh.visible !== false;
			wrapper.scale.set(mesh.scale.x / originalScaleX, mesh.scale.y / originalScaleY);
			wrapper.angle = mesh.angle - originalAngle;
			gfx.alpha = alpha * (mesh.alpha ?? 1);
			gfx.clear();

			if (offset < diagonal) {
				const pos = offset - bandWidth;
				gfx.beginFill(0xffffff, 1);
				gfx.moveTo(pos, 0);
				gfx.lineTo(pos + bandWidth, 0);
				gfx.lineTo(pos + bandWidth - h, h);
				gfx.lineTo(pos - h, h);
				gfx.closePath();
				gfx.endFill();
			}
		},
		detach() {
			gfx.mask = null;
			if (wrapper.parent) wrapper.parent.removeChild(wrapper);
			wrapper.destroy({ children: true });
		},
	};
});

// ── Mesh-based Behaviours (game-UI) ─────────────────────────────────────

/**
 * breathe — slow, subtle scale oscillation so tiles feel "alive" at rest.
 * Gentler than `scale` (which targets a factor and stops).
 * Params: factor (1.03), speed (0.02)
 */
