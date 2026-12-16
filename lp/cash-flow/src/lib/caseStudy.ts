/**
 * Case study for the CaseStudy section (components/v2/CaseStudy.tsx).
 *
 * The deal below is from the V2 design. John confirmed on 16 Dec 2026 that it is a real Fintellect client deal
 * cleared to publish, so kind is "real" (labelled "Case study", no illustration note). Set approved to false to hide it on the live site (it then shows on preview deployments only).
 * The photo is a stock image: keep alt text generic so it doesn't read as a photo of the client.
 */
export type CaseStudyContent = {
  /** True once John or Robert has OK'd publishing this exact wording */
  approved: boolean;
  /** "real" = an actual client deal Robert signed off. "example" = illustrative, shown with an "Example scenario" label and note. */
  kind: "real" | "example";
  headline: string;
  headlineAccent: string;
  /** Badge over the photo, e.g. "Plumbing · VIC" */
  tag: string;
  /** Big line in the badge, e.g. the amount and what it was for */
  badge: string;
  image: { src: string; alt: string };
  title: string;
  compareLabel: string;
  rows: { label: string; value: string; tone: "before" | "after" | "neutral" }[];
  /** Two or three lines: the situation, what Robert arranged, the result */
  points: string[];
};

export const caseStudy: CaseStudyContent = {
  approved: true,
  kind: "real",
  headline: "How a Geelong landscaper stopped",
  headlineAccent: "waiting on builders to pay.",
  tag: "Landscaping · VIC",
  badge: "$80K business line of credit",
  image: { src: "/images/v2/case-landscaper.jpg", alt: "Landscaper trimming a tree" },
  title: "From chasing invoices to paying wages on time",
  compareLabel: "Cash gap",
  rows: [
    { label: "Before", value: "60 days waiting", tone: "before" },
    { label: "After", value: "Wages covered every week", tone: "after" },
  ],
  points: [
    "A landscaping business doing work for three builders was waiting up to 60 days to get paid. Twice in one quarter, the owner covered wages from his personal account.",
    "We set up an $80,000 business line of credit. He draws on it when invoices are outstanding and pays it down when the builders pay. He only pays interest on what he uses.",
  ],
};
