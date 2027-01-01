import { MDXContent } from "@content-collections/mdx/react";
import type { ComponentProps } from "react";

/** Evaluated only while building: every route that uses it is static. */
export function MdxContent(props: ComponentProps<typeof MDXContent>) {
  return <MDXContent {...props} />;
}
