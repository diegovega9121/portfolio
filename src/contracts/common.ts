import { z } from "zod";

export const Slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
export const IsoDate = z.iso.date();
export const Url = z.url({ protocol: /^https$/ });

export const Source = z.object({
  name: z.string(),
  url: Url,
  accessedAt: IsoDate,
  license: z.string(),
});
export type Source = z.infer<typeof Source>;

// No "private" nor "pending" value: that content never enters the repository (CONF-02)
export const Classification = z.enum(["public", "anonymized"]);
