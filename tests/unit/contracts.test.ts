import { expect, test } from "vitest";
import { Article } from "../../src/contracts/article.ts";
import { Project } from "../../src/contracts/project.ts";
import { Tag, Tech } from "../../src/contracts/taxonomy.ts";

const text = "Texto ficticio de prueba con la extensión mínima que exige el contrato de datos.";

const project = {
  title: "Caso ficticio",
  slug: "caso-ficticio",
  summary: text,
  type: "sistemas",
  status: "terminado",
  period: { start: "2026-01-01" },
  role: "Autor",
  stack: ["python"],
  readings: [],
  classification: "public",
  cover: "/images/projects/caso-ficticio.png",
  coverAlt: "Diagrama ficticio",
  publishedAt: "2026-12-29",
};

const article = {
  title: "Artículo ficticio",
  slug: "articulo-ficticio",
  description: text,
  tags: ["sdd"],
  pillar: "sistemas-ia",
  publishedAt: "2026-12-29",
};

const failingPaths = (result: { error?: { issues: { path: PropertyKey[] }[] } }) =>
  result.error?.issues.map((issue) => issue.path.join("."));

test("valid pieces get their defaults", () => {
  expect(Project.parse(project)).toMatchObject({ draft: false, featured: false, links: {} });
  expect(Article.parse(article)).toMatchObject({ draft: false, lang: "es", related: [] });
});

test("an anonymized case needs its authorization (VAL-23)", () => {
  const anonymized = { ...project, classification: "anonymized" };
  expect(failingPaths(Project.safeParse(anonymized))).toEqual(["authorization"]);
  const authorization = { grantedBy: "Gerencia", grantedAt: "2026-01-01", reference: "ref-1" };
  expect(Project.safeParse({ ...anonymized, authorization }).success).toBe(true);
});

test.each([
  ["classification", "private"],
  ["classification", "pending"],
  ["slug", "Con Espacios"],
  ["summary", "corto"],
  ["publishedAt", "29/12/2026"],
  ["stack", []],
])("project rejects %s = %j", (field, value) => {
  expect(failingPaths(Project.safeParse({ ...project, [field]: value }))).toEqual([field]);
});

test.each([
  ["pillar", "otro"],
  ["tags", ["a", "b", "c", "d", "e"]],
  ["linkedinUrl", "http://example.com"],
])("article rejects %s = %j", (field, value) => {
  expect(failingPaths(Article.safeParse({ ...article, [field]: value }))).toEqual([field]);
});

test("taxonomy entries", () => {
  expect(
    Tech.safeParse({ slug: "python", label: "Python", url: "https://www.python.org" }).success,
  ).toBe(true);
  expect(Tag.safeParse({ slug: "SDD", label: "SDD" }).success).toBe(false);
});
