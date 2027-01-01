import Image from "next/image";
import { articleLink, getArticle, MdxContent, type ProjectPiece, techLabels } from "../../content";
import { formatDate } from "../../lib/format";
import { mdxComponents } from "../../mdx/components";
import { PieceList } from "../../ui/components/PieceList";
import { ProvenanceBadge } from "../../ui/components/ProvenanceBadge";
import { Reading } from "../../ui/components/Reading";
import { SourceList } from "../../ui/components/SourceList";

const STATUS = { activo: "Activo", terminado: "Terminado", archivado: "Archivado" } as const;

export function CaseSheet({ project }: { project: ProjectPiece }) {
  const { links, period } = project;
  const article = links.article ? getArticle(links.article) : undefined;
  const facts = [
    ["Rol", project.role],
    ["Estado", STATUS[project.status]],
    [
      "Periodo",
      `Desde ${formatDate(period.start)}${period.end ? ` hasta ${formatDate(period.end)}` : ""}`,
    ],
    ["Tecnologías", techLabels(project.stack).join(", ")],
  ] as const;
  return (
    <article>
      <header>
        <ProvenanceBadge classification={project.classification} />
        <h1 className="mt-4 text-4xl font-medium">{project.title}</h1>
        <p className="mt-4 text-xl text-text-secondary">{project.summary}</p>
      </header>
      {project.readings.length > 0 ? (
        <dl className="mt-8 grid gap-6 sm:grid-cols-2" data-testid="readings">
          {project.readings.map(({ sourceRef, ...reading }) => (
            <Reading
              key={reading.label}
              {...reading}
              source={sourceRef === undefined ? undefined : project.sources[sourceRef]}
            />
          ))}
        </dl>
      ) : null}
      <dl className="mt-8 space-y-2 text-sm">
        {facts.map(([label, value]) => (
          <div key={label}>
            <dt className="inline font-semibold">{label}: </dt>
            <dd className="inline text-text-secondary">{value}</dd>
          </div>
        ))}
      </dl>
      {links.repo || links.demo ? (
        <p className="mt-4 flex gap-6">
          {links.repo ? <a href={links.repo}>Ver el código</a> : null}
          {links.demo ? <a href={links.demo}>Ver la demostración</a> : null}
        </p>
      ) : null}
      <Image
        src={project.cover}
        alt={project.coverAlt}
        width={1200}
        height={675}
        unoptimized
        priority
        className="mt-8 h-auto w-full rounded-xl border border-border-subtle"
      />
      <div className="prose case">
        <MdxContent code={project.mdx} components={mdxComponents} />
      </div>
      <SourceList sources={project.sources} />
      <PieceList
        id="related"
        title="Seguir leyendo"
        items={article ? [articleLink(article)] : []}
      />
    </article>
  );
}
