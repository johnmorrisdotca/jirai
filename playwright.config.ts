import { defineConfig, devices } from "@playwright/test";

const port = Number(process.env.TEST_PORT);
if (!Number.isInteger(port) || port < 8625 || port > 8649) {
  throw new Error("Set TEST_PORT to a free Jirai port (8625–8649).");
}

export default defineConfig({
  testDir: "e2e",
  testMatch: ["**/*.test.ts", "**/*.spec.ts", "**/*.spec.js", "**/*.demo.mjs"],
  timeout: 30_000,
  fullyParallel: false,
  use: { baseURL: `http://127.0.0.1:${port}` },
  // The shared docs suite uses these names to run its desktop and phone checks once each.
  projects: [
    { name: "chromium-desk", use: { ...devices["Desktop Chrome"] } },
    { name: "chromium-phone", use: { ...devices["iPhone 13"], defaultBrowserType: "chromium" } },
  ],
  webServer: {
    command: "node scripts/serve.mjs",
    url: `http://127.0.0.1:${port}`,
    reuseExistingServer: false,
    env: { PORT: String(port) },
  },
});
