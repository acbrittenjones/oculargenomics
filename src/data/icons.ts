// Names of the line-art icons in src/components/ResearchIcon.astro. Use one
// as `icon:` in a src/content/conditions/*.md file.
export const ICON_KINDS = [
  "discovery",
  "characterisation",
  "translation",
  "registry",
  "cases",
  "retina",
  "syndromic",
  "polygenic",
  "perspectives",
] as const;
export type IconKind = (typeof ICON_KINDS)[number];
