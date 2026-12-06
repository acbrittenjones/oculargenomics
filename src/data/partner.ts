// ✏️  The "Partner with us" section on the Home page: aimed mainly at industry,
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
    "We welcome partnerships with industry, research groups, clinicians and patient " +
    "organisations working to improve diagnosis and treatment for inherited eye diseases. " +
    "Our team brings together clinical, genomic and registry expertise to help move new " +
    "treatments from the lab to patients, and we are also involved in a number of industry " +
    "studies in inherited retinal disease.",
  offers: [
    {
      icon: "registry",
      title: "Natural history data",
      text:
        "VENTURE, our national IRD patient registry, follows people with inherited retinal " +
        "diseases over time, building the natural history data that trials need.",
      href: "/research#venture",
    },
    {
      icon: "discovery",
      title: "Genetic diagnosis",
      text:
        "Short- and long-read sequencing and expert variant interpretation, with the " +
        "GenoVision databank of unsolved cases supporting new discoveries.",
      href: "/research#genomic-discovery",
    },
    {
      icon: "characterisation",
      title: "Outcome measures",
      text:
        "Experience measuring how the retina and vision change over time, to inform " +
        "trial endpoints and eligibility.",
      href: "/research#disease-characterisation",
    },
    {
      icon: "translation",
      title: "Trial readiness",
      text:
        "Research on patient and clinician perspectives on gene therapy and genetic " +
        "testing, to support trial design, recruitment and uptake.",
      href: "/research#clinical-translation",
    },
  ] satisfies { icon: IconKind; title: string; text: string; href: string }[],
  // The button at the end of the section (emails site.email from src/data/site.ts).
  cta: "Discuss a partnership",
  emailSubject: "Partnership enquiry",
};
