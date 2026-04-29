import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  computeCriteriaMappingKey,
  retargetCriteriaMapping,
  sanitizeCriteriaCategories,
  upsertCriteriaMapping
} from "../../scripts/criteria-engine/model/criteria-mapping-state.js";
import {
  buildCriteriaMappingSwitcherState,
  findCriteriaMappingIdByCategories,
  formatCriteriaMappingOptionLabel,
  resolveInitialCriteriaMappingSelection
} from "../../scripts/criteria-engine/model/criteria-mapping-view-model.js";
import { persistCriteriaMappingSelection } from "../../scripts/criteria-engine/controllers/criteria-mapping-selection-controller.js";
import {
  createWallCriteriaPanelController,
  WALL_BASE_SELECT_VALUE
} from "../../scripts/wall-criteria/controllers/wall-criteria-panel-controller.js";
import {
  AMBIENT_LIGHT_BASE_SELECT_VALUE,
  createAmbientLightCriteriaPanelController
} from "../../scripts/light-criteria/controllers/ambient-light-criteria-panel-controller.js";

beforeEach(() => {
  globalThis.foundry = {
    utils: {
      duplicate: (data) => JSON.parse(JSON.stringify(data))
    }
  };
});

function sanitizeConfigPayload(payload) {
  return payload && typeof payload === "object" ? { ...payload } : null;
}

function sanitizeMappingEntry(entry) {
  const categories = sanitizeCriteriaCategories(entry.categories);
  const config = sanitizeConfigPayload(entry.config);
  if (!categories || !config) return null;
  return {
    id: entry.id,
    key: computeCriteriaMappingKey(categories),
    categories,
    config,
    label: typeof entry.label === "string" && entry.label.trim() ? entry.label.trim() : undefined,
    updatedAt: Number.isFinite(entry.updatedAt) ? entry.updatedAt : Date.now()
  };
}

describe("criteria mapping state helpers", () => {
  it("normalizes categories and computes stable keys", () => {
    const categories = sanitizeCriteriaCategories([
      { id: " mood ", value: " Night " },
      { categoryId: "weather", selection: " Fog " },
      { category: "", value: "ignored" }
    ]);

    expect(categories).toEqual({ mood: "Night", weather: "Fog" });
    expect(computeCriteriaMappingKey({ weather: "Fog", mood: "Night" })).toBe("mood:Night|weather:Fog");
  });

  it("upserts mappings by criteria key and reuses existing ids", () => {
    const created = upsertCriteriaMapping(
      { base: null, mappings: [], current: null },
      { mood: "Night" },
      { color: "#123456" },
      {
        sanitizeConfigPayload,
        sanitizeMappingEntry,
        generateMappingId: () => "mapping-a"
      }
    );

    expect(created.mappings).toHaveLength(1);
    expect(created.mappings[0]).toMatchObject({
      id: "mapping-a",
      key: "mood:Night",
      config: { color: "#123456" }
    });

    const updated = upsertCriteriaMapping(
      created,
      { mood: "Night" },
      { color: "#abcdef" },
      {
        sanitizeConfigPayload,
        sanitizeMappingEntry,
        generateMappingId: () => "should-not-use"
      }
    );

    expect(updated.mappings).toHaveLength(1);
    expect(updated.mappings[0]).toMatchObject({
      id: "mapping-a",
      config: { color: "#abcdef" }
    });
  });

  it("retargets mappings and repoints current selection when replacing a conflict", () => {
    const state = {
      base: null,
      current: { mappingId: "mapping-b", categories: { weather: "Fog" }, updatedAt: 1 },
      mappings: [
        { id: "mapping-a", key: "mood:Night", categories: { mood: "Night" }, config: { color: "a" } },
        { id: "mapping-b", key: "weather:Fog", categories: { weather: "Fog" }, config: { color: "b" } }
      ]
    };

    expect(() =>
      retargetCriteriaMapping(state, "mapping-a", { weather: "Fog" }, { color: "next" }, {
        sanitizeConfigPayload,
        sanitizeMappingEntry
      })
    ).toThrow("A mapping already exists for the selected criteria.");

    const retargeted = retargetCriteriaMapping(
      state,
      "mapping-a",
      { weather: "Fog" },
      { color: "next" },
      {
        replaceExisting: true,
        sanitizeConfigPayload,
        sanitizeMappingEntry
      }
    );

    expect(retargeted.mappings).toHaveLength(1);
    expect(retargeted.mappings[0]).toMatchObject({
      id: "mapping-a",
      key: "weather:Fog",
      config: { color: "next" }
    });
    expect(retargeted.current).toMatchObject({
      mappingId: "mapping-a",
      categories: { weather: "Fog" }
    });
  });
});

