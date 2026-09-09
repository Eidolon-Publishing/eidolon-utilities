import {afterEach, beforeEach, describe, expect, it, vi} from "vitest";
import {buildLightControlsMap} from "../../scripts/criteria-engine/conventions/light-controls.js";
import {getHiddenLightIds, registerHiddenLightProvider, unregisterHiddenLightProvider} from "../../scripts/criteria-engine/core/hooks-registry.js";
import {applyState} from "../../scripts/criteria-engine/core/state.js";
const controlTags = ["Checkbox", "Tile", "Settings", "Toggleable Lights"];
const doc = (id, tags = [], state = "unchecked") => ({id, _id: id, tags, state,
  getFlag(namespace, key) {return namespace === "monks-active-tiles" && key === "variables.state" ? this.state : null;}});
const scene = (id, lights, controls = [], drawings = []) => ({id, lights, controls, drawings});
let scenes;
beforeEach(() => {
  scenes = new Map();
  globalThis.foundry = {utils: {duplicate: value => structuredClone(value)}};
  globalThis.game = {user: {isGM: true}, scenes: {viewed: null}};
  globalThis.Hooks = {callAll: vi.fn()};
  globalThis.Tagger = {
    getTags: object => object.tags,
    getByTag: vi.fn((query, options = {}) => {
      const target = scenes.get(options.sceneId ?? game.scenes.viewed?.id);
      const tags = Array.isArray(query) ? query : [query];
      return [...(target?.lights ?? []), ...(target?.controls ?? []), ...(target?.drawings ?? [])]
        .filter(object => tags.every(tag => object.tags.includes(tag)));
    })
  };
});
afterEach(() => unregisterHiddenLightProvider(buildLightControlsMap));
function setup(tags = ["All"], lights = [doc("light", ["light", "artificial"])]) {
  const control = doc("control", [...controlTags, ...tags]);
  const target = scene("target", lights, [control]);scenes.set(target.id, target);game.scenes.viewed = target;
  return {target, control};
}
describe("checkbox lighting convention", () => {
  it("unfiltered All targets Scene lights despite old tag capitalization", () => {
    const {target} = setup();expect(buildLightControlsMap(target)).toEqual(["light"]);
  });
  it("retains residual filters for legacy All groups", () => {
    const {target} = setup(["All", "Light", "Toggleable"], [doc("old", ["Light", "Toggleable"]), doc("ambience", ["Light", "Ambiance"])]);
    expect(buildLightControlsMap(target)).toEqual(["old"]);
  });
  it("retains exact group matching, including case", () => {
    const {target} = setup(["Individual", "Interior"], [doc("inside", ["Interior"]), doc("lowercase", ["interior"]), doc("outside", ["Exterior"])]);
    expect(buildLightControlsMap(target)).toEqual(["inside"]);
  });
  it("does not turn a malformed unfiltered group into a master", () => {
    const {target} = setup(["Individual"]);expect(buildLightControlsMap(target)).toEqual([]);
  });
  it("ignores checked controls", () => {
    const {target, control} = setup();control.state = "checked";expect(buildLightControlsMap(target)).toEqual([]);
  });
  it("excludes automation opt-outs and settings documents", () => {
    const {target} = setup(["All"], [doc("normal"), doc("optout", ["Disable Automation"]), doc("settings", ["Settings"])]);
    expect(buildLightControlsMap(target)).toEqual(["normal"]);
  });
  it("ignores matching non-light documents and deduplicates overlapping groups", () => {
    const {target} = setup(["All", "Interior"], [doc("inside", ["Interior"])]);
    target.controls.push(doc("second", [...controlTags, "Interior"]));target.drawings.push(doc("drawing", ["Interior"]));
    expect(buildLightControlsMap(target)).toEqual(["inside"]);
  });
  it("uses the explicit target even when another Scene is viewed and IDs collide", () => {
    const {target} = setup();const other = scene("other", [doc("light")], [doc("control", [...controlTags, "All"], "checked")]);
    scenes.set(other.id, other);game.scenes.viewed = other;
    expect(buildLightControlsMap(target)).toEqual(["light"]);
    expect(Tagger.getByTag.mock.calls.every(([, options]) => options.sceneId === "target")).toBe(true);
    expect(buildLightControlsMap()).toEqual([]);
  });
  it("handles missing Scene or optional Tagger without writes", () => {
    expect(buildLightControlsMap()).toEqual([]);const {target} = setup();delete globalThis.Tagger;expect(buildLightControlsMap(target)).toEqual([]);
  });
  it("passes Scene context to providers while supporting zero-argument extensions", () => {
    const {target} = setup();const old = () => ["extension"];registerHiddenLightProvider(old);registerHiddenLightProvider(buildLightControlsMap);
    try {expect([...getHiddenLightIds(target)]).toEqual(["extension", "light"]);} finally {unregisterHiddenLightProvider(old);}
  });
});
for (const format of ["presets", "lightCriteria"]) {
  it(`${format}: refresh hides, keeps hidden across criteria changes, and restores authored visibility`, async () => {
    const {target, control} = setup(["All"], [doc("lamp"), doc("ambience")]);
    const criteria = [
      {id:"mood", key:"mood", label:"Mood", values:["Day","Night"], default:"Day", order:0},
      {id:"lights", key:"lights", label:"Lights", values:["Standard","No Lights"], default:"Standard", order:1}
    ];
    const flags = {criteria, state:{mood:"Day", lights:"Standard"}};
    target.getFlag = (_ns, key) => flags[key];target.setFlag = vi.fn(async (_ns, key, value) => {flags[key]=value;});
    target.getEmbeddedCollection = type => type === "AmbientLight" ? target.lights : [];
    target.updateEmbeddedDocuments = vi.fn(async (type, updates) => {
      expect(type).toBe("AmbientLight");for (const change of updates)Object.assign(target.lights.find(l=>l.id===change._id)._source,change);
    });
    for (const light of target.lights) {
      const lamp = light.id === "lamp";
      const base = {hidden:!lamp, config:{color:"#abc", dim:12}};
      const category = lamp ? {lights:"No Lights"} : {mood:"Night"};
      const delta = {hidden:lamp};
      light.flags = {"eidolon-utilities": format === "presets"
        ? {presets:{base,rules:[{criteria:category,delta}]}}
        : {lightCriteria:{base,mappings:[{id:light.id,key:Object.entries(category).map(([k,v])=>`${k}:${v}`).join("|"),categories:category,config:{...base,...delta},updatedAt:1}]}}};
      light._source=structuredClone(base);
    }
    const before = JSON.stringify(target.lights.map(l=>l.flags));
    registerHiddenLightProvider(buildLightControlsMap);
    await applyState({},target);expect(target.lights.map(l=>l._source.hidden)).toEqual([true,true]);expect(target.setFlag).not.toHaveBeenCalled();
    await applyState({mood:"Night",lights:"No Lights"},target);expect(target.lights.map(l=>l._source.hidden)).toEqual([true,true]);
    control.state="checked";await applyState({},target);expect(target.lights.map(l=>l._source.hidden)).toEqual([true,false]);
    expect(target.lights.map(l=>l._source.config)).toEqual([{color:"#abc",dim:12},{color:"#abc",dim:12}]);
    expect(JSON.stringify(target.lights.map(l=>l.flags))).toBe(before);
    target.updateEmbeddedDocuments.mockClear();await applyState({},target);expect(target.updateEmbeddedDocuments).not.toHaveBeenCalled();
    game.user={isGM:false};target.isOwner=false;await expect(applyState({},target)).rejects.toThrow("permission");
    game.user={isGM:true};
    await expect(applyState({},target)).resolves.toEqual({mood:"Night",lights:"No Lights"});
  });
}
