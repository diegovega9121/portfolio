import { z } from "zod";
import { Slug, Url } from "./common.ts";

export const CONTRACT_VERSION = 1;

export const Tech = z.object({ slug: Slug, label: z.string(), url: Url });
export type Tech = z.infer<typeof Tech>;

export const Tag = z.object({ slug: Slug, label: z.string() });
export type Tag = z.infer<typeof Tag>;
