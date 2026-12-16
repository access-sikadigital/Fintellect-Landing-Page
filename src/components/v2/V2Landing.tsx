/* eslint-disable @next/next/no-img-element, react/no-unescaped-entities */
import { site } from "@/lib/content";
import { QuizLink } from "@/components/original/QuizLink";
import { LatestQuiz } from "@/components/latest/LatestQuiz";
import { Reviews } from "./Reviews";
import { StickyCta } from "./StickyCta";
import { CaseStudy } from "./CaseStudy";
import "@/components/latest/latest.css";
import "./v2.css";

/**
 * V2 landing page ("Fintellect – ATO Debt"), converted from John's Design canvas (Dec 2026), same as the five lp/ pages.
 * Markup and inline styles are the design's own; its <style> block lives in v2.css.
 * The mock-up quiz is replaced by the real ATO LatestQuiz (ABN lookup, /api/lead, GTM/Meta/Clarity events),
 * links to #quiz use QuizLink, and the footer links go to the live Privacy Policy and Credit Guide.
 * The previous design is still in components/latest/LatestLanding.tsx.
 */
export function V2Landing() {
  return (
    <div className="fx-v2">
<div style={{ fontFamily: "Inter, -apple-system, 'Segoe UI', Roboto, sans-serif", color: "#0B2418", background: "#FFFBF2", fontSize: "17px", lineHeight: "1.55", overflowX: "clip" }}>

  {/* HEADER */}
  <header style={{ background: "#0B2418", padding: "0 24px" }}>
    <div style={{ maxWidth: "1200px", margin: "0 auto", minHeight: "68px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "16px" }}>
      <img src="/images/v2/logo-white.png" alt="Fintellect" style={{ display: "block", height: "16px", width: "auto", maxWidth: "50vw" }} />
      <div style={{ display: "flex", alignItems: "center", gap: "22px" }}>
        <span className="fx-acl" style={{ fontSize: "14px", color: "#E6E2D6" }}>Licensed broker · ACL 515382</span>
        <QuizLink className="fx-btn fx-hdr" style={{ background: "#FFB627", color: "#0B2418", textDecoration: "none", fontWeight: "700", fontSize: "15px", padding: "11px 20px", borderRadius: "999px", whiteSpace: "nowrap" }}>Apply to speak with a broker</QuizLink>
      </div>
    </div>
  </header>

  {/* HERO */}
  <section style={{ position: "relative", background: "radial-gradient(900px 520px at 88% 8%, #FFE3B0 0%, rgba(255,227,176,0) 62%), radial-gradient(760px 520px at 4% 96%, #D6EFDC 0%, rgba(214,239,220,0) 60%), #FFFBF2", padding: "clamp(36px, 5vw, 72px) 20px 0" }}>
    <div className="fx-hero-row" style={{ maxWidth: "1200px", margin: "0 auto", display: "flex", flexWrap: "wrap", gap: "clamp(32px, 5vw, 64px)", alignItems: "center" }}>
      <div className="fx-hero-copy" style={{ flex: "1 1 520px", minWidth: "0" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "#FFFFFF", border: "1px solid #EDE7D6", borderRadius: "999px", padding: "7px 14px", fontSize: "14px", fontWeight: "600", boxShadow: "0 4px 14px rgba(11,36,24,.06)", marginBottom: "22px" }}>
          <img src="/images/v2/google-g.png" alt="Google" style={{ display: "block", width: "18px", height: "18px" }} />
          <span role="img" aria-label="5 out of 5 stars" style={{ color: "#F2A400", letterSpacing: "2px", fontSize: "15px" }}>★★★★★</span>
          <span>on Google</span>
        </div>
        <h1 style={{ fontFamily: "Manrope, Inter, sans-serif", fontWeight: "800", fontSize: "clamp(34px, 4.8vw, 66px)", lineHeight: "1.04", letterSpacing: "-0.03em", margin: "0 0 22px" }}>Clear Your <span style={{ color: "#206943", background: "linear-gradient(transparent 68%, #FFD67A 68%)" }}>ATO Debt</span> with <span style={{ color: "#206943", background: "linear-gradient(transparent 68%, #FFD67A 68%)" }}>One Loan and One Repayment</span> in 4 Simple Steps.</h1>
        <p style={{ fontSize: "19px", lineHeight: "1.6", color: "#47564D", margin: "0 0 26px", maxWidth: "560px" }}>Home equity, business loans and specialist lenders. Answer a few quick questions, and we'll tell you what's possible.</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "24px 28px", alignItems: "center", marginBottom: "28px" }}><div style={{ flex: "1 1 290px", display: "flex", flexDirection: "column", gap: "12px", fontWeight: "600", fontSize: "16.5px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}><span style={{ flex: "0 0 26px", height: "26px", borderRadius: "50%", background: "#206943", display: "flex", alignItems: "center", justifyContent: "center" }}><svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"></path></svg></span>One loan pays the ATO out in full</div>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}><span style={{ flex: "0 0 26px", height: "26px", borderRadius: "50%", background: "#206943", display: "flex", alignItems: "center", justifyContent: "center" }}><svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"></path></svg></span>Options with or without property</div>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}><span style={{ flex: "0 0 26px", height: "26px", borderRadius: "50%", background: "#206943", display: "flex", alignItems: "center", justifyContent: "center" }}><svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"></path></svg></span>Access to 40+ lenders, one broker start to finish</div>
        </div>
        <div role="img" aria-label="Illustration of an overdue tax debt statement" style={{ position: "relative", flex: "0 0 216px", background: "#FFFFFF", border: "1px solid #E6E2D6", borderRadius: "6px", padding: "14px 16px 16px", boxShadow: "0 14px 30px rgba(11,36,24,.16)", transform: "rotate(3deg)", fontSize: "12px", lineHeight: "1.4", color: "#2E3B33" }}><div style={{ fontSize: "10px", fontWeight: "700", letterSpacing: ".12em", textTransform: "uppercase", color: "#6B756E", borderBottom: "2px solid #0B2418", paddingBottom: "6px", marginBottom: "8px" }}>Statement of account</div><div style={{ fontWeight: "700", fontSize: "13px", marginBottom: "8px" }}>Business tax debt</div><div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px dashed #D9D4C5", padding: "4px 0" }}><span>Balance owing</span><span>$46,900.00</span></div><div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px dashed #D9D4C5", padding: "4px 0" }}><span>Interest charged</span><span>$1,310.00</span></div><div style={{ display: "flex", justifyContent: "space-between", padding: "6px 0 0", fontWeight: "700", fontSize: "14px", color: "#0B2418" }}><span>Amount due</span><span>$48,210.00</span></div><div style={{ position: "absolute", right: "10px", top: "30px", border: "2px solid #B3261E", color: "#B3261E", fontWeight: "800", fontSize: "12px", letterSpacing: ".1em", textTransform: "uppercase", padding: "2px 8px", borderRadius: "4px", transform: "rotate(-10deg)", background: "rgba(255,255,255,.85)" }}>Overdue</div></div></div>
        <div style={{ display: "flex", alignItems: "center", gap: "12px", fontSize: "15px", color: "#47564D" }}>
          <img src="/images/v2/robert.jpg" alt="" style={{ width: "46px", height: "46px", borderRadius: "50%", objectFit: "cover", objectPosition: "50% 18%", border: "2px solid #FFFFFF", boxShadow: "0 4px 12px rgba(11,36,24,.18)" }} />
          <span>You'll speak with <strong style={{ color: "#0B2418" }}>Robert Makhlouta</strong>, your broker from start to finish.</span>
        </div>
      </div>

      {/* QUIZ */}
      <div className="fx-hero-quiz" style={{ flex: "1 1 420px", maxWidth: "500px", minWidth: "0" }}>
        <div id="quiz" style={{ background: "#FFFFFF", borderRadius: "22px", padding: "26px 26px 20px", boxShadow: "0 30px 70px rgba(11,36,24,.16), 0 2px 0 #FFB627 inset", border: "1px solid #EDE7D6" }}><LatestQuiz /></div>
      </div>
    </div>

    {/* REVIEWS */}
    <div style={{ maxWidth: "1200px", margin: "clamp(40px, 5vw, 64px) auto 0", paddingBottom: "clamp(40px, 5vw, 64px)", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))", gap: "18px", alignItems: "start" }}>
      <Reviews />
    </div>
  </section>

  {/* TICKER */}
  <div style={{ background: "#0B2418", color: "#FFFBF2", overflow: "hidden", padding: "16px 0", fontFamily: "Manrope, Inter, sans-serif", fontWeight: "700", fontSize: "17px", whiteSpace: "nowrap" }}>
    <div className="fx-track">
      <span style={{ paddingRight: "8px" }}>One loan pays the ATO out in full <span aria-hidden="true" style={{ color: "#FFB627", margin: "0 22px" }}>◆</span> Home equity or business loan <span aria-hidden="true" style={{ color: "#FFB627", margin: "0 22px" }}>◆</span> Alt-doc and low-doc options <span aria-hidden="true" style={{ color: "#FFB627", margin: "0 22px" }}>◆</span> Banks, non-banks and specialist lenders <span aria-hidden="true" style={{ color: "#FFB627", margin: "0 22px" }}>◆</span> One broker, start to finish <span aria-hidden="true" style={{ color: "#FFB627", margin: "0 22px" }}>◆</span></span>
      <span aria-hidden="true" style={{ paddingRight: "8px" }}>One loan pays the ATO out in full <span style={{ color: "#FFB627", margin: "0 22px" }}>◆</span> Home equity or business loan <span style={{ color: "#FFB627", margin: "0 22px" }}>◆</span> Alt-doc and low-doc options <span style={{ color: "#FFB627", margin: "0 22px" }}>◆</span> Banks, non-banks and specialist lenders <span style={{ color: "#FFB627", margin: "0 22px" }}>◆</span> One broker, start to finish <span style={{ color: "#FFB627", margin: "0 22px" }}>◆</span></span>
    </div>
  </div>

  {/* TWO ROUTES */}
  <section style={{ padding: "clamp(56px, 7vw, 96px) 20px", background: "#FFFFFF" }}>
    <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", alignItems: "center", gap: "20px 44px", marginBottom: "clamp(44px, 6vw, 72px)" }}>
        <img src="/images/v2/badge-ama.png" alt="Australian Mortgage Awards excellence awardee" style={{ display: "block", height: "clamp(64px, 10vw, 92px)", width: "auto" }} />
        <img src="/images/v2/badge-award.png" alt="Award-winning mortgage broker" style={{ display: "block", height: "clamp(64px, 10vw, 92px)", width: "auto" }} />
        <img src="/images/v2/badge-top25.png" alt="Top 25 brokerage" style={{ display: "block", height: "clamp(64px, 10vw, 92px)", width: "auto" }} />
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "20px", marginBottom: "32px" }}>
        <h2 style={{ flex: "1 1 100%", minWidth: "0", fontFamily: "Manrope, Inter, sans-serif", fontWeight: "800", fontSize: "clamp(26px, 3.6vw, 46px)", lineHeight: "1.1", letterSpacing: "-0.02em", margin: "0" }}>Own property or not, there are <span style={{ color: "#206943" }}>two ways to clear it.</span></h2>
        
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "22px" }}>
        <div className="fx-card" style={{ position: "relative", borderRadius: "22px", overflow: "hidden", minHeight: "400px", display: "flex", flexDirection: "column", justifyContent: "flex-end", color: "#FFFFFF", boxShadow: "0 16px 40px rgba(11,36,24,.12)" }}>
          <img src="/images/v2/route-home-equity.jpg" alt="Model house balanced against stacks of coins" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 48%" }} />
          <div aria-hidden="true" style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(11,36,24,0) 30%, rgba(11,36,24,.9) 100%)" }}></div>
          <div style={{ position: "relative", padding: "26px 28px" }}>
            <span style={{ display: "inline-block", background: "#FFB627", color: "#0B2418", fontSize: "12.5px", fontWeight: "700", letterSpacing: ".06em", textTransform: "uppercase", padding: "6px 12px", borderRadius: "999px", marginBottom: "12px" }}>Own property</span>
            <h3 style={{ fontFamily: "Manrope, Inter, sans-serif", fontSize: "27px", fontWeight: "800", lineHeight: "1.15", margin: "0 0 8px" }}>Use your home equity</h3>
            <p style={{ fontSize: "15.5px", color: "#F1EEE3", margin: "0", maxWidth: "480px" }}>Secure the loan against property you own. Equity can open up longer terms and more lenders, which can bring the monthly repayment down.</p>
          </div>
        </div>
        <div className="fx-card" style={{ position: "relative", borderRadius: "22px", overflow: "hidden", minHeight: "400px", display: "flex", flexDirection: "column", justifyContent: "flex-end", color: "#FFFFFF", boxShadow: "0 16px 40px rgba(11,36,24,.12)" }}>
          <img src="/images/v2/route-business-loan.jpg" alt="Business owners shaking hands over a loan agreement" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 40%" }} />
          <div aria-hidden="true" style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(11,36,24,0) 30%, rgba(11,36,24,.9) 100%)" }}></div>
          <div style={{ position: "relative", padding: "26px 28px" }}>
            <span style={{ display: "inline-block", background: "#FFFFFF", color: "#0B2418", fontSize: "12.5px", fontWeight: "700", letterSpacing: ".06em", textTransform: "uppercase", padding: "6px 12px", borderRadius: "999px", marginBottom: "12px" }}>No property</span>
            <h3 style={{ fontFamily: "Manrope, Inter, sans-serif", fontSize: "27px", fontWeight: "800", lineHeight: "1.15", margin: "0 0 8px" }}>Use a business loan</h3>
            <p style={{ fontSize: "15.5px", color: "#F1EEE3", margin: "0", maxWidth: "480px" }}>Lenders look at your revenue and trading history instead of property. Unsecured and low-doc options are still on the table.</p>
          </div>
        </div>
      </div>
      <div style={{ textAlign: "center", marginTop: "32px" }}><QuizLink className="fx-btn" style={{ display: "inline-block", background: "#FFB627", color: "#0B2418", textDecoration: "none", fontWeight: "700", fontSize: "16px", padding: "15px 24px", borderRadius: "999px" }}>Apply to speak with a broker →</QuizLink></div>
    </div>
  </section>

  {/* CASE STUDY: hidden on the live site until Robert approves a real one (lib/caseStudy.ts) */}
  <CaseStudy />

  {/* HOW IT WORKS */}
  <section style={{ padding: "clamp(56px, 7vw, 96px) 20px", background: "#FFFFFF" }}>
    <div style={{ maxWidth: "1200px", margin: "0 auto", display: "flex", flexWrap: "wrap", gap: "clamp(32px, 5vw, 64px)", alignItems: "center" }}>
      <div style={{ flex: "1 1 400px", minWidth: "0" }}>
        <img src="/images/v2/handshake-house.jpg" alt="Business owner shaking hands on a finance agreement" style={{ display: "block", width: "100%", aspectRatio: "4 / 5", maxHeight: "600px", objectFit: "cover", objectPosition: "50% 55%", borderRadius: "22px", boxShadow: "0 20px 48px rgba(11,36,24,.14)" }} />
      </div>
      <div style={{ flex: "1 1 480px", minWidth: "0" }}>
        <div style={{ fontSize: "13px", fontWeight: "700", letterSpacing: ".12em", textTransform: "uppercase", color: "#206943", marginBottom: "12px" }}>How it works</div>
        <h2 style={{ fontFamily: "Manrope, Inter, sans-serif", fontWeight: "800", fontSize: "clamp(30px, 3.6vw, 46px)", lineHeight: "1.1", letterSpacing: "-0.02em", margin: "0 0 12px" }}>How refinancing ATO debt <span style={{ color: "#206943" }}>actually works.</span></h2>
        <p style={{ fontSize: "17.5px", color: "#47564D", margin: "0 0 30px" }}>4 steps. Most business owners are surprised how simple it is once it's laid out.</p>
        <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
          <div style={{ display: "flex", gap: "18px" }}><div style={{ flex: "0 0 48px", height: "48px", borderRadius: "50%", background: "#FFB627", color: "#0B2418", fontFamily: "Manrope, Inter, sans-serif", fontWeight: "800", fontSize: "20px", display: "flex", alignItems: "center", justifyContent: "center" }}>1</div><div><h3 style={{ fontSize: "19px", fontWeight: "700", margin: "0 0 4px" }}>Answer a few questions</h3><p style={{ fontSize: "15.5px", color: "#47564D", margin: "0" }}>Tell us what you owe, where things are at with the ATO, your revenue and how long you've been trading. About two minutes.</p></div></div>
          <div style={{ display: "flex", gap: "18px" }}><div style={{ flex: "0 0 48px", height: "48px", borderRadius: "50%", background: "#FFB627", color: "#0B2418", fontFamily: "Manrope, Inter, sans-serif", fontWeight: "800", fontSize: "20px", display: "flex", alignItems: "center", justifyContent: "center" }}>2</div><div><h3 style={{ fontSize: "19px", fontWeight: "700", margin: "0 0 4px" }}>Robert looks at your options</h3><p style={{ fontSize: "15.5px", color: "#47564D", margin: "0" }}>He works out which of the 40+ lenders we have access to are likely to fit, and calls you to talk it through.</p></div></div>
          <div style={{ display: "flex", gap: "18px" }}><div style={{ flex: "0 0 48px", height: "48px", borderRadius: "50%", background: "#FFB627", color: "#0B2418", fontFamily: "Manrope, Inter, sans-serif", fontWeight: "800", fontSize: "20px", display: "flex", alignItems: "center", justifyContent: "center" }}>3</div><div><h3 style={{ fontSize: "19px", fontWeight: "700", margin: "0 0 4px" }}>The lender pays the ATO</h3><p style={{ fontSize: "15.5px", color: "#47564D", margin: "0" }}>Once you're approved and you accept, the loan pays your ATO balance out in full.</p></div></div>
          <div style={{ display: "flex", gap: "18px" }}><div style={{ flex: "0 0 48px", height: "48px", borderRadius: "50%", background: "#206943", color: "#FFFFFF", fontFamily: "Manrope, Inter, sans-serif", fontWeight: "800", fontSize: "20px", display: "flex", alignItems: "center", justifyContent: "center" }}>4</div><div><h3 style={{ fontSize: "19px", fontWeight: "700", margin: "0 0 4px" }}>You repay on set terms</h3><p style={{ fontSize: "15.5px", color: "#47564D", margin: "0" }}>One repayment, over a term that suits your cash flow. Ask your accountant how the new loan is treated for tax.</p></div></div>
        </div>
        <QuizLink className="fx-btn" style={{ display: "inline-block", marginTop: "30px", background: "#FFB627", color: "#0B2418", textDecoration: "none", fontWeight: "700", fontSize: "16px", padding: "15px 26px", borderRadius: "999px" }}>Apply to speak with a broker →</QuizLink>
      </div>
    </div>
  </section>

  {/* WHY NOW */}
  <section style={{ padding: "clamp(56px, 7vw, 96px) 20px", background: "#EAF5EC" }}>
    <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
      <div style={{ textAlign: "center", maxWidth: "820px", margin: "0 auto 44px" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: "10px", background: "#FFFFFF", borderRadius: "999px", padding: "6px 14px 6px 7px", fontSize: "14px", fontWeight: "600", marginBottom: "18px" }}><span style={{ background: "#C62828", color: "#FFFFFF", fontSize: "12px", fontWeight: "700", padding: "3px 9px", borderRadius: "999px" }}>New</span>ATO interest stopped being deductible on 1 July 2025</div>
        <h2 style={{ fontFamily: "Manrope, Inter, sans-serif", fontWeight: "800", fontSize: "clamp(30px, 3.6vw, 46px)", lineHeight: "1.1", letterSpacing: "-0.02em", margin: "0" }}>Why owners are taking the ATO <span style={{ color: "#206943" }}>off their books.</span></h2>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px" }}>
        <div className="fx-card" style={{ background: "#FFFFFF", borderRadius: "20px", padding: "28px 26px", boxShadow: "0 10px 28px rgba(11,36,24,.07)" }}>
          <div style={{ width: "52px", height: "52px", borderRadius: "14px", background: "#FFE9B8", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "20px" }}><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#9A5B00" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"></circle><path d="M12 7v5l3 2"></path></svg></div>
          <h3 style={{ fontSize: "20px", fontWeight: "700", margin: "0 0 8px" }}>The repayments are too steep</h3>
          <p style={{ fontSize: "15.5px", color: "#47564D", margin: "0" }}>ATO payment plans often run over a short term. On a big balance, the monthly hit is more than most businesses can carry.</p>
        </div>
        <div className="fx-card" style={{ background: "#FFFFFF", borderRadius: "20px", padding: "28px 26px", boxShadow: "0 10px 28px rgba(11,36,24,.07)" }}>
          <div style={{ width: "52px", height: "52px", borderRadius: "14px", background: "#FCE1DC", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "20px" }}><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#B3261E" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 22V4"></path><path d="M4 4h12l-2 4 2 4H4"></path></svg></div>
          <h3 style={{ fontSize: "20px", fontWeight: "700", margin: "0 0 8px" }}>It follows you around</h3>
          <p style={{ fontSize: "15.5px", color: "#47564D", margin: "0" }}>Unpaid ATO debt can be reported to credit agencies and make it harder to get other finance when you need it.</p>
        </div>
        <div className="fx-card" style={{ background: "#FFFFFF", borderRadius: "20px", padding: "28px 26px", boxShadow: "0 10px 28px rgba(11,36,24,.07)" }}>
          <div style={{ width: "52px", height: "52px", borderRadius: "14px", background: "#D6EFDC", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "20px" }}><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#206943" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 17l6-6 4 4 8-8"></path><path d="M14 7h7v7"></path></svg></div>
          <h3 style={{ fontSize: "20px", fontWeight: "700", margin: "0 0 8px" }}>The interest keeps piling up</h3>
          <p style={{ fontSize: "15.5px", color: "#47564D", margin: "0" }}>ATO interest compounds daily, and from 1 July 2025 it's no longer tax-deductible.</p>
        </div>
      </div>
      <p style={{ textAlign: "center", fontSize: "16.5px", color: "#47564D", maxWidth: "760px", margin: "36px auto 0" }}>Refinancing moves the balance to a lender and spreads it over a longer term. Your accountant can tell you how the new loan is treated for tax.</p>
    </div>
  </section>

  {/* ROBERT */}
  <section style={{ padding: "clamp(56px, 7vw, 96px) 20px", background: "#FFFBF2" }}>
    <div style={{ maxWidth: "1120px", margin: "0 auto", display: "flex", flexWrap: "wrap", gap: "clamp(36px, 5vw, 64px)", alignItems: "center" }}>
      <div style={{ position: "relative", flex: "1 1 320px", maxWidth: "430px" }}>
        <div aria-hidden="true" style={{ position: "absolute", right: "-16px", top: "-16px", width: "62%", height: "62%", background: "#FFB627", borderRadius: "26px" }}></div>
        <img src="/images/v2/robert.jpg" alt="Robert Makhlouta, broker at Fintellect" style={{ position: "relative", display: "block", width: "100%", aspectRatio: "4 / 5", objectFit: "cover", objectPosition: "50% 30%", borderRadius: "26px", boxShadow: "0 24px 60px rgba(11,36,24,.18)" }} />
        <div style={{ position: "absolute", left: "-14px", bottom: "30px", background: "#FFFFFF", borderRadius: "16px", padding: "14px 20px", boxShadow: "0 16px 36px rgba(11,36,24,.22)" }}>
          <div style={{ fontFamily: "Manrope, Inter, sans-serif", fontSize: "19px", fontWeight: "800" }}>Robert Makhlouta</div>
          <div style={{ fontSize: "13px", color: "#206943", fontWeight: "600" }}>Broker · Fintellect</div>
        </div>
      </div>
      <div style={{ flex: "1 1 440px", minWidth: "0" }}>
        <div style={{ fontSize: "13px", fontWeight: "700", letterSpacing: ".12em", textTransform: "uppercase", color: "#206943", marginBottom: "12px" }}>Meet your broker</div>
        <h2 style={{ fontFamily: "Manrope, Inter, sans-serif", fontWeight: "800", fontSize: "clamp(30px, 3.6vw, 46px)", lineHeight: "1.1", letterSpacing: "-0.02em", margin: "0 0 22px" }}>Why I started Fintellect</h2>
        <p style={{ margin: "0 0 14px", fontSize: "18px", fontWeight: "600" }}>Hi, I'm Robert Makhlouta, the broker behind Fintellect.</p>
        <p style={{ margin: "0 0 14px", color: "#47564D" }}>I kept seeing the same thing: good business owners spending weeks going lender to lender, or giving up after one no from their bank. Most of them didn't have a bad business. They just hadn't been put in front of the right lender.</p>
        <p style={{ margin: "0 0 24px", color: "#47564D" }}>So Fintellect works the other way around. You tell us your situation once. I look at it, work out which of the 40+ lenders we have access to are likely to say yes, and only put forward the ones that fit.</p>
        <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "26px", fontWeight: "600" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}><span style={{ flex: "0 0 26px", height: "26px", borderRadius: "50%", background: "#206943", display: "flex", alignItems: "center", justifyContent: "center" }}><svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"></path></svg></span>You deal with me, not a call centre</div>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}><span style={{ flex: "0 0 26px", height: "26px", borderRadius: "50%", background: "#206943", display: "flex", alignItems: "center", justifyContent: "center" }}><svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"></path></svg></span>One set of questions, not ten applications</div>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}><span style={{ flex: "0 0 26px", height: "26px", borderRadius: "50%", background: "#206943", display: "flex", alignItems: "center", justifyContent: "center" }}><svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"></path></svg></span>Straight answers, including when finance isn't the right move</div>
        </div>
        <blockquote style={{ margin: "0", borderRadius: "16px", background: "#FFF4E2", padding: "20px 24px", fontSize: "19px", fontWeight: "500", lineHeight: "1.45" }}>"If I can save you the legwork and find a lender that suits how your business actually runs, I've done my job."</blockquote>
      </div>
    </div>
  </section>

  {/* FAQ */}
  <section style={{ padding: "clamp(56px, 7vw, 96px) 20px", background: "#FFFFFF" }}>
    <div style={{ maxWidth: "1120px", margin: "0 auto", display: "flex", flexWrap: "wrap", gap: "clamp(32px, 4vw, 48px)" }}>
      <div style={{ flex: "1 1 300px", minWidth: "0" }}>
        <div style={{ fontSize: "13px", fontWeight: "700", letterSpacing: ".12em", textTransform: "uppercase", color: "#206943", marginBottom: "12px" }}>FAQ</div>
        <h2 style={{ fontFamily: "Manrope, Inter, sans-serif", fontWeight: "800", fontSize: "clamp(30px, 3.4vw, 44px)", lineHeight: "1.1", letterSpacing: "-0.02em", margin: "0 0 16px" }}>Common questions</h2>
        <p style={{ color: "#47564D", margin: "0 0 24px" }}>Something else on your mind? Robert will cover it on the call.</p>
        <QuizLink className="fx-btn" style={{ display: "inline-block", background: "#FFB627", color: "#0B2418", textDecoration: "none", fontWeight: "700", fontSize: "16px", padding: "15px 24px", borderRadius: "999px" }}>Clear your ATO debt in 4 simple steps</QuizLink>
      </div>
      <div style={{ flex: "2 1 520px", minWidth: "0", display: "flex", flexDirection: "column", gap: "12px" }}>
        <details className="fx-faq" open style={{ border: "1px solid #EDE7D6", borderRadius: "16px", padding: "20px 24px", background: "#FFFBF2" }}>
          <summary style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px", fontWeight: "700", fontSize: "17.5px" }}>Can I get finance if I'm already on an ATO payment plan?<span className="fx-plus" aria-hidden="true" style={{ flex: "0 0 32px", height: "32px", borderRadius: "50%", background: "#FFE9B8", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "22px", fontWeight: "400", transition: "transform .2s" }}>+</span></summary>
          <p style={{ margin: "12px 0 0", color: "#47564D", fontSize: "16px" }}>Often, yes. Plenty of lenders will refinance a payment plan. It depends on the rest of your situation.</p>
        </details>
        <details className="fx-faq" style={{ border: "1px solid #EDE7D6", borderRadius: "16px", padding: "20px 24px", background: "#FFFBF2" }}>
          <summary style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px", fontWeight: "700", fontSize: "17.5px" }}>Will the new loan's interest be deductible?<span className="fx-plus" aria-hidden="true" style={{ flex: "0 0 32px", height: "32px", borderRadius: "50%", background: "#FFE9B8", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "22px", fontWeight: "400", transition: "transform .2s" }}>+</span></summary>
          <p style={{ margin: "12px 0 0", color: "#47564D", fontSize: "16px" }}>That depends on how the loan is used and set up. Ask your accountant before you go ahead.</p>
        </details>
        <details className="fx-faq" style={{ border: "1px solid #EDE7D6", borderRadius: "16px", padding: "20px 24px", background: "#FFFBF2" }}>
          <summary style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px", fontWeight: "700", fontSize: "17.5px" }}>I've had a director penalty notice. Is it too late?<span className="fx-plus" aria-hidden="true" style={{ flex: "0 0 32px", height: "32px", borderRadius: "50%", background: "#FFE9B8", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "22px", fontWeight: "400", transition: "transform .2s" }}>+</span></summary>
          <p style={{ margin: "12px 0 0", color: "#47564D", fontSize: "16px" }}>No, but time matters. Tell Robert when he calls so he can look at the quickest options.</p>
        </details>
        <details className="fx-faq" style={{ border: "1px solid #EDE7D6", borderRadius: "16px", padding: "20px 24px", background: "#FFFBF2" }}>
          <summary style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px", fontWeight: "700", fontSize: "17.5px" }}>Do I need to own property?<span className="fx-plus" aria-hidden="true" style={{ flex: "0 0 32px", height: "32px", borderRadius: "50%", background: "#FFE9B8", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "22px", fontWeight: "400", transition: "transform .2s" }}>+</span></summary>
          <p style={{ margin: "12px 0 0", color: "#47564D", fontSize: "16px" }}>No. Property can open up more lenders, but there are unsecured options too.</p>
        </details>
      </div>
    </div>
  </section>

  {/* FINAL CTA */}
  <section style={{ padding: "0 16px clamp(56px, 7vw, 96px)", background: "#FFFFFF" }}>
    <div style={{ position: "relative", maxWidth: "1200px", margin: "0 auto", background: "#0B2418", isolation: "isolate", color: "#FFFBF2", borderRadius: "30px", padding: "clamp(44px, 6vw, 76px) clamp(20px, 4vw, 48px)", overflow: "hidden", textAlign: "center" }}>
      <img src="/images/v2/final-cta-ato.jpg" alt="" aria-hidden="true" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 45%", zIndex: "-2" }} />
      <div aria-hidden="true" style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(11,36,24,.72) 0%, rgba(11,36,24,.9) 100%)", zIndex: "-1" }}></div>
      <div style={{ position: "relative", maxWidth: "760px", margin: "0 auto" }}>
        <h2 style={{ fontFamily: "Manrope, Inter, sans-serif", fontWeight: "800", fontSize: "clamp(32px, 4.2vw, 56px)", lineHeight: "1.06", letterSpacing: "-0.02em", margin: "0 0 16px" }}>Every week on the ATO's clock <span style={{ color: "#FFB627" }}>costs more.</span></h2>
        <p style={{ margin: "0 auto 30px", fontSize: "18.5px", color: "#F1EEE3" }}>Answer a few questions and Robert will take you through what's realistic for your situation.</p>
        <QuizLink className="fx-btn" style={{ display: "inline-block", background: "#FFB627", color: "#0B2418", textDecoration: "none", fontWeight: "700", fontSize: "clamp(16px, 4vw, 18px)", padding: "clamp(15px, 3vw, 19px) clamp(22px, 4vw, 34px)", borderRadius: "999px" }}>Clear your ATO debt in 4 simple steps</QuizLink>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "8px 22px", marginTop: "20px", fontSize: "14px", color: "#F1EEE3" }}>
          <span>Your data is safe &amp; secure</span><span aria-hidden="true">·</span><span>No credit score impact</span>
        </div>
      </div>
    </div>
  </section>

  {/* FOOTER */}
  <footer style={{ background: "#0B2418", color: "#E6E2D6", padding: "clamp(40px, 5vw, 56px) 20px clamp(32px, 4vw, 44px)" }}>
    <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "20px", paddingBottom: "28px", borderBottom: "1px solid rgba(230,226,214,.18)" }}>
        <img src="/images/v2/logo-footer.png" alt="Fintellect" style={{ display: "block", height: "72px", width: "auto" }} />
        <div style={{ display: "flex", gap: "24px", fontSize: "14px", flexWrap: "wrap" }}>
          <a href={site.privacyHref} target="_blank" rel="noopener" style={{ color: "#E6E2D6" }}>Privacy Policy</a>
          <a href={site.termsHref} target="_blank" rel="noopener" style={{ color: "#E6E2D6" }}>Credit Guide</a>
        </div>
      </div>
      <p style={{ fontSize: "13px", lineHeight: "1.65", color: "#C4C9BC", margin: "24px 0 0", maxWidth: "920px" }}>Fintellect is a trading name of Fintel Group (VIC) Pty Ltd, Australian Credit Licence 515382. Fintellect is an independent broker and isn't affiliated with the Australian Taxation Office. The information on this page is general only and doesn't take into account your objectives, financial situation or needs. All finance is subject to lender approval, terms and conditions, fees and charges. Speak to your accountant about the tax treatment of any loan.</p>
    </div>
  </footer>

  <StickyCta label="Apply to speak with a broker" />

</div>
    </div>
  );
}
