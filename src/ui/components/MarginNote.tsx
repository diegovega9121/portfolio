import type { ReactNode } from "react";

export function MarginNote({ children }: { children: ReactNode }) {
  return (
    <aside
      aria-label="Nota"
      className="border-l-2 border-border-functional pl-4 text-base text-text-secondary xl:float-right xl:clear-right xl:-mr-72 xl:w-60"
    >
      {children}
    </aside>
  );
}
