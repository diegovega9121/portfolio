import type { ComponentProps } from "react";
import { CopyButton } from "./CopyButton";

export function CodeBlock(props: ComponentProps<"pre">) {
  return (
    <div>
      <pre {...props} />
      <CopyButton />
    </div>
  );
}
