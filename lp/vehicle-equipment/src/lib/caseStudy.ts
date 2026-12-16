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
  headline: "How a Bendigo plumber added two utes",
  headlineAccent: "without touching his savings.",
  tag: "Plumbing · VIC",
  badge: "$140K for two new utes",
  image: { src: "/images/v2/ute-tradie.jpg", alt: "Tradesman in uniform sitting on the tray of a ute" },
  title: "Two more utes on the road, cash still in the bank",
  compareLabel: "Cash kept",
  rows: [
    { label: "Paying cash", value: "$140K out of the business", tone: "before" },
    { label: "5-year chattel mortgage", value: "$140K stayed in the business", tone: "after" },
  ],
  points: [
    "A plumbing business had won enough work to add two apprentices, but needed two more utes to put them on the road.",
    "We arranged a chattel mortgage over five years for both vehicles. The business kept its cash for wages and stock, and the new vehicles were earning from their first week.",
  ],
};
