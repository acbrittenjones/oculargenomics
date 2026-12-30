// ✏️  All the text on the VENTURE page (src/pages/venture.astro).
//
// The number of people registered is in src/data/headline-numbers.json (also
// shown on the Our research card). When you change it, change `totalAsOf` too.
//
// Keep the promise clear: VENTURE is a patient register first. Natural history
// studies and trials are things it can support, not services it offers.
export const venture = {
  eyebrow: "Inherited retinal disease (IRD) patient registry",
  // Organisation names link automatically (src/data/org-links.ts).
  tagline:
    "A collaboration between our teams at the University of Melbourne and the Centre for Eye Research Australia.",

  // 1. ---------------------------------------------------------------- To date
  dataHeading: "The registry to date",
  totalAsOf: "December 2026",
  // The sentence ends with a link to the paper (must be in the publications).
  firstData: { text: "Data on the first 150 participants were published in", doi: "10.1111/ceo.14110" },

  // The detailed figures. To hide them from the live site while you update
  // them, set published: false (they still show in the preview, npm run dev).
  snapshot: {
    published: true,
    since: "Running since 2020",
    stats: [
      // 58 of the first 150 (39%), 2022 paper.
      { value: "~40%", label: "joined with a genetic diagnosis" },
      // 84 of 140, 2025 Genes paper.
      { value: "60%", label: "diagnostic yield from genetic testing after joining" },
      // 38 different genes across the 2022 and 2025 papers.
      { value: "38+", label: "IRD genes represented" },
    ],
    // Estimated percent of people with a genetic diagnosis. Those who joined
    // with one use the 2022 paper (Figure 3, "another source", 53 people);
    // those tested after joining use the 2025 paper (Figure 2, 84 people);
    // combined using the 39% and 60% above.
    genesHeading: "Top 3 genetic causes",
    genes: [
      { gene: "RPGR", percent: 25 },
      { gene: "USH2A", percent: 15 },
      { gene: "ABCA4", percent: 9 },
    ],
    genesNote: "Estimated share of participants with a genetic diagnosis.",
    conditionsHeading: "Conditions covered",
    conditions: [
      "Retinitis pigmentosa (rod-cone dystrophy)",
      "Usher syndrome",
      "Stargardt disease and other macular dystrophies",
      "Cone and cone-rod dystrophies",
      "Bietti crystalline dystrophy",
      "Choroideremia",
      "Leber congenital amaurosis",
      "X-linked retinoschisis",
      "Achromatopsia",
      "Congenital stationary night blindness",
    ],
    mapHeading: "Where participants live",
    // Circle sizes, not counts: only the order matters. List from most to
    // fewest, and delete a place to remove it. SA and NT can be added too.
    places: { Vic: 34, Qld: 18, NSW: 17, Tas: 16, WA: 15, NZ: 14 },
    mapNote: "Larger circles mean more participants.",
    sourceNote: "Figures are estimates based on this paper and",
    sourceDoi: "10.3390/genes16080888",
  },

  // 2. ---------------------------------------------------------- How it works
  howHeading: "How it works",
  steps: [
    { title: "Join", text: "People with a suspected or confirmed IRD contact us directly, or are referred by their eye care provider or genetic counsellor." },
    { title: "Consent", text: "Each person gives informed consent, and chooses whether to hear about research and treatments." },
    { title: "Record", text: "Their condition and genetic diagnosis, where known, are added to a secure database." },
    { title: "Connect", text: "When a relevant study or trial opens, we can identify people by condition or gene and let them know." },
  ],
  alsoSupports: "The registry can also support natural history studies and recruitment for clinical trials.",

  // 3. --------------------------------------------------------------- Studies
  studiesHeading: "Studies we have supported",
  // Papers whose methods say they used VENTURE. Title, journal and year come
  // from the publications, found by DOI.
  papers: [
    { doi: "10.3390/genes16080888", topic: "Genetic testing", finding: "Of 140 people having their first genetic test, 60% received a probable genetic diagnosis." },
    { doi: "10.1016/j.xops.2024.100649", topic: "Disease progression", finding: "Over 10 years, many people with rod-cone dystrophy did not have a significant decline in visual acuity, which matters when choosing trial outcome measures." },
    { doi: "10.1038/s41598-024-56121-2", topic: "Patient experience", finding: "For over 80% of 135 survey respondents, knowing their gene empowered them to learn more about their condition and explore trial opportunities." },
  ],
  alsoInvited: "Participants have also been invited to join studies on views of gene therapy, X-linked IRDs in female carriers, and the support needs of families living with IRDs.",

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
