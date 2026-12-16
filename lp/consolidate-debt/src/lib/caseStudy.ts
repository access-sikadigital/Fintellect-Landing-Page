/**
 * Case study for the CaseStudy section (components/v2/CaseStudy.tsx).
 *
 * The deal below is the one from the V2 design. It is NOT a confirmed client deal, so kind is "example":
 * it shows with an "Example scenario" label and an "illustration, not a real client" note. Only switch
 * kind to "real" for a deal Robert has confirmed and signed off. Set approved to false to hide it on the live site (it then shows on preview deployments only).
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
  approved: false,
  kind: "example",
  headline: "How a Dandenong freight business got",
  headlineAccent: "off the daily debits.",
  tag: "Transport · VIC",
  badge: "$260K across 4 lenders rolled into one",
  image: { src: "/images/v2/case-depot.jpg", alt: "Yard manager and foreman talking at a container depot" },
  title: "From four short-term loans to one 5-year loan",
  compareLabel: "Monthly repayment",
  rows: [
    { label: "Before", value: "$22.5K", tone: "before" },
    { label: "After", value: "$9.8K", tone: "after" },
  ],
  points: [
    "A freight business had taken out four short-term loans over 18 months, each to cover the last. Daily debits were coming out before fuel and wages were paid.",
    "We consolidated all four into one loan over five years, secured against the owner's property. One repayment a month, and more than $12,000 a month back in the business.",
  ],
};
