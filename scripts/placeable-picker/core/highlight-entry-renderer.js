export const HIGHLIGHT_PRESETS = {
	hover: {
		borderColor: 0x00CED1,
		borderAlpha: 0.9,
		borderWidth: 3,
		spriteTint: 0x00CED1,
		spriteAlpha: 0.35,
		pulse: false,
	},
	selected: {
		borderColor: 0xD9A441,
		borderAlpha: 0.8,
		borderWidth: 3,
		spriteTint: 0xD9A441,
		spriteAlpha: 0.18,
		pulse: true,
	},
	pick: {
		borderColor: 0x00FF88,
		borderAlpha: 0.7,
		borderWidth: 2,
		spriteTint: 0x00FF88,
		spriteAlpha: 0.25,
		pulse: false,
	},
	interactive: {
		borderColor: 0x44DDFF,
		borderAlpha: 0.85,
		borderWidth: 3,
		spriteTint: 0x44DDFF,
		spriteAlpha: 0.22,
		pulse: true,
	},
	interactiveHover: {
		borderColor: 0xFFFFFF,
		borderAlpha: 1.0,
		borderWidth: 4,
		spriteTint: 0xFFFFFF,
		spriteAlpha: 0.35,
		pulse: false,
	},
};

export function resolveHighlightStyle(options = {}, presets = HIGHLIGHT_PRESETS) {
	const mode = options.mode ?? (options.color != null ? "custom" : "hover");
	const preset = presets[mode] ?? presets.hover;

	return {
		mode,
		borderColor: options.color ?? preset.borderColor,
		borderAlpha: options.alpha ?? preset.borderAlpha,
		borderWidth: preset.borderWidth,
		spriteTint: options.color ?? preset.spriteTint,
		spriteAlpha: preset.spriteAlpha,
		pulse: options.pulse ?? preset.pulse
	};
}

export function createHighlightEntry(placeable, options = {}, {
	canvasRef = globalThis.canvas,
	PIXIRef = globalThis.PIXI
} = {}) {
	if (!placeable || !PIXIRef?.Graphics) return null;

	const style = resolveHighlightStyle(options);
	const entry = {
		placeable,
		mode: style.mode,
		border: null,
		sprite: null,
		pulseData: null
	};

	const border = createBorderGraphic(placeable, style, PIXIRef);
	placeable.addChild(border);
	entry.border = border;

	const sprite = createTintSprite(placeable, style, PIXIRef);
	if (sprite) {
		canvasRef?.controls?.debug?.addChild?.(sprite);
		entry.sprite = sprite;
	}

	if (style.pulse && canvasRef?.app?.ticker) {
		const pulseData = createPulseData(entry, style);
		canvasRef.app.ticker.add(pulseData.fn);
		entry.pulseData = pulseData;
	}

	return entry;
}

export function destroyHighlightEntry(entry, { canvasRef = globalThis.canvas } = {}) {
	if (!entry) return;

	if (entry.pulseData) {
		canvasRef?.app?.ticker?.remove?.(entry.pulseData.fn);
		entry.pulseData = null;
	}

	if (entry.border) {
		removeAndDestroy(entry.border);
		entry.border = null;
	}

	if (entry.sprite) {
		removeAndDestroy(entry.sprite);
		entry.sprite = null;
	}
}

function createBorderGraphic(placeable, style, PIXIRef) {
	const width = placeable.document?.width ?? placeable.w ?? 100;
	const height = placeable.document?.height ?? placeable.h ?? 100;
	const border = new PIXIRef.Graphics();
	border.lineStyle(style.borderWidth, style.borderColor, style.borderAlpha);
	border.drawRect(0, 0, width, height);
	return border;
}

function createPulseData(entry, style) {
	const pulseData = {
		elapsed: 0,
		fn: (dt) => {
			pulseData.elapsed += dt;
			const t = (Math.sin(pulseData.elapsed * 0.05) + 1) / 2;
			if (entry.border) entry.border.alpha = style.borderAlpha * (0.4 + 0.6 * t);
			if (entry.sprite) entry.sprite.alpha = style.spriteAlpha * (0.5 + 0.5 * t);
		},
	};
	return pulseData;
}

function createTintSprite(placeable, style, PIXIRef) {
	const mesh = placeable.mesh;
	if (!mesh?.texture?.baseTexture || !PIXIRef?.Sprite?.from) return null;

	const sprite = PIXIRef.Sprite.from(mesh.texture);
	sprite.isSprite = true;
	sprite.anchor.set(mesh.anchor.x, mesh.anchor.y);
	sprite.width = mesh.width;
	sprite.height = mesh.height;
	sprite.scale = mesh.scale;
	sprite.position = placeable.center;
	sprite.angle = mesh.angle;
	sprite.alpha = style.spriteAlpha;
	sprite.tint = style.spriteTint;
	sprite.name = "eidolonPickerHighlight";

	return sprite;
}

function removeAndDestroy(displayObject) {
	if (displayObject.parent) displayObject.parent.removeChild(displayObject);
	displayObject.destroy({ children: true });
}
