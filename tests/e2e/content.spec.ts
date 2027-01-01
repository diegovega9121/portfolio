import { readdirSync, readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";

// The test build includes drafts; the production build must not
const TEST_BUILD = "http://localhost:3100";
const PRODUCTION_BUILD = "http://localhost:3101";

test("UX-03: a technical reader goes from home to the case and finds the code", async ({
  page,
}) => {
  await page.goto(TEST_BUILD);
  await page.getByRole("link", { name: /motor de cálculo para VGC/ }).click();
  await expect(page.getByRole("heading", { level: 1 })).toContainText("motor de cálculo");
  await expect(page.getByTestId("provenance")).toHaveText("Datos públicos");
  await expect(page.getByTestId("readings").locator("dt")).toHaveCount(4);
  await expect(page.locator(".case > h2")).toHaveText([
    "Pregunta",
    "Fuentes",
    "Método y validación",
    "Arquitectura",
    "Hallazgo",
    "Implicancia",
  ]);
  await expect(page.getByRole("link", { name: "Ver el código" })).toHaveAttribute(
    "href",
    "https://github.com/diegovega9121/vgc-engine",
  );
});

test("UX-01: a reader of the article finds its index, code, notes and a next piece", async ({
  page,
}) => {
  const problems: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error" && !message.location().url.endsWith("/favicon.ico"))
      problems.push(message.text());
  });
  page.on("pageerror", (error) => problems.push(error.message));
  await page.goto(`${TEST_BUILD}/articulos/especificar-antes-de-delegar`);

  await expect(page.getByTestId("reading-time")).toHaveText(/^\d+ min de lectura$/);
  const index = page.getByRole("navigation", { name: "Contenido" }).getByRole("link");
  expect(await index.count()).toBeGreaterThan(3);
  for (const link of await index.all())
    await expect(page.locator((await link.getAttribute("href")) ?? "missing")).toHaveCount(1);

  await expect(page.locator("pre span[style*='--shiki-light']").first()).toBeVisible();
  await expect(page.getByRole("complementary", { name: "Nota" })).toBeVisible();
  const copy = page.getByRole("button", { name: "Copiar" }).first();
  await copy.click();
  await expect(page.getByText(/^(Copiado|No se pudo copiar)$/)).toBeVisible(); // hydrated

  const related = page.getByRole("region", { name: "Relacionados" }).getByRole("link");
  await related.first().click();
  await expect(page).toHaveURL(/\/proyectos\/motor-vgc$/);
  expect(problems).toEqual([]);
});

test("content reads without JavaScript and never scrolls sideways on a phone", async ({
  browser,
}) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 375, height: 800 },
  });
  const page = await context.newPage();
  for (const path of ["/proyectos/motor-vgc", "/articulos/especificar-antes-de-delegar"]) {
    await page.goto(TEST_BUILD + path);
    await expect(page.locator(".prose > h2").first()).toBeVisible();
    await expect(page.locator(".prose pre").first()).toBeVisible();
    const box = await page.locator("main").boundingBox();
    const wide = await page
      .locator("main *:not(pre *)")
      .evaluateAll(
        (elements) => elements.filter((e) => e.getBoundingClientRect().right > 376).length,
      );
    expect(box?.width).toBeLessThanOrEqual(375);
    expect(wide).toBe(0);
  }
  await context.close();
});

test("VAL-22: production serves published pieces and hides drafts", async ({ request }) => {
  const home = await (await request.get(PRODUCTION_BUILD)).text();
  for (const [folder, route] of [
    ["projects", "proyectos"],
    ["articles", "articulos"],
  ] as const) {
    for (const file of readdirSync(`content/${folder}`)) {
      const draft = /^draft: true$/m.test(readFileSync(`content/${folder}/${file}`, "utf8"));
      const path = `/${route}/${file.replace(/\.mdx$/, "")}`;
      expect((await request.get(PRODUCTION_BUILD + path)).status(), path).toBe(draft ? 404 : 200);
      expect(home.includes(path), path).toBe(!draft);
    }
  }
});
