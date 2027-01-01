interface ReadingProps {
  label: string;
  value: string;
  unit?: string | undefined;
  source?: { name: string; url: string } | undefined;
}

export function Reading({ label, value, unit, source }: ReadingProps) {
  return (
    <div className="border-t border-border-subtle pt-3">
      <dt className="text-sm text-text-secondary">{label}</dt>
      <dd className="mt-1">
        <span className="font-mono text-2xl font-medium tabular-nums">{value}</span>
        {unit ? <span className="text-sm text-text-secondary"> {unit}</span> : null}
        {source ? (
          <span className="mt-1 block text-sm text-text-muted">
            Fuente: <a href={source.url}>{source.name}</a>
          </span>
        ) : null}
      </dd>
    </div>
  );
}
