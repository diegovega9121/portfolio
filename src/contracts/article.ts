import { z } from "zod";
import { IsoDate, Slug, Source, Url } from "./common.ts";

export const CONTRACT_VERSION = 1;

export const Article = z.object({
  title: z.string().max(90),
  slug: Slug,
  description: z.string().min(70).max(160),
  tags: z.array(Slug).min(1).max(4),
  pillar: z.enum(["ciencia-datos", "sistemas-ia", "laboratorio"]),
  publishedAt: IsoDate,
  updatedAt: IsoDate.optional(),
  lang: z.enum(["es", "en"]).default("es"),
  translationOf: Slug.optional(),
  linkedinUrl: Url.optional(),
  related: z
    .array(
      z.object({
        kind: z.enum(["project", "article", "dashboard", "interactive"]),
        slug: Slug,
      }),
    )
    .max(3)
    .default([]),
  sources: z.array(Source).default([]),
  cover: z.string().optional(),
  draft: z.boolean().default(false),
});
export type Article = z.infer<typeof Article>;
