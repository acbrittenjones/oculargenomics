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
    "involved in a number of industry studies in inherited retinal disease.",
  // Three things partners can use. (What we research is covered elsewhere.)
  offers: [
    {
      icon: "registry",
      title: "VENTURE registry",
      text: "Our inherited retinal disease patient registry, with genetic and clinical information followed over time.",
      href: "/venture",
      linkText: "About VENTURE",
    },
    {
      icon: "cases",
      title: "GenoVision",
      text: "Biosamples and data from people whose inherited retinal disease has no genetic diagnosis yet.",
      href: "/studies#genovision",
      linkText: "About GenoVision",
    },
    {
      icon: "translation",
      title: "Clinical trial expertise",
      text: "Experience in outcome measures, trial endpoints, and what patients and clinicians think of new therapies.",
      href: "/research#clinical-translation",
      linkText: "See our research",
    },
  ] satisfies { icon: IconKind; title: string; text: string; href: string; linkText: string }[],
  // The button at the end of the section (emails site.email from src/data/site.ts).
  cta: "Discuss a partnership",
  emailSubject: "Partnership enquiry",
};
