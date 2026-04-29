import { describe, expect, it } from "vitest";
import {
  buildAddLinkContext,
  buildSceneGroups,
  getFolderPath
} from "../../scripts/scene-links/model/add-link-context.js";

const localizeFn = (_key, fallback) => fallback;

function folder(name, parent = null) {
  return { name, folder: parent };
}

function scene(id, name, sceneFolder = null) {
  return { id, name, folder: sceneFolder };
}

describe("scene links add-link context", () => {
  it("builds nested folder paths", () => {
    const root = folder("Root");
    const child = folder("Child", root);

    expect(getFolderPath(scene("a", "Alpha", child))).toBe("Root / Child");
    expect(getFolderPath(scene("b", "Beta"))).toBe("");
  });

  it("groups scenes by folder and excludes the current scene", () => {
    const root = folder("Root");
    const child = folder("Child", root);
    const groups = buildSceneGroups([
      scene("current", "Current", root),
      scene("b", "Beta", child),
      scene("a", "Alpha", child),
      scene("c", "No Folder")
    ], "current");

    expect(groups).toEqual([
      {
        path: "— No Folder —",
        scenes: [{ id: "c", name: "No Folder" }]
      },
      {
        path: "Root / Child",
        scenes: [
          { id: "a", name: "Alpha" },
          { id: "b", name: "Beta" }
        ]
      }
    ]);
  });

  it("builds the add-link form context", () => {
    const context = buildAddLinkContext({
      currentScene: scene("current", "Current"),
      scenes: [
        scene("current", "Current"),
        scene("target", "Target")
      ],
      localizeFn
    });

    expect(context.sceneName).toBe("Current");
    expect(context.hasScenes).toBe(true);
    expect(context.groups).toEqual([
      {
        path: "— No Folder —",
        scenes: [{ id: "target", name: "Target" }]
      }
    ]);
    expect(context.labels.add).toBe("Add Link");
    expect(context.labels.sidebarWaiting).toBe("Click a scene in the Scenes sidebar…");
  });
});
