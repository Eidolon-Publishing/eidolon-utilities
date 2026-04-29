import { afterEach, describe, expect, it } from "vitest";
import {
  envFlag,
  getConfiguredFoundryUrl,
  hasRoleCredentials,
  normalizeFoundryJoinUrl,
  requireRoleCredentials
} from "../../tests/e2e/helpers/e2e-env.mjs";

const ORIGINAL_ENV = { ...process.env };

afterEach(() => {
  process.env = { ...ORIGINAL_ENV };
});

describe("e2e env helpers", () => {
  it("normalizes Foundry base URLs to join URLs", () => {
    expect(normalizeFoundryJoinUrl("https://foundry.example.com")).toBe("https://foundry.example.com/join");
    expect(normalizeFoundryJoinUrl("https://foundry.example.com/join")).toBe("https://foundry.example.com/join");
  });

  it("resolves direct and profiled Foundry URLs", () => {
    process.env.FOUNDRY_URL = "https://direct.example.com";
    expect(getConfiguredFoundryUrl()).toBe("https://direct.example.com/join");

    delete process.env.FOUNDRY_URL;
    process.env.FOUNDRY_PROFILE = "v12";
    process.env.FOUNDRY_V12_URL = "https://profile.example.com";
    expect(getConfiguredFoundryUrl()).toBe("https://profile.example.com/join");
  });

  it("reports role credential availability without exposing values", () => {
    expect(hasRoleCredentials("player")).toBe(false);

    process.env.PLAYER_USERNAME = "player";
    process.env.PLAYER_PASSWORD = "secret";
    expect(hasRoleCredentials("player")).toBe(true);
    expect(requireRoleCredentials("player")).toEqual({
      username: "player",
      password: "secret"
    });
  });

  it("parses opt-in boolean flags", () => {
    expect(envFlag("E2E_REQUIRE_PLAYER")).toBe(false);
    process.env.E2E_REQUIRE_PLAYER = "yes";
    expect(envFlag("E2E_REQUIRE_PLAYER")).toBe(true);
    process.env.E2E_REQUIRE_PLAYER = "off";
    expect(envFlag("E2E_REQUIRE_PLAYER")).toBe(false);
  });
});
