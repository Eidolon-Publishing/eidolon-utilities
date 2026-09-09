import { describe, expect, it, vi } from "vitest";
import { expandLinkedOcclusion } from "../../scripts/betterroofs-multilink/model/linked-occlusion.js";
import { installNativeLinkedOcclusion } from "../../scripts/betterroofs-multilink/core/native-linked-occlusion.js";

const token = elevation => ({ document: { elevation } });
const tile = (elevation, group = "tower", source = true, testOcclusion = () => true) => ({
	document: { elevation, flags: { betterroofs: { occlusionLinkId: group, occlusionLinkSource: source } } },
	mesh: { isOccludable: true, testOcclusion }
});

describe("native linked roof occlusion", () => {
	it("fades roofs and weather above the viewer while retaining current and lower floors", () => {
		const tiles = [tile(0), tile(20), tile(40), tile(80), tile(100)];
		const occluded = new Set([tiles[2].mesh]);
		expect(expandLinkedOcclusion({ occluded, tiles, tokens: [token(20)] })).toBe(occluded);
		expect([...occluded]).toEqual([tiles[2].mesh, tiles[3].mesh, tiles[4].mesh]);
	});
	it("preserves unrelated core occlusion and ignores unlinked and nonoccludable tiles", () => {
		const source = tile(40), other = tile(80, "other"), blank = tile(80, ""), disabled = tile(80);
		disabled.mesh.isOccludable = false;
		const core = {};
		const result = expandLinkedOcclusion({ occluded: new Set([source.mesh, core]),
			tiles: [source, other, blank, disabled], tokens: [token(0)] });
		expect([...result]).toEqual([source.mesh, core]);
	});
	it("supports comma-separated authored groups on sources and recipients", () => {
		const source = tile(20, "tower, annex"), recipient = tile(80, " courtyard, annex ", false);
		expect(expandLinkedOcclusion({ occluded: new Set([source.mesh]), tiles: [source, recipient], tokens: [token(0)] }))
			.toEqual(new Set([source.mesh, recipient.mesh]));
	});
	it("does not propagate an occluded recipient without the source flag", () => {
		const source = tile(20, "tower", false), recipient = tile(80);
		expect(expandLinkedOcclusion({ occluded: new Set([source.mesh]), tiles: [source, recipient], tokens: [token(0)] }))
			.toEqual(new Set([source.mesh]));
	});
	it("does not borrow a low token's elevation when only a higher token occludes the roof", () => {
		const low = token(0), high = token(60);
		const source = tile(80, "tower", true, t => t === high), floor = tile(40), roof = tile(100);
		expect(expandLinkedOcclusion({ occluded: new Set([source.mesh]), tiles: [source, floor, roof], tokens: [low, high] }))
			.toEqual(new Set([source.mesh, roof.mesh]));
	});
	it("does not cascade through a recipient's second group or depend on tile order", () => {
		const source = tile(20, "a"), bridge = tile(40, "a,b"), unrelated = tile(80, "b");
		for (const tiles of [[source, bridge, unrelated], [unrelated, bridge, source]]) {
			expect(expandLinkedOcclusion({ occluded: new Set([source.mesh]), tiles, tokens: [token(0)] }))
				.toEqual(new Set([source.mesh, bridge.mesh]));
		}
	});
	it.each([{ tokens: [] }, { tokens: [token(NaN)] }])("does not add occlusion without an eligible viewer", ({ tokens }) => {
		const source = tile(20), roof = tile(80);
		expect(expandLinkedOcclusion({ occluded: new Set([source.mesh]), tiles: [source, roof], tokens }))
			.toEqual(new Set([source.mesh]));
	});
	it("recomputes from current flags without retaining previous groups", () => {
		const source = tile(20), roof = tile(80), tiles = [source, roof];
		expect(expandLinkedOcclusion({ occluded: new Set([source.mesh]), tiles, tokens: [token(0)] }).has(roof.mesh)).toBe(true);
		roof.document.flags.betterroofs.occlusionLinkId = "other";
		expect(expandLinkedOcclusion({ occluded: new Set([source.mesh]), tiles, tokens: [token(0)] }).has(roof.mesh)).toBe(false);
	});
});

describe("native roof integration boundary", () => {
	it.each([12, 13, 15])("leaves generation %s untouched", generation => {
		class Mask { _identifyOccludedObjects() {} }
		const original = Mask.prototype._identifyOccludedObjects;
		expect(installNativeLinkedOcclusion({ generation, maskClass: Mask })).toBe(false);
		expect(Mask.prototype._identifyOccludedObjects).toBe(original);
	});
	it("wraps once, preserving core receiver, arguments and Set identity", () => {
		const source = tile(20), roof = tile(80), set = new Set([source.mesh]);
		const core = vi.fn(function(tokens, extra) { expect(this.marker).toBe(true); expect(extra).toBe(7); return set; });
		class Mask { _identifyOccludedObjects(...args) { return core.apply(this, args); } }
		const options = { generation: 14, maskClass: Mask, getTiles: () => [source, roof] };
		expect(installNativeLinkedOcclusion(options)).toBe(true);
		const wrapper = Mask.prototype._identifyOccludedObjects;
		expect(installNativeLinkedOcclusion(options)).toBe(true);
		expect(Mask.prototype._identifyOccludedObjects).toBe(wrapper);
		const mask = new Mask(); mask.marker = true;
		expect(mask._identifyOccludedObjects([token(0)], 7)).toBe(set);
		expect(set.has(roof.mesh)).toBe(true);
		expect(core).toHaveBeenCalledOnce();
	});
	it("reports a missing native core contract without patching an unrelated class", () => {
		class Mask {}
		expect(installNativeLinkedOcclusion({ generation: 14, maskClass: Mask })).toBe(false);
		expect(Mask.prototype._identifyOccludedObjects).toBeUndefined();
	});
});