describe("criteria mapping view-model helpers", () => {
  const state = {
    base: { color: "base" },
    current: { mappingId: "mapping-a", categories: { mood: "Night" } },
    mappings: [
      { id: "mapping-a", key: "mood:Night", categories: { mood: "Night" }, config: {} }
    ]
  };

  it("formats labels with category order and lookup names", () => {
    const label = formatCriteriaMappingOptionLabel(
      { categories: { weather: "Fog", mood: "Night" } },
      new Map([
        ["mood", "Mood"],
        ["weather", "Weather"]
      ]),
      ["mood", "weather"]
    );

    expect(label).toBe("Mood=Night | Weather=Fog");
  });

  it("resolves initial selection and finds mappings by categories", () => {
    expect(resolveInitialCriteriaMappingSelection(state)).toBe("mapping-a");
    expect(findCriteriaMappingIdByCategories(state, { mood: "Night" })).toBe("mapping-a");
    expect(findCriteriaMappingIdByCategories(state, { mood: "Day" })).toBeNull();
  });

  it("builds switcher disabled state from selected value", () => {
    expect(buildCriteriaMappingSwitcherState(state, "mapping-a")).toMatchObject({
      applyDisabled: false,
      updateDisabled: false,
      editCriteriaDisabled: false,
      removeDisabled: false,
      hasEnabledAction: true
    });

    expect(buildCriteriaMappingSwitcherState({ ...state, base: null }, "__eidolon_default__")).toMatchObject({
      applyDisabled: true,
      updateDisabled: true
    });

    expect(
      buildCriteriaMappingSwitcherState({ ...state, base: null }, "__eidolon_default__", {
        allowBaseUpdateWithoutBase: true
      })
    ).toMatchObject({
      applyDisabled: true,
      updateDisabled: false
    });
  });
});

describe("criteria mapping selection controller", () => {
  it("persists blank, base, and mapping selections", async () => {
    const document = { id: "doc" };
    const storeCurrentSelection = vi.fn(async (doc, selection) => ({ doc, selection }));
    const state = {
      mappings: [
        { id: "mapping-a", categories: { mood: "Night" } }
      ]
    };

    await persistCriteriaMappingSelection({ document, state, selectedMappingId: "", storeCurrentSelection });
    await persistCriteriaMappingSelection({
      document,
      state,
      selectedMappingId: "__eidolon_default__",
      storeCurrentSelection
    });
    await persistCriteriaMappingSelection({
      document,
      state,
      selectedMappingId: "mapping-a",
      storeCurrentSelection
    });

    expect(storeCurrentSelection).toHaveBeenNthCalledWith(1, document, {});
    expect(storeCurrentSelection.mock.calls[1][1]).toMatchObject({
      mappingId: "__eidolon_default__",
      categories: null
    });
    expect(storeCurrentSelection.mock.calls[2][1]).toMatchObject({
      mappingId: "mapping-a",
      categories: { mood: "Night" }
    });
  });

  it("returns null and warns when persistence fails", async () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    const result = await persistCriteriaMappingSelection({
      document: { id: "doc" },
      state: { mappings: [] },
      selectedMappingId: "",
      storeCurrentSelection: async () => {
        throw new Error("boom");
      },
      warningMessage: "failed"
    });

    expect(result).toBeNull();
    expect(warn).toHaveBeenCalledWith(
      "eidolon-utilities | criteria-engine.mapping-selection |",
      "Failed to persist mapping selection.",
      { warningMessage: "failed", error: expect.any(Error) }
    );
    warn.mockRestore();
  });
});

