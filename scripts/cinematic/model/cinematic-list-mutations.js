import { emptyCinematic } from "./cinematic-state-structure.js";

export function switchActiveCinematic(data, cinematicName, { clone }) {
	const cinematic = data?.cinematics?.[cinematicName];
	if (!cinematic) return null;
	return {
		data: clone(data),
		activeCinematicName: cinematicName,
		activeSegmentName: cinematic.entry ?? "main",
	};
}

export function addCinematicToList(data, cinematicName, { clone }) {
	if (!cinematicName || data?.cinematics?.[cinematicName]) return null;
	const nextData = clone(data);
	nextData.cinematics[cinematicName] = emptyCinematic();
	return {
		data: nextData,
		activeCinematicName: cinematicName,
		activeSegmentName: "main",
	};
}

export function removeCinematicFromList(data, activeCinematicName, cinematicName, { clone }) {
	const names = Object.keys(data?.cinematics ?? {});
	if (names.length <= 1) return null;
	if (!data?.cinematics?.[cinematicName]) return null;

	const nextData = clone(data);
	delete nextData.cinematics[cinematicName];
	const nextActiveName = activeCinematicName === cinematicName
		? Object.keys(nextData.cinematics)[0]
		: activeCinematicName;
	const nextActiveCinematic = nextData.cinematics[nextActiveName];

	return {
		data: nextData,
		activeCinematicName: nextActiveName,
		activeSegmentName: nextActiveCinematic?.entry ?? "main",
	};
}

export function renameCinematicInList(data, activeCinematicName, activeSegmentName, oldName, newName, { clone }) {
	if (!oldName || !newName || oldName === newName) return null;
	if (!data?.cinematics?.[oldName]) return null;
	if (data?.cinematics?.[newName]) return null;

	const nextData = clone(data);
	const rebuilt = {};
	for (const [key, value] of Object.entries(nextData.cinematics)) {
		rebuilt[key === oldName ? newName : key] = value;
	}
	nextData.cinematics = rebuilt;
	const nextActiveName = activeCinematicName === oldName ? newName : activeCinematicName;

	return {
		data: nextData,
		activeCinematicName: nextActiveName,
		activeSegmentName,
	};
}
