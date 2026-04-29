import { getAnimationTarget } from "../model/animation-target.js";
import { registerBehaviour } from "../model/behaviour-registry.js";

/**
 * embers — tiny particles drifting up from the tile (gothic/firelit feel).
 * Uses a PIXI.Graphics child redrawn each frame (same pattern as borderTrace).
 * Params: count (12), speed (0.5), color (0xFF6600), alpha (0.6), size (2)
 */
registerBehaviour("embers", (placeable, opts = {}) => {
	const mesh = getAnimationTarget(placeable);
	if (!mesh) return { update() {}, detach() {} };

	const doc = placeable.document;
	const w = Math.abs(doc.width);
	const h = Math.abs(doc.height);
	const count = opts.count ?? 12;
	const speed = opts.speed ?? 0.5;
	const color = opts.color ?? 0xFF6600;
	const alpha = opts.alpha ?? 0.6;
	const size = opts.size ?? 2;

	const wrapper = new PIXI.Container();
	wrapper.pivot.set(w / 2, h / 2);
	wrapper.position.set(w / 2, h / 2);
	const gfx = new PIXI.Graphics();
	wrapper.addChild(gfx);
	placeable.addChild(wrapper);

	const originalScaleX = mesh.scale.x;
	const originalScaleY = mesh.scale.y;
	const originalAngle = mesh.angle;
	const particles = [];

	function spawnParticle() {
		const edge = Math.random();
		let x, y;
		if (edge < 0.7) {
			x = Math.random() * w; y = h;
		} else if (edge < 0.85) {
			x = 0; y = h * 0.5 + Math.random() * h * 0.5;
		} else {
			x = w; y = h * 0.5 + Math.random() * h * 0.5;
		}
		return {
			x, y,
			vx: (Math.random() - 0.5) * 0.3,
			vy: -speed * (0.5 + Math.random() * 0.5),
			life: 0,
			maxLife: 40 + Math.random() * 60,
			size: size * (0.5 + Math.random() * 0.5),
		};
	}

	return {
		update(dt) {
			wrapper.visible = mesh.visible !== false;
			wrapper.scale.set(mesh.scale.x / originalScaleX, mesh.scale.y / originalScaleY);
			wrapper.angle = mesh.angle - originalAngle;

			if (particles.length < count) particles.push(spawnParticle());

			for (let i = particles.length - 1; i >= 0; i--) {
				const p = particles[i];
				p.life += dt;
				if (p.life >= p.maxLife) { particles.splice(i, 1); continue; }
				p.x += p.vx * dt;
				p.y += p.vy * dt;
				p.vx += (Math.random() - 0.5) * 0.05 * dt;
			}

			gfx.clear();
			for (const p of particles) {
				const lifeRatio = 1 - p.life / p.maxLife;
				gfx.beginFill(color, alpha * lifeRatio * (mesh.alpha ?? 1));
				gfx.drawCircle(p.x, p.y, p.size);
				gfx.endFill();
			}
		},
		detach() {
			if (wrapper.parent) wrapper.parent.removeChild(wrapper);
			wrapper.destroy({ children: true });
		},
	};
});

/**
 * ripple — expanding concentric rings from center on attach.
 * Params: maxRadius (tile diagonal/2), rings (3), interval (30), speed (1.5),
 *         color (0x44DDFF), alpha (0.4), lineWidth (1.5)
 */
registerBehaviour("ripple", (placeable, opts = {}) => {
	const mesh = getAnimationTarget(placeable);
	if (!mesh) return { update() {}, detach() {} };

	const doc = placeable.document;
	const w = Math.abs(doc.width);
	const h = Math.abs(doc.height);
	const maxRadius = opts.maxRadius ?? Math.sqrt(w * w + h * h) / 2;
	const maxRings = opts.rings ?? 3;
	const interval = opts.interval ?? 30;
	const speed = opts.speed ?? 1.5;
	const color = opts.color ?? 0x44DDFF;
	const alpha = opts.alpha ?? 0.4;
	const lineWidth = opts.lineWidth ?? 1.5;

	const wrapper = new PIXI.Container();
	wrapper.pivot.set(w / 2, h / 2);
	wrapper.position.set(w / 2, h / 2);
	const gfx = new PIXI.Graphics();
	wrapper.addChild(gfx);
	placeable.addChild(wrapper);

	const originalScaleX = mesh.scale.x;
	const originalScaleY = mesh.scale.y;
	const originalAngle = mesh.angle;
	const activeRings = [];
	let elapsed = 0;
	let nextSpawn = 0;

	return {
		update(dt) {
			elapsed += dt;
			wrapper.visible = mesh.visible !== false;
			wrapper.scale.set(mesh.scale.x / originalScaleX, mesh.scale.y / originalScaleY);
			wrapper.angle = mesh.angle - originalAngle;

			if (elapsed >= nextSpawn && activeRings.length < maxRings) {
				activeRings.push({ radius: 0, alpha });
				nextSpawn = elapsed + interval;
			}

			for (let i = activeRings.length - 1; i >= 0; i--) {
				const ring = activeRings[i];
				ring.radius += speed * dt;
				ring.alpha = alpha * (1 - ring.radius / maxRadius);
				if (ring.radius >= maxRadius) activeRings.splice(i, 1);
			}

			gfx.clear();
			const cx = w / 2;
			const cy = h / 2;
			for (const ring of activeRings) {
				gfx.lineStyle(lineWidth, color, ring.alpha * (mesh.alpha ?? 1));
				gfx.drawCircle(cx, cy, ring.radius);
			}
		},
		detach() {
			if (wrapper.parent) wrapper.parent.removeChild(wrapper);
			wrapper.destroy({ children: true });
		},
	};
});
