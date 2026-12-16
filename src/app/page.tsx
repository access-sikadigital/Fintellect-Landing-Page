import { V2Landing } from "@/components/v2/V2Landing";

/**
 * Home page: the FIN-01 ATO debt landing page in the V2 design (Dec 2026), same as the five lp/ pages.
 * The previous design is still in components/latest/LatestLanding.tsx; the quiz, lead routes and tracking are shared.
 * Earlier designs: /artifact (first artifact) and /classic (custom design).
 */
export default function Page() {
  return <V2Landing />;
}
