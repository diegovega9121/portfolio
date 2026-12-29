// First-load JS per static route, read from the build HTML (NFR-PERF-02, VAL-14).
import { readdirSync, readFileSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { pathToFileURL } from "node:url";
import { gzipSync } from "node:zlib";

export interface Budgets {
  baseline: { kb: number };
  routes: Record<string, string>;
  tolerancePct: number;
}

export function scriptSources(html: string): string[] {
  const sources = new Set<string>();
  for (const [tag] of html.matchAll(/<script\b[^>]*>/gi)) {
    if (/\snomodule\b/i.test(tag)) continue;
    const src = tag.match(/\ssrc="([^"]+)"/i)?.[1];
    if (src) sources.add(src.replace(/[?#].*$/, ""));
  }
  return [...sources];
}

export function routeOf(file: string): string {
  const route = file
    .split(sep)
    .join("/")
    .replace(/\.html$/, "");
  return route === "index" ? "/" : `/${route}`;
}

export function limitFor(route: string, budgets: Budgets): number {
  const key = Object.keys(budgets.routes)
    .filter((k) => (k.endsWith("/*") ? `${route}/`.startsWith(k.slice(0, -1)) : k === route))
    .sort((a, b) => b.length - a.length)[0];
  if (!key) throw new Error(`Sin presupuesto para la ruta ${route} en budgets.json`);
  const extra = budgets.routes[key]?.match(/^B\+(\d+)$/)?.[1];
  if (!extra) throw new Error(`Presupuesto inválido para ${key}: use "B+<KB>"`);
  return budgets.baseline.kb + Number(extra);
}

export function exceeds(kb: number, limit: number, tolerancePct: number): boolean {
  return kb > limit * (1 + tolerancePct / 100);
}

function main(): void {
  const dist = ".next";
  const appDir = join(dist, "server", "app");
  const budgets: Budgets = JSON.parse(readFileSync("budgets.json", "utf8"));
  const pages = readdirSync(appDir, { recursive: true, encoding: "utf8" }).filter((f) =>
    f.endsWith(".html"),
  );
  if (pages.length === 0) throw new Error(`No hay HTML en ${appDir}: ejecute "pnpm build"`);

  const sizes = new Map<string, number>();
  const gzipSize = (src: string): number => {
    const cached = sizes.get(src);
    if (cached !== undefined) return cached;
    if (!src.startsWith("/_next/")) throw new Error(`Script fuera del build: ${src}`);
    const path = join(dist, decodeURI(src.slice("/_next/".length)));
    if (relative(dist, path).startsWith("..")) throw new Error(`Ruta inválida: ${src}`);
    const size = gzipSync(readFileSync(path), { level: 9 }).length;
    sizes.set(src, size);
    return size;
  };

  let failed = false;
  for (const page of pages) {
    const route = routeOf(page);
    const sources = scriptSources(readFileSync(join(appDir, page), "utf8"));
    if (sources.length === 0)
      throw new Error(`${route} no declara scripts: revise el formato del build`);
    const kb = sources.reduce((sum, src) => sum + gzipSize(src), 0) / 1024;
    const limit = limitFor(route, budgets);
    const over = exceeds(kb, limit, budgets.tolerancePct);
    failed ||= over;
    const diff = (kb - limit).toFixed(1);
    console.log(
      `${over ? "EXCEDE" : "ok    "} ${route}  ${kb.toFixed(1)} KB  límite ${limit} KB  diferencia ${diff} KB`,
    );
  }
  if (failed) process.exitCode = 1;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main();
