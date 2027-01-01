import Link from "next/link";

interface PieceListProps {
  id: string;
  title: string;
  items: { href: string; title: string; summary: string }[];
}

export function PieceList({ id, title, items }: PieceListProps) {
  if (items.length === 0) return null;
  return (
    <section aria-labelledby={id} className="mt-12 border-t border-border-subtle pt-6">
      <h2 id={id} className="text-lg font-semibold">
        {title}
      </h2>
      <ul className="mt-3 space-y-4">
        {items.map((item) => (
          <li key={item.href}>
            <Link href={item.href}>{item.title}</Link>
            <p className="text-text-secondary">{item.summary}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
