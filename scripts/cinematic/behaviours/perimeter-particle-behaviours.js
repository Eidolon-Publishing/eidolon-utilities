import { getAnimationTarget } from "../model/animation-target.js";
import { registerBehaviour } from "../model/behaviour-registry.js";

/**
 * runeGlow — multiple glowing dots tracing the perimeter at different speeds.
 * Reuses the perimeterPoint() approach from borderTrace.
 * Params: dots (3), speed (1.2), color (0x44DDFF), color2 (0x8844FF), radius (3), alpha (0.7)
 */
registerBehaviour("runeGlow", (placeable, opts = {}) => {
	const mesh = getAnimationTarget(placeable);
	if (!mesh) return { update() {}, detach() {} };

	const doc = placeable.document;
	const w = Math.abs(doc.width);
	const h = Math.abs(doc.height);
	const perimeter = 2 * (w + h);

	const dotCount = opts.dots ?? 3;
	const speed = opts.speed ?? 1.2;
	const color = opts.color ?? 0x44DDFF;
	const color2 = opts.color2 ?? 0x8844FF;
	const radius = opts.radius ?? 3;
	const alpha = opts.alpha ?? 0.7;

	const gfx = new PIXI.Graphics();
	gfx.pivot.set(w / 2, h / 2);
	gfx.position.set(w / 2, h / 2);
	placeable.addChildAt(gfx, 0);

	const originalScaleX = mesh.scale.x;
	const originalScaleY = mesh.scale.y;
	const originalAngle = mesh.angle;

	const dotConfigs = [];
	for (let i = 0; i < dotCount; i++) {
		dotConfigs.push({
			phase: (i / dotCount) * perimeter,
			speedMul: 0.7 + Math.random() * 0.6,
			color: i % 2 === 0 ? color : color2,
		});
	}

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

	let elapsed = 0;

	return {
		update(dt) {
			elapsed += dt;
			gfx.visible = mesh.visible !== false;
			gfx.alpha = alpha * (mesh.alpha ?? 1);
			gfx.scale.set(mesh.scale.x / originalScaleX, mesh.scale.y / originalScaleY);
			gfx.angle = mesh.angle - originalAngle;
			gfx.clear();

			for (const dc of dotConfigs) {
				const pt = perimeterPoint(dc.phase + elapsed * speed * dc.speedMul);
				gfx.beginFill(dc.color, 1);
				gfx.drawCircle(pt.x, pt.y, radius);
				gfx.endFill();
			}
		},
		detach() {
			if (gfx.parent) gfx.parent.removeChild(gfx);
			gfx.destroy({ children: true });
		},
	};
});

/**
 * frostEdge — crystalline border growing inward from edges (Barovian cold theme).
 * Generates random crystal segments anchored to tile edges that grow toward targets,
 * then gently pulse alpha once fully grown.
 * Params: segments (20), maxLength (15), color (0xAADDFF), alpha (0.5), growSpeed (0.02)
 */
registerBehaviour("frostEdge", (placeable, opts = {}) => {
	const mesh = getAnimationTarget(placeable);
	if (!mesh) return { update() {}, detach() {} };

	const doc = placeable.document;
	const w = Math.abs(doc.width);
	const h = Math.abs(doc.height);
	const segmentCount = opts.segments ?? 20;
	const maxLength = opts.maxLength ?? 15;
	const color = opts.color ?? 0xAADDFF;
	const alpha = opts.alpha ?? 0.5;
	const growSpeed = opts.growSpeed ?? 0.02;

	const wrapper = new PIXI.Container();
	wrapper.pivot.set(w / 2, h / 2);
	wrapper.position.set(w / 2, h / 2);

	const gfx = new PIXI.Graphics();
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

	const segments = [];
	for (let i = 0; i < segmentCount; i++) {
		const edge = Math.floor(Math.random() * 4);
		let sx, sy, angle;
		switch (edge) {
			case 0: sx = Math.random() * w; sy = 0; angle = Math.PI / 2 + (Math.random() - 0.5) * 0.6; break;
			case 1: sx = w; sy = Math.random() * h; angle = Math.PI + (Math.random() - 0.5) * 0.6; break;
			case 2: sx = Math.random() * w; sy = h; angle = -Math.PI / 2 + (Math.random() - 0.5) * 0.6; break;
			default: sx = 0; sy = Math.random() * h; angle = (Math.random() - 0.5) * 0.6; break;
		}
		segments.push({ sx, sy, angle, targetLength: maxLength * (0.4 + Math.random() * 0.6), currentLength: 0, grown: false });
	}

	let allGrown = false;
	let pulsePhase = 0;

	return {
		update(dt) {
			wrapper.visible = mesh.visible !== false;
			wrapper.scale.set(mesh.scale.x / originalScaleX, mesh.scale.y / originalScaleY);
			wrapper.angle = mesh.angle - originalAngle;

			if (!allGrown) {
				allGrown = true;
				for (const seg of segments) {
					if (!seg.grown) {
						seg.currentLength += (seg.targetLength - seg.currentLength) * growSpeed * dt;
						if (seg.currentLength >= seg.targetLength * 0.99) {
							seg.currentLength = seg.targetLength;
							seg.grown = true;
						} else {
							allGrown = false;
						}
					}
				}
			} else {
				pulsePhase += dt * 0.03;
			}

			const pulseAlpha = allGrown ? alpha * (0.7 + 0.3 * Math.sin(pulsePhase)) : alpha;
			gfx.clear();
			gfx.lineStyle(1.5, color, pulseAlpha * (mesh.alpha ?? 1));
			for (const seg of segments) {
				if (seg.currentLength <= 0) continue;
				gfx.moveTo(seg.sx, seg.sy);
				gfx.lineTo(seg.sx + Math.cos(seg.angle) * seg.currentLength, seg.sy + Math.sin(seg.angle) * seg.currentLength);
			}
		},
		detach() {
			gfx.mask = null;
			if (wrapper.parent) wrapper.parent.removeChild(wrapper);
			wrapper.destroy({ children: true });
		},
	};
});
