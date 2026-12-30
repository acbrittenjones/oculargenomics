// ✏️  The "Partner with us" section on the Home page: aimed at industry,
// but also at research groups, clinicians and patient organisations. Draft
// text, written from the Our research page: check every claim before
// publishing, and edit freely.
//
// Each card's `icon` is one of the line-art icons in
// src/components/ResearchIcon.astro (registry, discovery, characterisation,
// translation, cases, …). Links starting with "/" get the site's base path
// added automatically.
import type { IconKind } from "./icons";

export const partner = {
  heading: "Partner with us",
  intro:
    "We work with industry, research groups, clinicians and patient organisations, and are " +
    "involved in a number of industry studies in inherited retinal disease (IRD).",
  // Two resources, then our research. VENTURE is a patient registry only, not
  // an open resource, so avoid wording that offers its data to partners.
  offers: [
    {
      icon: "registry",
      title: "VENTURE: patient registry",
      text: "Our inherited retinal disease patient registry, mapping the local landscape of IRD and connecting patients with research and clinical trials.",
      href: "/venture",
      linkText: "About VENTURE",
    },
    {
      icon: "cases",
      title: "GenoVision: unsolved IRDs",
      text: "Biosamples, sequencing, and clinical data from people without a genetic diagnosis, to discover new genetic causes of inherited retinal diseases.",
      href: "/studies#genovision",
      linkText: "About GenoVision",
    },
    {
      icon: "characterisation",
      title: "Clinical research",
      text: "Natural history studies, outcome measures, and patient perspectives, building readiness for new IRD therapies.",
      href: "/research",
      linkText: "Explore our research",
    },
  ] satisfies { icon: IconKind; title: string; text: string; href: string; linkText: string }[],
};
