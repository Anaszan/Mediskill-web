"use client";

import { useState, type ReactNode } from "react";

/** The ticket's stub: on click it tears off along the perforation and drops away, then the page scrolls to the form and the stub settles back. */
export function TearStub({ className, style, children }: { className: string; style: React.CSSProperties; children: ReactNode }) {
  const [torn, setTorn] = useState(false);

  function tear(e: React.MouseEvent<HTMLAnchorElement>) {
    if (torn || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    e.preventDefault();
    setTorn(true);
    setTimeout(() => {
      document.getElementById("book")?.scrollIntoView({ behavior: "smooth" });
      history.replaceState(null, "", "#book");
    }, 600);
    setTimeout(() => setTorn(false), 1800);
  }

  return (
    <a
      href="#book"
      onClick={tear}
      style={style}
      className={`${className} origin-top-left transition duration-[600ms] ease-[cubic-bezier(.5,0,.75,0)] ${torn ? "translate-x-6 translate-y-28 rotate-[14deg] opacity-0" : ""}`}
    >
      {children}
    </a>
  );
}
