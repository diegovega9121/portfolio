import { defineConfig, devices } from "@playwright/test";

// Needs both builds: `pnpm build` and `pnpm build:test`
export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  reporter: "list",
  projects: [
    { name: "chromium", use: devices["Desktop Chrome"] },
    { name: "firefox", use: devices["Desktop Firefox"] },
    { name: "webkit", use: devices["Desktop Safari"] },
  ],
  webServer: [
    {
      command: "next start --port 3100",
      url: "http://localhost:3100",
      env: { INTERNAL_ROUTES: "1" },
    },
    { command: "next start --port 3101", url: "http://localhost:3101" },
  ],
});
