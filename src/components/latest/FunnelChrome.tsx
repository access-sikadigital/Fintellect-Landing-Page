/* eslint-disable @next/next/no-img-element */
import type { ReactNode } from "react";
import { site } from "@/lib/content";
import "./latest.css";
import "@/components/v2/v2.css";

/**
 * Shared page frame for the funnel steps after the landing page (/calendar-booking, its thank-you,
 * /enquiry-thank-you), in the V2 design (Dec 2026): dark header bar, cream hero with the soft amber and
 * green glows, Manrope headline, white card, and the V2 footer, so every step looks like the landing page.
 */

const font = "Inter, -apple-system, 'Segoe UI', Roboto, sans-serif";
const display = "Manrope, Inter, sans-serif";

export function FunnelPage({ children }: { children: ReactNode }) {
  return (
    <div className="fl-latest" style={{ fontFamily: font, color: "#0B2418", background: "#FFFBF2", fontSize: "17px", lineHeight: "1.55", overflowX: "hidden", minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      {children}
      <LatestFooter />
    </div>
  );
}

/** Highlighted words in a funnel headline, styled like the landing page's hero. */
export function Accent({ children }: { children: ReactNode }) {
  return <span style={{ color: "#206943", background: "linear-gradient(transparent 68%, #FFD67A 68%)" }}>{children}</span>;
}

/** Header bar plus a cream hero with the headline block. The card below overlaps its bottom edge slightly. */
export function FunnelHero({ eyebrow, title, intro }: { eyebrow?: ReactNode; title: ReactNode; intro?: ReactNode }) {
  return (
    <>
      <header style={{ background: "#0B2418", padding: "0 24px" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", minHeight: "68px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "16px" }}>
          <img src="/images/v2/logo-white.png" alt="Fintellect" style={{ display: "block", height: "16px", width: "auto", maxWidth: "50vw" }} />
          <span className="fl-acl" style={{ fontSize: "14px", color: "#E6E2D6" }}>Licensed broker · ACL 515382</span>
        </div>
      </header>
      <section style={{ position: "relative", background: "linear-gradient(180deg, rgba(255,251,242,0) 65%, #FFFBF2 100%), radial-gradient(900px 520px at 88% 8%, #FFE3B0 0%, rgba(255,227,176,0) 62%), radial-gradient(640px 300px at 0% 45%, #D6EFDC 0%, rgba(214,239,220,0) 62%), #FFFBF2" }}>
        <div style={{ position: "relative", maxWidth: "860px", margin: "0 auto", padding: "clamp(36px, 6vw, 64px) 20px clamp(72px, 9vw, 104px)", textAlign: "center" }}>
          {eyebrow && <div style={{ fontSize: "13px", fontWeight: "700", letterSpacing: ".12em", textTransform: "uppercase", color: "#206943", marginBottom: "14px" }}>{eyebrow}</div>}
          <h1 style={{ fontFamily: display, fontWeight: "800", fontSize: "clamp(32px, 4.4vw, 56px)", lineHeight: "1.06", letterSpacing: "-0.03em", color: "#0B2418", margin: "0" }}>{title}</h1>
          {intro && <p style={{ fontSize: "clamp(17px, 2vw, 19px)", lineHeight: "1.6", color: "#47564D", margin: "20px auto 0", maxWidth: "640px" }}>{intro}</p>}
          <div style={{ display: "inline-flex", alignItems: "center", gap: "12px", marginTop: "24px", fontSize: "15px", color: "#47564D", textAlign: "left" }}>
            <img src="/images/v2/robert.jpg" alt="" style={{ width: "46px", height: "46px", borderRadius: "50%", objectFit: "cover", objectPosition: "50% 18%", border: "2px solid #FFFFFF", boxShadow: "0 4px 12px rgba(11,36,24,.18)" }} />
            <span>Your broker: <strong style={{ color: "#0B2418" }}>Robert Makhlouta</strong></span>
          </div>
        </div>
      </section>
    </>
  );
}

/** White card that overlaps the bottom of the hero, like the landing page's quiz card. */
export function FunnelCard({ children, maxWidth = "1080px", padding = "0" }: { children: ReactNode; maxWidth?: string; padding?: string }) {
  return (
    <main style={{ position: "relative", flex: "1 0 auto", padding: "0 16px clamp(56px, 8vw, 96px)" }}>
      <div style={{ position: "relative", maxWidth, margin: "clamp(-56px, -5vw, -40px) auto 0", background: "#FFFFFF", borderRadius: "22px", border: "1px solid #EDE7D6", boxShadow: "0 30px 70px rgba(11,36,24,.16), 0 2px 0 #FFB627 inset", padding, overflow: "hidden" }}>
        {children}
      </div>
    </main>
  );
}

/** The V2 landing page's footer. */
export function LatestFooter() {
  return (
    <footer style={{ background: "#0B2418", color: "#E6E2D6", padding: "clamp(40px, 5vw, 56px) 20px clamp(32px, 4vw, 44px)" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "20px", paddingBottom: "28px", borderBottom: "1px solid rgba(230,226,214,.18)" }}>
          <img loading="lazy" decoding="async" src="/images/v2/logo-footer.png" alt="Fintellect" style={{ display: "block", height: "72px", width: "auto" }} />
          <div style={{ display: "flex", gap: "24px", fontSize: "14px", flexWrap: "wrap" }}>
            <a href={site.privacyHref} target="_blank" rel="noopener" style={{ color: "#E6E2D6" }}>Privacy Policy</a>
            <a href={site.termsHref} target="_blank" rel="noopener" style={{ color: "#E6E2D6" }}>Credit Guide</a>
          </div>
        </div>
        <p style={{ fontSize: "13px", lineHeight: "1.65", color: "#C4C9BC", margin: "24px 0 0", maxWidth: "920px" }}>Fintellect is a trading name of Fintel Group (VIC) Pty Ltd, Australian Credit Licence 515382. Fintellect is an independent broker and isn&apos;t affiliated with the Australian Taxation Office. The information on this page is general only and doesn&apos;t take into account your objectives, financial situation or needs. All finance is subject to lender approval, terms and conditions, fees and charges. Speak to your accountant about the tax treatment of any loan.</p>
      </div>
    </footer>
  );
}
