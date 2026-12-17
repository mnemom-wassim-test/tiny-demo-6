/** Capitalize the first letter of a string. */
export function capitalize(text) {
  if (!text) return "";
  return text[0].toUpperCase() + text.slice(1);
}

/** Collapse runs of whitespace into a single space and trim the ends. */
export function squish(text) {
  return String(text).replace(/\s+/g, " ").trim();
}

/** Turn text into a URL-friendly slug: lowercase, ASCII, words joined by hyphens. */
export function slugify(text) {
  return String(text ?? "")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Capitalize the first letter of every word and lowercase the rest. */
export function titleCase(text) {
  return String(text ?? "")
    .toLowerCase()
    .replace(/(^|\s)(\S)/g, (_, space, ch) => space + ch.toUpperCase());
}

/** Count the whitespace-separated words in a string. */
export function wordCount(text) {
  const trimmed = String(text ?? "").trim();
  return trimmed ? trimmed.split(/\s+/).length : 0;
}
