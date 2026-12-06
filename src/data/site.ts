// Site-wide settings: lab identity, contact details, links and the top menu.
// Layout components (the menu bar, footer, page <head>) read from this file,
// so changing a value here changes it everywhere on the site.
//
// ✏️  Anything marked PLACEHOLDER is text for you to replace.

export interface NavItem {
  label: string;
  href: string;
}

export interface SiteConfig {
  name: string;
  shortName: string;
  pi: string;
  /** Department / centre / institute (optional — leave "" to hide). */
  institution: string;
  university: string;
  url: string;
  description: string;
  /** Contact email (optional — leave "" to hide it). */
  email: string;
  /** Postal / street address, one line per entry (optional — [] to hide). */
  address: string[];
  social: {
    scholar?: string;
    twitter?: string;
    github?: string;
  };
  nav: NavItem[];
}

export const site: SiteConfig = {
  name: "Ocular Genomics Research Team",
  shortName: "Ocular Genomics",
  pi: "Dr Ceecee Britten-Jones",
  // Department or centre, shown above the team name on the homepage.
  institution: "Department of Optometry and Vision Sciences",
  university: "The University of Melbourne",
  // The live address of the site (GitHub Pages project site).
  url: "https://acbrittenjones.github.io/oculargenomics",
  // The vision statement: shown on the homepage and in search results.
  description:
    "Our vision is to grow our understanding of the genetics of inherited eye diseases " +
    "and use this knowledge to improve clinical care and access to emerging therapies.",
  // PLACEHOLDER: add a contact email (shown in the Home page Contact section + footer).
  email: "ac.brittenjones@unimelb.edu.au",
  // PLACEHOLDER: your address, one line per entry.
  address: [
    "Department of Optometry and Vision Sciences, 200 Berkeley Street, Carlton VIC 3053",
    "The University of Melbourne",
  ],
  social: {
    // Uncomment and fill in any you want shown in the footer:
    // scholar: "https://scholar.google.com/citations?user=XXXXXXXX",
    // twitter: "https://twitter.com/yourhandle",
    // github: "https://github.com/yourname",
  },
  // The top menu, in order. To add a page later (e.g. Impact):
  //   1. create src/pages/impact.astro (copy studies.astro as a starting point)
  //   2. uncomment the Impact line below.
  // Write links starting with "/" — the site's base path is added automatically.
  nav: [
    { label: "Home", href: "/" },
    { label: "Our research team", href: "/team" },
    { label: "Our research", href: "/research" },
    { label: "Publications", href: "/publications" },
    { label: "Current studies", href: "/studies" },
    // { label: "Impact", href: "/impact" },
  ],
};
