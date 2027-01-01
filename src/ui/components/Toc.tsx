import type { Heading } from "../../lib/markdown";

export function Toc({ items }: { items: Heading[] }) {
  return (
    <nav aria-labelledby="toc-title" className="my-8 border-y border-border-subtle py-4">
      <h2 id="toc-title" className="text-sm font-semibold">
        Contenido
      </h2>
      <ol className="mt-2 space-y-1">
        {items.map(({ id, text, depth }) => (
          <li key={id} className={depth === 3 ? "pl-5" : undefined}>
            <a href={`#${id}`} className="inline-block py-0.5">
              {text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
