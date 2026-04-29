import { getEntryAtPath, parseEntryPath } from "../ui/detail-builder.js";
import { showImportDialog } from "../ui/editor-dialogs.js";

export function createCinematicEditorEventContext({
	getState,
	getSelectedPath,
	getScene,
	getExpandedTweens,
	getInsertMenuState,
	mutate,
	setSelectedPath,
	render,
	switchCinematic,
	selectSegment,
	queueTweenChange,
	flushTweenChanges,
	flushTweenChangesImmediate,
	showInsertMenu,
	hideInsertMenu,
	save,
	play,
	resetTracking,
	exportJSON,
	validate,
	undo,
	redo,
	importJSON = () => showImportDialog({ state: getState(), mutate }),
} = {}) {
	return {
		get state() { return getState(); },
		get selectedPath() { return getSelectedPath(); },
		get scene() { return getScene(); },
		get expandedTweens() { return getExpandedTweens(); },
		get insertMenuState() { return getInsertMenuState(); },

		mutate,
		setSelectedPath,
		render,

		switchCinematic,
		selectSegment,
		addSegment: (name) => mutate((state) => state.addSegment(name, state.activeSegmentName)),
		removeSegment: (name) => mutate((state) => state.removeSegment(name)),
		renameSegment: (oldName, newName) => mutate((state) => state.renameSegment(oldName, newName)),
		setSegmentGate: (gate) => mutate((state) => state.setSegmentGate(gate)),
		setSegmentNext: (next) => mutate((state) => state.setSegmentNext(next)),

		queueTweenChange,
		flushTweenChanges,
		flushTweenChangesImmediate,

		parseEntryPath,
		getEntryAtPath: (path) => getEntryAtPath(path, getState()),

		showInsertMenu,
		hideInsertMenu,

		save,
		play,
		resetTracking,
		exportJSON,
		validate,
		importJSON,
		undo,
		redo,
	};
}
