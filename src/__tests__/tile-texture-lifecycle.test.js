import { afterEach, describe, expect, it, vi } from "vitest";

import { preloadTexturesThrottled } from "../../scripts/criteria-engine/core/tile-texture-lifecycle.js";

afterEach(() => {
  vi.unstubAllGlobals();
});

function installTextureRuntime(texture) {
  const bind = vi.fn();
  vi.stubGlobal("canvas", {
    app: {
      renderer: {
        texture: { bind }
      }
    }
  });
  vi.stubGlobal("loadTexture", vi.fn(async () => texture));
  vi.stubGlobal("requestAnimationFrame", (callback) => {
    callback();
    return 1;
  });
  return { bind };
}

describe("preloadTexturesThrottled", () => {
  it("decodes but does not eagerly GPU-bind oversized textures", async () => {
    const texture = {
      width: 5460,
      height: 8190,
      baseTexture: { valid: true, width: 5460, height: 8190 }
    };
    const { bind } = installTextureRuntime(texture);

    await expect(preloadTexturesThrottled(["oversized.png"])).resolves.toBe(1);
    expect(loadTexture).toHaveBeenCalledWith("oversized.png");
    expect(bind).not.toHaveBeenCalled();
  });

  it("keeps eager GPU upload for ordinary textures", async () => {
    const texture = {
      width: 1024,
      height: 1024,
      baseTexture: { valid: true, width: 1024, height: 1024 }
    };
    const { bind } = installTextureRuntime(texture);

    await expect(preloadTexturesThrottled(["ordinary.webp"])).resolves.toBe(1);
    expect(bind).toHaveBeenCalledWith(texture.baseTexture);
  });

  it("continues when a texture preload never settles", async () => {
    const { bind } = installTextureRuntime(null);
    vi.stubGlobal("loadTexture", vi.fn(() => new Promise(() => {})));
    vi.stubGlobal("setTimeout", (callback) => {
      callback();
      return 1;
    });
    vi.stubGlobal("clearTimeout", vi.fn());

    await expect(preloadTexturesThrottled(["stalled.png"])).resolves.toBe(0);
    expect(bind).not.toHaveBeenCalled();
  });
});
