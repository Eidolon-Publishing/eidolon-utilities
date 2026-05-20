import { describe, expect, it } from "vitest";

import {
	buildHiddenRegionSelectHtml,
	buildRegionEntries,
	buildRegionMultiSelectHtml,
	buildRegionPillHtml
} from "../../scripts/regional-sight-walls/ui/region-multi-select-view.js";

const fakeFromUuidSync = (map) => (uuid) => map[uuid] ?? null;

describe("regional sight wall multi-select view", () => {
	it("maps region uuids to display entries via fromUuidSync", () => {
		const fromUuidSyncFn = fakeFromUuidSync({
			"Scene.a.Region.r1": { name: "Cavern Mouth", parent: { name: "Dungeon" } }
		});

		const entries = buildRegionEntries(["Scene.a.Region.r1", "Scene.a.Region.missing"], { fromUuidSyncFn });

		expect(entries).toEqual([
			{ uuid: "Scene.a.Region.r1", label: "Cavern Mouth — Dungeon" },
			{ uuid: "Scene.a.Region.missing", label: "Scene.a.Region.missing" }
		]);
	});

	it("returns an empty list for non-array input", () => {
		expect(buildRegionEntries(undefined, { fromUuidSyncFn: () => null })).toEqual([]);
	});

	it("escapes uuid and label in pill markup and includes a remove control", () => {
		const html = buildRegionPillHtml({ uuid: 'Scene.a.Region."x"', label: "<b>Trap</b>" });

		expect(html).toContain('class="eidutil-pill"');
		expect(html).toContain('data-uuid="Scene.a.Region.&quot;x&quot;"');
		expect(html).toContain("&lt;b&gt;Trap&lt;/b&gt;");
		expect(html).toContain("eidutil-pill-remove");
		expect(html).not.toContain("<b>Trap</b>");
	});

	it("falls back to the uuid when a pill has no label", () => {
		const html = buildRegionPillHtml({ uuid: "Scene.a.Region.r1", label: "" });
		expect(html).toContain("Scene.a.Region.r1");
	});

	it("builds a hidden multiple select with one selected option per entry", () => {
		const html = buildHiddenRegionSelectHtml({
			name: "flags.eidolon-utilities.regionalSightWall.regionUuids",
			entries: [
				{ uuid: "Scene.a.Region.r1", label: "Cavern Mouth — Dungeon" },
				{ uuid: "Scene.a.Region.r2", label: "Watchtower — Keep" }
			]
		});

		expect(html).toContain('name="flags.eidolon-utilities.regionalSightWall.regionUuids"');
		expect(html).toContain('<input type="hidden" name="flags.eidolon-utilities.regionalSightWall.regionUuids" value="">');
		expect(html).toContain("multiple");
		expect(html).toContain('<option value="Scene.a.Region.r1" selected>Cavern Mouth — Dungeon</option>');
		expect(html).toContain('<option value="Scene.a.Region.r2" selected>Watchtower — Keep</option>');
	});

	it("renders an empty multiple select when there are no entries", () => {
		const html = buildHiddenRegionSelectHtml({
			name: "flags.eidolon-utilities.regionalSightWall.regionUuids",
			entries: []
		});

		expect(html).toContain('name="flags.eidolon-utilities.regionalSightWall.regionUuids"');
		expect(html).toContain('<input type="hidden" name="flags.eidolon-utilities.regionalSightWall.regionUuids" value="">');
		expect(html).toContain("multiple");
		expect(html).not.toContain("<option");
	});

	it("composes hidden select, pills, and the reused region combobox add control", () => {
		const html = buildRegionMultiSelectHtml({
			selectName: "flags.eidolon-utilities.regionalSightWall.regionUuids",
			entries: [{ uuid: "Scene.a.Region.r1", label: "Cavern Mouth — Dungeon" }]
		});

		// persistence vehicle
		expect(html).toContain('class="eidutil-rsw-uuids"');
		expect(html).toContain('name="flags.eidolon-utilities.regionalSightWall.regionUuids"');
		// selected pill
		expect(html).toContain('data-uuid="Scene.a.Region.r1"');
		expect(html).toContain("Cavern Mouth — Dungeon");
		// reused directional-teleport combobox (search + uuid paste markup)
		expect(html).toContain('class="eidutil-region-picker"');
		expect(html).toContain("eidutil-region-search");
		expect(html).toContain("eidutil-region-dropdown");
		expect(html).toContain('<input type="hidden" disabled value="">');
	});

	it("shows the empty-state hint only when nothing is selected", () => {
		const empty = buildRegionMultiSelectHtml({ selectName: "n", entries: [] });
		const filled = buildRegionMultiSelectHtml({
			selectName: "n",
			entries: [{ uuid: "Scene.a.Region.r1", label: "Cavern Mouth" }]
		});

		expect(empty).toContain('class="eidutil-pill-empty-hint">No regions selected');
		expect(filled).toContain('eidutil-pill-empty-hint" style="display:none"');
	});
});
