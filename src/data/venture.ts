// ✏️  All the text on the VENTURE page (src/pages/venture.astro).
//
// The number of people registered is in src/data/headline-numbers.json (also
// shown on the Our research card). When you change it, change `totalAsOf` too.
//
// Keep the promise clear: VENTURE is a patient register first. Natural history
// studies and trials are things it can support, not services it offers.
import type { IconKind } from "./icons";

export const venture = {
  eyebrow: "Inherited retinal disease (IRD) patient registry",
  // Organisation names link automatically (src/data/org-links.ts).
  tagline:
    "A collaboration between our teams at the University of Melbourne and the Centre for Eye Research Australia.",

  // The introduction under the banner, one line per paragraph.
  fullName: "Victorian Evolution of inherited retinal diseases NaTUral history REgistry",
  intro: [
    "was started in 2020 by Professor Lauren Ayton and Dr Thomas Edwards, as a collaboration between the University of Melbourne and the Centre for Eye Research Australia.",
    "Our goal is to identify people with IRD in the community, learn more about IRD, and support access to research and clinical trials. Our team and most of our research are based in Victoria, and we include participants from across Australia and New Zealand.",
  ],

  // 1. ---------------------------------------------------------------- To date
  dataHeading: "The registry to date",
  totalAsOf: "December 2026",
  // Each sentence ends with its citation, linked to the paper. Journal and
  // year come from the publications, found by DOI.
  citations: [
    { text: "The initial protocol and data on the first 150 participants were published in", authors: "Britten-Jones et al.", doi: "10.1111/ceo.14110" },
    { text: "Outcomes from a sponsored genetic testing pilot in additional participants were published in", authors: "Britten-Jones et al.", doi: "10.3390/genes16080888" },
  ],

  // The detailed figures. To hide them from the live site while you update
  // them, set published: false (they still show in the preview, npm run dev).
  snapshot: {
    published: true,
    stats: [
      // 58 of the first 150 (39%), 2022 paper.
      { value: "~40%", label: "join with a genetic diagnosis" },
      // 84 of 140, 2025 Genes paper.
      { value: "~60%", label: "current diagnostic yield of genetic testing" },
      // 38 different genes across the 2022 and 2025 papers.
      { value: "38+", label: "IRD genes represented" },
    ],
    conditionsHeading: "Conditions covered",
    conditions: [
      "Retinitis pigmentosa",
      "Usher syndrome",
      "Stargardt and other macular dystrophies",
      "Cone and cone-rod dystrophies",
      "Bietti crystalline dystrophy",
      "Choroideremia",
      "Leber congenital amaurosis",
      "X-linked retinoschisis",
      "Achromatopsia",
      "Congenital stationary night blindness",
    ],
    // Circle sizes, not counts. Delete a place to remove it; NT can be added.
    places: { Vic: 38, Qld: 18, NSW: 17, Tas: 16, WA: 15, SA: 15, NZ: 14 },
  },

  // 2. ---------------------------------------------------------- How it works
  howHeading: "Joining the registry",
  steps: [
    { title: "Refer", text: "People are referred by their eye care or genetic care provider, or can contact our team directly." },
    { title: "Consent", text: "We provide information about the registry, so people can decide whether to consent to joining." },
    { title: "Register", text: "We register people by phone and record relevant information, including IRD and genetic diagnosis if known, in a secure database. With their permission, we can request further details from their health care providers." },
    { title: "Connect", text: "We use the information available to us to connect people with relevant research studies and clinical trials as they open." },
  ],

  // 3. --------------------------------------------------------------- Studies
  studiesHeading: "Research VENTURE has supported",
  // The types of research supported, one tile each. `number` is optional and
  // shows large in the tile. Icon names are in src/data/icons.ts.
  supports: [
    { icon: "translation", title: "Clinical trials", number: "6+", detail: "trials supported" },
    { icon: "characterisation", title: "Natural history studies", number: "4+", detail: "industry studies supported" },
    { icon: "perspectives", title: "Surveys and patient perspectives", detail: "Including experiences of genetic testing and views on gene therapy" },
    { icon: "discovery", title: "Genetic research", detail: "Including genetic testing for people without a genetic diagnosis" },
  ] as { icon: IconKind; title: string; number?: string; detail: string }[],

  // ---------------------------------------------------------- Team and contact
  // Names and photos come from src/content/people/<slug>.md.
  teamHeading: "Who leads VENTURE",
  leads: [
    { slug: "c-britten-jones", org: "The University of Melbourne" },
    { slug: "t-edwards", org: "Centre for Eye Research Australia" },
  ],
  ceraPage: "https://www.cera.org.au/research/venture-study/",
  contactHeading: "Contact us about VENTURE",
  email: "IRD@groups.unimelb.edu.au",
};
