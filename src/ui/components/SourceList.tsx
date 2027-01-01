import { formatDate } from "../../lib/format";

interface SourceItem {
  name: string;
  url: string;
  accessedAt: string;
  license: string;
}

export function SourceList({ sources }: { sources: SourceItem[] }) {
  if (sources.length === 0) return null;
  return (
    <section aria-labelledby="sources-title" className="mt-12 border-t border-border-subtle pt-6">
      <h2 id="sources-title" className="text-lg font-semibold">
        Referencias
      </h2>
      <ol className="mt-3 list-decimal space-y-2 pl-6 text-sm text-text-secondary">
        {sources.map((source) => (
          <li key={source.url}>
            <a href={source.url}>{source.name}</a>. Consulta: {formatDate(source.accessedAt)}.
            Licencia: {source.license}.
          </li>
        ))}
      </ol>
    </section>
  );
}
