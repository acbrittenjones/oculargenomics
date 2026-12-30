import { getCollection, type CollectionEntry } from "astro:content";

export type Person = CollectionEntry<"people">;
export type Publication = CollectionEntry<"publications">;
export type Study = CollectionEntry<"studies">;

// Topics, study types and their labels (the Publications page tags) live in
// src/data/research.ts.
import { RESEARCH_TOPICS, STUDY_TYPES, TAG_LABELS } from "../data/research";
export { RESEARCH_TOPICS, STUDY_TYPES, TAG_LABELS };
import headlineNumbers from "../data/headline-numbers.json";
import { LEAD_GROUPS, TEAM_GROUPS } from "../data/team";
import { withBase } from "./paths";

// ---- Home + Our research display content (not linked to paper tags) ---------

const byOrderField = <T extends { data: { order: number } }>(a: T, b: T) =>
  a.data.order - b.data.order;
const normDoi = (doi: string) =>
  doi.trim().toLowerCase().replace(/^https?:\/\/(dx\.)?doi\.org\//, "");

/**
 * Research domains (src/content/domains/), in order, with each theme's key
 * papers looked up by DOI. Stops the build with a clear message if a DOI isn't in
 * src/content/publications/ or is used as a key paper more than once.
 */
export async function getDomains() {
  const [domains, pubs] = await Promise.all([getCollection("domains"), getPublications()]);
  const byDoi = new Map(pubs.filter((p) => p.data.doi).map((p) => [normDoi(p.data.doi!), p]));
  const used = new Map<string, string>();
  const lookup = (doi: string, where: string) => {
    const key = normDoi(doi);
    const pub = byDoi.get(key);
    if (!pub)
      throw new Error(
        `Key study DOI "${doi}" in ${where} doesn't match any paper in src/content/publications/.`,
      );
    if (used.has(key))
      throw new Error(
        `Key study DOI "${doi}" is used twice (in ${used.get(key)} and ${where}). Each key study can appear only once.`,
      );
    used.set(key, where);
    return pub;
  };
  type KeyStudy =
    | { doi: string; takeaway?: string }
    | { title: string; url: string; source?: string; linkText?: string; takeaway: string };
  // Every key study becomes the same card shape: eyebrow, title, takeaway, link.
  const toCard = (where: string) => (w: KeyStudy) => {
    if ("doi" in w) {
      const pub = lookup(w.doi, where);
      return {
        eyebrow: [pub.data.journal, pub.data.year].filter(Boolean).join(" · "),
        title: pub.data.title,
        takeaway: w.takeaway,
        href: `https://doi.org/${pub.data.doi}`,
        linkText: "Read the paper",
      };
    }
    return {
      eyebrow: w.source ?? "",
      title: w.title,
      takeaway: w.takeaway,
      href: w.url,
      linkText: w.linkText ?? "Learn more",
    };
  };
  return domains.sort(byOrderField).map((d) => ({
    ...d,
    // Domain-wide methods + key studies (for a domain without themes).
    papers: d.data.keyStudies.map(toCard(`src/content/domains/${d.id}.md`)),
    themes: d.data.themes.map((t) => ({
      ...t,
      papers: t.keyStudies.map(toCard(`src/content/domains/${d.id}.md ("${t.title}")`)),
    })),
  }));
}

/** "Conditions we study" groups (src/content/conditions/), in order. */
export async function getConditions() {
  return (await getCollection("conditions")).sort(byOrderField);
}

/** Research infrastructure cards (src/content/infrastructure/), in order. */
export async function getInfrastructure() {
  return (await getCollection("infrastructure")).sort(byOrderField);
}

export interface HeadlineNumber {
  value: string;
  label: string;
}

/**
 * Headline numbers for an id (e.g. "venture") from
 * src/data/headline-numbers.json. Reusable by a future Impact page.
 */
export function getHeadlineNumbers(id: string): HeadlineNumber[] {
  const v = (headlineNumbers as Record<string, unknown>)[id];
  return Array.isArray(v) ? (v as HeadlineNumber[]) : [];
}

/** Count of publications per tag slug, per field (for filter-chip labels). */
export async function getTagCounts() {
  const pubs = await getPublications();
  const counts: Record<string, number> = {};
  for (const field of ["topics", "studyTypes"] as const)
    for (const p of pubs)
      for (const s of p.data[field] as readonly string[]) {
        const k = `${field}:${s}`;
        counts[k] = (counts[k] || 0) + 1;
      }
  return counts;
}

const byOrder = (a: Person, b: Person) => a.data.order - b.data.order;

/**
 * Our team page: people grouped in the order of src/data/team.ts (empty
 * groups left out). Each entry carries its group's optional shared `section`.
 */
export async function getGroupedPeople() {
  const people = await getCollection("people");
  return TEAM_GROUPS.map((g) => ({
    group: g.name as string,
    section: ("section" in g ? g.section : undefined) as string | undefined,
    row: ("row" in g ? g.row : undefined) as string | undefined,
    people: people.filter((p) => p.data.group === g.name).sort(byOrder),
  })).filter((g) => g.people.length > 0);
}

/**
 * A person gets their own profile page (/team/<slug>) once their file in
 * src/content/people/ has a written bio below the frontmatter.
 */
export const hasProfile = (p: Person) => {
  const bio = (p.body ?? "").trim();
  return bio.length > 0 && !bio.startsWith("PLACEHOLDER");
};

/** Link to a person's profile page, or undefined if they don't have one. */
export const profileHref = (p: Person) => (hasProfile(p) ? withBase(`/team/${p.id}`) : undefined);

/** Publications newest-first. */
export async function getPublications() {
  const pubs = await getCollection("publications");
  return pubs.sort(
    (a, b) => b.data.year - a.data.year || a.data.title.localeCompare(b.data.title),
  );
}

/** Current studies, in `order`. */
export async function getStudies() {
  const studies = await getCollection("studies");
  return studies.sort((a, b) => a.data.order - b.data.order);
}

// --- author <-> person matching (best-effort, for profile pages) -----------

const normAlpha = (s: string) =>
  s.toLowerCase().normalize("NFKD").replace(/[^a-z]/g, "");

export interface PersonKey {
  initial: string;
  last: string;
}

export function personKey(name: string): PersonKey {
  const base = name.split(",")[0].trim(); // drop trailing credentials
  // Drop leading honorifics ("Dr", "Prof", "A/Prof") so the first initial is right.
  const toks = base.split(/\s+/).filter((t, i, all) =>
    !(i < all.length - 1 && /^(dr|prof|professor|a\/prof|assoc|mr|ms|mrs|mx)\.?$/i.test(t)));
  return {
    initial: (normAlpha(toks[0])[0] || ""),
    last: normAlpha(toks[toks.length - 1] || ""),
  };
}

/** Does a CV-style author string ("Miller GN", "Ortega-Marquez J") name this person? */
export function authorIsPerson(author: string, pk: PersonKey): boolean {
  if (!pk.last) return false;
  const m = author.trim().match(/^(.*?)\s+([A-Za-z]{1,4})$/);
  const wholeLast = normAlpha(m ? m[1] : author);
  const initials = m ? m[2].toLowerCase() : "";
  const lastOk = wholeLast.includes(pk.last);
  // The FIRST initial must match ("Carvalho LS" is Livia Carvalho, "Carvalho AL"
  // isn't). Someone who publishes under another first initial lists that
  // exact form in `alsoPublishedAs` (e.g. "Britten-Jones AC").
  const initialOk = !pk.initial || !initials || initials[0] === pk.initial;
  return lastOk && initialOk;
}

/** Does this author string name this person (by name, or an alsoPublishedAs alias)? */
export function authorMatches(author: string, person: Person): boolean {
  return (
    authorIsPerson(author, personKey(person.data.name)) ||
    (person.data.alsoPublishedAs ?? []).some((alias) => alias.trim() === author.trim())
  );
}

/** Publications authored by a person, newest-first (best-effort name match). */
export function publicationsForPerson(person: Person, pubs: Publication[]) {
  return pubs.filter((p) => p.data.authors.some((a) => authorMatches(a, person)));
}

// Everyone in src/content/people/ counts as a "mentee" for the publication
// badges EXCEPT members of the lead groups (Research team lead, Collaborative co-leads, Postdoctoral collaborators, Key institutional collaborators;
// see LEAD_GROUPS in src/data/team.ts) and anyone listed here by slug
// (= their markdown filename without ".md").
// The PI's slug (filename of src/content/people/c-britten-jones.md).
export const PI_SLUG = "c-britten-jones";
export const NON_MENTEE_SLUGS = new Set([PI_SLUG]);

/** Build an `isMentee(authorString)` predicate from the people collection. */
export function menteeMatcher(people: Person[]) {
  return (author: string) => {
    const d = people.find((p) => authorMatches(author, p));
    return !!d && !NON_MENTEE_SLUGS.has(d.id) && !LEAD_GROUPS.has(d.data.group);
  };
}

export type Authorship = "pi" | "mentee" | "collaboration";

/**
 * Build an `authorshipOf(paper)` function. Every paper gets exactly one:
 *   "pi"            PI-led: the PI is the first author.
 *   "mentee"        Mentee-led: the PI is the last author, or second-to-last
 *                   on a paper with 4+ authors (on a 3-author paper that's the
 *                   middle position, so it doesn't count).
 *   "collaboration" Everything else.
 * Based only on the PI's position, so adding people to src/content/people/
 * never changes these tags.
 */
export function authorshipMatcher(people: Person[]) {
  const pi = people.find((p) => p.id === PI_SLUG);
  const isPI = (author: string | undefined) => !!pi && !!author && authorMatches(author, pi);
  return (p: Publication): Authorship => {
    const a = p.data.authors;
    const n = a.length;
    if (isPI(a[0])) return "pi";
    if (n >= 2 && isPI(a[n - 1])) return "mentee";
    if (n >= 4 && isPI(a[n - 2])) return "mentee";
    return "collaboration";
  };
}

/** Featured predicate: a PI-led or mentee-led paper from 2019 on (not reviews). */
export function featuredMatcher(people: Person[]) {
  const authorship = authorshipMatcher(people);
  return (p: Publication) => {
    // Reviews/perspectives aren't "featured" primary research.
    if ((p.data.studyTypes as readonly string[]).includes("reviews-perspectives")) return false;
    return authorship(p) !== "collaboration" && p.data.year >= 2019;
  };
}

/** Sort featured papers: mentee-led first, then most recent. */
export function featuredSorter(people: Person[]) {
  const authorship = authorshipMatcher(people);
  const menteeLed = (p: Publication) => authorship(p) === "mentee";
  return (a: Publication, b: Publication) => {
    const diff = Number(menteeLed(b)) - Number(menteeLed(a));
    return diff || b.data.year - a.data.year;
  };
}

/** A person's job titles as a list (their `title` can be one string or a list). */
export function titleLines(person: Person): string[] {
  const t = person.data.title;
  return t === undefined ? [] : Array.isArray(t) ? t : [t];
}
