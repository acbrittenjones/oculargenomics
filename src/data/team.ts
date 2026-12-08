// ✏️  The groups on the Our team page, in display order — the ONE place to
// edit them. Each person's file in src/content/people/ sets `group:` to one of
// these names exactly. Groups with nobody in them are hidden.
//
// `section` puts several groups under one shared heading (e.g. "Team"), each
// with its own subheading. Leave it out for a group that stands on its own.
// `row` puts groups side by side (e.g. Research team lead next to Program
// co-leads) when they share the same row name and are next to each other.
// `home: true` lists the group's people in the Research leadership strip on the Home page.
// `lead: true` marks senior groups: their papers count as PI-led /
// collaboration, never Mentee-led (see authorshipMatcher in src/lib/content.ts).

export interface TeamGroup {
  name: string;
  section?: string;
  row?: string;
  home?: boolean;
  lead?: boolean;
}

export const TEAM_GROUPS = [
  { name: "Research team lead", row: "leadership", home: true, lead: true },
  { name: "Clinical programme co-leads", row: "leadership", home: true, lead: true },
  { name: "Research coordinators", section: "Team" },
  { name: "PhD candidates", section: "Team" },
  { name: "Masters students", section: "Team" },
  { name: "Key institutional collaborators", lead: true },
  { name: "Alumni" },
] as const satisfies readonly TeamGroup[];

export type TeamGroupName = (typeof TEAM_GROUPS)[number]["name"];

/** Allowed `group:` values — used by the content schema. */
export const TEAM_GROUP_NAMES = TEAM_GROUPS.map((g) => g.name) as unknown as [
  TeamGroupName,
  ...TeamGroupName[],
];

/** Groups shown in the Research leadership strip on the Home page. */
export const HOME_GROUPS = new Set<string>(
  TEAM_GROUPS.filter((g) => "home" in g && g.home).map((g) => g.name),
);

/** Groups whose members are never counted as mentees. */
export const LEAD_GROUPS = new Set<string>(
  TEAM_GROUPS.filter((g) => "lead" in g && g.lead).map((g) => g.name),
);
