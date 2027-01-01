import { execFile } from "node:child_process";
import { mkdirSync, rmSync } from "node:fs";
import { promisify } from "node:util";
import { afterAll, describe, expect, test } from "vitest";
import { checkBody, checkSections } from "../../src/content/rules.ts";
import { headings, slugify } from "../../src/lib/markdown.ts";

const run = promisify(execFile);
const OUTPUT = ".content-collections/test";
afterAll(() => rmSync(OUTPUT, { recursive: true, force: true }));

async function node(name: string, args: string[], env: Record<string, string>) {
  mkdirSync(`${OUTPUT}/${name}`, { recursive: true });
  return run(process.execPath, args, {
    env: { ...process.env, NODE_ENV: "production", CONTENT_OUTPUT: `${OUTPUT}/${name}`, ...env },
  }).then(
    ({ stdout }) => ({ failed: false, output: stdout }),
    (error) => ({ failed: true, output: `${error.stdout}${error.stderr}` }),
  );
}
const body = (...titles: string[]) =>
  titles
    .map(
      (t) =>
        `## ${t}\n\nTexto.\n${t.startsWith("Método") ? "\n### Validación\n\nContraste.\n" : ""}`,
    )
    .join("\n");
const ORDER = ["Pregunta", "Fuentes", "Método y validación", "Hallazgo", "Implicancia"];

describe("content gate", { timeout: 60_000 }, () => {
  test("rejects every invalid fixture and names the cause (VAL-04, VAL-23)", async () => {
    const result = await node("invalid", ["scripts/validate.ts"], {
      CONTENT_DIR: "tests/fixtures/content/invalid",
    });
    expect(result.failed).toBe(true);
    for (const cause of [
      "Un caso anonimizado requiere authorization",
      "secciones-fuera-de-orden.mdx: secciones fuera de orden",
      "arquitectura-indebida.mdx: la sección Arquitectura solo existe",
      "arquitectura-indebida.mdx: tecnología fuera de la taxonomía: cobol",
      "referencias-rotas.mdx: etiqueta fuera de la taxonomía: inexistente",
      "referencias-rotas.mdx: referencia a una pieza inexistente: project:no-existe",
      "referencias-rotas.mdx: imagen sin texto alternativo",
    ])
      expect(result.output).toContain(cause);
  });

  test("drafts never reach a production build, and do reach previews (VAL-22)", async () => {
    const script = `
      const { loadContent } = await import("./src/content/load.ts");
      const { content, errors } = await loadContent(process.env.CONTENT_OUTPUT);
      console.log(JSON.stringify([content.articles.map((a) => a.slug).sort(), errors]));`;
    const load = (name: string, env: Record<string, string>) =>
      node(name, ["--input-type=module", "-e", script], {
        CONTENT_DIR: "tests/fixtures/content/valid",
        ...env,
      });
    const [local, production, preview] = await Promise.all([
      load("local", { VERCEL_ENV: "" }),
      load("production", { VERCEL_ENV: "production", INCLUDE_DRAFTS: "1", INTERNAL_ROUTES: "1" }),
      load("preview", { VERCEL_ENV: "preview" }),
    ]);
    expect(local.output).toContain('[["articulo-valido"],[]]');
    expect(production.output).toContain('[["articulo-valido"],[]]');
    expect(preview.output).toContain('[["articulo-valido","borrador"],[]]');
  });
});

test("sections: order, missing, empty and concrete validation", () => {
  expect(checkSections("analisis", body(...ORDER))).toEqual([]);
  expect(checkSections("sistemas", body(...ORDER.toSpliced(3, 0, "Arquitectura")))).toEqual([]);
  expect(checkSections("sistemas", body(...ORDER, "Arquitectura"))[0]).toContain("fuera de orden");
  expect(checkSections("analisis", body(...ORDER.slice(0, 4)))[0]).toContain("Implicancia");
  expect(checkSections("analisis", body(...ORDER).replace("Contraste.", ""))).toEqual([
    'falta una validación concreta: "### Validación" dentro de Método y validación',
  ]);
});

test("body: heading levels, repeated headings and alt text; code is ignored", () => {
  expect(checkBody("# Uno")[0]).toContain("H1");
  expect(checkBody("## Uno\n\n#### Dos")[0]).toContain("salto");
  expect(checkBody("## Uno\n\n## Uno")[0]).toContain("repetidos");
  expect(checkBody('<img src="/a.png" />')).toHaveLength(1);
  expect(checkBody("## A\n\n![Mapa](/a.png)\n\n```md\n# no\n![](/b.png)\n```\n\n`![](c)`")).toEqual(
    [],
  );
});

test("headings: slug without accents and text without inline code marks", () => {
  expect(slugify("¿Qué es `SDD`? Año 1")).toBe("que-es-sdd-ano-1");
  expect(headings("## Método `x`\r\n")).toEqual([{ depth: 2, text: "Método x", id: "metodo-x" }]);
});
