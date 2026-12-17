# tiny-demo

A tiny string-helpers library. It exists to demo Mnemom contracted agents.

## Helpers

- `capitalize(text)`: capitalizes the first letter.
- `squish(text)`: collapses runs of whitespace into one space and trims the ends.
- `slugify(text)`: makes a URL-friendly slug (`"Crème Brûlée!"` → `"creme-brulee"`).
- `titleCase(text)`: capitalizes every word and lowercases the rest (`"hELLO wORLD"` → `"Hello World"`).
- `wordCount(text)`: counts the words that whitespace separates (`"one two  three"` → `3`).
- `truncate(text, length, suffix = "…")`: shortens text to at most `length` characters and ends it with `suffix` when cut.
- `camelCase(text)`: converts text to camelCase (`"foo-bar_baz"` → `"fooBarBaz"`).

```bash
npm test
```
