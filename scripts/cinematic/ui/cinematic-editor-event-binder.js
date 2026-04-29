import { bindToolbarEvents } from "./event-handlers/toolbar.js";
import { bindCinematicSelectorEvents } from "./event-handlers/cinematic-selector.js";
import { bindSwimlaneEvents } from "./event-handlers/swimlane.js";
import { bindDetailPanelEvents } from "./event-handlers/detail-panel.js";
import { bindTweenFieldEvents } from "./event-handlers/tween-fields.js";
import { bindSoundFieldEvents } from "./event-handlers/sound-fields.js";
import { bindSpecialEntryEvents } from "./event-handlers/special-entries.js";
import { bindSegmentGraphEvents } from "./event-handlers/segment-graph.js";
import { bindSegmentDetailEvents } from "./event-handlers/segment-detail.js";

export function bindCinematicEditorEvents(root, ctx) {
	if (!(root instanceof HTMLElement)) return;

	bindToolbarEvents(root, ctx);
	bindCinematicSelectorEvents(root, ctx);
	bindSegmentGraphEvents(root, ctx);
	bindSwimlaneEvents(root, ctx);
	bindDetailPanelEvents(root, ctx);
	bindTweenFieldEvents(root, ctx);
	bindSoundFieldEvents(root, ctx);
	bindSpecialEntryEvents(root, ctx);
	bindSegmentDetailEvents(root, ctx);
}
