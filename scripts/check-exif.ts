// Images must not carry EXIF, IPTC, XMP or text comments (CONF-05, VAL-21)
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { extname } from "node:path";
import { pathToFileURL } from "node:url";

// A file that cannot be read to its end is a failure, never a clean result
const UNREADABLE = "archivo ilegible o con otra extensión";

function jpeg(data: Buffer): string[] {
  const found: string[] = [];
  let at = 2;
  if (data.readUInt16BE(0) !== 0xffd8) return [UNREADABLE];
  while (at + 4 <= data.length && data[at] === 0xff) {
    const marker = data[at + 1];
    if (marker === 0xff) {
      at++; // fill byte
      continue;
    }
    if (marker === 0xda) return found; // image data starts
    if (marker === 0xe1) found.push("EXIF o XMP");
    if (marker === 0xed) found.push("IPTC");
    if (marker === 0xfe) found.push("comentario");
    at += 2 + data.readUInt16BE(at + 2);
  }
  return [...found, UNREADABLE];
}

function png(data: Buffer): string[] {
  const found: string[] = [];
  if (data.toString("latin1", 1, 4) !== "PNG") return [UNREADABLE];
  for (let at = 8; at + 8 <= data.length; at += 12 + data.readUInt32BE(at)) {
    const type = data.toString("latin1", at + 4, at + 8);
    if (["eXIf", "iTXt", "tEXt", "zTXt"].includes(type)) found.push(type);
    if (type === "IEND") return found;
  }
  return [...found, UNREADABLE];
}

function webp(data: Buffer): string[] {
  const found: string[] = [];
  const isWebp = data.toString("latin1", 0, 4) + data.toString("latin1", 8, 12) === "RIFFWEBP";
  if (!isWebp || data.readUInt32LE(4) + 8 > data.length) return [UNREADABLE];
  for (let at = 12; at + 8 <= data.length; ) {
    const type = data.toString("latin1", at, at + 4);
    if (type === "EXIF" || type === "XMP ") found.push(type.trim());
    const size = data.readUInt32LE(at + 4);
    at += 8 + size + (size % 2);
  }
  return found;
}

const contains =
  (format: string, ...signatures: string[]) =>
  (data: Buffer) =>
    data.includes(format, 0, "latin1")
      ? signatures.filter((signature) => data.includes(signature, 0, "latin1"))
      : [UNREADABLE];

const READERS: Record<string, (data: Buffer) => string[]> = {
  ".jpg": jpeg,
  ".jpeg": jpeg,
  ".png": png,
  ".webp": webp,
  ".avif": contains("ftypavif", "Exif", "application/rdf+xml"),
  ".svg": contains("<svg", "<metadata", "rdf:RDF", "inkscape:", "sodipodi:"),
  ".ico": contains("\0\0\x01\0", "eXIf", "tEXt", "iTXt", "zTXt"),
};
const UNSUPPORTED = new Set([".gif", ".tif", ".tiff", ".heic", ".heif", ".bmp"]);

export function imageMetadata(file: string, data: Buffer): string[] {
  const extension = extname(file).toLowerCase();
  if (UNSUPPORTED.has(extension)) return [`formato no admitido (${extension})`];
  try {
    return READERS[extension]?.(data) ?? [];
  } catch {
    return [UNREADABLE]; // truncated file
  }
}

function main(): void {
  const files = execFileSync(
    "git",
    ["ls-files", "-z", "--cached", "--others", "--exclude-standard"],
    { encoding: "utf8" },
  )
    .split("\0")
    .filter((file) => existsSync(file) && !file.startsWith("tests/fixtures/"));
  let images = 0;
  for (const file of files) {
    const extension = extname(file).toLowerCase();
    if (!(extension in READERS) && !UNSUPPORTED.has(extension)) continue;
    images++;
    for (const problem of imageMetadata(file, readFileSync(file))) {
      console.error(`metadatos  ${file}: ${problem}`);
      process.exitCode = 1;
    }
  }
  if (!process.exitCode) console.log(`Imágenes OK: ${images} sin metadatos`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main();
