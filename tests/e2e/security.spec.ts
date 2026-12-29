import { expect, test } from "@playwright/test";

const TEST_BUILD = "http://localhost:3100";
const PRODUCTION_BUILD = "http://localhost:3101";

test("security: sends every header in SEC-01 and the CSP of ADR-0006", async ({ request }) => {
  const headers = (await request.get(PRODUCTION_BUILD)).headers();
  expect(headers).toMatchObject({
    "strict-transport-security": "max-age=63072000; includeSubDomains",
    "x-content-type-options": "nosniff",
    "referrer-policy": "strict-origin-when-cross-origin",
    "x-frame-options": "DENY",
    "cross-origin-opener-policy": "same-origin",
    "permissions-policy":
      "camera=(), microphone=(), geolocation=(), payment=(), usb=(), fullscreen=(self), gamepad=(self)",
    "x-robots-tag": "noindex, nofollow",
  });
  expect(headers["x-powered-by"]).toBeUndefined();
  const csp = headers["content-security-policy"] ?? "";
  for (const directive of [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline';",
    "frame-ancestors 'none'",
    "object-src 'none'",
    "base-uri 'self'",
  ]) {
    expect(csp).toContain(directive);
  }
  expect(csp).not.toContain("unsafe-eval");
});

test("security: hydrates under the CSP, with SRI and no console errors", async ({ page }) => {
  const problems: string[] = [];
  page.on("console", (message) => {
    // Browsers request a favicon on their own; the site gets one with its visual identity (003)
    if (message.type() === "error" && !message.location().url.endsWith("/favicon.ico")) {
      problems.push(message.text());
    }
  });
  page.on("pageerror", (error) => problems.push(error.message));

  await page.goto(`${TEST_BUILD}/dev/probe`);
  await expect(page.getByTestId("probe")).toHaveText("hidratado");
  await expect(page.locator("script[src][integrity^='sha256-']")).not.toHaveCount(0);
  expect(problems).toEqual([]);
});

test("security: the production build has no internal routes", async ({ request }) => {
  expect((await request.get(`${PRODUCTION_BUILD}/dev/probe`)).status()).toBe(404);
});
