// The only door to Content Collections for the site (NFR-MAINT-03)
import { allArticles, allProjects, tagTaxonomy, techTaxonomy } from "content-collections";

export { MdxContent } from "./MdxContent";

export type ProjectPiece = (typeof allProjects)[number];
export type ArticlePiece = (typeof allArticles)[number];
export interface PieceLink {
  href: string;
  title: string;
  summary: string;
}

const newestFirst = (a: { publishedAt: string }, b: { publishedAt: string }) =>
  b.publishedAt.localeCompare(a.publishedAt);

export const getProjects = (): ProjectPiece[] => allProjects.toSorted(newestFirst);
export const getArticles = (): ArticlePiece[] => allArticles.toSorted(newestFirst);
export const getProject = (slug: string) => allProjects.find((project) => project.slug === slug);
export const getArticle = (slug: string) => allArticles.find((article) => article.slug === slug);

export const projectLink = (project: ProjectPiece): PieceLink => ({
  href: `/proyectos/${project.slug}`,
  title: project.title,
  summary: project.summary,
});
export const articleLink = (article: ArticlePiece): PieceLink => ({
  href: `/articulos/${article.slug}`,
  title: article.title,
  summary: article.description,
});

/** Pieces an article declares, then others that share a tag. */
export function getRelated(article: ArticlePiece): PieceLink[] {
  const declared = article.related.flatMap(({ kind, slug }) => {
    const project = kind === "project" ? getProject(slug) : undefined;
    const other = kind === "article" ? getArticle(slug) : undefined;
    return [...(project ? [projectLink(project)] : []), ...(other ? [articleLink(other)] : [])];
  });
  const sameTag = getArticles()
    .filter((other) => other.slug !== article.slug)
    .filter((other) => other.tags.some((tag) => article.tags.includes(tag)))
    .map(articleLink)
    .filter((link) => !declared.some((piece) => piece.href === link.href));
  return [...declared, ...sameTag].slice(0, 3);
}

const labels = (items: { slug: string; label: string }[], slugs: string[]): string[] =>
  slugs.map((slug) => items.find((item) => item.slug === slug)?.label ?? slug);
export const techLabels = (slugs: string[]) => labels(techTaxonomy.items, slugs);
export const tagLabels = (slugs: string[]) => labels(tagTaxonomy.items, slugs);
