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
  headline: "How a Melbourne electrician got the ATO",
  headlineAccent: "off his back.",
  tag: "Electrical · VIC",
  badge: "$140K ATO debt paid out in full",
  image: { src: "/images/v2/case-ato.jpg", alt: "Business owner shaking hands with a tradesman over a loan agreement" },
  title: "From a 12-month ATO plan to a 5-year loan",
  compareLabel: "Monthly repayment",
  rows: [
    { label: "Before", value: "$11.7K", tone: "before" },
    { label: "After", value: "$3.0K", tone: "after" },
  ],
  points: [
    "A sole-director electrical business had fallen behind after a slow winter and was on a 12-month ATO payment plan.",
    "We refinanced the balance against equity in the family home, over five years. The ATO was paid out in full.",
    "The business freed up more than $8,000 a month to put back into wages and materials.",
  ],
};
