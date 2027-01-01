import { expect, test } from "vitest";
import { formatDate, formatNumber, formatPen, readingMinutes } from "../../src/lib/format.ts";

test("numbers use thin spaces and a decimal comma", () => {
  expect(formatNumber(1234567.8)).toBe("1\u202f234\u202f567,8");
  expect(formatNumber(-1234.5)).toBe("-1\u202f234,5");
  expect(formatNumber(0.456, { style: "percent", maximumFractionDigits: 1 })).toMatch(/^45,6\s?%$/);
});

test("soles", () => {
  expect(formatPen(1234.5)).toBe("S/\u00a01\u202f234,50");
});

test("dates keep their day in any time zone", () => {
  expect(formatDate("2026-12-29")).toBe("29 de diciembre de 2026");
});

test("reading time rounds up and is never zero", () => {
  expect(readingMinutes("")).toBe(1);
  expect(readingMinutes("palabra ".repeat(200))).toBe(1);
  expect(readingMinutes("palabra ".repeat(201))).toBe(2);
});
