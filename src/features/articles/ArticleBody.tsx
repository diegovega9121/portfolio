import { type ArticlePiece, getRelated, MdxContent, tagLabels } from "../../content";
import { formatDate } from "../../lib/format";
import { mdxComponents } from "../../mdx/components";
import { PieceList } from "../../ui/components/PieceList";
import { SourceList } from "../../ui/components/SourceList";
import { Toc } from "../../ui/components/Toc";

export function ArticleBody({ article }: { article: ArticlePiece }) {
  return (
    <article lang={article.lang}>
      <header>
        <h1 className="text-4xl font-medium">{article.title}</h1>
        <p className="mt-4 text-xl text-text-secondary">{article.description}</p>
        <p className="mt-4 text-sm text-text-muted">
          <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
          {" · "}
          <span data-testid="reading-time">{article.readingMinutes} min de lectura</span>
          {" · "}
          {tagLabels(article.tags).join(", ")}
        </p>
      </header>
      <Toc items={article.toc} />
      <div className="prose">
        <MdxContent code={article.mdx} components={mdxComponents} />
      </div>
      <SourceList sources={article.sources} />
      <PieceList id="related" title="Relacionados" items={getRelated(article)} />
    </article>
  );
}
