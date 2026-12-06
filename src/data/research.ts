// ✏️  Your publication tags (Publications page filters) — the ONE place to edit them.
//
// The three research domains and "Conditions we study" on the Home and Our
// research pages are separate, display-only files in src/content/domains/ and
// src/content/conditions/; they don't use these tags.
//
// Every paper file in src/content/publications/ carries two tag lists (each
// may hold several values, written as slugs):
//
//   topics:     what the paper is about   e.g. ["genetic-testing", "perspectives"]
//   studyTypes: what kind of study it is  e.g. ["surveys"]
//
// Authorship tags (Mentee-led, PI-led, Collaboration, Open access) are NOT
// tagged by hand — the site works them out from each paper's author list.
//
// The `slug` is the short id used in paper files (lowercase, dashes, no
// spaces); the `label` is what the website shows. You can rename a label any
// time. If you rename a slug, change it in the paper files too
// (`npm run build` will point out any it can't recognise).
//
// Order here = order of the filter buttons.

export interface Tag {
  slug: string;
  label: string;
}

// ---- Research topics (Publications "Topic" filter) ---------------------------
export const RESEARCH_TOPICS = [
  { slug: "inherited-retinal-disease", label: "Inherited retinal disease" },
  { slug: "genomic-discovery", label: "Genomic discovery" },
  { slug: "genetic-epidemiology", label: "Genetic epidemiology" },
  { slug: "clinical-characterisation", label: "Clinical characterisation" },
  { slug: "outcome-measures", label: "Outcome measures" },
  { slug: "genetic-testing", label: "Genetic testing" },
  { slug: "perspectives", label: "Patient & clinician perspectives" },
  { slug: "clinical-trials", label: "Clinical trials" },
  { slug: "healthcare", label: "Healthcare" },
  { slug: "other", label: "Other" },
] as const satisfies readonly Tag[];

// ---- Study types (Publications "Type" filter, before the authorship tags) ----
export const STUDY_TYPES = [
  { slug: "clinical-studies", label: "Clinical studies" },
  { slug: "genomic-research", label: "Genomic research" },
  { slug: "registry-epidemiological", label: "Registry / epidemiological" },
  { slug: "surveys", label: "Surveys" },
  { slug: "qualitative-mixed", label: "Qualitative / mixed methods" },
  { slug: "systematic-reviews", label: "Systematic & scoping reviews" },
  { slug: "reviews-perspectives", label: "Reviews & perspectives" },
  { slug: "methods-protocols", label: "Methods & protocols" },
  { slug: "case-reports", label: "Case reports" },
] as const satisfies readonly Tag[];

// ---- Derived lists (no need to edit below) ----------------------------------

type Slugs<T extends readonly Tag[]> = T[number]["slug"];
const slugs = <T extends readonly Tag[]>(list: T) =>
  list.map((t) => t.slug) as unknown as [Slugs<T>, ...Slugs<T>[]];

/** Allowed values for each field — used by the content schema. */
export const TOPIC_SLUGS = slugs(RESEARCH_TOPICS);
export const STUDY_TYPE_SLUGS = slugs(STUDY_TYPES);

/** Label for any topic / study-type slug. */
export const TAG_LABELS: Record<string, string> = Object.fromEntries(
  [...RESEARCH_TOPICS, ...STUDY_TYPES].map((t) => [t.slug, t.label]),
);
