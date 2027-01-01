// Editorial rules a schema cannot express (VAL-04): sections, headings, alt text and references
import type { Article } from "../contracts/article.ts";
import type { Project } from "../contracts/project.ts";
import type { Tag, Tech } from "../contracts/taxonomy.ts";
import { headings, withoutCode } from "../lib/markdown.ts";

interface Body {
  content: string;
  _meta: { path: string };
}
export interface ContentSet {
  projects: (Project & Body)[];
  articles: (Article & Body)[];
  tech: Tech[];
  tags: Tag[];
}

const SECTIONS = ["Pregunta", "Fuentes", "Método y validación", "Hallazgo", "Implicancia"];
const ARCHITECTURE = "Arquitectura";

function sectionBody(content: string, title: string, depth: number): string {
  const lines = content.split(/\r?\n/);
  const start = lines.indexOf(`${"#".repeat(depth)} ${title}`);
  if (start < 0) return "";
  const end = lines.findIndex((line, i) => i > start && new RegExp(`^#{1,${depth}} `).test(line));
  return lines
    .slice(start + 1, end < 0 ? undefined : end)
    .join("\n")
    .trim();
}

export function checkSections(type: Project["type"], content: string): string[] {
  const found = headings(content)
    .filter((heading) => heading.depth === 2)
    .map((heading) => heading.text);
  const errors: string[] = [];
  if (found.includes(ARCHITECTURE) && type !== "sistemas")
    errors.push(`la sección ${ARCHITECTURE} solo existe en casos de tipo "sistemas"`);

  const expected = [...SECTIONS];
  if (found.includes(ARCHITECTURE)) expected.splice(3, 0, ARCHITECTURE);
  const missing = expected.filter((title) => !found.includes(title));
  if (missing.length > 0) errors.push(`faltan secciones: ${missing.join(", ")}`);
  else if (found.join("|") !== expected.join("|"))
    errors.push(`secciones fuera de orden o de más: se espera ${expected.join(" → ")}`);

  for (const title of expected)
    if (!missing.includes(title) && sectionBody(content, title, 2) === "")
      errors.push(`la sección ${title} está vacía`);
  const validation = sectionBody(content, "Validación", 3);
  if (!missing.includes("Método y validación") && validation === "")
    errors.push('falta una validación concreta: "### Validación" dentro de Método y validación');
  return errors;
}

export function checkBody(content: string): string[] {
  const errors: string[] = [];
  const all = headings(content);
  let previous = 1;
  for (const { depth, text } of all) {
    if (depth === 1) errors.push(`encabezado H1 en el cuerpo: "${text}" (el título ya es el H1)`);
    else if (depth > previous + 1) errors.push(`salto de nivel en el encabezado "${text}"`);
    previous = depth;
  }
  const ids = all.map((heading) => heading.id);
  for (const id of new Set(ids.filter((id, i) => ids.indexOf(id) !== i)))
    errors.push(`encabezados repetidos: #${id}`);

  const prose = withoutCode(content);
  if (/!\[\s*\]\(/.test(prose)) errors.push("imagen sin texto alternativo");
  for (const [tag] of prose.matchAll(/<(?:img|Image)\b[^>]*>/g))
    if (!/\balt=("[^"]+"|\{)/.test(tag)) errors.push("imagen sin texto alternativo");
  return errors;
}

const ROUTES = { proyectos: "project", articulos: "article" } as const;

export function checkContent(
  set: ContentSet,
  coverExists: (path: string) => boolean = () => true,
): string[] {
  const errors: string[] = [];
  const drafts = new Map<string, boolean>([
    ...set.projects.map((p) => [`project:${p.slug}`, p.draft] as const),
    ...set.articles.map((a) => [`article:${a.slug}`, a.draft] as const),
  ]);
  const known = (items: { slug: string }[]) => new Set(items.map((item) => item.slug));
  const tech = known(set.tech);
  const tags = known(set.tags);

  const check = (folder: string, piece: (Project | Article) & Body, refs: string[]): string[] => {
    const at = `${folder}/${piece._meta.path}.mdx`;
    const fail = (message: string) => errors.push(`${at}: ${message}`);
    if (piece.slug !== piece._meta.path) fail(`el slug "${piece.slug}" no coincide con el archivo`);
    for (const message of checkBody(piece.content)) fail(message);
    const links = [
      ...withoutCode(piece.content).matchAll(
        /(?:\]\(|href=")\/(proyectos|articulos)\/([a-z0-9-]+)/g,
      ),
    ].map(([, route, slug]) => `${ROUTES[route as keyof typeof ROUTES]}:${slug}`);
    const targets = [...refs, ...links];
    for (const target of targets) {
      const draft = drafts.get(target);
      if (draft === undefined) fail(`referencia a una pieza inexistente: ${target}`);
      else if (draft && !piece.draft) fail(`una pieza publicada enlaza a un borrador: ${target}`);
    }
    return targets;
  };

  for (const project of set.projects) {
    const at = `projects/${project._meta.path}.mdx`;
    check("projects", project, project.links.article ? [`article:${project.links.article}`] : []);
    for (const message of checkSections(project.type, project.content))
      errors.push(`${at}: ${message}`);
    for (const slug of project.stack)
      if (!tech.has(slug)) errors.push(`${at}: tecnología fuera de la taxonomía: ${slug}`);
    for (const { label, sourceRef } of project.readings)
      if (sourceRef !== undefined && !project.sources[sourceRef])
        errors.push(`${at}: la lectura "${label}" apunta a una fuente inexistente`);
    if (!coverExists(project.cover)) errors.push(`${at}: no existe la portada ${project.cover}`);
  }
  for (const article of set.articles) {
    const at = `articles/${article._meta.path}.mdx`;
    const self = `article:${article.slug}`;
    const targets = check(
      "articles",
      article,
      article.related.map(({ kind, slug }) => `${kind}:${slug}`),
    );
    if (!targets.some((target) => target !== self))
      errors.push(`${at}: no enlaza a ninguna otra pieza (SEO-11)`);
    for (const slug of article.tags)
      if (!tags.has(slug)) errors.push(`${at}: etiqueta fuera de la taxonomía: ${slug}`);
    if (article.cover && !coverExists(article.cover))
      errors.push(`${at}: no existe la portada ${article.cover}`);
  }
  return errors;
}
