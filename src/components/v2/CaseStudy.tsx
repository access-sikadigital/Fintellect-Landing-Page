/* eslint-disable @next/next/no-img-element */
import { caseStudy } from "@/lib/caseStudy";

/**
 * Case study section in the V2 design. The words live in lib/caseStudy.ts.
 *
 * Shown on the live site only when `approved` is true there. kind "example" labels it "Example scenario" with an
 * "illustration, not a real client" note; kind "real" is only for a deal Robert has signed off. Until then it shows on Vercel preview deployments and `next dev`
 * with a red "placeholder" bar, so the layout can be reviewed. Production builds never show placeholder text.
 */
export function CaseStudy() {
  const c = caseStudy;
  const isPreview = process.env.VERCEL_ENV === "preview" || process.env.NODE_ENV === "development";
  if (!c.approved && !isPreview) return null;

  const tick = (
    <span style={{ flex: "0 0 24px", height: "24px", borderRadius: "50%", background: "#FFB627", display: "flex", alignItems: "center", justifyContent: "center", marginTop: "1px" }}>
      <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#0B2418" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"></path></svg>
    </span>
  );

  return (
    <section style={{ padding: "clamp(48px, 7vw, 96px) 20px", background: "#FFF4E2" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {!c.approved && (
          <div role="note" style={{ background: "#B3261E", color: "#FFFFFF", fontWeight: "700", fontSize: "14px", padding: "10px 16px", borderRadius: "10px", marginBottom: "24px" }}>
            PREVIEW ONLY: this section is hidden on the live page until it is approved (approved: true in lib/caseStudy.ts).
          </div>
        )}
        <div style={{ fontSize: "13px", fontWeight: "700", letterSpacing: ".12em", textTransform: "uppercase", marginBottom: "12px", color: "#9A5B00" }}>{c.kind === "real" ? "Case study" : "Example scenario"}</div>
        <h2 style={{ fontFamily: "Manrope, Inter, sans-serif", fontWeight: "800", fontSize: "clamp(28px, 3.6vw, 46px)", lineHeight: "1.1", letterSpacing: "-0.02em", margin: "0 0 40px", maxWidth: "780px" }}>
          {c.headline} <span style={{ color: "#206943" }}>{c.headlineAccent}</span>
        </h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "clamp(28px, 4vw, 56px)", alignItems: "center" }}>
          <div style={{ position: "relative", flex: "1 1 420px", minWidth: "0", paddingBottom: "28px" }}>
            <img src={c.image.src} alt={c.image.alt} style={{ display: "block", width: "100%", aspectRatio: "5 / 4", borderRadius: "22px", boxShadow: "0 20px 48px rgba(11,36,24,.16)", objectFit: "cover" }} />
            <div style={{ position: "absolute", left: "22px", bottom: "0", background: "#206943", color: "#FFFFFF", borderRadius: "16px", padding: "16px 20px", maxWidth: "300px", boxShadow: "0 14px 32px rgba(11,36,24,.3)", pointerEvents: "none" }}>
              <div style={{ fontSize: "11.5px", fontWeight: "700", letterSpacing: ".12em", textTransform: "uppercase", color: "#FFD67A", marginBottom: "4px" }}>{c.tag}</div>
              <div style={{ fontFamily: "Manrope, Inter, sans-serif", fontWeight: "800", fontSize: "20px", lineHeight: "1.25" }}>{c.badge}</div>
            </div>
          </div>
          <div style={{ flex: "1 1 440px", minWidth: "0" }}>
            <h3 style={{ fontFamily: "Manrope, Inter, sans-serif", fontWeight: "800", fontSize: "clamp(22px, 2.4vw, 28px)", lineHeight: "1.2", letterSpacing: "-0.01em", margin: "0 0 20px" }}>{c.title}</h3>
            <div style={{ background: "#FFFFFF", border: "1px solid #F0E2C6", borderRadius: "16px", padding: "16px 22px 8px", marginBottom: "22px" }}>
              <div style={{ fontSize: "12px", fontWeight: "700", letterSpacing: ".08em", textTransform: "uppercase", color: "#47564D", marginBottom: "10px" }}>{c.compareLabel}</div>
              {c.rows.map((r) => (
                <div key={r.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "16px", padding: "10px 0", borderTop: "1px solid #F0E2C6" }}>
                  <span style={{ color: "#47564D", fontWeight: "600", fontSize: "14.5px" }}>{r.label}</span>
                  <span style={{ fontFamily: "Manrope, Inter, sans-serif", fontWeight: "800", fontSize: "20px", textAlign: "right", color: r.tone === "after" ? "#206943" : r.tone === "before" ? "#9A3412" : "#0B2418" }}>{r.value}</span>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px", fontSize: "16px" }}>
              {c.points.map((p) => (
                <div key={p} style={{ display: "flex", gap: "12px" }}>{tick}<span>{p}</span></div>
              ))}
            </div>
            {c.kind !== "real" && (
              <p style={{ fontSize: "13px", lineHeight: "1.5", color: "#6B756E", margin: "18px 0 0" }}>
                Illustrative example of how this type of finance can work, not a real Fintellect client. Your outcome depends on your circumstances and lender approval.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
