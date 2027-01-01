import { defineCollection, defineConfig, defineSingleton } from "@content-collections/core";
import { compileMDX } from "@content-collections/mdx";
import rehypePrettyCode from "rehype-pretty-code";
import { z } from "zod";
import { Article } from "./src/contracts/article.ts";
import { Project } from "./src/contracts/project.ts";
import { Tag, Tech } from "./src/contracts/taxonomy.ts";
import { readingMinutes } from "./src/lib/format.ts";
import { headings, slugify, withoutCode } from "./src/lib/markdown.ts";

// Fixtures are validated with the same configuration (tests/fixtures/content)
const root = process.env.CONTENT_DIR ?? "content";

// Production is the default: anything not listed here leaves drafts out (VAL-22)
const includeDrafts =
  process.env.VERCEL_ENV !== "production" &&
  (process.env.NODE_ENV === "development" ||
    process.env.VERCEL_ENV === "preview" ||
    process.env.INTERNAL_ROUTES === "1" ||
    process.env.INCLUDE_DRAFTS === "1");

interface HastNode {
  type: string;
  tagName?: string;
  value?: string;
  properties?: Record<string, unknown>;
  children?: HastNode[];
}

const textOf = (node: HastNode): string => node.value ?? (node.children ?? []).map(textOf).join("");

function rehypeHeadingIds() {
  return (tree: HastNode) => {
    for (const node of tree.children ?? []) {
      if (/^h[2-6]$/.test(node.tagName ?? "")) {
        node.properties = { ...node.properties, id: slugify(textOf(node)) };
      }
    }
  };
}

const mdxOptions = {
  rehypePlugins: [
    rehypeHeadingIds,
    [
      rehypePrettyCode,
      {
        theme: { light: "github-light-default", dark: "github-dark-default" },
        keepBackground: false,
      },
    ],
  ],
} satisfies Parameters<typeof compileMDX>[2];

const derived = (content: string) => ({
  toc: headings(content).filter((heading) => heading.depth === 2 || heading.depth === 3),
  readingMinutes: readingMinutes(withoutCode(content)),
});

const projects = defineCollection({
  name: "projects",
  directory: `${root}/projects`,
  include: "*.mdx",
  schema: Project.safeExtend({ content: z.string() }),
  transform: async (document, context) =>
    document.draft && !includeDrafts
      ? context.skip("borrador")
      : {
          ...document,
          ...derived(document.content),
          mdx: await compileMDX(context, document, mdxOptions),
        },
});

const articles = defineCollection({
  name: "articles",
  directory: `${root}/articles`,
  include: "*.mdx",
  schema: Article.extend({ content: z.string() }),
  transform: async (document, context) =>
    document.draft && !includeDrafts
      ? context.skip("borrador")
      : {
          ...document,
          ...derived(document.content),
          mdx: await compileMDX(context, document, mdxOptions),
        },
});

const tech = defineSingleton({
  name: "techTaxonomy",
  filePath: `${root}/taxonomies/tech.yaml`,
  parser: "yaml",
  schema: z.object({ items: z.array(Tech) }),
});

const tags = defineSingleton({
  name: "tagTaxonomy",
  filePath: `${root}/taxonomies/tags.yaml`,
  parser: "yaml",
  schema: z.object({ items: z.array(Tag) }),
});

export default defineConfig({ content: [projects, articles, tech, tags] });
