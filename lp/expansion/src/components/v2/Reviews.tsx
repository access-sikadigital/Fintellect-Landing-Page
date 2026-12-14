/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";

/** Google reviews from the V2 design: three cards, each clamped to five lines with Read more / Show less. */
const REVIEWS = [
  {
    name: "John Sikalias",
    tint: "#206943",
    text: "Rob and the team at Fintellect were fantastic to deal with! They managed to get our finance approved when other lenders couldn’t make it happen. Really impressed with the effort and dedication they put into getting us across the line. The whole team went above and beyond, and we couldn’t be happier with the outcome. Highly recommend Fintellect to anyone looking for a reliable mortgage broker who knows how to get things done!",
  },
  {
    name: "Phyras El Amin",
    tint: "#C2410C",
    text: "Can’t speak highly enough of Robert, Danni, Sam and Jamie at Fintellect! They’ve helped both myself and my family with all our loans over the years, and the service has always been exceptional. The entire team is incredibly knowledgeable, approachable and genuinely cares about getting the best outcome for their clients. They make what can sometimes be a stressful and complicated process feel straightforward and easy. It’s hard to find people you can trust completely when it comes to your finances, but these guys have earned that trust time and time again. Wouldn’t hesitate to recommend Fintellect to anyone looking for a great mortgage broker. Thanks again to the whole team!",
  },
  {
    name: "Daniel Mitchell",
    tint: "#1D4E89",
    text: "Couldn’t recommend Fintellect enough! Robert and the team made the entire finance process so much easier than we expected. They were professional, knowledgeable and always happy to answer our questions. What impressed us most was how proactive they were throughout the whole process. They kept us updated, explained everything clearly and genuinely went out of their way to get us the best possible outcome. If you’re looking for a mortgage broker who knows their stuff and actually cares about their clients, these are the guys to speak to. Highly recommend!",
  },
];

export function Reviews() {
  const [open, setOpen] = useState<Record<number, boolean>>({});
  return (
    <>
      {REVIEWS.map((r, i) => {
        const isOpen = !!open[i];
        return (
          <figure key={r.name} className="fx-card" style={{ margin: "0", background: "#FFFFFF", border: "1px solid #EDE7D6", borderRadius: "18px", padding: "20px 22px", boxShadow: "0 10px 28px rgba(11,36,24,.07)" }}>
            <figcaption style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "10px" }}>
              <span aria-hidden="true" style={{ flex: "0 0 40px", height: "40px", borderRadius: "50%", background: r.tint, color: "#FFFFFF", fontWeight: "700", display: "flex", alignItems: "center", justifyContent: "center" }}>
                {r.name.charAt(0)}
              </span>
              <span style={{ flex: "1 1 auto", minWidth: "0" }}>
                <span style={{ display: "block", fontWeight: "700", fontSize: "15.5px" }}>{r.name}</span>
                <span role="img" aria-label="5 out of 5 stars" style={{ color: "#F2A400", letterSpacing: "2px", fontSize: "14px" }}>
                  ★★★★★
                </span>
              </span>
              <img src="/images/v2/google-g.png" alt="Google review" style={{ display: "block", width: "20px", height: "20px" }} />
            </figcaption>
            <blockquote className={isOpen ? "" : "fx-clamp"} style={{ margin: "0", fontSize: "15px", lineHeight: "1.6", color: "#2E3B33" }}>
              {r.text}
            </blockquote>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpen((o) => ({ ...o, [i]: !o[i] }))}
              style={{ background: "none", border: "0", padding: "0", marginTop: "8px", font: "inherit", fontSize: "14px", fontWeight: "600", color: "#206943", textDecoration: "underline", cursor: "pointer" }}
            >
              {isOpen ? "Show less" : "Read more"}
            </button>
          </figure>
        );
      })}
    </>
  );
}
