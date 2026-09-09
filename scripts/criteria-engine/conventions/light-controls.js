/** Checkbox visibility is an override of authored criteria, evaluated in the target Scene. */
import { registerHiddenLightProvider } from "../core/hooks-registry.js";

const CHECKBOX_TAGS = ["Checkbox", "Tile", "Settings", "Toggleable Lights"];
const IGNORE_TAGS = new Set([
  ...CHECKBOX_TAGS, "Checked", "Unchecked", "Individual", "All"
]);

/**
 * All is a master marker, not a light tag. Remaining tags still restrict legacy groups.
 * A master with no remaining filters controls every criteria-managed Scene light;
 * updatePlaceables owns criteria eligibility and restores the authored state on release.
 */
export function buildLightControlsMap(scene = globalThis.game?.scenes?.viewed) {
  if (!scene?.id || !globalThis.Tagger) return [];
  const sceneOptions = {sceneId: scene.id};
  const controls = Tagger.getByTag(CHECKBOX_TAGS, sceneOptions) ?? [];
  const excluded = new Set([
    ...(Tagger.getByTag("Disable Automation", sceneOptions) ?? []),
    ...(Tagger.getByTag("Settings", sceneOptions) ?? [])
  ].map(document => document.id ?? document._id));
  const sceneLights = new Set(Array.from(scene.lights ?? [], light => light.id ?? light._id));
  const hiddenIds = new Set();

  for (const tile of controls) {
    if (tile.getFlag("monks-active-tiles", "variables.state") !== "unchecked") continue;
    const tags = Tagger.getTags(tile) ?? [];
    const filters = tags.filter(tag => !IGNORE_TAGS.has(tag));
    // A malformed group must not accidentally become a master switch.
    if (!filters.length && !tags.includes("All")) continue;
    const lights = filters.length
      ? Tagger.getByTag(filters, sceneOptions) ?? []
      : scene.lights ?? [];
    for (const light of lights) {
      const id = light.id ?? light._id;
      if (sceneLights.has(id) && !excluded.has(id)) hiddenIds.add(id);
    }
  }
  return Array.from(hiddenIds);
}

export function registerCheckboxLightProvider() {
  registerHiddenLightProvider(buildLightControlsMap);
}
