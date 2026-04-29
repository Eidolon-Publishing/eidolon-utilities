import { describe, expect, it, vi } from "vitest";
import {
  buildDirectionPillsInputHtml,
  buildRegionPickerInputHtml,
  getRegionPickerDisplayLabel,
  getSelectedDirections
} from "../../scripts/directional-teleport/ui/config-field-view.js";

const escape = (value) => String(value)
  .replace(/&/g, "&amp;")
  .replace(/</g, "&lt;")
  .replace(/>/g, "&gt;")
  .replace(/"/g, "&quot;");

describe("directional teleport config field view", () => {
  it("resolves region picker display labels", () => {
    const fromUuidSyncFn = vi.fn(() => ({
      name: "Exit",
      parent: { name: "Dungeon" }
    }));

    expect(getRegionPickerDisplayLabel("Scene.a.Region.b", { fromUuidSyncFn })).toBe("Exit — Dungeon");
    expect(getRegionPickerDisplayLabel("", { fromUuidSyncFn })).toBe("");
    expect(getRegionPickerDisplayLabel("bad", { fromUuidSyncFn: () => null })).toBe("bad");
    expect(getRegionPickerDisplayLabel("bad", { fromUuidSyncFn: () => { throw new Error("boom"); } })).toBe("bad");
  });

  it("builds escaped region picker input html", () => {
    const html = buildRegionPickerInputHtml({
      name: "system.destination",
      uuid: `Scene.a.Region.<b>`,
      displayLabel: `Exit "A"`,
      escape
    });

    expect(html).toContain(`name="system.destination"`);
    expect(html).toContain(`value="Scene.a.Region.&lt;b&gt;"`);
    expect(html).toContain(`value="Exit &quot;A&quot;"`);
    expect(html).toContain("eidutil-region-dropdown");
    expect(html).not.toContain(`Scene.a.Region.<b>`);
  });

  it("normalizes selected directions for the pill field", () => {
    expect(getSelectedDirections("left,sideways,down")).toEqual(["left", "down"]);
    expect(getSelectedDirections("")).toEqual([]);
  });

  it("builds selected direction pills and hides unavailable options", () => {
    const html = buildDirectionPillsInputHtml({
      name: "system.directions",
      currentValue: "left,down",
      escape
    });

    expect(html).toContain(`name="system.directions"`);
    expect(html).toContain(`value="left,down"`);
    expect(html).toContain(`data-value="left"`);
    expect(html).toContain("fa-arrow-left");
    expect(html).toContain("fa-arrow-down");
    expect(html).toContain(`data-value="left" style="display:none"`);
    expect(html).toContain(`data-value="right"`);
    expect(html).toContain(`eidutil-pill-empty-hint" style="display:none"`);
  });

  it("shows the empty hint and hides add control when all directions are selected", () => {
    const emptyHtml = buildDirectionPillsInputHtml({
      name: "system.directions",
      currentValue: "",
      escape
    });
    expect(emptyHtml).toContain("Any direction");
    expect(emptyHtml).not.toContain(`eidutil-pill-empty-hint" style="display:none"`);

    const fullHtml = buildDirectionPillsInputHtml({
      name: "system.directions",
      currentValue: "left,right,up,down",
      escape
    });
    expect(fullHtml).toContain(`eidutil-pill-add-wrapper" style="display:none"`);
  });
});
