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
  headline: "How a Melbourne wholesaler took the",
  headlineAccent: "bulk-buy discount.",
  tag: "Wholesale · VIC",
  badge: "$220K trade finance on 90-day terms",
  image: { src: "/images/v2/case-warehouse.jpg", alt: "Two managers standing in a distribution warehouse" },
  title: "Bigger order, better price, no cash squeeze",
  compareLabel: "Cash out of the account when the order is placed",
  rows: [
    { label: "Paying cash", value: "$220K", tone: "before" },
    { label: "With finance", value: "$0", tone: "after" },
  ],
  points: [
    "A building supplies wholesaler was offered a discount for a bulk order ahead of the spring rush, but paying upfront would have drained the account.",
    "We set up $220,000 in trade finance on 90-day terms. The lender paid the supplier, the stock sold through over spring, and the business took the discount without emptying the account.",
  ],
};
