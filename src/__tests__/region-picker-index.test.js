import { describe, expect, it } from "vitest";
import {
  buildFolderPath,
  buildRegionGroups,
  buildRegionIndex,
  filterRegionIndex,
  parseRegionUuid,
  resolveRegionUuid
} from "../../scripts/directional-teleport/model/region-picker-index.js";

function region(id, name, sceneId) {
  return {
    id,
    name,
    uuid: `Scene.${sceneId}.Region.${id}`
  };
}

function scene(id, name, regions, folder = null) {
  const regionMap = new Map(regions.map((item) => [item.id, item]));
  return {
    id,
    name,
    folder,
    regions: Object.assign(regionMap.values(), {
      get: (regionId) => regionMap.get(regionId)
    })
  };
}

describe("directional teleport region picker index", () => {
  it("builds folder paths from nested folders", () => {
    const root = { name: "Root", folder: null };
    const child = { name: "Child", folder: root };

    expect(buildFolderPath(child)).toBe("Root / Child");
    expect(buildFolderPath(null)).toBe("");
  });

  it("indexes regions with scene, folder, and search metadata", () => {
    const folder = { name: "Dungeon", folder: null };
    const scenes = [
      scene("scene-a", "Alpha", [region("region-a", "Entrance", "scene-a")], folder),
      scene("scene-b", "", [region("region-b", "", "scene-b")])
    ];

    expect(buildRegionIndex(scenes)).toEqual([
      {
        uuid: "Scene.scene-a.Region.region-a",
        sceneId: "scene-a",
        regionName: "Entrance",
        sceneName: "Alpha",
        folderPath: "Dungeon",
        searchText: "dungeon alpha entrance"
      },
      {
        uuid: "Scene.scene-b.Region.region-b",
        sceneId: "scene-b",
        regionName: "Unnamed Region",
        sceneName: "Unnamed Scene",
        folderPath: "",
        searchText: " unnamed scene unnamed region"
      }
    ]);
  });

  it("filters the index by search text", () => {
    const index = [
      { searchText: "dungeon alpha entrance" },
      { searchText: "forest beta exit" }
    ];

    expect(filterRegionIndex(index, "ALPHA")).toEqual([{ searchText: "dungeon alpha entrance" }]);
    expect(filterRegionIndex(index, "")).toBe(index);
  });

  it("groups regions with current scene first then folder proximity then alphabetically", () => {
    const matches = [
      { sceneId: "scene-b", sceneName: "Beta", folderPath: "Root / Other", regionName: "B" },
      { sceneId: "scene-a", sceneName: "Alpha", folderPath: "Root / Current", regionName: "A" },
      { sceneId: "scene-c", sceneName: "Gamma", folderPath: "Root / Current / Deep", regionName: "C" }
    ];

    const groups = buildRegionGroups(matches, {
      currentSceneId: "scene-a",
      currentSceneFolder: "Root / Current",
      sharedPathDepth: (a, b) => {
        const aParts = String(a).split(" / ");
        const bParts = String(b).split(" / ");
        let depth = 0;
        while (aParts[depth] && aParts[depth] === bParts[depth]) depth++;
        return depth;
      }
    });

    expect(groups.map((group) => group.key)).toEqual([
      "Alpha (Root / Current)",
      "Gamma (Root / Current / Deep)",
      "Beta (Root / Other)"
    ]);
    expect(groups[0].isCurrentScene).toBe(true);
  });

  it("parses and resolves region UUIDs", () => {
    const target = region("region-a", "Entrance", "scene-a");
    const scenesArray = [scene("scene-a", "Alpha", [target])];
    const scenes = {
      get: (sceneId) => scenesArray.find((item) => item.id === sceneId)
    };

    expect(parseRegionUuid("Scene.scene-a.Region.region-a")).toEqual({
      sceneId: "scene-a",
      regionId: "region-a"
    });
    expect(parseRegionUuid("bad")).toBeNull();
    expect(resolveRegionUuid("Scene.scene-a.Region.region-a", scenes)).toBe(target);
    expect(resolveRegionUuid("Scene.scene-a.Region.missing", scenes)).toBeNull();
  });
});
