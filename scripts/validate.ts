// Content gate (VAL-04). Runs before `next build`: Content Collections only logs invalid
// pieces and drops them, so on its own it would publish a site with content missing.
import { existsSync } from "node:fs";
import { join } from "node:path";
import { loadContent } from "../src/content/load.ts";
import { checkContent } from "../src/content/rules.ts";

process.env.INCLUDE_DRAFTS = "1";
const { content, errors } = await loadContent(process.env.CONTENT_OUTPUT);
errors.push(...checkContent(content, (cover) => existsSync(join("public", cover))));

if (errors.length > 0) {
  for (const error of errors) console.error(`error  ${error}`);
  process.exitCode = 1;
} else {
  console.log(
    `Contenido OK: ${content.projects.length} casos, ${content.articles.length} artículos`,
  );
}
