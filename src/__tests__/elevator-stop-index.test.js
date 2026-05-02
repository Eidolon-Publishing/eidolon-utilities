import { describe, expect, it } from "vitest";

import {
	getDestinationStops,
	getElevatorStops,
	getLinkedSceneGroup,
} from "../../scripts/elevator-stops/model/elevator-stop-index.js";

function makeScene({ id, name, links = [] }) {
	return {
		id,
		uuid: `Scene.${id}`,
		name,
		flags: {
			"eidolon-utilities": {
				sceneLinks: links,
			},
		},
		regions: new Map(),
	};
}

function addElevatorRegion(scene, {
	id,
	elevatorId = "main-lift",
	elevatorName = "Main Lift",
	stopLabel = scene.name,
	stopOrder = 0,
} = {}) {
	const region = {
		id,
		uuid: `${scene.uuid}.Region.${id}`,
		name: id,
		parent: scene,
		behaviors: new Map(),
	};
	region.behaviors.set(`${id}-behavior`, {
		id: `${id}-behavior`,
		type: "eidolon-utilities.elevatorStop",
		parent: region,
		system: {
			elevatorId,
			elevatorName,
			stopLabel,
			stopOrder,
		},
	});
	scene.regions.set(id, region);
	return region;
}

describe("elevator stop index", () => {
	it("walks scene links as an undirected floor group", () => {
		const ground = makeScene({ id: "ground", name: "Ground", links: [{ label: "Second", target: "second" }] });
		const second = makeScene({ id: "second", name: "Second" });
		const unrelated = makeScene({ id: "unrelated", name: "Unrelated" });

		expect(getLinkedSceneGroup(second, { scenes: [ground, second, unrelated] }).map((scene) => scene.id))
			.toEqual(["second", "ground"]);
	});

	it("finds matching elevator stops across linked scenes and excludes the origin from destinations", () => {
		const ground = makeScene({ id: "ground", name: "Ground", links: [{ label: "Second", target: "second" }] });
		const second = makeScene({ id: "second", name: "Second", links: [{ label: "Roof", target: "roof" }] });
		const roof = makeScene({ id: "roof", name: "Roof" });
		const groundRegion = addElevatorRegion(ground, { id: "ground-lift", stopLabel: "Ground Floor", stopOrder: 0 });
		addElevatorRegion(second, { id: "second-lift", stopLabel: "Second Floor", stopOrder: 20 });
		addElevatorRegion(roof, { id: "roof-lift", stopLabel: "Roof", stopOrder: 100 });
		addElevatorRegion(roof, { id: "service-lift", elevatorId: "service", stopLabel: "Service", stopOrder: 10 });

		const stops = getElevatorStops({
			originRegion: groundRegion,
			elevatorId: "main-lift",
			scenes: [ground, second, roof],
		});
		expect(stops.map((stop) => [stop.stopLabel, stop.isOrigin])).toEqual([
			["Ground Floor", true],
			["Second Floor", false],
			["Roof", false],
		]);

		expect(getDestinationStops({
			originRegion: groundRegion,
			elevatorId: "main-lift",
			scenes: [ground, second, roof],
		}).map((stop) => stop.stopLabel)).toEqual(["Second Floor", "Roof"]);
	});
});
