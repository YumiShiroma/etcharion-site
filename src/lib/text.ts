// Inline code spans in the dictionary strings. The dictionaries are trusted
// source, so this escapes HTML first and then turns `code` into <code>.
export function inline(text: string): string {
  const escaped = text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
  return escaped.replace(/`([^`]+)`/g, "<code>$1</code>");
}
