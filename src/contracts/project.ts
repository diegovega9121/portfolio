import { z } from "zod";
import { Classification, IsoDate, Slug, Source, Url } from "./common.ts";

export const CONTRACT_VERSION = 1;

export const Project = z
  .object({
    title: z.string().max(80),
    slug: Slug,
    summary: z.string().min(70).max(160),
    type: z.enum(["analisis", "sistemas", "producto", "laboratorio"]),
    status: z.enum(["activo", "terminado", "archivado"]),
    period: z.object({ start: IsoDate, end: IsoDate.optional() }),
    role: z.string(),
    stack: z.array(Slug).min(1),
    readings: z
      .array(
        z.object({
          label: z.string(),
          value: z.string(),
          unit: z.string().optional(),
          sourceRef: z.number().int().nonnegative().optional(),
        }),
      )
      .max(4),
    classification: Classification,
    authorization: z
      .object({
        grantedBy: z.string(), // a role, never a person's name
        grantedAt: IsoDate,
        reference: z.string(),
      })
      .optional(),
    sources: z.array(Source).default([]),
    links: z
      .object({
        repo: Url.optional(),
        demo: Url.optional(),
        dashboard: Slug.optional(),
        article: Slug.optional(),
      })
      .default({}),
    cover: z.string(),
    coverAlt: z.string().min(10),
    featured: z.boolean().default(false),
    publishedAt: IsoDate,
    updatedAt: IsoDate.optional(),
    draft: z.boolean().default(false),
  })
  .refine((p) => p.classification === "public" || p.authorization !== undefined, {
    message: "Un caso anonimizado requiere authorization",
    path: ["authorization"],
  });
export type Project = z.infer<typeof Project>;
