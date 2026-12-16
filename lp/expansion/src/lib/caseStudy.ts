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
  headline: "How a café could open a second site",
  headlineAccent: "and keep its buffer.",
  tag: "Hospitality · VIC",
  badge: "$150K fit-out loan over 5 years",
  image: { src: "/images/v2/case-cafe.jpg", alt: "Café owner in an apron smiling behind the counter" },
  title: "Second site open, cash buffer untouched",
  compareLabel: "How the second site was funded",
  rows: [
    { label: "Loan", value: "$150K", tone: "neutral" },
    { label: "Savings kept in reserve", value: "$60K", tone: "after" },
  ],
  points: [
    "A busy café has found a second site, but paying for the fit-out in cash would use up nearly all its savings.",
    "A $150,000 loan over five years covers the fit-out and equipment. The second site can open on schedule, and the owners keep $60,000 in the bank to cover the first slow months.",
  ],
};
