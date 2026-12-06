// On GitHub Pages this site lives in a sub-folder (/oculargenomics/), set as
// `base` in astro.config.mjs. Internal links must include that folder, so wrap
// every internal href/src in withBase("/some/page"). External links, mailto:
// and #anchors are returned unchanged.
const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

export function withBase(path: string): string {
  if (/^([a-z]+:|#|\/\/)/i.test(path)) return path;
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${BASE}${p}`;
}

/** The current page path with the base folder removed (for "active" menu links). */
export function stripBase(pathname: string): string {
  const p = BASE && pathname.startsWith(BASE) ? pathname.slice(BASE.length) : pathname;
  return (p.replace(/\/$/, "") || "/");
}
