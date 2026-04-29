import { MODULE_ID } from "../../time-triggers/core/constants.js";

const PARTIAL_NAMES = Object.freeze([
	"toolbar",
	"cinematic-bar",
	"segment-graph",
	"segment-detail-bar",
	"swimlane",
	"insert-menu",
	"detail-panel",
	"detail-header",
	"detail-sound",
	"detail-stop-sound",
	"detail-emit",
	"detail-parallel",
	"detail-step",
	"footer",
]);

export const CINEMATIC_EDITOR_PARTIAL_PATHS = Object.freeze(
	PARTIAL_NAMES.map((name) => `modules/${MODULE_ID}/templates/cinematic-editor/${name}.html`)
);

let partialsLoadPromise = null;

export async function ensureCinematicEditorPartialsLoaded(loadTemplatesFn = globalThis.loadTemplates) {
	const loader = loadTemplatesFn ?? globalThis.foundry?.applications?.handlebars?.loadTemplates;
	if (typeof loader !== "function") return;
	partialsLoadPromise ??= loader(CINEMATIC_EDITOR_PARTIAL_PATHS);
	await partialsLoadPromise;
}
