// Intl's es-PE writes 1,234,567.8; the site uses 1 234 567,8 (NFR-I18N-01)
const SEPARATORS: Partial<Record<Intl.NumberFormatPartTypes, string>> = {
  group: "\u202f",
  decimal: ",",
};

export function formatNumber(value: number, options: Intl.NumberFormatOptions = {}): string {
  return new Intl.NumberFormat("es-PE", options)
    .formatToParts(value)
    .map((part) => SEPARATORS[part.type] ?? part.value)
    .join("");
}

export function formatPen(value: number): string {
  return formatNumber(value, { style: "currency", currency: "PEN" });
}

/** ISO calendar date, read as UTC so the day never shifts with the time zone. */
export function formatDate(isoDate: string): string {
  return new Intl.DateTimeFormat("es-PE", { dateStyle: "long", timeZone: "UTC" }).format(
    new Date(isoDate),
  );
}

const WORDS_PER_MINUTE = 200;

export function readingMinutes(text: string): number {
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
}
