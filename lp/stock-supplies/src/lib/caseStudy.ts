/**
 * Case study for the CaseStudy section (components/v2/CaseStudy.tsx).
 *
 * Every field below is a PLACEHOLDER. Only real, client-approved details from Robert go here: no invented
 * deals, amounts or outcomes. Once Robert has signed off the wording, replace each [bracket] and set
 * approved to true. While approved is false the section shows on preview deployments only, never in production.
 * The photo is a stock image: keep alt text generic so it doesn't read as a photo of the client.
 */
export type CaseStudyContent = {
  approved: boolean;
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
  approved: false,
  headline: "How a [suburb] [type of business]",
  headlineAccent: "[result, in one line].",
  tag: "[Industry] · [State]",
  badge: "$[amount] [facility, e.g. trade finance]",
  image: { src: "/images/v2/case-warehouse.jpg", alt: "Two managers standing in a distribution warehouse" },
  title: "[One-line outcome]",
  compareLabel: "Cash out when the order is placed",
  rows: [
    { label: "Paying cash", value: "[figure]", tone: "before" },
    { label: "With finance", value: "[figure]", tone: "after" },
  ],
  points: [
    "[The situation: what the business needed and why.]",
    "[What Robert arranged: loan type, term, lender type. Then the result.]",
  ],
};
