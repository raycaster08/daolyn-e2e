import { defineConfig } from "@playwright/test";

// Sentinel injects the target via SENTINEL_BASE_URL (e.g. https://daolyn.com).
// json reporter is what the engine parses; traces are kept on failure.
export default defineConfig({
  testDir: "./tests",
  reporter: [["json"]],
  use: {
    baseURL: process.env.SENTINEL_BASE_URL,
    trace: "retain-on-failure",
  },
});
