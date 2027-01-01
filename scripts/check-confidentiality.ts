// Blocklist scan (CONF-06, VAL-20). Output never shows the term: CI logs of this repo are public.
//   (no flags)        every tracked or new file, plus all commit messages of HEAD
//   --staged          staged content only (pre-commit)
//   --message <file>  a commit message (commit-msg)
//   --history         also every line ever added in any branch (weekly)
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

// Keeps line breaks, so positions still map to line numbers
const normalize = (text: string) => text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

export function compileBlocklist(list: string): RegExp[] {
  return list
    .split(/\r?\n/)
    .map((line) => normalize(line.trim()))
    .filter((line) => line !== "" && !line.startsWith("#"))
    .map((term) => {
      const words = term
        .split(/[\s_.-]+/)
        .filter(Boolean)
        .map((word) => word.replace(/[\\^$*+?()[\]{}|/]/g, "\\$&"));
      const body = words.join("[\\s_.-]*");
      // Short terms match whole words only; long ones also inside identifiers
      return term.length < 5
        ? new RegExp(`(?<![\\p{L}\\p{N}])${body}(?![\\p{L}\\p{N}])`, "gu")
        : new RegExp(body, "gu");
    });
}

export function findBlocked(text: string, terms: RegExp[]): { term: number; line: number }[] {
  const normalized = normalize(text);
  return terms.flatMap((pattern, i) =>
    [...normalized.matchAll(pattern)].map((match) => ({
      term: i + 1,
      line: normalized.slice(0, match.index).split("\n").length,
    })),
  );
}

const git = (...args: string[]) =>
  execFileSync("git", args, { encoding: "utf8", maxBuffer: 1024 ** 3 });
const gitList = (...args: string[]) =>
  git(...args, "-z")
    .split("\0")
    .filter(Boolean);

function readBlocklist(): string {
  const path = join(homedir(), ".config", "portfolio", "blocklist.txt");
  const list =
    process.env.CONFIDENTIALITY_BLOCKLIST ?? (existsSync(path) ? readFileSync(path, "utf8") : "");
  return list;
}

function main(): void {
  const terms = compileBlocklist(readBlocklist());
  if (terms.length === 0) {
    console.error(
      "Sin lista de bloqueo: cree ~/.config/portfolio/blocklist.txt o defina el secreto CONFIDENTIALITY_BLOCKLIST en CI.",
    );
    process.exitCode = 1;
    return;
  }

  const sources: [name: string, text: string][] = [];
  const [mode, messageFile] = process.argv.slice(2);
  if (mode === "--message" && messageFile) {
    sources.push(["mensaje de commit", readFileSync(messageFile, "utf8")]);
  } else if (mode === "--staged") {
    for (const file of gitList("diff", "--cached", "--name-only", "--diff-filter=ACMR"))
      sources.push([file, git("show", `:${file}`)]);
  } else {
    const files = gitList("ls-files", "--cached", "--others", "--exclude-standard");
    for (const file of files)
      if (existsSync(file)) sources.push([file, readFileSync(file, "utf8")]);
    sources.push(["mensajes de commit", git("log", "--format=%B")]);
    if (mode === "--history")
      sources.push(["historial", git("log", "--all", "--format=%B", "-p", "--text")]);
  }

  let found = 0;
  for (const [name, text] of sources) {
    for (const { term } of findBlocked(name, terms)) {
      found++;
      console.error(`bloqueado  nombre de archivo  término n.º ${term}`);
    }
    for (const { term, line } of findBlocked(text, terms)) {
      found++;
      console.error(`bloqueado  ${name}:${line}  término n.º ${term}`);
    }
  }
  if (found > 0) process.exitCode = 1;
  else console.log(`Confidencialidad OK: ${sources.length} textos, ${terms.length} términos`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main();
