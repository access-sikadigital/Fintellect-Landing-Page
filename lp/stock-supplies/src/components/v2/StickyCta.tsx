"use client";

import { useEffect, useState } from "react";
import { useScrollToQuiz } from "@/components/providers/SmoothScroll";

/**
 * Phones only (see .fx-mcta in v2.css): the design's amber bar pinned to the bottom of the screen.
 * It shows once the visitor has scrolled past the quiz and hides while the quiz is on screen,
 * so it never covers the question they're answering. Tapping it glides back up to the quiz.
 */
export function StickyCta({ label }: { label: string }) {
  const [show, setShow] = useState(false);
  const scrollToQuiz = useScrollToQuiz();

  useEffect(() => {
    const quiz = document.getElementById("quiz");
    if (!quiz) return;
    const io = new IntersectionObserver(([e]) => setShow(!e.isIntersecting && e.boundingClientRect.top < 0));
    io.observe(quiz);
    return () => io.disconnect();
  }, []);

  return (
    <a
      href="#quiz"
      className={show ? "fx-mcta fx-mcta-on" : "fx-mcta"}
      aria-hidden={!show}
      tabIndex={show ? 0 : -1}
      onClick={(e) => {
        e.preventDefault();
        scrollToQuiz(-24);
      }}
      style={{ background: "#FFB627", color: "#0B2418", textDecoration: "none", fontWeight: "700", fontSize: "16px", textAlign: "center", padding: "15px 16px", boxShadow: "0 -8px 24px rgba(11,36,24,.18)" }}
    >
      {label}
    </a>
  );
}
