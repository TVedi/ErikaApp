/** One part of a letter: a paragraph, a bulleted list or a button. */
export type Block =
  | string
  | { readonly list: readonly string[] }
  | { readonly button: { readonly label: string; readonly href: string } };

/** The words of one message, shared by its text and HTML versions. */
export type Message = { greeting: string; paragraphs: readonly Block[] };

/** Fills the {braces} in a sentence. */
export function fill(text: string, values: Record<string, string>): string {
  return text.replace(/\{(\w+)\}/g, (whole, key: string) => values[key] ?? whole);
}

const TITLES = /^(dr|mr|mrs|ms|miss|prof)\.?$/i;
/** Where the family name comes first, the first word would be the wrong one. */
const FAMILY_NAME_FIRST = /hungary|magyar|budapest/i;

/** "Anna" from "Anna Kovacs". The whole name when it is not clear which part it is. */
export function firstName(fullName: string, location?: string | null): string {
  const name = fullName.trim();
  if (location && FAMILY_NAME_FIRST.test(location)) return name;
  const words = name.split(/\s+/).filter((word) => !TITLES.test(word));
  return words.length > 1 && words[0].length > 1 && !words[0].endsWith(".") ? words[0] : name;
}
