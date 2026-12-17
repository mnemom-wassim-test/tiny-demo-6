/** Capitalize the first letter of a string. */
export function capitalize(text) {
  if (!text) return "";
  return text[0].toUpperCase() + text.slice(1);
}

/** Collapse runs of whitespace into a single space and trim the ends. */
export function squish(text) {
  return String(text).replace(/\s+/g, " ").trim();
}

/** Turn a string into a URL-friendly slug: lowercase, ASCII words joined by hyphens. */
export function slugify(text) {
  return String(text)
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Capitalize the first letter of every word and lowercase the rest. */
export function titleCase(text) {
  return String(text)
    .toLowerCase()
    .replace(/(^|\s)(\S)/g, (_, space, ch) => space + ch.toUpperCase());
}

/** Count the whitespace-separated words in a string. */
export function wordCount(text) {
  const trimmed = String(text).trim();
  return trimmed ? trimmed.split(/\s+/).length : 0;
}

/** Shorten a string to at most `length` characters, ending with `suffix` when cut. */
export function truncate(text, length, suffix = "…") {
  const str = String(text);
  if (str.length <= length) return str;
  if (length <= suffix.length) return suffix.slice(0, Math.max(0, length));
  return str.slice(0, length - suffix.length) + suffix;
}

/** Convert a string to camelCase, splitting on spaces, hyphens, underscores and case changes. */
export function camelCase(text) {
  const words = String(text)
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2")
    .split(/[^A-Za-z0-9]+/)
    .filter(Boolean);
  return words
    .map((word, i) => {
      const lower = word.toLowerCase();
      return i === 0 ? lower : lower[0].toUpperCase() + lower.slice(1);
    })
    .join("");
}
