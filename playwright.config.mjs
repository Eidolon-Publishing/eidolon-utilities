import { defineConfig } from "playwright/test";
import dotenv from "dotenv";
import {
  getConfiguredFoundryUrl,
  hasRoleCredentials,
  envFlag
} from "./tests/e2e/helpers/e2e-env.mjs";

dotenv.config({ path: process.env.PLAYWRIGHT_ENV_FILE ?? ".env" });

const hasFoundryEndpoint = Boolean(process.env.FOUNDRY_URL || process.env.FOUNDRY_PROFILE);
const foundryUrl = hasFoundryEndpoint
  ? getConfiguredFoundryUrl()
  : undefined;
const includePlayerProject = hasRoleCredentials("player") || envFlag("E2E_REQUIRE_PLAYER");
const workerCount = Number(process.env.E2E_WORKERS ?? 1);
const projects = [
  {
    name: "setup",
    testMatch: /auth\.setup\.mjs/
  },
  {
    name: "gm",
    testMatch: /.*\.gm\.spec\.mjs/,
    dependencies: ["setup"],
    use: {
      storageState: "tests/e2e/.auth/gm.json"
    }
  }
];

if (includePlayerProject) {
  projects.push({
    name: "player",
    testMatch: /.*\.player\.spec\.mjs/,
    dependencies: ["setup"],
    use: {
      storageState: "tests/e2e/.auth/player.json"
    }
  });
}

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: false,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
  workers: Number.isFinite(workerCount) && workerCount > 0 ? workerCount : 1,
  reporter: process.env.CI ? [["github"], ["html", { open: "never" }]] : [["list"], ["html", { open: "never" }]],
  timeout: 90_000,
  expect: {
    timeout: 10_000
  },
  use: {
    baseURL: foundryUrl,
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
    video: "retain-on-failure"
  },
  projects
});
