import type { SchemaContext } from "astro:content";
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "zod";
import { TOPIC_SLUGS, STUDY_TYPE_SLUGS } from "./data/research";
import { ICON_KINDS } from "./data/icons";
import { TEAM_GROUP_NAMES } from "./data/team";

/*
  Content collections for the lab site (Astro 6 Content Layer API).

  Content lives in src/content/<collection>/*.md — one Markdown file per
  person, publication or study. The rules below say which fields each file
  needs; `npm run build` fails with a clear message if a file breaks them.
*/

// People — bio lives in the markdown body (use render()).
const people = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/people" }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      status: z.enum(["current", "alumni"]),
      // One of the group names in src/data/team.ts.
      group: z.enum(TEAM_GROUP_NAMES),
      // Shown under the name on the Our team page, e.g. "Centre for Eye Research Australia".
      institution: z.string().optional(),
      // Shown under the institution, e.g. "PhD candidate" or "Co-lead, Clinical laboratory".
      role: z.string().optional(),
      // Other author names this person appears under on papers, exactly as
      // written in author lists (e.g. a previous surname: "Zhang AC").
      alsoPublishedAs: z.array(z.string()).default([]),
      // Job title(s), shown on the team card, Home page and profile page.
      // One title: title: "Senior Research Fellow"
      // Several (one line each on the team card): title: ["Optometrist", "Head, Clinic"]
      title: z.union([z.string(), z.array(z.string())]).optional(),
      // Leadership roles, in the plum section of the profile page.
      roles: z
        .array(
          z.object({
            title: z.string(),
            place: z.string(),
            years: z.string().optional(),
            href: z.string().optional(),
          }),
        )
        .default([]),
      // Career timeline on the profile page, newest first.
      timeline: z
        .array(
          z.object({
            years: z.string(),
            title: z.string(),
            place: z.string().optional(),
            // Optional line underneath, e.g. the fellowship that came with a position.
            note: z.string().optional(),
          }),
        )
        .default([]),
      // Profile page lists, e.g. { heading: "Awards", items: ["2023 …", …] }.
      highlights: z.array(z.object({ heading: z.string(), items: z.array(z.string()) })).default([]),
      headshot: image().optional(),
      links: z
        .object({
          email: z.email().optional(),
          twitter: z.url().optional(),
          scholar: z.url().optional(),
          orcid: z.url().optional(),
          linkedin: z.url().optional(),
          website: z.url().optional(),
        })
        .default({}),
      order: z.number().default(0),
      featured: z.boolean().default(false),
    }),
});

// Publications — frontmatter only (any markdown body is optional notes).
const publications = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/publications" }),
  schema: z.object({
    title: z.string(),
    authors: z.array(z.string()),
    year: z.number(),
    journal: z.string().optional(),
    doi: z.string().optional(),
    pmid: z.string().optional(),
    pmcid: z.string().optional(),
    url: z.url().optional(),
    scholarUrl: z.url().optional(),
    citations: z.number().optional(),
    isMenteePaper: z.boolean().default(false),
    menteeFirstAuthor: z.boolean().default(false),
    // The lab PI is first or last (senior) author.
    piFirstOrSenior: z.boolean().default(false),
    featured: z.boolean().default(false),
    openAccess: z.boolean().default(false),
    // Tags (several allowed in each). Allowed values: src/data/research.ts.
    topics: z.array(z.enum(TOPIC_SLUGS)).default([]),
    studyTypes: z.array(z.enum(STUDY_TYPE_SLUGS)).default([]),
  }),
});

// Current studies — one Markdown file per study in src/content/studies/.
// The optional Markdown body under the frontmatter is shown as extra detail.
const studies = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/studies" }),
  schema: z.object({
    // "clinical" = Clinical studies section; "student" = Student projects section.
    type: z.enum(["clinical", "student"]).default("clinical"),
    title: z.string(),
    // Clinical studies: Recruiting or Active (ongoing).
    // Student projects: Open (projects for future students).
    // Completed studies are not shown.
    status: z.enum(["Recruiting", "Active", "Open", "Completed"]),
    // A plain-language line about the study (optional).
    summary: z.string().optional(),
    // The card's details, each optional:
    //   participation  "Who may be eligible"
    //   involved       "What is involved"
    //   where          "Location or format" (CERA links to its website)
    //   howToJoin      "How to take part" (email addresses become links)
    participation: z.string().optional(),
    involved: z.string().optional(),
    where: z.string().optional(),
    howToJoin: z.string().optional(),
    // Student projects only: degree level and supervisors.
    level: z.string().optional(),
    supervisors: z.array(z.string()).default([]),
    // Optional link to more info (study website, registry, ethics listing).
    url: z.url().optional(),
    // Text for that link (default "More about this study").
    urlText: z.string().optional(),
    // true = keep it off the website until it is ready.
    draft: z.boolean().default(false),
    order: z.number().default(0),
  }),
});

