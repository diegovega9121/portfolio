export interface Heading {
  depth: number;
  text: string;
  id: string;
}

export function slugify(text: string): string {
  return text
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** Blanks code so its content is never read as headings, links or images. */
export function withoutCode(markdown: string): string {
  return markdown
    .replace(/^(`{3,}|~{3,}).*\r?\n[\s\S]*?^\1[ \t]*$/gm, "")
    .replace(/`[^`\n]+`/g, "");
}

function withoutFences(markdown: string): string {
  return markdown.replace(/^(`{3,}|~{3,}).*\r?\n[\s\S]*?^\1[ \t]*$/gm, "");
}

// ponytail: ATX headings with plain text or inline code only; a link inside a heading would break its id
export function headings(markdown: string): Heading[] {
  return [...withoutFences(markdown).matchAll(/^(#{1,6})[ \t]+(.+?)[ \t]*$/gm)].map((match) => {
    const text = (match[2] ?? "").replace(/[`*]/g, "");
    return { depth: (match[1] ?? "").length, text, id: slugify(text) };
  });
}
