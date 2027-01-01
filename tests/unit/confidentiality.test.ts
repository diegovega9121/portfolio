import { expect, test } from "vitest";
import { compileBlocklist, findBlocked } from "../../scripts/check-confidentiality.ts";
import { imageMetadata } from "../../scripts/check-exif.ts";

test("blocklist: ignores case, accents and separators, and reports the line", () => {
  const terms = compileBlocklist("# ficticio\r\nMinería Ejemplo\r\n\r\nACME\r\n");
  expect(terms).toHaveLength(2);
  expect(findBlocked("uno\ndos mineria-ejemplo", terms)).toEqual([{ term: 1, line: 2 }]);
  expect(findBlocked("MINERÍA\nEJEMPLO", terms)).toEqual([{ term: 1, line: 1 }]);
  expect(findBlocked("const mineriaEjemploId = 1", terms)).toHaveLength(1);
  expect(findBlocked("acme", terms)).toEqual([{ term: 2, line: 1 }]);
  expect(findBlocked("pacmen", terms)).toEqual([]); // short terms match whole words only
});

test("blocklist: a term is literal text, never a pattern", () => {
  expect(findBlocked("aXbcd", compileBlocklist("a+bcd"))).toEqual([]);
  expect(findBlocked("a+bcd", compileBlocklist("a+bcd"))).toHaveLength(1);
});

const jpeg = (marker: number) =>
  Buffer.from([0xff, 0xd8, 0xff, marker, 0, 4, 0, 0, 0xff, 0xda, 0, 2]);
const png = (type: string) =>
  Buffer.concat([
    Buffer.from("\x89PNG\r\n\x1a\n", "latin1"),
    Buffer.from([0, 0, 0, 1]),
    Buffer.from(type),
    Buffer.alloc(9),
    Buffer.from("IEND"),
    Buffer.alloc(4),
  ]);
const webp = (type: string) =>
  Buffer.concat([
    Buffer.from("RIFF\x0e\0\0\0WEBP"),
    Buffer.from(type),
    Buffer.from([2, 0, 0, 0, 0, 0]),
  ]);

test("images: finds EXIF, IPTC and XMP, and accepts clean files", () => {
  expect(imageMetadata("a.JPG", jpeg(0xe1))).toEqual(["EXIF o XMP"]);
  expect(imageMetadata("a.jpg", jpeg(0xed))).toEqual(["IPTC"]);
  expect(imageMetadata("a.jpg", jpeg(0xe0))).toEqual([]);
  expect(imageMetadata("a.png", png("eXIf"))).toEqual(["eXIf"]);
  expect(imageMetadata("a.png", png("IDAT"))).toEqual([]);
  expect(imageMetadata("a.webp", webp("EXIF"))).toEqual(["EXIF"]);
  expect(imageMetadata("a.webp", webp("VP8 "))).toEqual([]);
  expect(imageMetadata("a.svg", Buffer.from("<svg><metadata/></svg>"))).toEqual(["<metadata"]);
  expect(imageMetadata("a.heic", Buffer.alloc(4))).toHaveLength(1);
  expect(imageMetadata("a.jpg", Buffer.from([0xff, 0xd8, 0xff, 0xff, 0xe1, 0, 2]))).toContain(
    "EXIF o XMP",
  ); // fill byte
});

test("images: a renamed, truncated or empty file never counts as clean", () => {
  expect(imageMetadata("a.png", jpeg(0xe1))).toHaveLength(1);
  expect(imageMetadata("a.webp", png("IDAT"))).toHaveLength(1);
  expect(imageMetadata("a.jpg", jpeg(0xe0).subarray(0, 8))).toHaveLength(1);
  for (const file of ["a.jpg", "a.png", "a.webp", "a.avif", "a.svg", "a.ico"])
    expect(imageMetadata(file, Buffer.alloc(0))).toHaveLength(1);
});
