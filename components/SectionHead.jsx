"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Mark } from "./Icons";
import { useApp } from "./AppProvider";

/**
 * Section label + big uppercase headline whose lines rise in on scroll.
 * The last `dark` lines turn from grey to ink (or to red with `red`), carrying the point of the sentence.
 */
export default function SectionHead({ id, label, jp, tagline, lines, dark = 2, red = false }) {
  const { reduced } = useApp();
  const h = useRef(null);
  const first = lines.length - dark;

  useGSAP(
    () => {
      if (reduced) return;
      const spans = gsap.utils.toArray(".ln>span", h.current);
      // the red lives in one place only: --red-title in globals.css
      const lit = red ? getComputedStyle(h.current).getPropertyValue("--red-title").trim() : "#1d1d1f";
      const tl = gsap.timeline({
        scrollTrigger: { trigger: h.current, start: "top 88%", end: "bottom 58%", scrub: 0.25 },
      });
      spans.forEach((s, i) => {
        tl.fromTo(s, { yPercent: 105 }, { yPercent: 0, duration: 1, ease: "power2.out" }, i * 0.55);
        if (i >= first) tl.to(s, { color: lit, duration: 0.8, ease: "none" }, i * 0.55 + 0.7);
      });
    },
    { scope: h, dependencies: [reduced, red], revertOnUpdate: true },
  );

  return (
    <div className="shead">
      <div className="slabel">
        <div className="l">
          <Mark />
          {label}
        </div>
        <div className="r light">
          <div className="t">
            <span className="dots" aria-hidden="true">
              <i />
              <i />
            </span>
            <span className="jp" lang="ja">
              {jp}
            </span>
          </div>
          <b>{tagline}</b>
        </div>
      </div>
      <h2 className={`rhead${red ? " red" : ""}`} id={id} ref={h} aria-label={lines.map((l) => l.text).join(" ")}>
        {lines.map((l, i) => (
          <span
            key={i}
            aria-hidden="true"
            className={`ln${l.indent ? ` i${l.indent}` : ""}${i >= first ? " dark" : ""}`}
          >
            <span>{l.text}</span>
          </span>
        ))}
      </h2>
    </div>
  );
}