describe("wall criteria panel controller", () => {
  it("keeps wall mapping mutations out of the view event handlers", async () => {
    const wall = createFlagDocument({
      base: { move: 1 },
      mappings: [
        {
          id: "mapping-a",
          key: "mood:Night",
          categories: { mood: "Night" },
          config: { move: 0 }
        }
      ],
      current: { mappingId: "mapping-a", categories: { mood: "Night" } }
    });
    const controller = createWallCriteriaPanelController({
      wallDocument: wall,
      initialState: wall.getFlag()
    });

    expect(controller.snapshot().selectedMappingId).toBe("mapping-a");
    expect(controller.getSelectedConfig()).toEqual({ move: 0 });

    expect(controller.beginEdit()).toMatchObject({ id: "mapping-a" });
    await controller.saveMapping({
      categories: { weather: "Fog" },
      config: { door: 2, move: 1 }
    });

    expect(controller.snapshot().selectedMappingId).toBe("mapping-a");
    expect(controller.snapshot().state.mappings[0]).toMatchObject({
      id: "mapping-a",
      key: "weather:Fog",
      categories: { weather: "Fog" },
      config: { door: 2, move: 1 }
    });

    await controller.setBase({ sight: 0 });
    expect(controller.snapshot().selectedMappingId).toBe(WALL_BASE_SELECT_VALUE);
    expect(controller.getSelectedConfig()).toEqual({ sight: 0 });

    controller.selectMapping("mapping-a");
    await controller.removeSelected();
    expect(controller.snapshot().selectedMappingId).toBe("");
    expect(controller.snapshot().state.mappings).toEqual([]);
  });

  it("does not discard controller state when selection persistence fails", async () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    const wall = createFlagDocument({
      base: { move: 1 },
      mappings: [],
      current: null
    });
    wall.setFlag = async () => {
      throw new Error("persist failed");
    };

    const controller = createWallCriteriaPanelController({
      wallDocument: wall,
      initialState: wall.getFlag()
    });

    await controller.persistSelectedMapping();

    expect(controller.snapshot().state).toMatchObject({ base: { move: 1 }, mappings: [] });
    expect(warn).toHaveBeenCalledWith(
      "eidolon-utilities | criteria-engine.mapping-selection |",
      "Failed to persist mapping selection.",
      {
        warningMessage: "eidolon-utilities | Failed to persist wall mapping selection",
        error: expect.any(Error)
      }
    );
    warn.mockRestore();
  });
});

describe("ambient light criteria panel controller", () => {
  it("owns light mapping state transitions and conflict-aware retargeting", async () => {
    const light = createFlagDocument({
      base: { config: { color: "#ffffff" } },
      mappings: [
        {
          id: "mapping-a",
          key: "mood:Night",
          categories: { mood: "Night" },
          config: { config: { color: "#111111" } }
        },
        {
          id: "mapping-b",
          key: "weather:Fog",
          categories: { weather: "Fog" },
          config: { config: { color: "#222222" } }
        }
      ],
      current: { mappingId: "mapping-a", categories: { mood: "Night" } }
    });
    const controller = createAmbientLightCriteriaPanelController({
      lightDocument: light,
      initialState: light.getFlag()
    });

    expect(controller.snapshot().selectedMappingId).toBe("mapping-a");
    expect(controller.getSelectedConfig()).toEqual({ config: { color: "#111111" } });

    expect(controller.beginEdit()).toMatchObject({ id: "mapping-a" });
    expect(controller.findConflictForCategories({ weather: "Fog" })).toBe("mapping-b");

    await controller.saveMapping({
      categories: { weather: "Fog" },
      config: { config: { color: "#333333" } },
      replaceExisting: true
    });

    expect(controller.snapshot().selectedMappingId).toBe("mapping-a");
    expect(controller.snapshot().state.mappings).toHaveLength(1);
    expect(controller.snapshot().state.mappings[0]).toMatchObject({
      id: "mapping-a",
      key: "weather:Fog",
      categories: { weather: "Fog" },
      config: { config: { color: "#333333" } }
    });

    await controller.setBase({ config: { color: "#aaaaaa" } });
    expect(controller.snapshot().selectedMappingId).toBe(AMBIENT_LIGHT_BASE_SELECT_VALUE);
    expect(controller.getSelectedConfig()).toEqual({ config: { color: "#aaaaaa" } });

    controller.selectMapping("mapping-a");
    await controller.updateSelected({ config: { color: "#444444" } });
    expect(controller.getSelectedConfig()).toEqual({ config: { color: "#444444" } });
  });

  it("keeps light state when current-selection persistence fails", async () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    const light = createFlagDocument({
      base: { config: { color: "#ffffff" } },
      mappings: [],
      current: null
    });
    light.setFlag = async () => {
      throw new Error("persist failed");
    };

    const controller = createAmbientLightCriteriaPanelController({
      lightDocument: light,
      initialState: light.getFlag()
    });

    await controller.persistSelectedMapping();

    expect(controller.snapshot().state).toMatchObject({
      base: { config: { color: "#ffffff" } },
      mappings: []
    });
    expect(warn).toHaveBeenCalledWith(
      "eidolon-utilities | criteria-engine.mapping-selection |",
      "Failed to persist mapping selection.",
      {
        warningMessage: "eidolon-utilities | Failed to persist mapping selection",
        error: expect.any(Error)
      }
    );
    warn.mockRestore();
  });
});

function createFlagDocument(initialState) {
  let flag = initialState;
  return {
    getFlag: () => flag,
    setFlag: vi.fn(async (_scope, _key, value) => {
      flag = value;
    }),
    unsetFlag: vi.fn(async () => {
      flag = null;
    })
  };
}
