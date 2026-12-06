// ✏️  Organisations that link to their website wherever their name appears in
// text on the site (team cards, profiles, Our research page, ...).
// Add a line to link another one. Longer names are matched first.
export const ORG_LINKS: { name: string; href: string }[] = [
  { name: "Centre for Eye Research Australia", href: "https://www.cera.org.au" },
  { name: "CERA", href: "https://www.cera.org.au" },
];

export interface TextPart {
  text: string;
  href?: string;
}

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const sorted = [...ORG_LINKS].sort((a, b) => b.name.length - a.name.length);
const pattern = new RegExp(`\\b(${sorted.map((o) => escape(o.name)).join("|")})\\b`, "g");

/** Split text into plain pieces and linked organisation names. */
export function linkifyParts(text: string): TextPart[] {
  const parts: TextPart[] = [];
  let last = 0;
  for (const m of text.matchAll(pattern)) {
    if (m.index! > last) parts.push({ text: text.slice(last, m.index) });
    parts.push({ text: m[0], href: sorted.find((o) => o.name === m[0])!.href });
    last = m.index! + m[0].length;
  }
  if (last < text.length) parts.push({ text: text.slice(last) });
  return parts;
}
