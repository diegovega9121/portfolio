const LABELS = {
  public: "Datos públicos",
  anonymized: "Anonimizado con autorización",
} as const;

export function ProvenanceBadge({ classification }: { classification: keyof typeof LABELS }) {
  return (
    <span
      data-testid="provenance"
      className="inline-block rounded-md border border-border-functional px-2 py-0.5 text-sm text-text-secondary"
    >
      {LABELS[classification]}
    </span>
  );
}
