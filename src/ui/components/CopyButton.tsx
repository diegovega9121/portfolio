"use client";

import { useState } from "react";

export function CopyButton() {
  const [status, setStatus] = useState("");
  return (
    <button
      type="button"
      className="mt-2 rounded-md border border-border-functional bg-surface px-2 py-1 font-sans text-sm text-text-primary hover:bg-surface-hover noscript-hidden"
      onClick={async (event) => {
        const code = event.currentTarget.parentElement?.querySelector("pre")?.textContent ?? "";
        const copied = await navigator.clipboard.writeText(code).then(
          () => true,
          () => false,
        );
        setStatus(copied ? "Copiado" : "No se pudo copiar");
      }}
    >
      <span aria-live="polite">{status || "Copiar"}</span>
    </button>
  );
}
