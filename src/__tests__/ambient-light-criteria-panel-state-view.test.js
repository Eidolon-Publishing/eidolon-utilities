import { beforeEach, describe, expect, it } from "vitest";
import {
  buildAmbientLightCriteriaCategoryNameLookup,
  formatAmbientLightCriteriaMappingOptionLabel,
  populateAmbientLightCriteriaMappingSelector,
  syncAmbientLightCriteriaActiveMappingVisibility,
  syncAmbientLightCriteriaMappingSwitcherState,
  updateAmbientLightCriteriaCreateButtonState,
  updateAmbientLightCriteriaStatusLine
} from "../../scripts/light-criteria/views/ambient-light-criteria-panel-state-view.js";
import { AMBIENT_LIGHT_BASE_SELECT_VALUE } from "../../scripts/light-criteria/controllers/ambient-light-criteria-panel-controller.js";

beforeEach(() => {
  installDomFakes();
  globalThis.game = {
    i18n: {
      has: () => false,
      localize: (key) => key,
      lang: "en"
    }
  };
});

function installDomFakes() {
  class FakeClassList {
    constructor() {
      this.values = new Set();
    }

    toggle(name, force) {
      const enabled = force ?? !this.values.has(name);
      if (enabled) this.values.add(name);
      else this.values.delete(name);
      return enabled;
    }

    contains(name) {
      return this.values.has(name);
    }
  }

  class FakeElement {
    constructor(tagName = "div") {
      this.tagName = tagName.toUpperCase();
      this.children = [];
      this.dataset = {};
      this.style = {};
      this.classList = new FakeClassList();
      this.hidden = false;
      this.textContent = "";
    }

    appendChild(child) {
      this.children.push(child);
      return child;
    }

    set innerHTML(value) {
      this.children = [];
      this.textContent = value ?? "";
    }

    get innerHTML() {
      return this.textContent;
    }
  }

  class FakeButton extends FakeElement {
    constructor() {
      super("button");
      this.disabled = false;
      this.title = "";
    }
  }

  class FakeSelect extends FakeElement {
    constructor() {
      super("select");
      this.value = "";
    }

    get options() {
      return this.children;
    }
  }

  class FakeOption extends FakeElement {
    constructor() {
      super("option");
      this.value = "";
      this.disabled = false;
    }
  }

  globalThis.HTMLElement = FakeElement;
  globalThis.HTMLButtonElement = FakeButton;
  globalThis.HTMLSelectElement = FakeSelect;
  globalThis.document = {
    createElement: (tagName) => {
      if (tagName === "button") return new FakeButton();
      if (tagName === "select") return new FakeSelect();
      if (tagName === "option") return new FakeOption();
      return new FakeElement(tagName);
    }
  };
}

describe("ambient light criteria panel state view", () => {
  it("formats status and disables create until base and categories exist", () => {
    const status = document.createElement("p");
    const button = document.createElement("button");

    updateAmbientLightCriteriaStatusLine(status, {
      base: { color: "#fff" },
      mappings: [{ id: "mapping-a" }, { id: "mapping-b" }]
    });
    updateAmbientLightCriteriaCreateButtonState(button, {
      state: { base: null },
      hasCategories: true
    });

    expect(status.textContent).toBe("Base lighting saved. Mappings: 2");
    expect(button.disabled).toBe(true);
    expect(button.title).toBe("Save a base lighting state before creating criteria mappings.");

    updateAmbientLightCriteriaCreateButtonState(button, {
      state: { base: { color: "#fff" } },
      hasCategories: true
    });

    expect(button.disabled).toBe(false);
    expect(button.title).toBe("");
  });

  it("populates selectors and syncs switcher actions through light-specific base semantics", () => {
    const select = document.createElement("select");
    const applyMappingButton = document.createElement("button");
    const updateMappingButton = document.createElement("button");
    const editCriteriaButton = document.createElement("button");
    const removeMappingButton = document.createElement("button");
    const actionsMenu = document.createElement("details");
    const state = {
      base: { color: "#fff" },
      mappings: [
        {
          id: "mapping-a",
          categories: { mood: "Night" },
          config: { color: "#123" }
        }
      ]
    };

    populateAmbientLightCriteriaMappingSelector(
      select,
      state,
      new Map([["mood", "Mood"]]),
      "mapping-a",
      { categoryOrder: ["mood"] }
    );
    syncAmbientLightCriteriaMappingSwitcherState({
      mappingSelect: select,
      applyMappingButton,
      updateMappingButton,
      editCriteriaButton,
      removeMappingButton,
      actionsMenu,
      state
    });

    expect(select.value).toBe("mapping-a");
    expect(Array.from(select.options).map((option) => option.textContent)).toEqual([
      "Select a mapping",
      "Base Lighting",
      "Mood=Night"
    ]);
    expect(applyMappingButton.disabled).toBe(false);
    expect(updateMappingButton.disabled).toBe(false);
    expect(editCriteriaButton.disabled).toBe(false);
    expect(removeMappingButton.disabled).toBe(false);

    select.value = AMBIENT_LIGHT_BASE_SELECT_VALUE;
    syncAmbientLightCriteriaMappingSwitcherState({
      mappingSelect: select,
      applyMappingButton,
      updateMappingButton,
      editCriteriaButton,
      removeMappingButton,
      actionsMenu,
      state: { ...state, base: null }
    });

    expect(applyMappingButton.disabled).toBe(true);
    expect(updateMappingButton.disabled).toBe(false);
    expect(editCriteriaButton.disabled).toBe(true);
    expect(removeMappingButton.disabled).toBe(true);
  });

  it("wraps shared category labels and active visibility", () => {
    const lookup = buildAmbientLightCriteriaCategoryNameLookup([
      { id: "mood", name: "Mood" },
      { id: "blank", name: "" }
    ]);
    const switcher = document.createElement("div");
    const emptyState = document.createElement("p");

    expect(formatAmbientLightCriteriaMappingOptionLabel(
      { categories: { mood: "Night", blank: "Any" } },
      lookup,
      ["blank", "mood"]
    )).toBe("Unnamed Category=Any | Mood=Night");

    syncAmbientLightCriteriaActiveMappingVisibility({
      switcher,
      emptyState,
      state: { base: null }
    });

    expect(switcher.hidden).toBe(true);
    expect(emptyState.hidden).toBe(false);
  });
});
