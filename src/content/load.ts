// Runs Content Collections outside Next, for scripts and tests
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { createBuilder } from "@content-collections/core";
import type { ContentSet } from "./rules.ts";

export async function loadContent(
  outputRoot = ".content-collections",
): Promise<{ content: ContentSet; errors: string[] }> {
  const errors: string[] = [];
  const outputDir = resolve(outputRoot, "generated");
  const builder = await createBuilder(resolve("content-collections.ts"), {
    configName: "content-collections.config.mjs",
    cacheDir: resolve(outputRoot, "cache"),
    outputDir,
  });
  builder.on("_error", (event) => {
    const file = "file" in event ? (event.file as { path: string }).path : "";
    const path = "filePath" in event ? String(event.filePath) : file;
    errors.push(`${path || "content"}: ${event.error.message}`);
  });
  await builder.build();
  // The query string avoids a stale module when the same folder is built twice
  const generated = await import(
    `${pathToFileURL(join(outputDir, "index.js")).href}?t=${Date.now()}`
  );
  return {
    content: {
      projects: generated.allProjects,
      articles: generated.allArticles,
      tech: generated.techTaxonomy?.items ?? [],
      tags: generated.tagTaxonomy?.items ?? [],
    },
    errors,
  };
}
