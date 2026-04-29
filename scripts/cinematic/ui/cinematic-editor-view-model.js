import { TRIGGER_OPTIONS } from "./editor-constants.js";
import { buildDetail, countUniqueTargets } from "./detail-builder.js";
import { computeSegmentGraph } from "../model/cinematic-segment-graph-layout.js";
import { computeLanes } from "../model/cinematic-swimlane-layout.js";

/**
 * Build the Handlebars context for the cinematic editor.
 *
 * This is intentionally render-only: it shapes state into template data, but it
 * does not mutate editor/application state or touch Foundry APIs.
 */
export function buildCinematicEditorContext({
	scene,
	state,
	selectedPath = null,
	expandedTweens = new Set(),
	dirty = false,
	canUndo = false,
	canRedo = false,
	windowWidth = 1100
}) {
	const segmentGraph = computeSegmentGraph(state, state.activeSegmentName);
	const lanes = computeLanes(state.timeline, { selectedPath, windowWidth });
	const detail = selectedPath != null ? buildDetail(selectedPath, { state, expandedTweens }) : null;

	const cinematicNames = state.listCinematicNames();
	const activeName = state.activeCinematicName;
	const segmentNames = state.listSegmentNames();
	const hasMultipleSegments = segmentNames.length > 1;

	const activeSeg = state.activeSegment;
	const activeSegmentGate = activeSeg?.gate ?? null;
	const rawNext = activeSeg?.next ?? null;
	const activeSegmentNext = typeof rawNext === "string" ? rawNext : rawNext?.segment ?? null;

	return {
		// Toolbar
		sceneName: scene?.name ?? "No scene",
		dirty,
		canUndo,
		canRedo,

		// Cinematic selector
		cinematicNames,
		activeCinematicName: activeName,
		cinematicOptions: cinematicNames.map((name) => ({
			value: name,
			label: name,
			selected: name === activeName,
		})),
		hasMultipleCinematics: cinematicNames.length > 1,

		// Segment graph
		segmentGraph,
		activeSegmentName: state.activeSegmentName,
		hasMultipleSegments,

		// Swimlane
		timeMarkers: lanes.timeMarkers,
		mainBlocks: lanes.mainBlocks,
		subLanes: lanes.subLanes,
		signalArcs: lanes.signalArcs,
		fafConnectors: lanes.fafConnectors,
		totalWidthPx: lanes.totalWidthPx,
		swimlaneHeightPx: lanes.swimlaneHeightPx,
		insertionPoints: lanes.insertionPoints,

		// Detail
		detail,

		// Active segment detail
		activeSegmentGate,
		activeSegmentNext,
		activeSegmentSetupCount: Object.keys(activeSeg?.setup ?? {}).length,
		activeSegmentLandingCount: Object.keys(activeSeg?.landing ?? {}).length,

		// Footer
		trigger: state.trigger,
		tracking: state.tracking,
		synchronized: state.synchronized,
		triggerOptions: TRIGGER_OPTIONS.map((opt) => ({
			...opt,
			selected: opt.value === state.trigger,
		})),
		entryCount: state.timeline.length,
		totalDuration: lanes.totalDurationMs,
		targetCount: countUniqueTargets(state),
		setupCount: Object.keys(state.setup ?? {}).length,
		landingCount: Object.keys(state.landing ?? {}).length,
	};
}
