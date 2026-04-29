export const EFFECT_BEHAVIOURS = [
	{ value: "float", label: "Float" },
	{ value: "pulse", label: "Pulse" },
	{ value: "scale", label: "Scale" },
	{ value: "glow", label: "Glow" },
	{ value: "wobble", label: "Wobble" },
	{ value: "colorCycle", label: "Color Cycle" },
	{ value: "spin", label: "Spin" },
	{ value: "bounce", label: "Bounce" },
	{ value: "borderTrace", label: "Border Trace" },
	{ value: "shimmer", label: "Shimmer" },
	{ value: "breathe", label: "Breathe" },
	{ value: "tiltFollow", label: "Tilt Follow" },
	{ value: "slideReveal", label: "Slide Reveal" },
	{ value: "embers", label: "Embers" },
	{ value: "runeGlow", label: "Rune Glow" },
	{ value: "ripple", label: "Ripple" },
	{ value: "frostEdge", label: "Frost Edge" },
	{ value: "shadowLift", label: "Shadow Lift" },
];

export const TWEEN_BEHAVIOURS = [
	{ value: "tween-prop", label: "Numeric" },
	{ value: "tween-tint", label: "Tint" },
	{ value: "tween-scale", label: "Scale" },
];

export const EFFECT_PARAM_DEFS = {
	float: [
		{ key: "speed", label: "Speed", type: "number", default: 0.04, attrs: { step: "0.01", min: "0.001" } },
		{ key: "amplitude", label: "Amplitude (px)", type: "number", default: 3, attrs: { step: "1", min: "1" } },
	],
	pulse: [
		{ key: "minAlpha", label: "Min Alpha", type: "number", default: 0.6, attrs: { step: "0.05", min: "0", max: "1" } },
		{ key: "maxAlpha", label: "Max Alpha", type: "number", default: 1.0, attrs: { step: "0.05", min: "0", max: "1" } },
		{ key: "speed", label: "Speed", type: "number", default: 0.05, attrs: { step: "0.01", min: "0.001" } },
	],
	scale: [
		{ key: "factor", label: "Factor", type: "number", default: 1.12, attrs: { step: "0.01", min: "0.5", max: "3" } },
		{ key: "durationFrames", label: "Duration (frames)", type: "number", default: 15, attrs: { step: "1", min: "1" } },
		{ key: "easing", label: "Easing", type: "select", default: "easeOutCubic" },
	],
	glow: [
		{ key: "color", label: "Color", type: "color", default: "#44DDFF" },
		{ key: "alpha", label: "Alpha", type: "number", default: 0.5, attrs: { step: "0.05", min: "0", max: "1" } },
		{ key: "blur", label: "Blur", type: "number", default: 8, attrs: { step: "1", min: "1", max: "32" } },
		{ key: "pulseSpeed", label: "Pulse Speed", type: "number", default: 0.03, attrs: { step: "0.01", min: "0" } },
	],
	wobble: [
		{ key: "speed", label: "Speed", type: "number", default: 0.15, attrs: { step: "0.01", min: "0.001" } },
		{ key: "angle", label: "Angle (\u00B0)", type: "number", default: 2.5, attrs: { step: "0.5", min: "0.1", max: "45" } },
	],
	colorCycle: [
		{ key: "speed", label: "Speed", type: "number", default: 0.005, attrs: { step: "0.001", min: "0.001" } },
		{ key: "saturation", label: "Saturation", type: "number", default: 0.6, attrs: { step: "0.05", min: "0", max: "1" } },
		{ key: "lightness", label: "Lightness", type: "number", default: 0.6, attrs: { step: "0.05", min: "0", max: "1" } },
	],
	spin: [
		{ key: "speed", label: "Speed (\u00B0/frame)", type: "number", default: 0.5, attrs: { step: "0.1", min: "-10", max: "10" } },
	],
	bounce: [
		{ key: "speed", label: "Speed", type: "number", default: 0.02, attrs: { step: "0.005", min: "0.001" } },
		{ key: "amplitude", label: "Amplitude (px)", type: "number", default: 6, attrs: { step: "1", min: "1" } },
	],
	borderTrace: [
		{ key: "speed", label: "Speed (px/frame)", type: "number", default: 1.5, attrs: { step: "0.1", min: "0.1" } },
		{ key: "length", label: "Trail Length (px)", type: "number", default: 60, attrs: { step: "5", min: "5" } },
		{ key: "color", label: "Color", type: "color", default: "#44DDFF" },
		{ key: "alpha", label: "Alpha", type: "number", default: 0.8, attrs: { step: "0.05", min: "0", max: "1" } },
		{ key: "lineWidth", label: "Line Width", type: "number", default: 2, attrs: { step: "1", min: "1", max: "10" } },
	],
	shimmer: [
		{ key: "speed", label: "Speed", type: "number", default: 1.0, attrs: { step: "0.1", min: "0.1" } },
		{ key: "bandWidth", label: "Band Width (px)", type: "number", default: 40, attrs: { step: "5", min: "5" } },
		{ key: "alpha", label: "Alpha", type: "number", default: 0.15, attrs: { step: "0.05", min: "0", max: "1" } },
		{ key: "pause", label: "Pause (frames)", type: "number", default: 120, attrs: { step: "10", min: "0" } },
	],
	breathe: [
		{ key: "factor", label: "Factor", type: "number", default: 1.03, attrs: { step: "0.01", min: "1.001", max: "1.2" } },
		{ key: "speed", label: "Speed", type: "number", default: 0.02, attrs: { step: "0.005", min: "0.001" } },
	],
	tiltFollow: [
		{ key: "maxAngle", label: "Max Angle (\u00B0)", type: "number", default: 3, attrs: { step: "0.5", min: "0.5", max: "15" } },
		{ key: "smoothing", label: "Smoothing", type: "number", default: 0.15, attrs: { step: "0.05", min: "0.01", max: "1" } },
	],
	slideReveal: [
		{ key: "offsetX", label: "Offset X (px)", type: "number", default: 0, attrs: { step: "5" } },
		{ key: "offsetY", label: "Offset Y (px)", type: "number", default: 20, attrs: { step: "5" } },
		{ key: "durationFrames", label: "Duration (frames)", type: "number", default: 20, attrs: { step: "1", min: "1" } },
		{ key: "easing", label: "Easing", type: "select", default: "easeOutCubic" },
		{ key: "delay", label: "Delay (frames)", type: "number", default: 0, attrs: { step: "1", min: "0" } },
	],
	embers: [
		{ key: "count", label: "Count", type: "number", default: 12, attrs: { step: "1", min: "1", max: "50" } },
		{ key: "speed", label: "Speed", type: "number", default: 0.5, attrs: { step: "0.1", min: "0.1" } },
		{ key: "color", label: "Color", type: "color", default: "#FF6600" },
		{ key: "alpha", label: "Alpha", type: "number", default: 0.6, attrs: { step: "0.05", min: "0", max: "1" } },
		{ key: "size", label: "Size (px)", type: "number", default: 2, attrs: { step: "0.5", min: "0.5", max: "10" } },
	],
	runeGlow: [
		{ key: "dots", label: "Dots", type: "number", default: 3, attrs: { step: "1", min: "1", max: "12" } },
		{ key: "speed", label: "Speed", type: "number", default: 1.2, attrs: { step: "0.1", min: "0.1" } },
		{ key: "color", label: "Color 1", type: "color", default: "#44DDFF" },
		{ key: "color2", label: "Color 2", type: "color", default: "#8844FF" },
		{ key: "radius", label: "Dot Radius (px)", type: "number", default: 3, attrs: { step: "0.5", min: "0.5", max: "10" } },
		{ key: "alpha", label: "Alpha", type: "number", default: 0.7, attrs: { step: "0.05", min: "0", max: "1" } },
	],
	ripple: [
		{ key: "rings", label: "Max Rings", type: "number", default: 3, attrs: { step: "1", min: "1", max: "10" } },
		{ key: "interval", label: "Spawn Interval (frames)", type: "number", default: 30, attrs: { step: "5", min: "5" } },
		{ key: "speed", label: "Speed", type: "number", default: 1.5, attrs: { step: "0.1", min: "0.1" } },
		{ key: "color", label: "Color", type: "color", default: "#44DDFF" },
		{ key: "alpha", label: "Alpha", type: "number", default: 0.4, attrs: { step: "0.05", min: "0", max: "1" } },
		{ key: "lineWidth", label: "Line Width", type: "number", default: 1.5, attrs: { step: "0.5", min: "0.5", max: "5" } },
	],
	frostEdge: [
		{ key: "segments", label: "Segments", type: "number", default: 20, attrs: { step: "1", min: "5", max: "60" } },
		{ key: "maxLength", label: "Max Length (px)", type: "number", default: 15, attrs: { step: "1", min: "3", max: "50" } },
		{ key: "color", label: "Color", type: "color", default: "#AADDFF" },
		{ key: "alpha", label: "Alpha", type: "number", default: 0.5, attrs: { step: "0.05", min: "0", max: "1" } },
		{ key: "growSpeed", label: "Grow Speed", type: "number", default: 0.02, attrs: { step: "0.005", min: "0.001" } },
	],
	shadowLift: [
		{ key: "offsetY", label: "Offset Y (px)", type: "number", default: 6, attrs: { step: "1", min: "1", max: "20" } },
		{ key: "blur", label: "Blur", type: "number", default: 6, attrs: { step: "1", min: "1", max: "20" } },
		{ key: "alpha", label: "Alpha", type: "number", default: 0.35, attrs: { step: "0.05", min: "0", max: "1" } },
		{ key: "color", label: "Color", type: "color", default: "#000000" },
		{ key: "durationFrames", label: "Duration (frames)", type: "number", default: 12, attrs: { step: "1", min: "1" } },
		{ key: "easing", label: "Easing", type: "select", default: "easeOutCubic" },
	],
	"tween-prop": [
		{ key: "attribute", label: "Attribute", type: "select", default: "alpha", options: [
			{ value: "alpha", label: "Alpha (Opacity)" },
			{ value: "rotation", label: "Rotation" },
		] },
		{ key: "from", label: "From", type: "number", default: 0.85, attrs: { step: "0.01" } },
		{ key: "to", label: "To", type: "number", default: 1.0, attrs: { step: "0.01" } },
		{ key: "period", label: "Period (ms)", type: "number", default: 1500, attrs: { min: "100", step: "100" } },
		{ key: "easing", label: "Easing", type: "select", default: "easeInOutCosine" },
	],
	"tween-tint": [
		{ key: "fromColor", label: "From", type: "color", default: "#ffffff" },
		{ key: "toColor", label: "To", type: "color", default: "#ffcc88" },
		{ key: "mode", label: "Interpolation", type: "select", default: "oklch", options: "interpolation" },
		{ key: "period", label: "Period (ms)", type: "number", default: 3000, attrs: { min: "100", step: "100" } },
		{ key: "easing", label: "Easing", type: "select", default: "easeInOutCosine" },
	],
	"tween-scale": [
		{ key: "fromScale", label: "From", type: "number", default: 0.95, attrs: { step: "0.01", min: "0.01" } },
		{ key: "toScale", label: "To", type: "number", default: 1.05, attrs: { step: "0.01", min: "0.01" } },
		{ key: "period", label: "Period (ms)", type: "number", default: 2000, attrs: { min: "100", step: "100" } },
		{ key: "easing", label: "Easing", type: "select", default: "easeInOutCosine" },
	],
};

export const CLICK_TILE_PROP_DEFAULTS = {
	type: "tile-prop",
	attribute: "alpha",
	from: 1.0,
	to: 0.5,
	period: 300,
	easing: "easeOutCubic",
	mode: "bounce",
};

export const CLICK_TILE_TINT_DEFAULTS = {
	type: "tile-tint",
	fromColor: "#ffffff",
	toColor: "#ffaa00",
	period: 500,
	easing: "easeInOutCosine",
	mode: "bounce",
};

export const CLICK_TILE_SCALE_DEFAULTS = {
	type: "tile-scale",
	fromScale: 1.0,
	toScale: 1.2,
	period: 300,
	easing: "easeOutCubic",
	mode: "bounce",
};

export const CLICK_ATTRIBUTES = [
	{ value: "alpha", label: "Alpha (Opacity)" },
	{ value: "rotation", label: "Rotation" },
	{ value: "texture.rotation", label: "Texture Rotation" },
];

export function isTweenBehaviour(name) {
	return name === "tween-prop" || name === "tween-tint" || name === "tween-scale";
}