// ---- Display-only content for the Home and Our research pages ---------------
// These are a standalone summary of the team's work. They are NOT linked to
// the publication tags (src/data/research.ts) used on the Publications page.

// Research domains — one file per domain in src/content/domains/.
// A "key study" card is EITHER one of your papers, picked by DOI from
// src/content/publications/ (the card shows the journal, year and title) ...
//   - doi: "10.1167/iovs.65.5.22"
//     takeaway: "Optional: one sentence on why it matters."
// ... OR a link to anything else (a study, registry, report, website):
//   - title: "Universal Rare Gene Study"
//     url: "https://clinicaltrials.gov/study/NCT05589714"
//     source: "ClinicalTrials.gov"        # small line above the title
//     linkText: "View study"              # optional, default "Learn more"
//     takeaway: "One sentence on why it matters."
const keyStudy = z.union([
  z.object({ doi: z.string(), takeaway: z.string().optional() }),
  z.object({
    title: z.string(),
    url: z.url(),
    source: z.string().optional(),
    linkText: z.string().optional(),
    takeaway: z.string(),
  }),
]);
// A featured figure for a domain or theme on Our research. Only shown on the
// live site once rightsConfirmed is true: use figures you have the right to
// reuse (e.g. CC BY open access, with credit) and patient images only with
// consent for publication. (In the local preview unconfirmed ones still show,
// marked "Preview only".)
const featuredFigure = (image: SchemaContext["image"]) =>
  z.object({
    image: image(),
    alt: z.string(),
    caption: z.string(),
    // Where it is from, e.g. "Britten-Jones et al., Genes 2025 (CC BY 4.0)".
    credit: z.string().optional(),
    // Link to the paper or source.
    url: z.url().optional(),
    rightsConfirmed: z.boolean().default(false),
  });

const domains = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/domains" }),
  schema: ({ image }) => z.object({
    order: z.number().default(0),
    title: z.string(),
    // One line, shown under the domain's icon on the Home page.
    summary: z.string(),
    // A few sentences, shown at the top of the domain's block on Our research.
    description: z.string(),
    methodsNote: z.string().optional(),
    // Optional featured figure, shown large beside the description on Our
    // research (click to enlarge). See featuredFigure above.
    figure: featuredFigure(image).optional(),
    // EITHER list methods + key studies for the whole domain here...
    methods: z.array(z.string()).default([]),
    keyStudies: z.array(keyStudy).max(6).default([]),
    // ...OR split the domain into themes, each with its own methods and 1-6
    // key studies (papers by DOI, or links; see keyStudy above).
    themes: z
      .array(
        z.object({
          title: z.string(),
          description: z.string(),
          methods: z.array(z.string()).default([]),
          keyStudies: z.array(keyStudy).min(1).max(6),
          // Optional featured figure beside this theme (see featuredFigure).
          figure: featuredFigure(image).optional(),
        }),
      )
      .default([]),
  }),
});

// Conditions we study — one file per group in src/content/conditions/.
const conditions = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/conditions" }),
  schema: ({ image }) => z.object({
    order: z.number().default(0),
    label: z.string(),
    // Line-art picture at the top of the card (see src/components/ResearchIcon.astro).
    icon: z.enum(ICON_KINDS).optional(),
    // Optional photo (e.g. a retinal image you have rights to) — replaces the icon.
    photo: image().optional(),
    photoAlt: z.string().optional(),
    description: z.string(),
    examples: z.array(z.string()).default([]),
    examplesNote: z.string().optional(),
  }),
});

// Research infrastructure cards — one file per card in
// src/content/infrastructure/. Headline numbers: src/data/headline-numbers.json.
const infrastructure = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/infrastructure" }),
  schema: z.object({
    order: z.number().default(0),
    name: z.string(),
    // One line: shown on its card on Our research.
    tagline: z.string().optional(),
    description: z.string(),
    // Short bullet points: what it offers partners and collaborators.
    features: z.array(z.string()).default([]),
    collaborators: z.string().optional(),
    // Later: a link to its own page (e.g. "/venture"), shown as "Learn more".
    href: z.string().optional(),
  }),
});

export const collections = { people, publications, studies, domains, conditions, infrastructure };
